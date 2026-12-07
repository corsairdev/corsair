import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { z } from 'zod';
import type { GooglePlayContext } from '../index';
import { verifyPubSub } from './pubsub-auth';

export type { PubSubOptions } from './pubsub-auth';

const envelope = z.object({
	message: z.object({
		data: z.string(),
		messageId: z.string(),
		publishTime: z.string().optional(),
	}),
	subscription: z.string().min(1),
});

const version = z.string().min(1);
const notification = z.object({
	version,
	packageName: z.string().min(1),
	eventTimeMillis: z.union([
		z.string().regex(/^\d+$/),
		z.number().int().nonnegative(),
	]),
	subscriptionNotification: z
		.object({
			version,
			notificationType: z.number().int(),
			purchaseToken: z.string(),
		})
		.optional(),
	oneTimeProductNotification: z
		.object({
			version,
			notificationType: z.number().int(),
			purchaseToken: z.string(),
			sku: z.string(),
		})
		.optional(),
	voidedPurchaseNotification: z
		.object({
			purchaseToken: z.string(),
			orderId: z.string(),
			productType: z.number().int(),
			refundType: z.number().int(),
		})
		.optional(),
	pendingRefundReviewNotification: z
		.object({
			version,
			pendingRefundToken: z.string(),
			orderId: z.string(),
			refundReason: z.number().int(),
			obfuscatedAccountId: z.string().optional(),
			obfuscatedProfileId: z.string().optional(),
		})
		.optional(),
	testNotification: z.object({ version }).optional(),
});
const eventKeys = [
	'subscriptionNotification',
	'oneTimeProductNotification',
	'voidedPurchaseNotification',
	'pendingRefundReviewNotification',
	'testNotification',
] as const;
type EventKey = (typeof eventKeys)[number];

function readDelivery(body: unknown) {
	try {
		const delivery = envelope.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		const value = JSON.parse(
			Buffer.from(delivery.message.data, 'base64').toString('utf8'),
		);
		const event = notification.parse(value);
		const matching = eventKeys.filter((key) => event[key] !== undefined);
		if (matching.length === 1) return { delivery, event, kind: matching[0] };
	} catch {
		return undefined;
	}
}

function metadata(event: z.infer<typeof notification>) {
	return {
		notificationType:
			event.subscriptionNotification?.notificationType ??
			event.oneTimeProductNotification?.notificationType,
		productId: event.oneTimeProductNotification?.sku,
		productType: event.voidedPurchaseNotification?.productType,
		refundType: event.voidedPurchaseNotification?.refundType,
		refundReason: event.pendingRefundReviewNotification?.refundReason,
	};
}

function outputSchema<const Kind extends EventKey>(kind: Kind) {
	return z.object({
		event: z.literal(kind),
		packageName: z.string(),
		eventTimeMillis: z.string(),
		messageId: z.string(),
		notificationType: z.number().int().optional(),
		productId: z.string().optional(),
		productType: z.number().int().optional(),
		refundType: z.number().int().optional(),
		refundReason: z.number().int().optional(),
	});
}

function webhook<const Kind extends EventKey>(kind: Kind) {
	return {
		match: (request) => readDelivery(request.body)?.kind === kind,
		handler: async (ctx, request) => {
			const delivery = readDelivery(request.payload);
			const expected = ctx.options.pubsub;
			if (
				!delivery ||
				delivery.kind !== kind ||
				!expected ||
				delivery.delivery.subscription !== expected.subscription
			) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Google Play notification',
				};
			}
			if (!(await verifyPubSub(request.headers, expected))) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Pub/Sub identity',
				};
			}
			const { event, delivery: wrapped } = delivery;
			return {
				success: true,
				data: outputSchema(kind).parse({
					event: kind,
					packageName: event.packageName,
					eventTimeMillis: String(event.eventTimeMillis),
					messageId: wrapped.message.messageId,
					...metadata(event),
				}),
			};
		},
	} satisfies CorsairWebhook<
		GooglePlayContext,
		z.infer<typeof envelope>,
		z.infer<ReturnType<typeof outputSchema<Kind>>>
	>;
}

export const webhooks = {
	billing: {
		subscription: webhook('subscriptionNotification'),
		oneTimeProduct: webhook('oneTimeProductNotification'),
		voidedPurchase: webhook('voidedPurchaseNotification'),
		pendingRefundReview: webhook('pendingRefundReviewNotification'),
		test: webhook('testNotification'),
	},
} as const;

export const webhookSchemas = {
	'billing.subscription': {
		payload: envelope,
		response: outputSchema('subscriptionNotification'),
	},
	'billing.oneTimeProduct': {
		payload: envelope,
		response: outputSchema('oneTimeProductNotification'),
	},
	'billing.voidedPurchase': {
		payload: envelope,
		response: outputSchema('voidedPurchaseNotification'),
	},
	'billing.pendingRefundReview': {
		payload: envelope,
		response: outputSchema('pendingRefundReviewNotification'),
	},
	'billing.test': {
		payload: envelope,
		response: outputSchema('testNotification'),
	},
} satisfies RequiredPluginWebhookSchemas<typeof webhooks>;

export function pluginWebhookMatcher(request: RawWebhookRequest) {
	return readDelivery(request.body) !== undefined;
}

export function pluginTenantWebhookMatcher(request: RawWebhookRequest) {
	const value = readDelivery(request.body);
	return value
		? {
				linkType: 'tenant_external_id',
				externalId: value.delivery.subscription,
			}
		: null;
}
