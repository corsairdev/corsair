import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { IlertContext } from './index';

const id = z.string().regex(/^[a-zA-Z0-9_-]{1,128}$/);
const payload = z.object({
	corsairAccount: id,
	eventId: z.uuid(),
	eventType: z.enum([
		'alert-created',
		'alert-acknowledged',
		'alert-assigned',
		'alert-auto-escalated',
		'alert-escalation-ended',
		'alert-raised',
		'alert-not-resolved',
		'alert-resolved',
		'alert-auto-resolved',
		'alert-responder-added',
		'alert-responder-removed',
		'alert-channel-attached',
		'alert-channel-detached',
		'op-incident-opened',
		'op-incident-updated',
		'op-incident-status-changed',
		'op-incident-resolved',
		'op-incident-not-resolved',
		'op-incident-deleted',
		'op-incident-comment-added',
		'op-incident-responder-added',
		'op-incident-responder-removed',
		'op-incident-responder-updated',
		'op-incident-channel-attached',
		'op-incident-channel-detached',
		'op-incident-postmortem-linked',
	]),
	timestamp: z.iso.datetime({ offset: true }),
	id: z.union([
		z.string().regex(/^[1-9][0-9]{0,18}$/),
		z.number().int().positive(),
	]),
});
function header(headers: RawWebhookRequest['headers'], name: string) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof value === 'string' ? value : undefined;
}
// Adapters may supply raw text or unvalidated JSON. Check the shape before dispatch.
function decode(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

export function matchTenant({ body }: RawWebhookRequest) {
	const event = payload.safeParse(decode(body));
	return event.success
		? { linkType: 'webhook_id', externalId: event.data.corsairAccount }
		: null;
}
function authorized(headers: RawWebhookRequest['headers'], secret: string) {
	const token = header(headers, 'x-ilert-token');
	if (!secret || !token || token.includes(',') || !/^[!-~]+$/.test(token))
		return false;
	const expected = Buffer.from(secret);
	const actual = Buffer.from(token);
	return actual.length === expected.length && timingSafeEqual(expected, actual);
}
const received: CorsairWebhook<
	IlertContext,
	unknown,
	z.infer<typeof payload>
> = {
	match: (request) => !!matchTenant(request),
	handler: async (ctx, request) => {
		if (request.hubVerified !== true && !authorized(request.headers, ctx.key))
			return { success: false, statusCode: 401 };
		const event = payload.safeParse(decode(request.rawBody ?? request.payload));
		if (!event.success) return { success: false, statusCode: 400 };
		if (event.data.corsairAccount !== (await ctx.keys?.get_webhook_id?.()))
			return { success: false, statusCode: 401 };
		return { success: true, statusCode: 200, data: event.data };
	},
};
export const webhooks = { events: { received } };
export const webhookSchemas = {
	'events.received': {
		payload,
		description: 'Receive ilert alert and incident actions.',
	},
};
