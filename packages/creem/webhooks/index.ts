import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { CreemContext, CreemPluginOptions } from '../index';

// Expose routing fields only. The provider may also include personal data or credentials.
const identifier = z.string().min(1);
function event<T extends string>(kind: T) {
	return z.object({
		id: identifier,
		eventType: z.literal(kind),
		created_at: z.number().nonnegative(),
		object: z.object({
			id: identifier,
			object: z.string().optional(),
			status: z.string().nullish(),
			account_id: identifier.nullish(),
			product_id: identifier.nullish(),
			subscription_id: identifier.nullish(),
			transaction_id: identifier.nullish(),
			currency: z.string().nullish(),
		}),
	});
}
function metadata<S extends z.ZodType>(schema: S, description: string) {
	return { payload: schema, response: schema, description };
}
export const creemWebhookSchemas = {
	'checkout.completed': metadata(
		event('checkout.completed'),
		'Creem reported checkout.completed.',
	),
	'refund.created': metadata(
		event('refund.created'),
		'Creem reported refund.created.',
	),
	'dispute.created': metadata(
		event('dispute.created'),
		'Creem reported dispute.created.',
	),
	'subscription.active': metadata(
		event('subscription.active'),
		'Creem reported subscription.active.',
	),
	'subscription.trialing': metadata(
		event('subscription.trialing'),
		'Creem reported subscription.trialing.',
	),
	'subscription.canceled': metadata(
		event('subscription.canceled'),
		'Creem reported subscription.canceled.',
	),
	'subscription.scheduledCancel': metadata(
		event('subscription.scheduled_cancel'),
		'Creem reported subscription.scheduled_cancel.',
	),
	'subscription.paid': metadata(
		event('subscription.paid'),
		'Creem reported subscription.paid.',
	),
	'subscription.expired': metadata(
		event('subscription.expired'),
		'Creem reported subscription.expired.',
	),
	'subscription.unpaid': metadata(
		event('subscription.unpaid'),
		'Creem reported subscription.unpaid.',
	),
	'subscription.update': metadata(
		event('subscription.update'),
		'Creem reported subscription.update.',
	),
	'subscription.pastDue': metadata(
		event('subscription.past_due'),
		'Creem reported subscription.past_due.',
	),
	'subscription.paused': metadata(
		event('subscription.paused'),
		'Creem reported subscription.paused.',
	),
	'customerCredits.exhausted': metadata(
		event('customer_credits.exhausted'),
		'Creem reported customer_credits.exhausted.',
	),
	'credits.granted': metadata(
		event('credits.granted'),
		'Creem reported credits.granted.',
	),
	'credits.consumed': metadata(
		event('credits.consumed'),
		'Creem reported credits.consumed.',
	),
	'credits.reversed': metadata(
		event('credits.reversed'),
		'Creem reported credits.reversed.',
	),
	'credits.autoRecharged': metadata(
		event('credits.auto_recharged'),
		'Creem reported credits.auto_recharged.',
	),
	'marketplace.grantRequested': metadata(
		event('marketplace.grant.requested').extend({
			object: z.object({
				storeId: identifier,
				grantId: identifier,
				operationId: identifier,
				action: z.enum(['provision', 'top_up', 'revoke', 'revoke_credit']),
				deadlineAt: z.iso.datetime({ offset: true }).nullish(),
				listingId: identifier,
				productId: identifier,
				test: z.boolean().optional(),
				reason: z
					.enum(['refund', 'chargeback', 'undelivered', 'test'])
					.nullish(),
				order: z
					.object({
						id: identifier,
						status: z.string(),
						amountMinor: z.int().nonnegative(),
						currency: z.string(),
						transactionId: identifier,
						paidAt: z.iso.datetime({ offset: true }),
					})
					.nullish(),
			}),
		}),
		'Creem reported marketplace.grant.requested.',
	),
};
type Action = keyof typeof creemWebhookSchemas;

// This input is untrusted until a delivery-specific schema validates it.
function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

// Routing precedes schema validation, so the untrusted body has no event type yet.
function actionOf(body: unknown): Action | null {
	const event = parseBody(body);
	if (!event || typeof event !== 'object' || !('eventType' in event))
		return null;
	switch (event.eventType) {
		case 'checkout.completed':
			return 'checkout.completed';
		case 'refund.created':
			return 'refund.created';
		case 'dispute.created':
			return 'dispute.created';
		case 'subscription.active':
			return 'subscription.active';
		case 'subscription.trialing':
			return 'subscription.trialing';
		case 'subscription.canceled':
			return 'subscription.canceled';
		case 'subscription.scheduled_cancel':
			return 'subscription.scheduledCancel';
		case 'subscription.paid':
			return 'subscription.paid';
		case 'subscription.expired':
			return 'subscription.expired';
		case 'subscription.unpaid':
			return 'subscription.unpaid';
		case 'subscription.update':
			return 'subscription.update';
		case 'subscription.past_due':
			return 'subscription.pastDue';
		case 'subscription.paused':
			return 'subscription.paused';
		case 'customer_credits.exhausted':
			return 'customerCredits.exhausted';
		case 'credits.granted':
			return 'credits.granted';
		case 'credits.consumed':
			return 'credits.consumed';
		case 'credits.reversed':
			return 'credits.reversed';
		case 'credits.auto_recharged':
			return 'credits.autoRecharged';
		case 'marketplace.grant.requested':
			return 'marketplace.grantRequested';
		default:
			return null;
	}
}

function header(headers: RawWebhookRequest['headers'], name: string) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	if (entries.length !== 1) return;
	const value = entries[0]?.[1];
	return Array.isArray(value)
		? value.length === 1
			? value[0]
			: undefined
		: value;
}

function verify(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
) {
	const signature = header(request.headers, 'creem-signature');
	if (
		!signature ||
		!request.rawBody ||
		!secret?.trim() ||
		!/^[a-fA-F0-9]{64}$/.test(signature)
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}
export function matchWebhook(request: RawWebhookRequest) {
	return (
		!!header(request.headers, 'creem-signature') &&
		actionOf(request.body) !== null
	);
}
export const webhookContract = {
	verify,
	eventName(request) {
		return actionOf(request.rawBody);
	},
} as const satisfies PluginWebhookContract;

// A one-use handoff between the guard and this receiver. Only a fresh,
// internal request can carry verification across an asynchronous caller hook.
const verified = new WeakSet<WebhookRequest>();

function receiver<T>(
	action: Action,
	schema: z.ZodType<T>,
): CorsairWebhook<CreemContext, T, T> {
	return {
		// Hub can identify the plugin and remove the provider signature before routing.
		match: (request) => actionOf(request.body) === action,
		handler: async (ctx, request): Promise<WebhookResponse<T>> => {
			const fromHook = verified.delete(request);
			if (
				!fromHook &&
				request.hubVerified !== true &&
				!verify(request, ctx.key)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid webhook signature',
				};
			// A parsed payload may differ from the signed bytes. Prefer those bytes.
			const body =
				fromHook || request.rawBody === undefined
					? request.payload
					: parseBody(request.rawBody);
			const parsed = schema.safeParse(body);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid webhook payload',
				};
			return { success: true, data: parsed.data };
		},
	};
}

export const creemWebhooks = {
	checkout: {
		completed: receiver(
			'checkout.completed',
			creemWebhookSchemas['checkout.completed'].payload,
		),
	},
	refund: {
		created: receiver(
			'refund.created',
			creemWebhookSchemas['refund.created'].payload,
		),
	},
	dispute: {
		created: receiver(
			'dispute.created',
			creemWebhookSchemas['dispute.created'].payload,
		),
	},
	subscription: {
		active: receiver(
			'subscription.active',
			creemWebhookSchemas['subscription.active'].payload,
		),
		trialing: receiver(
			'subscription.trialing',
			creemWebhookSchemas['subscription.trialing'].payload,
		),
		canceled: receiver(
			'subscription.canceled',
			creemWebhookSchemas['subscription.canceled'].payload,
		),
		scheduledCancel: receiver(
			'subscription.scheduledCancel',
			creemWebhookSchemas['subscription.scheduledCancel'].payload,
		),
		paid: receiver(
			'subscription.paid',
			creemWebhookSchemas['subscription.paid'].payload,
		),
		expired: receiver(
			'subscription.expired',
			creemWebhookSchemas['subscription.expired'].payload,
		),
		unpaid: receiver(
			'subscription.unpaid',
			creemWebhookSchemas['subscription.unpaid'].payload,
		),
		update: receiver(
			'subscription.update',
			creemWebhookSchemas['subscription.update'].payload,
		),
		pastDue: receiver(
			'subscription.pastDue',
			creemWebhookSchemas['subscription.pastDue'].payload,
		),
		paused: receiver(
			'subscription.paused',
			creemWebhookSchemas['subscription.paused'].payload,
		),
	},
	customerCredits: {
		exhausted: receiver(
			'customerCredits.exhausted',
			creemWebhookSchemas['customerCredits.exhausted'].payload,
		),
	},
	credits: {
		granted: receiver(
			'credits.granted',
			creemWebhookSchemas['credits.granted'].payload,
		),
		consumed: receiver(
			'credits.consumed',
			creemWebhookSchemas['credits.consumed'].payload,
		),
		reversed: receiver(
			'credits.reversed',
			creemWebhookSchemas['credits.reversed'].payload,
		),
		autoRecharged: receiver(
			'credits.autoRecharged',
			creemWebhookSchemas['credits.autoRecharged'].payload,
		),
	},
	marketplace: {
		grantRequested: receiver(
			'marketplace.grantRequested',
			creemWebhookSchemas['marketplace.grantRequested'].payload,
		),
	},
};
type DeliveryResult<T> = BeforeHookResult<CreemContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<CreemContext, T, T>,
	hooks?: {
		before?: (
			ctx: CreemContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: CreemContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: CreemContext, args: WebhookRequest<T>) {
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
	hooks: CreemPluginOptions['webhookHooks'],
): CreemPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		checkout: {
			completed: guard(
				creemWebhooks.checkout.completed,
				hooks.checkout?.completed,
			),
		},
		refund: {
			created: guard(creemWebhooks.refund.created, hooks.refund?.created),
		},
		dispute: {
			created: guard(creemWebhooks.dispute.created, hooks.dispute?.created),
		},
		subscription: {
			active: guard(
				creemWebhooks.subscription.active,
				hooks.subscription?.active,
			),
			trialing: guard(
				creemWebhooks.subscription.trialing,
				hooks.subscription?.trialing,
			),
			canceled: guard(
				creemWebhooks.subscription.canceled,
				hooks.subscription?.canceled,
			),
			scheduledCancel: guard(
				creemWebhooks.subscription.scheduledCancel,
				hooks.subscription?.scheduledCancel,
			),
			paid: guard(creemWebhooks.subscription.paid, hooks.subscription?.paid),
			expired: guard(
				creemWebhooks.subscription.expired,
				hooks.subscription?.expired,
			),
			unpaid: guard(
				creemWebhooks.subscription.unpaid,
				hooks.subscription?.unpaid,
			),
			update: guard(
				creemWebhooks.subscription.update,
				hooks.subscription?.update,
			),
			pastDue: guard(
				creemWebhooks.subscription.pastDue,
				hooks.subscription?.pastDue,
			),
			paused: guard(
				creemWebhooks.subscription.paused,
				hooks.subscription?.paused,
			),
		},
		customerCredits: {
			exhausted: guard(
				creemWebhooks.customerCredits.exhausted,
				hooks.customerCredits?.exhausted,
			),
		},
		credits: {
			granted: guard(creemWebhooks.credits.granted, hooks.credits?.granted),
			consumed: guard(creemWebhooks.credits.consumed, hooks.credits?.consumed),
			reversed: guard(creemWebhooks.credits.reversed, hooks.credits?.reversed),
			autoRecharged: guard(
				creemWebhooks.credits.autoRecharged,
				hooks.credits?.autoRecharged,
			),
		},
		marketplace: {
			grantRequested: guard(
				creemWebhooks.marketplace.grantRequested,
				hooks.marketplace?.grantRequested,
			),
		},
	};
}
