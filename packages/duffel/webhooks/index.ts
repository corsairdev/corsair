// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { DuffelContext, DuffelPluginOptions } from '../index';
export const events = {
	'air.airline_credit.created': 'events.airAirlineCreditCreated',
	'air.airline_credit.spent': 'events.airAirlineCreditSpent',
	'air.airline_credit.invalidated': 'events.airAirlineCreditInvalidated',
	'air.payment.failed': 'events.airPaymentFailed',
	'air.payment.succeeded': 'events.airPaymentSucceeded',
	'air.payment.cancelled': 'events.airPaymentCancelled',
	'air.payment.pending': 'events.airPaymentPending',
	'order.airline_initiated_change_detected':
		'events.orderAirlineInitiatedChangeDetected',
	'order.created': 'events.orderCreated',
	'order.creation_failed': 'events.orderCreationFailed',
	'air.order.changed': 'events.airOrderChanged',
	'order_cancellation.created': 'events.orderCancellationCreated',
	'order_cancellation.confirmed': 'events.orderCancellationConfirmed',
	'cars.booking.created': 'events.carsBookingCreated',
	'cars.booking.cancelled': 'events.carsBookingCancelled',
	'cars.booking_creation_failed': 'events.carsBookingCreationFailed',
	'stays.booking_creation_failed': 'events.staysBookingCreationFailed',
	'stays.booking.created': 'events.staysBookingCreated',
	'stays.booking.cancelled': 'events.staysBookingCancelled',
	'assistant.conversation.updated': 'events.assistantConversationUpdated',
	'ping.triggered': 'events.pingTriggered',
} as const;
type Event = keyof typeof events;
const eventSchema = z.object({
	event_type: z.enum(Object.keys(events) as Event[]),
	idempotencyKey: z.string().optional().catch(undefined),
	quoteId: z.string().optional().catch(undefined),
	offerId: z.string().optional().catch(undefined),
	eventId: z
		.string()
		.regex(/^[A-Za-z0-9_-]{1,150}$/)
		.optional()
		.catch(undefined),
	objectId: z
		.string()
		.regex(/^[A-Za-z0-9_-]{1,150}$/)
		.optional()
		.catch(undefined),
});
function parse(body: unknown) {
	try {
		const x = typeof body === 'string' ? JSON.parse(body) : body;
		return eventSchema.safeParse({
			event_type: x?.type,
			idempotencyKey: x?.idempotency_key,
			offerId: x?.data?.object?.offer_id ?? x?.data?.offer_id,
			quoteId: x?.data?.object?.quote_id ?? x?.data?.quote_id,
			eventId: x?.id,
			objectId: x?.data?.object?.id,
		}).data;
	} catch {
		return undefined;
	}
}
function header(headers: RawWebhookRequest['headers'], key: string) {
	const matches = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === key,
	);
	const val = matches[0]?.[1];
	return matches.length === 1 && typeof val === 'string' ? val : undefined;
}
export function match(request: RawWebhookRequest) {
	return Boolean(
		header(request.headers, 'x-duffel-signature') && parse(request.body),
	);
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { rawBody, headers } = request;
	const sig = header(headers, 'x-duffel-signature');
	if (!secret?.trim() || !rawBody || !sig || !parse(rawBody)) return false;
	const m = /^t=(\d{10}),v1=([a-f0-9]{64})$/.exec(sig);
	if (!m?.[2] || Math.abs(Date.now() / 1000 - Number(m[1])) > 300) return false;
	return timingSafeEqual(
		createHmac('sha256', secret)
			.update(m[1] + '.' + rawBody)
			.digest(),
		Buffer.from(m[2], 'hex'),
	);
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const payload = parse(req.rawBody);
		return payload ? events[payload.event_type] : null;
	},
};
const transformed = new WeakMap<object, z.output<typeof eventSchema>>();
function receive(
	event: Event,
): CorsairWebhook<DuffelContext, unknown, z.output<typeof eventSchema>> {
	return {
		match: (request) => parse(request.body)?.event_type === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Duffel signature',
				};
			const data =
				transformed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (!data || data.event_type !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Duffel event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	events: {
		airAirlineCreditCreated: receive('air.airline_credit.created'),
		airAirlineCreditSpent: receive('air.airline_credit.spent'),
		airAirlineCreditInvalidated: receive('air.airline_credit.invalidated'),
		airPaymentFailed: receive('air.payment.failed'),
		airPaymentSucceeded: receive('air.payment.succeeded'),
		airPaymentCancelled: receive('air.payment.cancelled'),
		airPaymentPending: receive('air.payment.pending'),
		orderAirlineInitiatedChangeDetected: receive(
			'order.airline_initiated_change_detected',
		),
		orderCreated: receive('order.created'),
		orderCreationFailed: receive('order.creation_failed'),
		airOrderChanged: receive('air.order.changed'),
		orderCancellationCreated: receive('order_cancellation.created'),
		orderCancellationConfirmed: receive('order_cancellation.confirmed'),
		carsBookingCreated: receive('cars.booking.created'),
		carsBookingCancelled: receive('cars.booking.cancelled'),
		carsBookingCreationFailed: receive('cars.booking_creation_failed'),
		staysBookingCreationFailed: receive('stays.booking_creation_failed'),
		staysBookingCreated: receive('stays.booking.created'),
		staysBookingCancelled: receive('stays.booking.cancelled'),
		assistantConversationUpdated: receive('assistant.conversation.updated'),
		pingTriggered: receive('ping.triggered'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: z.looseObject({
				type: z.literal(event),
				id: z.string().optional(),
				idempotency_key: z.string().optional(),
				data: z.looseObject({}),
			}),
			response: eventSchema,
			description: 'Duffel ' + event + ' notification.',
		},
	]),
);
// Core runs before hooks ahead of the handler. Do not let a forged delivery
// invoke user code or skip the handler's rejection.
type Hooks = DuffelPluginOptions['webhookHooks'];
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
							async before(ctx: DuffelContext, request: WebhookRequest) {
								if (request.hubVerified === true || verify(request, ctx.key)) {
									const payload = parse(request.rawBody ?? request.payload);
									if (
										payload &&
										events[payload.event_type] === group + '.' + action
									) {
										const next = await before(ctx, {
											headers: request.headers,
											query: request.query,
											payload,
										});
										const args = { ...request };
										const safe = eventSchema.parse(next.args.payload);
										if (safe.event_type !== payload.event_type)
											throw new Error('Webhook type changed');
										transformed.set(args, safe);
										return { ...next, args };
									}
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
