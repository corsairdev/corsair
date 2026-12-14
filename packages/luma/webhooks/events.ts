import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { LumaContext } from '../index';

const uuid = z.uuid();
const envelope = z.object({
	type: z.string(),
	actor: z.object({ type: z.enum(['api_key', 'app', 'user', 'system']) }),
	data: z.record(z.string(), z.unknown()),
});
const summary = z.object({
	id: z.string().optional(),
	calendar_id: z.string().optional(),
	approval_status: z.string().optional(),
	start_at: z.string().optional(),
	end_at: z.string().optional(),
	event: z.object({ id: z.string(), calendar_id: z.string() }).optional(),
	event_ticket: z.object({ id: z.string() }).optional(),
	submitted_to_calendar: z.object({ id: z.string() }).optional(),
});
const config = z.object({
	route: uuid,
	secret: z.string().startsWith('whsec_').min(7),
});

export function decodeJson(source: unknown): unknown {
	if (typeof source !== 'string') return source;
	try {
		return JSON.parse(source);
	} catch {
		return undefined;
	}
}
function header(headers: RawWebhookRequest['headers'], name: string) {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}
function routingValue(request: Pick<RawWebhookRequest, 'query'>) {
	const checked = uuid.safeParse(request.query?.luma_route);
	return checked.success ? checked.data : undefined;
}

export function matchLuma(request: RawWebhookRequest) {
	const value = header(request.headers, 'webhook-signature');
	return Boolean(
		value?.startsWith('t=') &&
			header(request.headers, 'webhook-timestamp') &&
			routingValue(request),
	);
}
export function matchLumaTenant(request: RawWebhookRequest) {
	const externalId = routingValue(request);
	return externalId ? { linkType: 'webhook_route', externalId } : null;
}

export function verifyLuma(
	request: WebhookRequest,
	secret: string,
	now = Date.now(),
) {
	const signature = header(request.headers, 'webhook-signature');
	const timestamp = header(request.headers, 'webhook-timestamp');
	if (
		!signature ||
		signature.length > 2048 ||
		!timestamp ||
		!/^\d{1,12}$/.test(timestamp) ||
		!request.rawBody ||
		!secret.startsWith('whsec_') ||
		Math.abs(now / 1000 - Number(timestamp)) > 300
	)
		return false;
	const parts = signature.split(',').map((part) => part.trim());
	const times = parts.filter((value) => value.startsWith('t='));
	if (times.length !== 1 || times[0] !== `t=${timestamp}`) return false;
	const expected = createHmac('sha256', secret)
		.update(`${timestamp}.`)
		.update(request.rawBody)
		.digest();
	return parts
		.filter((value) => /^v1=[a-f0-9]{64}$/i.test(value))
		.some((value) =>
			timingSafeEqual(expected, Buffer.from(value.slice(3), 'hex')),
		);
}

function event<T extends string>(topic: T) {
	const schema = z.object({
		type: z.literal(topic),
		actor: envelope.shape.actor,
		data: summary,
	});
	const webhook: CorsairWebhook<
		LumaContext,
		unknown,
		z.output<typeof schema>
	> = {
		match: (request) => {
			const parsed = envelope.safeParse(decodeJson(request.body));
			return parsed.success && parsed.data.type === topic;
		},
		handler: async (ctx, request) => {
			const parsed = schema.safeParse(
				request.hubVerified ? request.payload : decodeJson(request.rawBody),
			);
			if (!parsed.success)
				return { success: false, statusCode: 400, error: 'Invalid Luma event' };
			if (!request.hubVerified) {
				const stored = config.safeParse(decodeJson(ctx.key));
				if (
					!stored.success ||
					routingValue(request) !== stored.data.route ||
					!verifyLuma(request, stored.data.secret)
				)
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Luma signature or webhook route',
					};
			}
			return { success: true, data: parsed.data };
		},
	};
	return { schema, webhook };
}

const created = event('event.created');
const updated = event('event.updated');
const canceled = event('event.canceled');
const registered = event('guest.registered');
const guestUpdated = event('guest.updated');
const refunded = event('guest.refunded');
const ticketRegistered = event('ticket.registered');
const subscribed = event('calendar.person.subscribed');
const unsubscribed = event('calendar.person.unsubscribed');
const added = event('calendar.event.added');
const submitted = event('calendar.event.submitted');

export const webhooks = {
	events: {
		created: created.webhook,
		updated: updated.webhook,
		canceled: canceled.webhook,
	},
	guests: {
		registered: registered.webhook,
		updated: guestUpdated.webhook,
		refunded: refunded.webhook,
	},
	tickets: { registered: ticketRegistered.webhook },
	audience: {
		subscribed: subscribed.webhook,
		unsubscribed: unsubscribed.webhook,
	},
	calendarEvents: { added: added.webhook, submitted: submitted.webhook },
};
export const webhookSchemas = {
	'events.created': created.schema,
	'events.updated': updated.schema,
	'events.canceled': canceled.schema,
	'guests.registered': registered.schema,
	'guests.updated': guestUpdated.schema,
	'guests.refunded': refunded.schema,
	'tickets.registered': ticketRegistered.schema,
	'audience.subscribed': subscribed.schema,
	'audience.unsubscribed': unsubscribed.schema,
	'calendarEvents.added': added.schema,
	'calendarEvents.submitted': submitted.schema,
};
