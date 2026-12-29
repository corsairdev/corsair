import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { TidyCalContext, TidyCalPluginOptions } from '../index';

const date = z.iso.datetime({ offset: true });
const envelope = { id: z.string().min(1), created_at: date };
const booking = z.object({
	id: z.int().positive(),
	booking_type_id: z.int().positive(),
	starts_at: date,
	ends_at: date,
	created_at: date,
	cancelled_at: date.nullish(),
	approved_at: date.nullish(),
});
const events = {
	'booking.created': z.object({
		...envelope,
		type: z.literal('booking.created'),
		data: booking,
	}),
	'booking.cancelled': z.object({
		...envelope,
		type: z.literal('booking.cancelled'),
		data: booking.extend({ cancelled_at: date }),
	}),
	'booking.rescheduled': z.object({
		...envelope,
		type: z.literal('booking.rescheduled'),
		data: booking.extend({ previous_starts_at: date }),
	}),
	'booking.approved': z.object({
		...envelope,
		type: z.literal('booking.approved'),
		data: booking.extend({ approved_at: date }),
	}),
};
type EventName = keyof typeof events;
// Only the signed event schema establishes the shape of the untrusted JSON.
function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}
// The router must reject non-object request bodies before type selection.
export function bookingEventName(body: unknown): EventName | undefined {
	const event = parseBody(body);
	if (!event || typeof event !== 'object' || !('type' in event)) return;
	switch (event.type) {
		case 'booking.created':
		case 'booking.cancelled':
		case 'booking.rescheduled':
		case 'booking.approved':
			return event.type;
		default:
			return;
	}
}

function signature(headers: RawWebhookRequest['headers']) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === 'tidycal-signature',
	);
	if (entries.length !== 1) return;
	const value = entries[0]?.[1];
	return Array.isArray(value)
		? value.length === 1
			? value[0]
			: undefined
		: value;
}

export function matchTidyCalWebhook(request: RawWebhookRequest): boolean {
	return (
		!!signature(request.headers) && bookingEventName(request.body) !== undefined
	);
}

// TidyCal signs each delivery, including retries, with a fresh timestamp.
// The whsec_ prefix is part of the HMAC key. https://tidycal.com/developer/docs/
export function verifyTidyCalSignature(
	request: Pick<WebhookRequest, 'rawBody' | 'headers'>,
	secret: string,
): boolean {
	if (!secret || !/^whsec_\S+$/.test(secret) || !request.rawBody) return false;
	const parts = /^t=(\d{1,12}),\s*v1=([a-f0-9]{64})$/.exec(
		signature(request.headers) ?? '',
	);
	const timestamp = parts?.[1];
	const digest = parts?.[2];
	if (
		!timestamp ||
		!digest ||
		Math.abs(Date.now() - Number(timestamp) * 1000) > 300000
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(timestamp + '.')
		.update(request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(digest, 'hex'));
}

// A one-use handoff between the guard and this receiver. Only a fresh,
// internal request can carry verification across an asynchronous caller hook.
const verified = new WeakSet<WebhookRequest>();

function receiver<T extends { type: EventName }>(
	schema: z.ZodType<T>,
	type: T['type'],
) {
	return {
		// Hub identifies the plugin before dispatch and may strip the signature.
		// The handler still authenticates every delivery without Hub verification.
		match: (request: RawWebhookRequest) =>
			bookingEventName(request.body) === type,
		handler: async (
			ctx: Pick<TidyCalContext, 'key'>,
			request: WebhookRequest,
		): Promise<WebhookResponse<T>> => {
			const fromHook = verified.delete(request);
			if (
				!fromHook &&
				request.hubVerified !== true &&
				!verifyTidyCalSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid webhook signature',
				};
			}
			// Only Hub-authenticated deliveries may omit the signed bytes.
			const payload =
				fromHook || request.rawBody === undefined
					? request.payload
					: parseBody(request.rawBody);
			const result = schema.safeParse(payload);
			if (!result.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid webhook payload',
				};
			return { success: true, data: result.data };
		},
	};
}

export const bookingHandlers = {
	created: receiver(events['booking.created'], 'booking.created'),
	cancelled: receiver(events['booking.cancelled'], 'booking.cancelled'),
	rescheduled: receiver(events['booking.rescheduled'], 'booking.rescheduled'),
	approved: receiver(events['booking.approved'], 'booking.approved'),
};
type Payload<K extends EventName> = z.infer<(typeof events)[K]>;
type BookingHook<K extends EventName> = CorsairWebhook<
	TidyCalContext,
	Payload<K>,
	Payload<K>
>;
export const tidycalWebhooks: {
	booking: {
		created: BookingHook<'booking.created'>;
		cancelled: BookingHook<'booking.cancelled'>;
		rescheduled: BookingHook<'booking.rescheduled'>;
		approved: BookingHook<'booking.approved'>;
	};
} = { booking: bookingHandlers };

function metadata<T extends z.ZodType>(payload: T, description: string) {
	return { description, payload, response: payload };
}
export const tidycalWebhookSchemas = {
	'booking.created': metadata(
		events['booking.created'],
		'A booking was confirmed.',
	),
	'booking.cancelled': metadata(
		events['booking.cancelled'],
		'A booking was cancelled.',
	),
	'booking.rescheduled': metadata(
		events['booking.rescheduled'],
		'A booking moved to a new time.',
	),
	'booking.approved': metadata(
		events['booking.approved'],
		'A pending booking was approved.',
	),
};

type DeliveryResult<T> = BeforeHookResult<TidyCalContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<TidyCalContext, T, T>,
	hooks?: {
		before?: (
			ctx: TidyCalContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: TidyCalContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: TidyCalContext, args: WebhookRequest<T>) {
			// Core invokes before first. These receivers only authenticate and parse.
			// On failure, let the normal handler return its original 401 or 400.
			const result = await receiver.handler(ctx, args);
			if (!result.success || result.data === undefined) return { ctx, args };
			const signingKey = ctx.key;
			const next = await before(
				{ ...ctx },
				{
					...args,
					headers: structuredClone(args.headers),
					payload: result.data,
				},
			);
			if (next.continue === false) return next;
			// Hooks can change the payload. Keep the original signed bytes, headers and Hub provenance.
			const request = { ...args, payload: next.args.payload };
			// Hub authentication does not depend on the provider signing key.
			if (args.hubVerified === true || next.ctx.key === signingKey)
				verified.add(request);
			return { ...next, args: request };
		},
	};
}

export function authenticatedHooks(
	hooks: TidyCalPluginOptions['webhookHooks'],
): TidyCalPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		booking: {
			created: guard(tidycalWebhooks.booking.created, hooks.booking?.created),
			cancelled: guard(
				tidycalWebhooks.booking.cancelled,
				hooks.booking?.cancelled,
			),
			rescheduled: guard(
				tidycalWebhooks.booking.rescheduled,
				hooks.booking?.rescheduled,
			),
			approved: guard(
				tidycalWebhooks.booking.approved,
				hooks.booking?.approved,
			),
		},
	};
}
