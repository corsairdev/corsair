import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { maskOutput } from '../client';
import type { AnyDBContext } from '../index';

const payload = z.record(z.string(), z.unknown());

function getHeader(headers: RawWebhookRequest['headers'], name: string) {
	const matches = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = matches.length === 1 ? matches[0]?.[1] : undefined;
	return typeof value === 'string'
		? value
		: value?.length === 1
			? value[0]
			: undefined;
}

export function matchAnyDBWebhook(request: RawWebhookRequest) {
	return (
		getHeader(request.headers, 'user-agent')?.startsWith('AnyDB-Webhook/') ===
			true &&
		Boolean(getHeader(request.headers, 'x-webhook-signature')) &&
		payload.safeParse(request.body).success
	);
}

const received: CorsairWebhook<
	AnyDBContext,
	unknown,
	z.output<typeof payload>
> = {
	match: (request) => payload.safeParse(request.body).success,
	handler: async (ctx, request) => {
		const event = payload.safeParse(request.payload);
		if (!event.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid AnyDB webhook payload',
			};
		if (request.hubVerified !== true) {
			const signature = getHeader(
				request.headers,
				'x-webhook-signature',
			)?.replace(/^sha256=/i, '');
			const supplied =
				signature &&
				(/^[a-f0-9]{64}$/i.test(signature)
					? Buffer.from(signature, 'hex')
					: /^[A-Za-z0-9+/]{43}=$/.test(signature)
						? Buffer.from(signature, 'base64')
						: undefined);
			if (
				!supplied ||
				!ctx.key ||
				!request.query?.tenantId ||
				!request.rawBody ||
				!timingSafeEqual(
					supplied,
					createHmac('sha256', ctx.key).update(request.rawBody).digest(),
				)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid AnyDB webhook signature or tenant',
				};
		}
		return {
			success: true,
			data: payload.parse(maskOutput(event.data, ctx.key)),
		};
	},
};

export const anydbWebhooks = { events: { received } };
export const anydbWebhookSchemas = {
	'events.received': {
		payload,
		description: 'An authenticated AnyDB record or workflow notification.',
	},
};
