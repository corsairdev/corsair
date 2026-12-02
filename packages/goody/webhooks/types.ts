import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhookMatcher,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { getHeader, logEventFromContext } from 'corsair/core';
import { z } from 'zod';
import {
	OrderBatchSendMethodSchema,
	OrderBatchSendStatusSchema,
	OrderStatusSchema,
	SenderSchema,
} from '../endpoints/schemas/common';
import {
	CartSchema,
	OrderAmountsSchema,
	OrderBatchRecipientSchema,
	OrderEventTimesSchema,
	OrderOriginalAmountsSchema,
	OrderSchema,
	ShipmentSchema,
} from '../endpoints/schemas/orders';
import type { GoodyContext } from '../index';

const SVIX_TIMESTAMP_TOLERANCE_SECONDS = 5 * 60;

export const GOODY_ORDER_BATCH_CREATED_EVENT_TYPES = [
	'order_batch.created',
	'gift_batch.created',
] as const;

export const GOODY_ORDER_BATCH_COMPLETED_EVENT_TYPES = [
	'order_batch.completed',
	'gift_batch.completed',
] as const;

export const GOODY_WEBHOOK_EVENT_TYPES = [
	...GOODY_ORDER_BATCH_CREATED_EVENT_TYPES,
	...GOODY_ORDER_BATCH_COMPLETED_EVENT_TYPES,
	'order.created',
	'order.gift_opened',
	'order.gift_accepted',
	'order.thank_you_note_added',
	'order.shipped',
	'order.delivered',
	'order.canceled',
	'order.refunded',
] as const;

export type GoodyEventName = (typeof GOODY_WEBHOOK_EVENT_TYPES)[number];

const OrderWebhookPreviewSchema = z
	.looseObject({
		id: z.string(),
		recipient_first_name: z.string(),
		recipient_last_name: z.string().nullable().optional(),
		recipient_email: z.string().nullable().optional(),
		status: OrderStatusSchema,
		individual_gift_link: z.string().optional(),
		individual_gift_link_shared: z.string().optional(),
		cart: CartSchema,
		shipments: z.array(ShipmentSchema),
		workspace_id: z.string().nullable().optional(),
		workspace_name: z.string().nullable().optional(),
		expires_at: z.string().nullable().optional(),
		card_id: z.string().nullable().optional(),
		payment_method_id: z.string().nullable().optional(),
		message: z.string().nullable().optional(),
		thank_you_note: z.string().nullable().optional(),
		view_count_recipient: z.number().int().optional(),
		is_swapped: z.boolean().optional(),
		order_batch_id: z.string().optional(),
		gift_batch_id: z.string().optional(),
		amounts: OrderAmountsSchema,
		event_times: OrderEventTimesSchema.nullable().optional(),
		original_cart: CartSchema.nullable().optional(),
		original_amounts: OrderOriginalAmountsSchema.nullable().optional(),
		sender: SenderSchema,
		payment_link: z.string().nullable().optional(),
		reference_id: z.string(),
		funding_source: z.string().nullable().optional(),
	})
	.refine(
		(order) =>
			Boolean(order.individual_gift_link || order.individual_gift_link_shared),
		{
			message:
				'Order preview must include individual_gift_link or individual_gift_link_shared',
		},
	);

export const OrderBatchWebhookDataSchema = z
	.looseObject({
		id: z.string(),
		send_status: OrderBatchSendStatusSchema,
		from_name: z.string(),
		message: z.string().nullable().optional(),
		orders_count: z.number().int().optional(),
		gifts_count: z.number().int().optional(),
		orders_preview: z.array(OrderWebhookPreviewSchema).optional(),
		gifts_preview: z.array(OrderWebhookPreviewSchema).optional(),
		recipients_count: z.number().int(),
		recipients_preview: z.array(OrderBatchRecipientSchema),
		cart: CartSchema,
		is_scheduled_send: z.boolean().optional(),
		scheduled_send_on: z.string().nullable().optional(),
		expires_at: z.string().nullable().optional(),
		send_method: OrderBatchSendMethodSchema.nullable().optional(),
		batch_name: z.string().nullable().optional(),
		card_id: z.string().nullable().optional(),
		payment_method_id: z.string().nullable().optional(),
		sender: SenderSchema,
		workspace_id: z.string().nullable().optional(),
		workspace_name: z.string().nullable().optional(),
		reference_id: z.string(),
		customer_reference_id: z.string().nullable().optional(),
		funding_source: z.string().nullable().optional(),
	})
	.refine(
		(batch) =>
			(batch.orders_count !== undefined || batch.gifts_count !== undefined) &&
			(batch.orders_preview !== undefined || batch.gifts_preview !== undefined),
		{
			message:
				'Order batch webhook data must include orders_count/orders_preview',
		},
	);

function createGoodyWebhookEventSchema<
	TEventTypes extends readonly [string, ...string[]],
	TDataSchema extends z.ZodType,
>(eventTypes: TEventTypes, dataSchema: TDataSchema) {
	return z
		.looseObject({
			event_type: z.enum(eventTypes),
			id: z.string().optional(),
			event_id: z.string().optional(),
			data: dataSchema,
		})
		.refine((event) => Boolean(event.id || event.event_id), {
			message: 'Webhook event must include id or event_id',
		});
}

export const OrderBatchCreatedEventSchema = createGoodyWebhookEventSchema(
	GOODY_ORDER_BATCH_CREATED_EVENT_TYPES,
	OrderBatchWebhookDataSchema,
);
export type OrderBatchCreatedEvent = z.infer<
	typeof OrderBatchCreatedEventSchema
>;

export const OrderBatchCompletedEventSchema = createGoodyWebhookEventSchema(
	GOODY_ORDER_BATCH_COMPLETED_EVENT_TYPES,
	OrderBatchWebhookDataSchema,
);
export type OrderBatchCompletedEvent = z.infer<
	typeof OrderBatchCompletedEventSchema
>;

export const OrderCreatedEventSchema = createGoodyWebhookEventSchema(
	['order.created'],
	OrderSchema,
);
export type OrderCreatedEvent = z.infer<typeof OrderCreatedEventSchema>;

export const OrderGiftOpenedEventSchema = createGoodyWebhookEventSchema(
	['order.gift_opened'],
	OrderSchema,
);
export type OrderGiftOpenedEvent = z.infer<typeof OrderGiftOpenedEventSchema>;

export const OrderGiftAcceptedEventSchema = createGoodyWebhookEventSchema(
	['order.gift_accepted'],
	OrderSchema,
);
export type OrderGiftAcceptedEvent = z.infer<
	typeof OrderGiftAcceptedEventSchema
>;

export const OrderThankYouNoteAddedEventSchema = createGoodyWebhookEventSchema(
	['order.thank_you_note_added'],
	OrderSchema,
);
export type OrderThankYouNoteAddedEvent = z.infer<
	typeof OrderThankYouNoteAddedEventSchema
>;

export const OrderShippedEventSchema = createGoodyWebhookEventSchema(
	['order.shipped'],
	OrderSchema,
);
export type OrderShippedEvent = z.infer<typeof OrderShippedEventSchema>;

export const OrderDeliveredEventSchema = createGoodyWebhookEventSchema(
	['order.delivered'],
	OrderSchema,
);
export type OrderDeliveredEvent = z.infer<typeof OrderDeliveredEventSchema>;

export const OrderCanceledEventSchema = createGoodyWebhookEventSchema(
	['order.canceled'],
	OrderSchema,
);
export type OrderCanceledEvent = z.infer<typeof OrderCanceledEventSchema>;

export const OrderRefundedEventSchema = createGoodyWebhookEventSchema(
	['order.refunded'],
	OrderSchema,
);
export type OrderRefundedEvent = z.infer<typeof OrderRefundedEventSchema>;

export const GoodyWebhookPayloadSchema = z
	.looseObject({
		event_type: z.enum(GOODY_WEBHOOK_EVENT_TYPES),
		id: z.string().optional(),
		event_id: z.string().optional(),
		data: z.looseObject({ id: z.string() }),
	})
	.refine((event) => Boolean(event.id || event.event_id), {
		message: 'Webhook event must include id or event_id',
	});

export type GoodyWebhookPayload = z.infer<typeof GoodyWebhookPayloadSchema>;

export type GoodyWebhookOutputs = {
	orderBatchesCreated: OrderBatchCreatedEvent;
	orderBatchesCompleted: OrderBatchCompletedEvent;
	ordersCreated: OrderCreatedEvent;
	ordersGiftOpened: OrderGiftOpenedEvent;
	ordersGiftAccepted: OrderGiftAcceptedEvent;
	ordersThankYouNoteAdded: OrderThankYouNoteAddedEvent;
	ordersShipped: OrderShippedEvent;
	ordersDelivered: OrderDeliveredEvent;
	ordersCanceled: OrderCanceledEvent;
	ordersRefunded: OrderRefundedEvent;
};

export function parseWebhookBody(
	body: unknown,
): Record<string, unknown> | null {
	let parsed: unknown = body;
	if (typeof body === 'string') {
		try {
			parsed = JSON.parse(body);
		} catch {
			return null;
		}
	}
	if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
		return null;
	}
	return parsed as Record<string, unknown>;
}

/**
 * Verifies a Goody webhook request signed by Svix (`svix-id`, `svix-timestamp`,
 * `svix-signature`). Rejects missing headers, malformed/stale timestamps beyond
 * a 5-minute replay window, and invalid HMAC-SHA256 signatures.
 */
export function verifyGoodyWebhookSignature(
	request: WebhookRequest<unknown>,
	webhookSecret?: string,
): { valid: boolean; error?: string } {
	if (!webhookSecret || !webhookSecret.trim()) {
		return { valid: false, error: 'Missing webhook secret' };
	}

	const rawBody = request.rawBody;
	if (typeof rawBody !== 'string' || rawBody.length === 0) {
		return {
			valid: false,
			error: 'Missing raw body for signature verification',
		};
	}

	const id = getHeader(request.headers, 'svix-id');
	const timestamp = getHeader(request.headers, 'svix-timestamp');
	const signatureHeader = getHeader(request.headers, 'svix-signature');

	if (!id || !timestamp || !signatureHeader) {
		return {
			valid: false,
			error: 'Missing svix-id, svix-timestamp, or svix-signature header',
		};
	}

	if (!/^\d+$/.test(timestamp)) {
		return { valid: false, error: 'Invalid svix-timestamp header' };
	}

	const timestampSeconds = Number.parseInt(timestamp, 10);
	if (!Number.isSafeInteger(timestampSeconds)) {
		return { valid: false, error: 'Invalid svix-timestamp header' };
	}

	const nowSeconds = Math.floor(Date.now() / 1000);
	if (
		Math.abs(nowSeconds - timestampSeconds) > SVIX_TIMESTAMP_TOLERANCE_SECONDS
	) {
		return { valid: false, error: 'Webhook timestamp outside tolerance' };
	}

	const secretMaterial = webhookSecret.startsWith('whsec_')
		? webhookSecret.slice('whsec_'.length)
		: webhookSecret;
	if (!secretMaterial || !/^[A-Za-z0-9+/]*={0,2}$/.test(secretMaterial)) {
		return { valid: false, error: 'Invalid webhook secret encoding' };
	}

	const signingKey = Buffer.from(secretMaterial, 'base64');
	if (signingKey.length === 0) {
		return { valid: false, error: 'Invalid webhook secret encoding' };
	}

	const signedContent = `${id}.${timestamp}.${rawBody}`;
	const expectedDigest = createHmac('sha256', signingKey)
		.update(signedContent)
		.digest();

	const entries = signatureHeader
		.split(/\s+/)
		.map((entry) => entry.trim())
		.filter(Boolean);

	for (const entry of entries) {
		const commaIdx = entry.indexOf(',');
		if (commaIdx === -1) continue;
		const version = entry.slice(0, commaIdx);
		const value = entry.slice(commaIdx + 1);
		if (version !== 'v1' || !value) continue;

		const providedDigest = Buffer.from(value, 'base64');
		if (
			providedDigest.length === expectedDigest.length &&
			timingSafeEqual(providedDigest, expectedDigest)
		) {
			return { valid: true };
		}
	}

	return { valid: false, error: 'Invalid signature' };
}

export function createGoodyEventMatch(
	eventTypes: string | readonly string[],
): CorsairWebhookMatcher {
	const allowed = new Set(
		typeof eventTypes === 'string' ? [eventTypes] : eventTypes,
	);
	return (request: RawWebhookRequest) => {
		const parsedBody = parseWebhookBody(request.body);
		if (!parsedBody) return false;
		const eventType = parsedBody.event_type;
		return typeof eventType === 'string' && allowed.has(eventType);
	};
}

export function createGoodyWebhookHandler<
	TSchema extends z.ZodType<{
		event_type: string;
		id?: string;
		event_id?: string;
	}>,
>(
	operation: string,
	eventTypes: string | readonly string[],
	payloadSchema: TSchema,
) {
	return {
		match: createGoodyEventMatch(eventTypes),
		handler: async (
			ctx: GoodyContext,
			request: WebhookRequest<z.output<TSchema>>,
		) => {
			if (request.hubVerified !== true) {
				const verification = verifyGoodyWebhookSignature(request, ctx.key);
				if (!verification.valid) {
					return {
						success: false,
						statusCode: 401,
						error: verification.error ?? 'Signature verification failed',
					};
				}
			}

			const parsed = payloadSchema.safeParse(request.payload);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid payload for ${operation}`,
				};
			}

			await logEventFromContext(
				ctx,
				operation,
				{
					event_type: parsed.data.event_type,
					id: parsed.data.id ?? parsed.data.event_id ?? '',
				},
				'completed',
			);

			return {
				success: true,
				data: parsed.data,
			};
		},
	};
}
