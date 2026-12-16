import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { FundmomentumContext } from '../index';
import { protectFundmomentumOutput } from '../privacy';
import { readSubscriptions } from './storage';

const envelope = z.object({
	id: z.string().min(1),
	api_version: z.string().optional(),
	created_at: z.iso.datetime({ offset: true }).optional(),
});

const close = envelope
	.extend({
		type: z.literal('close_updated'),
		data: z
			.object({
				fund: z
					.object({ slug: z.string(), name: z.string().optional() })
					.passthrough(),
				last_close: z
					.object({ type: z.string(), date: z.string().nullish() })
					.passthrough(),
				previous_close: z
					.object({ type: z.string().optional() })
					.passthrough()
					.nullish(),
			})
			.passthrough(),
	})
	.passthrough();
const ping = envelope
	.extend({ type: z.literal('ping'), data: z.unknown().optional() })
	.passthrough();

export function matchFundmomentumWebhook(request: RawWebhookRequest) {
	return Boolean(
		request.headers['fm-signature'] &&
			(close.safeParse(request.body).success ||
				ping.safeParse(request.body).success),
	);
}

function buildWebhook<Payload>(
	schema: z.ZodType<Payload>,
): CorsairWebhook<FundmomentumContext, unknown, Payload> {
	return {
		match: (request) => schema.safeParse(request.body).success,
		handler: async (ctx, request) => {
			const parsed = schema.safeParse(request.payload);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Fund Momentum event',
				};
			if (!request.hubVerified) {
				const signature = request.headers['fm-signature'];
				const match =
					typeof signature === 'string'
						? /^t=(\d{1,13}),\s*v1=([A-Fa-f0-9]{64})$/.exec(signature)
						: null;
				const slot = request.query?.hook;
				if (
					!match?.[1] ||
					!match[2] ||
					typeof slot !== 'string' ||
					!request.query?.tenantId ||
					!request.rawBody ||
					Math.abs(Math.floor(Date.now() / 1000) - Number(match[1])) > 300
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Fund Momentum signature',
					};
				}
				let signing: Awaited<ReturnType<typeof readSubscriptions>>;
				try {
					signing = await readSubscriptions(ctx);
				} catch {
					return {
						success: false,
						statusCode: 500,
						error: 'Fund Momentum signing store is unavailable',
					};
				}
				const subscription = Object.hasOwn(signing, slot)
					? signing[slot]
					: undefined;
				const expected = subscription
					? createHmac('sha256', subscription.secret)
							.update(`${match[1]}.${request.rawBody}`)
							.digest()
					: null;
				if (
					!expected ||
					!timingSafeEqual(expected, Buffer.from(match[2], 'hex'))
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Fund Momentum signature',
					};
				}
			}
			return {
				success: true,
				data: protectFundmomentumOutput(parsed.data, '') as Payload,
			};
		},
	};
}

export const fundmomentumWebhooks = {
	events: { closeUpdated: buildWebhook(close), ping: buildWebhook(ping) },
};
export const fundmomentumWebhookSchemas = {
	'events.closeUpdated': {
		payload: close,
		description: 'Fund Momentum published a new close for a fund.',
	},
	'events.ping': {
		payload: ping,
		description: 'Fund Momentum sent a signed subscription test.',
	},
};
