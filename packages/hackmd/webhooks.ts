import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { HackmdContext } from './index';

const id = z.string().regex(/^[a-zA-Z0-9_-]{1,128}$/);
const envelope = z.object({
	eventId: z.uuid(),
	createdAt: z.iso.datetime({ offset: true }),
	apiVersion: z.literal('1.0.0'),
});
const payload = z.discriminatedUnion('eventType', [
	envelope.extend({
		eventType: z.enum([
			'note.created',
			'note.updated',
			'note.moved',
			'note.deleted',
			'note.published',
			'note.unpublished',
		]),
		data: z.object({ noteId: id }),
	}),
	envelope.extend({
		eventType: z.enum([
			'folder.created',
			'folder.updated',
			'folder.moved',
			'folder.deleted',
		]),
		data: z.object({ folderId: id }),
	}),
	envelope.extend({
		eventType: z.literal('ping'),
		data: z.object({ hookId: id }),
	}),
]);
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
export function matchTenant({ headers }: RawWebhookRequest) {
	const hook = id.safeParse(header(headers, 'x-hackmd-hook-id'));
	return hook.success
		? { linkType: 'webhook_id', externalId: hook.data }
		: null;
}
function verified(
	request: WebhookRequest,
	key: string,
	event: z.infer<typeof payload>,
) {
	const { rawBody, headers } = request;
	const signature = header(headers, 'x-hackmd-signature');
	const timestamp = header(headers, 'x-hackmd-timestamp');
	if (
		!key?.trim() ||
		!rawBody ||
		!signature ||
		!/^sha256=[a-f0-9]{64}$/i.test(signature) ||
		!timestamp ||
		!/^\d{10}(?:\d{3})?$/.test(timestamp) ||
		header(headers, 'x-hackmd-event') !== event.eventType
	)
		return false;
	// Only the body is signed. Bound its creation time independently of the delivery header.
	const now = Date.now();
	const sent = Number(timestamp) * (timestamp.length === 10 ? 1000 : 1);
	if (
		Math.abs(now - sent) > 300000 ||
		Math.abs(now - Date.parse(event.createdAt)) > 300000
	)
		return false;
	return timingSafeEqual(
		createHmac('sha256', key).update(rawBody).digest(),
		Buffer.from(signature.slice(7), 'hex'),
	);
}
const received: CorsairWebhook<
	HackmdContext,
	unknown,
	z.infer<typeof payload>
> = {
	match: (request) =>
		!!matchTenant(request) && payload.safeParse(decode(request.body)).success,
	handler: async (ctx, request) => {
		// Dispatch exclusively from the bytes covered by the MAC.
		const event = payload.safeParse(decode(request.rawBody ?? request.payload));
		if (!event.success) return { success: false, statusCode: 400 };
		const hook = matchTenant({ ...request, body: request.payload })?.externalId;
		if (
			!hook ||
			hook !== (await ctx.keys?.get_webhook_id?.()) ||
			(event.data.eventType === 'ping' && event.data.data.hookId !== hook) ||
			(request.hubVerified !== true && !verified(request, ctx.key, event.data))
		)
			return { success: false, statusCode: 401 };
		return { success: true, statusCode: 200, data: event.data };
	},
};
export const webhooks = { events: { received } };
export const webhookSchemas = {
	'events.received': {
		payload,
		description: 'Receive HackMD note, folder and ping events.',
	},
};
