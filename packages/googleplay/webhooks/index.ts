import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { z } from 'zod';
import type { GooglePlayContext } from '../index';
import { verifyPubSub } from './pubsub-auth';

export type { PubSubResolver } from './pubsub-auth';

const envelope = z.looseObject({
	message: z.looseObject({
		data: z.string(),
		messageId: z.string(),
		publishTime: z.string().nullish(),
	}),
	subscription: z.string().min(1),
});

const version = z.string().min(1);
const notification = z.looseObject({
	version,
	packageName: z.string().min(1),
	eventTimeMillis: z.union([
		z.string().regex(/^\d+$/),
		z.number().int().nonnegative(),
	]),
	subscriptionNotification: z
		.looseObject({
			version,
			notificationType: z.number().int(),
			purchaseToken: z.string(),
		})
		.optional(),
	oneTimeProductNotification: z
		.looseObject({
			version,
			notificationType: z.number().int(),
			purchaseToken: z.string(),
			sku: z.string(),
		})
		.optional(),
	voidedPurchaseNotification: z
		.looseObject({
			purchaseToken: z.string(),
			orderId: z.string(),
			productType: z.number().int(),
			refundType: z.number().int(),
		})
		.optional(),
	pendingRefundReviewNotification: z
		.looseObject({
			version,
			pendingRefundToken: z.string(),
			orderId: z.string(),
			refundReason: z.number().int(),
			obfuscatedAccountId: z.string().optional(),
			obfuscatedProfileId: z.string().optional(),
		})
		.optional(),
	testNotification: z.looseObject({ version }).optional(),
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

// Pub/Sub's data field is base64, so omit the encoded copy along with the decoded credentials.
const privateFields = new Set([
	'purchaseToken',
	'pendingRefundToken',
	'orderId',
	'obfuscatedAccountId',
	'obfuscatedProfileId',
]);

function redact(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(redact);
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => !privateFields.has(key))
			.map(([key, entry]) => [key, redact(entry)]),
	);
}

function outputSchema<const Kind extends EventKey>(kind: Kind) {
	return z.looseObject({
		event: z.literal(kind),
		notification: z.looseObject({
			packageName: z.string(),
			version,
			eventTimeMillis: z.union([z.string(), z.number()]),
		}),
		message: envelope.shape.message.omit({ data: true }),
		subscription: envelope.shape.subscription,
	});
}

function webhook<const Kind extends EventKey>(kind: Kind) {
	return {
		match: (request) => readDelivery(request.body)?.kind === kind,
		handler: async (ctx, request) => {
			const delivery = readDelivery(request.payload);
			if (!(delivery && delivery.kind === kind)) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Google Play notification',
				};
			}
			if (!request.hubVerified) {
				const expected = await ctx.options.pubsub?.(
					ctx.tenantId,
					delivery.delivery.subscription,
				);
				if (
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
			}
			const { event, delivery: wrapped } = delivery;
			const { data: _encoded, ...message } = wrapped.message;
			return {
				success: true,
				statusCode: 200,
				data: outputSchema(kind).parse({
					...wrapped,
					message,
					event: kind,
					notification: redact(event),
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
				linkType: 'pubsub_subscription',
				externalId: value.delivery.subscription,
			}
		: null;
}
