import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { TicketTailorContext, TicketTailorPluginOptions } from '../index';

const events = {
	'ORDER_V2.CREATED': 'orders.created',
	'ORDER_V2.UPDATED': 'orders.updated',
	'ISSUED_TICKET.CREATED': 'issuedTickets.created',
	'ISSUED_TICKET.UPDATED': 'issuedTickets.updated',
	'ISSUED_MEMBERSHIP.CREATED': 'issuedMemberships.created',
	'ISSUED_MEMBERSHIP.UPDATED': 'issuedMemberships.updated',
	'EVENT.CREATED': 'events.created',
	'EVENT.UPDATED': 'events.updated',
	'EVENT.DELETED': 'events.deleted',
	'WAITLIST_SIGNUP.CREATED': 'waitlistSignups.created',
	'BASKET.EXPIRED': 'baskets.expired',
} as const;
type Event = keyof typeof events;

// Both the resource URL and the payload can contain buyer details. Keep
// only an opaque reference to the resource and the delivery metadata.
const reference = z.string().regex(/^[a-zA-Z0-9_-]{1,160}$/);
const eventSchema = z.object({
	id: reference,
	event: z.enum(Object.keys(events) as Event[]),
	created_at: z
		.string()
		.regex(
			/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d\d:\d\d)?$/,
		),
	payload: z.object({ id: reference }),
});

// Webhook bodies are untrusted until the event parser has checked their shape.
function parse(body: unknown) {
	try {
		const parsed = eventSchema.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		return parsed.success ? parsed.data : undefined;
	} catch {
		return undefined;
	}
}

function signature(headers: RawWebhookRequest['headers']) {
	const matches = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === 'tickettailor-webhook-signature',
	);
	const value = matches[0]?.[1];
	return matches.length === 1 && typeof value === 'string' ? value : undefined;
}

export function match(request: RawWebhookRequest) {
	return Boolean(signature(request.headers));
}

// Ticket Tailor signs the timestamp followed by the exact body, without
// a separator. Its examples identify the two fields by position.
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const header = signature(request.headers);
	const { rawBody } = request;
	if (!secret?.trim() || !rawBody || !header || header.length > 256)
		return false;
	const parts = /^[\w-]+=(\d{10}),\s*[\w-]+=([a-fA-F0-9]{64})$/.exec(header);
	const timestamp = parts?.[1];
	const digest = parts?.[2];
	if (
		!timestamp ||
		!digest ||
		Math.abs(Math.floor(Date.now() / 1000) - Number(timestamp)) > 300
	)
		return false;
	const sent = Buffer.from(digest, 'hex');
	return secret.split(/[,\r\n]+/).some((value) => {
		const key = value.trim();
		if (!key) return false;
		const expected = createHmac('sha256', key)
			.update(timestamp)
			.update(rawBody)
			.digest();
		return timingSafeEqual(expected, sent);
	});
}

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const notification = parse(request.rawBody);
		return notification ? events[notification.event] : null;
	},
};

function receive(
	event: Event,
	// Webhook bodies are untrusted until the event parser has checked their shape.
): CorsairWebhook<TicketTailorContext, unknown, z.output<typeof eventSchema>> {
	return {
		// Hub retries omit signature headers. The plugin-level matcher checks
		// the header for discovery and the handler authenticates direct deliveries.
		match: (request) => parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Ticket Tailor signature',
				};
			const data = parse(request.rawBody ?? request.payload);
			if (!data || data.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Ticket Tailor event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	orders: {
		created: receive('ORDER_V2.CREATED'),
		updated: receive('ORDER_V2.UPDATED'),
	},
	issuedTickets: {
		created: receive('ISSUED_TICKET.CREATED'),
		updated: receive('ISSUED_TICKET.UPDATED'),
	},
	issuedMemberships: {
		created: receive('ISSUED_MEMBERSHIP.CREATED'),
		updated: receive('ISSUED_MEMBERSHIP.UPDATED'),
	},
	events: {
		created: receive('EVENT.CREATED'),
		updated: receive('EVENT.UPDATED'),
		deleted: receive('EVENT.DELETED'),
	},
	waitlistSignups: { created: receive('WAITLIST_SIGNUP.CREATED') },
	baskets: { expired: receive('BASKET.EXPIRED') },
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: eventSchema.extend({ event: z.literal(event) }),
			response: eventSchema.extend({ event: z.literal(event) }),
			description:
				'Ticket Tailor ' + event + ' delivery with the affected resource ID.',
		},
	]),
);

// Core runs before hooks ahead of the handler. Do not let a forged delivery
// invoke user code or skip the handler's rejection.
type Hooks = TicketTailorPluginOptions['webhookHooks'];
export function protectHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => {
					const before = hook?.before;
					if (!before) return [action, hook];
					return [
						action,
						{
							...hook,
							before(ctx: TicketTailorContext, request: WebhookRequest) {
								if (request.hubVerified === true || verify(request, ctx.key)) {
									const payload = parse(request.rawBody ?? request.payload);
									if (payload && events[payload.event] === group + '.' + action)
										return before(ctx, { ...request, payload });
								}
								return { ctx, args: request, continue: true };
							},
						},
					];
				}),
			),
		]),
	) as Hooks;
}
