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
import type { KiwifyContext } from '../index';
import { subscriber } from './subscribe';

/** The name the plugin gives each event, by the name Kiwify sends. */
const events = {
	order_approved: 'order.approved',
	order_rejected: 'order.rejected',
	order_refunded: 'order.refunded',
	chargeback: 'order.chargeback',
	billet_created: 'order.boletoCreated',
	pix_created: 'order.pixCreated',
	subscription_renewed: 'subscription.renewed',
	subscription_late: 'subscription.late',
	subscription_canceled: 'subscription.canceled',
	subscription_trial_started: 'subscription.trialStarted',
	subscription_trial_canceled: 'subscription.trialCanceled',
	subscription_plan_changed: 'subscription.planChanged',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'order.approved':
		'An order was paid. Each payment of a subscription is an order of its own.',
	'order.rejected': 'A payment was refused.',
	'order.refunded':
		'An order was refunded. If it paid for a subscription, that subscription ends.',
	'order.chargeback':
		'The buyer took the payment back through the bank. Take away access on this event.',
	'order.boletoCreated': 'A boleto was made and waits for payment.',
	'order.pixCreated': 'A Pix code was made and waits for payment.',
	'subscription.renewed': 'A renewal was paid.',
	'subscription.late':
		'A renewal was refused. Each new attempt that fails sends it again.',
	'subscription.canceled':
		'A subscription was cancelled. The paid period still counts: see accessUntil.',
	'subscription.trialStarted': 'A free trial started.',
	'subscription.trialCanceled':
		'A free trial was cancelled before the first payment.',
	'subscription.planChanged': 'A change of plan was scheduled or applied.',
};

const id = z.string().min(1);
const names = z.enum(Object.keys(events) as [Event, ...Event[]]);
const found = id.nullish().catch(undefined);
// An abandoned cart comes without webhook_event_type and in another shape, so it is not an event here.
const incoming = z.looseObject({
	webhook_event_type: names,
	order_id: found,
	order_status: found,
	subscription_id: found,
	Product: z.looseObject({ product_id: found }).nullish().catch(undefined),
	Subscription: z
		.looseObject({
			status: found,
			customer_access: z
				.looseObject({
					has_access: z.boolean().nullish().catch(undefined),
					access_until: found,
				})
				.nullish()
				.catch(undefined),
		})
		.nullish()
		.catch(undefined),
	plan_change: z
		.looseObject({ id: found, status: found })
		.nullish()
		.catch(undefined),
});
const normalized = z.object({
	event: names,
	/** The order, which sales.get and sales.refund take. A free trial and a plan change without a charge have none. */
	orderId: id.optional(),
	orderStatus: id.optional(),
	/** The same for every payment of a subscription. */
	subscriptionId: id.optional(),
	subscriptionStatus: id.optional(),
	productId: id.optional(),
	/** Whether the buyer has access now, and until when. After a chargeback Kiwify leaves both as they were. */
	hasAccess: z.boolean().optional(),
	accessUntil: id.optional(),
	planChangeId: id.optional(),
	/** scheduled or applied. */
	planChangeStatus: id.optional(),
});

function read(value: z.output<typeof incoming>): Payload {
	const { Subscription: subscription, plan_change: change } = value;
	const all = {
		orderId: value.order_id,
		orderStatus: value.order_status,
		subscriptionId: value.subscription_id,
		subscriptionStatus: subscription?.status,
		productId: value.Product?.product_id,
		hasAccess: subscription?.customer_access?.has_access,
		accessUntil: subscription?.customer_access?.access_until,
		planChangeId: change?.id,
		planChangeStatus: change?.status,
	};
	return normalized.parse({
		event: value.webhook_event_type,
		...Object.fromEntries(
			Object.entries(all).filter(
				([, part]) => part !== undefined && part !== null,
			),
		),
	});
}
type Incoming = z.input<typeof incoming>;
type Payload = z.output<typeof normalized>;

// A delivery is untrusted until its signature and shape have been checked.
function parse(body: unknown): Payload | undefined {
	try {
		const value = incoming.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		return value.success ? read(value.data) : undefined;
	} catch {
		return undefined;
	}
}

type Delivery = { query?: RawWebhookRequest['query']; rawBody?: string };

const SIGNATURE = /^[0-9a-f]{40}$/;
/** Kiwify puts the signature in the address, not in a header. */
const signature = (query: RawWebhookRequest['query']) =>
	typeof query?.signature === 'string' && SIGNATURE.test(query.signature)
		? query.signature
		: undefined;

/** Kiwify signs the raw body, as hex HMAC-SHA1 with the token of the webhook. */
function verify({ query, rawBody }: Delivery, secret: string) {
	const digest = signature(query);
	return Boolean(
		rawBody &&
			secret.trim() &&
			digest &&
			timingSafeEqual(
				Buffer.from(digest, 'hex'),
				createHmac('sha1', secret).update(rawBody).digest(),
			),
	);
}

export const match = (request: RawWebhookRequest) =>
	signature(request.query) !== undefined && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<KiwifyContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Kiwify signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Kiwify event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	order: {
		approved: receive('order_approved'),
		rejected: receive('order_rejected'),
		refunded: receive('order_refunded'),
		chargeback: receive('chargeback'),
		boletoCreated: receive('billet_created'),
		pixCreated: receive('pix_created'),
	},
	subscription: {
		renewed: receive('subscription_renewed'),
		late: receive('subscription_late'),
		canceled: receive('subscription_canceled'),
		trialStarted: receive('subscription_trial_started'),
		trialCanceled: receive('subscription_trial_canceled'),
		planChanged: receive('subscription_plan_changed'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Kiwify sends.
			payload: normalized.extend({ event: z.literal(event as Event) }),
			response: normalized,
			description: descriptions[path],
		},
	]),
);

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const data = parse(request.rawBody);
		return data ? events[data.event] : null;
	},
	...subscriber,
};

type Result = BeforeHookResult<KiwifyContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: KiwifyContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: KiwifyContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: Hook;
	};
};
type HookMap = Record<string, Record<string, Hook | undefined> | undefined>;

/** Runs a caller's `before` hook only on a delivery whose signature holds, and only with its normalized fields. */
export function protectHooks(hooks: SafeHooks | undefined) {
	const guard = (path: string, hook: Hook | undefined) => {
		const before = hook?.before;
		if (!before) return hook;
		return {
			...hook,
			async before(ctx: KiwifyContext, request: WebhookRequest<Incoming>) {
				const payload =
					request.hubVerified === true || (await verify(request, ctx.key))
						? parse(request.rawBody ?? request.payload)
						: undefined;
				if (!payload || events[payload.event] !== path)
					return { ctx, args: request, continue: true };
				const next = await before(ctx, {
					headers: { ...request.headers },
					query: request.query,
					payload,
				});
				const args = { ...request };
				changed.set(args, normalized.parse(next.args.payload));
				return { ...next, args };
			},
		};
	};
	return (
		hooks &&
		Object.fromEntries(
			Object.entries(hooks as HookMap).map(([group, actions]) => [
				group,
				Object.fromEntries(
					Object.entries(actions ?? {}).map(([name, hook]) => [
						name,
						guard(`${group}.${name}`, hook),
					]),
				),
			]),
		)
	);
}
