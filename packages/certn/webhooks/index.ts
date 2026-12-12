import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { CertnContext } from '../index';
import { maskOutput } from '../privacy';

const event = z.looseObject({
	created: z.string(),
	event_id: z.guid(),
	event_type: z.string().min(1),
	object_id: z.guid(),
	object_type: z.string().min(1),
	case_status: z.string().optional(),
	triggered_check: z
		.looseObject({
			id: z.guid(),
			type: z.string(),
			status: z.string(),
		})
		.optional(),
});
type CertnEvent = z.output<typeof event>;

function tenantId(query: RawWebhookRequest['query']) {
	return query?.certn === 'events' && typeof query.tenantId === 'string'
		? query.tenantId
		: undefined;
}

export function matchCertnWebhook(request: RawWebhookRequest) {
	return Boolean(tenantId(request.query));
}

export function certnWebhookChallenge(challenge: string): Response {
	return new Response(challenge, {
		headers: {
			'Content-Type': 'text/plain',
			'X-Content-Type-Options': 'nosniff',
		},
	});
}

export function verifyCertnWebhook(
	body: string,
	signature: string,
	secret: string,
) {
	if (!secret || !/^[0-9a-f]{64}$/i.test(signature)) return false;
	const expected = createHmac('sha256', secret).update(body).digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}

const receive: CorsairWebhook<CertnContext, unknown, CertnEvent> = {
	match: matchCertnWebhook,
	handler: async (ctx, request) => {
		const signature = request.headers['x-signature'];
		if (
			tenantId(request.query) !== (ctx.tenantId ?? 'default') ||
			!request.rawBody ||
			typeof signature !== 'string' ||
			!verifyCertnWebhook(request.rawBody, signature, ctx.key)
		) {
			return {
				success: false,
				error: 'Invalid Certn webhook signature',
				statusCode: 403,
			};
		}
		let raw: unknown;
		try {
			raw = JSON.parse(request.rawBody);
		} catch {
			return {
				success: false,
				error: 'Invalid Certn webhook JSON',
				statusCode: 400,
			};
		}
		const payload = event.safeParse(maskOutput(raw, ctx.key));
		if (!payload.success) {
			return {
				success: false,
				error: 'Invalid Certn event payload',
				statusCode: 400,
			};
		}
		return { success: true, data: payload.data };
	},
};

export const certnWebhooks = { events: { receive } };
export const certnWebhookSchemas = {
	'events.receive': {
		payload: event,
		description:
			'Receive HMAC-signed case, check and report events from Certn.',
	},
};
