import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import type { z } from 'zod';
import { getBtcpayDefinitionSchema } from '../endpoints/openapi-schema';
import type { BtcpayContext, InternalBtcpayPlugin } from '../index';

/**
 * BTCPay Server's webhook events (Greenfield API `x-webhooks`, BTCPay Server
 * 2.4): the Corsair path, the payload schema and what fires it.
 */
export const BTCPAY_WEBHOOK_EVENTS = {
	InvoiceCreated: {
		path: ['invoices', 'created'],
		schema: 'WebhookInvoiceEvent',
		description: 'A new invoice has been created.',
	},
	InvoiceReceivedPayment: {
		path: ['invoices', 'receivedPayment'],
		schema: 'WebhookInvoiceReceivedPaymentEvent',
		description: 'An invoice received a payment.',
	},
	InvoicePaymentSettled: {
		path: ['invoices', 'paymentSettled'],
		schema: 'WebhookInvoicePaymentSettledEvent',
		description: 'A payment relating to an invoice has settled.',
	},
	InvoiceProcessing: {
		path: ['invoices', 'processing'],
		schema: 'WebhookInvoiceProcessingEvent',
		description:
			"An invoice is fully paid but doesn't have the required number of blockchain confirmations yet, according to the store's settings.",
	},
	InvoiceExpired: {
		path: ['invoices', 'expired'],
		schema: 'WebhookInvoiceExpiredEvent',
		description: 'An invoice expired.',
	},
	InvoiceSettled: {
		path: ['invoices', 'settled'],
		schema: 'WebhookInvoiceSettledEvent',
		description:
			"An invoice is settled: the merchant can proceed with the order's delivery. If paid on-chain, it has enough confirmations for the store's configuration.",
	},
	InvoiceInvalid: {
		path: ['invoices', 'invalid'],
		schema: 'WebhookInvoiceInvalidEvent',
		description: 'An invoice became invalid.',
	},
	PaymentRequestCreated: {
		path: ['paymentRequests', 'created'],
		schema: 'WebhookPaymentRequestCreatedEvent',
		description: 'A new payment request has been created.',
	},
	PaymentRequestUpdated: {
		path: ['paymentRequests', 'updated'],
		schema: 'WebhookPaymentRequestUpdatedEvent',
		description: 'A payment request has been updated.',
	},
	PaymentRequestArchived: {
		path: ['paymentRequests', 'archived'],
		schema: 'WebhookPaymentRequestArchivedEvent',
		description: 'A payment request has been archived.',
	},
	PaymentRequestStatusChanged: {
		path: ['paymentRequests', 'statusChanged'],
		schema: 'WebhookPaymentRequestStatusChangedEvent',
		description: 'A payment request has had its status changed.',
	},
	PayoutCreated: {
		path: ['payouts', 'created'],
		schema: 'WebhookPayoutCreatedEvent',
		description: 'A payout has been created.',
	},
	PayoutApproved: {
		path: ['payouts', 'approved'],
		schema: 'WebhookPayoutApprovedEvent',
		description: 'A payout has been approved.',
	},
	PayoutUpdated: {
		path: ['payouts', 'updated'],
		schema: 'WebhookPayoutUpdatedEvent',
		description: 'A payout has been updated.',
	},
	SubscriberCreated: {
		path: ['subscribers', 'created'],
		schema: 'WebhookSubscriberEvent',
		description: 'A new subscriber has been created.',
	},
	SubscriberCredited: {
		path: ['subscribers', 'credited'],
		schema: 'WebhookSubscriberCreditedEvent',
		description: 'A subscriber has been credited.',
	},
	SubscriberCharged: {
		path: ['subscribers', 'charged'],
		schema: 'WebhookSubscriberChargedEvent',
		description: 'A subscriber has been charged.',
	},
	SubscriberActivated: {
		path: ['subscribers', 'activated'],
		schema: 'WebhookSubscriberEvent',
		description: 'A subscriber has been activated.',
	},
	SubscriberPhaseChanged: {
		path: ['subscribers', 'phaseChanged'],
		schema: 'WebhookSubscriberPhaseChangedEvent',
		description: "A subscriber's phase has changed.",
	},
	SubscriberDisabled: {
		path: ['subscribers', 'disabled'],
		schema: 'WebhookSubscriberDisabledEvent',
		description: 'A subscriber has been disabled.',
	},
	PaymentReminder: {
		path: ['subscribers', 'paymentReminder'],
		schema: 'WebhookSubscriberEvent',
		description: 'A subscriber payment reminder has been sent.',
	},
	PlanStarted: {
		path: ['subscribers', 'planStarted'],
		schema: 'WebhookPlanStartedEvent',
		description: "A subscriber's plan has started.",
	},
	SubscriberNeedUpgrade: {
		path: ['subscribers', 'needUpgrade'],
		schema: 'WebhookSubscriberEvent',
		description: 'A subscriber needs to upgrade their plan.',
	},
} as const;

type Events = typeof BTCPAY_WEBHOOK_EVENTS;
type EventType = keyof Events;

/**
 * A delivery: the fields every event carries (`deliveryId`, `webhookId`,
 * `originalDeliveryId`, `isRedelivery`, `type`, `timestamp`), the store it
 * belongs to (`storeId`) and the event's own fields (`invoiceId`,
 * `metadata`, `payoutId`, `paymentRequestId`...).
 */
export type BtcpayWebhookPayload = {
	deliveryId: string;
	webhookId: string;
	originalDeliveryId?: string;
	isRedelivery?: boolean;
	type: string;
	timestamp?: number;
	storeId?: string;
	// `unknown` because each event adds its own fields, checked by its schema.
	[key: string]: unknown;
};

// `unknown` because a delivery body is untrusted JSON until it is checked.
function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return Array.isArray(value) ? value.join(',') : value;
}

/**
 * The event a body is, from the body alone (a Hub retry or replay may come
 * without the signature header): BTCPay Server's delivery shape with a known
 * `type`.
 */
// `unknown` because the body is untrusted JSON, narrowed field by field.
function typeOf(body: unknown): EventType | undefined {
	if (typeof body !== 'object' || body === null || Array.isArray(body)) {
		return undefined;
	}
	const fields = body as Record<string, unknown>;
	if (
		typeof fields.deliveryId !== 'string' ||
		typeof fields.webhookId !== 'string' ||
		typeof fields.type !== 'string'
	) {
		return undefined;
	}
	return Object.hasOwn(BTCPAY_WEBHOOK_EVENTS, fields.type)
		? (fields.type as EventType)
		: undefined;
}

/** Whether a delivery is BTCPay Server's: its `BTCPay-Sig` header and a known event. */
export function matchBtcpayWebhook(request: RawWebhookRequest): boolean {
	return (
		Boolean(header(request.headers, 'btcpay-sig')) &&
		typeOf(parseBody(request.body)) !== undefined
	);
}

/** A store id as BTCPay Server writes it (base58 text). */
const STORE_ID = /^[A-Za-z0-9]{1,64}$/;

/**
 * The tenant a delivery belongs to: the account whose stored `store_id` is
 * the store the delivery names (`storeId`).
 */
export function matchBtcpayTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const body = parseBody(request.body);
	if (!typeOf(body)) return null;
	const store = (body as { storeId?: unknown }).storeId;
	return typeof store === 'string' && STORE_ID.test(store)
		? { linkType: 'store_id', externalId: store }
		: null;
}

const SIGNATURE = /^sha256=([0-9a-f]{64})$/i;

/**
 * Checks a delivery's `BTCPay-Sig: sha256=<hex>` (the HMAC-SHA256 of the raw
 * body, keyed with the webhook's secret) against each stored secret: several,
 * separated by commas or new lines, one per webhook or while one is replaced.
 * Each secret is compared whole, never split on spaces.
 */
export function verifyBtcpaySignature(
	request: WebhookRequest,
	secrets: string,
): boolean {
	const match = SIGNATURE.exec(
		header(request.headers, 'btcpay-sig')?.trim() ?? '',
	);
	if (!match?.[1] || !request.rawBody) return false;
	const sent = Buffer.from(match[1], 'hex');
	return secrets
		.split(/[,\r\n]+/)
		.map((secret) => secret.trim())
		.filter((secret) => secret.length > 0)
		.some((secret) => {
			const digest = createHmac('sha256', secret)
				.update(request.rawBody ?? '')
				.digest();
			return sent.length === digest.length && timingSafeEqual(sent, digest);
		});
}

const schemaCache = new Map<string, z.ZodType>();

/** A payload schema, built the first time a delivery or a schema listing reads it. */
function payloadSchema(name: string): z.ZodType {
	let schema = schemaCache.get(name);
	if (!schema) {
		schema = getBtcpayDefinitionSchema(name);
		schemaCache.set(name, schema);
	}
	return schema;
}

function webhookFor(
	type: EventType,
): CorsairWebhook<BtcpayContext, BtcpayWebhookPayload, BtcpayWebhookPayload> {
	const event = BTCPAY_WEBHOOK_EVENTS[type];
	return {
		match: (request) => typeOf(parseBody(request.body)) === type,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyBtcpaySignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid BTCPay Server webhook signature',
				};
			}
			const body = parseBody(request.rawBody ?? request.payload);
			const parsed = payloadSchema(event.schema).safeParse(body);
			if (!parsed.success || typeOf(parsed.data) !== type) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid BTCPay Server ${type} payload`,
				};
			}
			return { success: true, data: parsed.data as BtcpayWebhookPayload };
		},
	};
}

type BtcpayWebhook = ReturnType<typeof webhookFor>;

export type BtcpayWebhooks = {
	invoices: Record<
		| 'created'
		| 'receivedPayment'
		| 'paymentSettled'
		| 'processing'
		| 'expired'
		| 'settled'
		| 'invalid',
		BtcpayWebhook
	>;
	paymentRequests: Record<
		'created' | 'updated' | 'archived' | 'statusChanged',
		BtcpayWebhook
	>;
	payouts: Record<'created' | 'approved' | 'updated', BtcpayWebhook>;
	subscribers: Record<
		| 'created'
		| 'credited'
		| 'charged'
		| 'activated'
		| 'phaseChanged'
		| 'disabled'
		| 'paymentReminder'
		| 'planStarted'
		| 'needUpgrade',
		BtcpayWebhook
	>;
};

function buildWebhooks(): BtcpayWebhooks {
	const tree: Record<string, Record<string, BtcpayWebhook>> = {};
	for (const type of Object.keys(BTCPAY_WEBHOOK_EVENTS) as EventType[]) {
		const [group, action] = BTCPAY_WEBHOOK_EVENTS[type].path;
		tree[group] ??= {};
		tree[group][action] = webhookFor(type);
	}
	return tree as BtcpayWebhooks;
}

export const btcpayWebhooks = buildWebhooks();

/** Schemas by path (`invoices.settled`); `payload` and `response` are getters, built on first read. */
export const btcpayWebhookSchemas = Object.fromEntries(
	(Object.keys(BTCPAY_WEBHOOK_EVENTS) as EventType[]).map((type) => {
		const event = BTCPAY_WEBHOOK_EVENTS[type];
		return [
			event.path.join('.'),
			{
				description: `${event.description} BTCPay Server sends \`${type}\` to the store's webhooks that subscribe to it, signed with \`BTCPay-Sig\`.`,
				get payload() {
					return payloadSchema(event.schema);
				},
				get response() {
					return payloadSchema(event.schema);
				},
			},
		];
	}),
);

type Hooks = InternalBtcpayPlugin['webhookHooks'];

/** A `before` hook runs only for a delivery that passed the signature check. */
export function protectBtcpayWebhookHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries((actions ?? {}) as Record<string, unknown>).map(
					([action, hook]) => {
						const before = (
							hook as
								| {
										before?: (
											ctx: BtcpayContext,
											request: WebhookRequest<BtcpayWebhookPayload>,
										) => unknown;
								  }
								| undefined
						)?.before;
						if (!before) return [action, hook];
						return [
							action,
							{
								...(hook as object),
								before(
									ctx: BtcpayContext,
									request: WebhookRequest<BtcpayWebhookPayload>,
								) {
									if (
										request.hubVerified === true ||
										verifyBtcpaySignature(request, ctx.key)
									) {
										return before(ctx, request);
									}
									return { ctx, args: request, continue: true };
								},
							},
						];
					},
				),
			),
		]),
	) as Hooks;
}
