import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { FullstoryContext } from '../index';

const payload = z
	.object({
		eventName: z.enum([
			'metric.alert',
			'nativemobile.event.crash',
			'note.created',
			'segment.created',
			'segment.trend.alert',
		]),
		version: z.number().int().positive(),
		data: z.record(z.string(), z.unknown()),
	})
	.passthrough();

function envelope(headers: RawWebhookRequest['headers']) {
	const signatures = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === 'fullstory-signature',
	);
	const value = signatures.length === 1 ? signatures[0]?.[1] : undefined;
	if (typeof value !== 'string') return undefined;
	const match =
		/^o:([A-Za-z0-9_-]{1,128}),t:(\d{10}),v:([A-Za-z0-9+/]{43}=)$/.exec(value);
	if (!match?.[1] || !match[2] || !match[3]) return undefined;
	return {
		organization: match[1],
		timestamp: match[2],
		digest: Buffer.from(match[3], 'base64'),
	};
}

function decode(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value) as unknown;
	} catch {
		return undefined;
	}
}

export function matchFullstoryWebhook(request: RawWebhookRequest) {
	return (
		Boolean(envelope(request.headers)) &&
		payload.safeParse(decode(request.body)).success
	);
}

export function matchFullstoryTenant(request: RawWebhookRequest) {
	const header = envelope(request.headers);
	return header && payload.safeParse(decode(request.body)).success
		? { linkType: 'organization_id', externalId: header.organization }
		: null;
}

const delivery: CorsairWebhook<
	FullstoryContext,
	unknown,
	z.infer<typeof payload>
> = {
	match: matchFullstoryWebhook,
	handler: async (ctx, request) => {
		if (request.hubVerified !== true) {
			const parsed = envelope(request.headers);
			if (
				!parsed ||
				!ctx.key ||
				!request.rawBody ||
				Math.abs(Date.now() / 1000 - Number(parsed.timestamp)) > 600
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Missing or expired Fullstory signature',
				};
			}
			const expected = createHmac('sha256', ctx.key)
				.update(request.rawBody)
				.update(`:${parsed.organization}:${parsed.timestamp}`)
				.digest();
			if (!timingSafeEqual(expected, parsed.digest)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Fullstory signature',
				};
			}
		}
		const result = payload.safeParse(
			decode(request.rawBody ?? request.payload),
		);
		return result.success
			? { success: true, statusCode: 200, data: result.data }
			: {
					success: false,
					statusCode: 400,
					error: 'Invalid Fullstory event payload',
				};
	},
};

export const fullstoryWebhooks = { events: { delivery } };
export const fullstoryWebhookSchemas = {
	'events.delivery': {
		description:
			'Verified Fullstory notifications with the complete event data.',
		payload,
	},
};
