import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { DemodeskContext } from '../index';
import { cleanVendorOutput } from '../privacy';

const routing = z.string().regex(/^[a-z0-9][a-z0-9_-]{0,127}$/i);
const config = z.object({ token: z.string().min(1), routingId: routing });
const eventEnvelope = z.looseObject({
	meta: z.looseObject({ event: z.looseObject({ action: z.string() }) }),
	data: z.looseObject({
		id: z.string(),
		type: z.string(),
		attributes: z.record(z.string(), z.json()),
	}),
});
const validAction =
	/^(?:demo\.(?:scheduled|rescheduled|handovered|canceled|started|ended|call_note_updated|event_response_updated)|recording\.(?:uploaded|transcription_postprocessed))$/;

export function matchDemodeskTenant(request: Pick<RawWebhookRequest, 'query'>) {
	const result = routing.safeParse(request.query?.routing_id);
	return result.success
		? { linkType: 'webhook_routing_id', externalId: result.data }
		: null;
}

export function matchesDemodesk(request: RawWebhookRequest) {
	const result = eventEnvelope.safeParse(readBodyRecord(request));
	return (
		result.success &&
		validAction.test(result.data.meta.event.action) &&
		Boolean(matchDemodeskTenant(request))
	);
}

export function event<T extends z.ZodType>(action: string, schema: T) {
	const handler: CorsairWebhook<DemodeskContext, unknown, z.output<T>> = {
		match: (request) => {
			const result = eventEnvelope.safeParse(readBodyRecord(request));
			return result.success && result.data.meta.event.action === action;
		},
		handler: async (ctx, request) => {
			if (!request.hubVerified) {
				const auth = config.safeParse(JSON.parse(ctx.key || '{}'));
				const token = Object.entries(request.headers).find(
					([name]) => name.toLowerCase() === 'x-demodesk-webhook-token',
				)?.[1];
				const route = matchDemodeskTenant(request);
				if (
					!auth.success ||
					route?.externalId !== auth.data.routingId ||
					typeof token !== 'string'
				)
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Demodesk webhook token or routing ID.',
					};
				const expected = Buffer.from(auth.data.token);
				const received = Buffer.from(token);
				if (
					expected.length !== received.length ||
					!timingSafeEqual(expected, received)
				)
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Demodesk webhook token.',
					};
			}
			const result = schema.safeParse(
				cleanVendorOutput(request.payload, false, true),
			);
			if (!result.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Demodesk event payload.',
				};
			return { success: true, data: result.data };
		},
	};
	return { handler, schema };
}
