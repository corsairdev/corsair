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
import type { CommasContext } from '../index';
import { subscriber } from './subscribe';

/** The name the plugin gives each event, by the name Commas sends. */
const events = {
	'payment.succeeded': 'payment.succeeded',
	'payment.failed': 'payment.failed',
	'payment.expired': 'payment.expired',
	'payment.canceled': 'payment.canceled',
	'product.purchased': 'product.purchased',
	'subscription.created': 'subscription.created',
	'subscription.renewed': 'subscription.renewed',
	'subscription.completed': 'subscription.completed',
	'subscription.canceled': 'subscription.canceled',
	'subscription.past_due': 'subscription.pastDue',
	'subscription.recovered': 'subscription.recovered',
	'refund.created': 'refund.created',
	'dispute.created': 'dispute.created',
	'dispute.updated': 'dispute.updated',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'payment.succeeded':
		'A payment went through: a purchase, a first payment or a renewal.',
	'payment.failed':
		'A payment was declined. Each automatic retry of a renewal sends it again.',
	'payment.expired': 'A checkout ran out before the buyer paid.',
	'payment.canceled': 'A payment was canceled by the buyer or the processor.',
	'product.purchased':
		'A one-time product was bought. payment.succeeded comes for the same payment.',
	'subscription.created': 'A customer started a subscription.',
	'subscription.renewed': 'A subscription was paid for another period.',
	'subscription.completed': 'A subscription ran through all its payments.',
	'subscription.canceled': 'A subscription was cancelled.',
	'subscription.pastDue': 'A renewal failed and Commas will try again.',
	'subscription.recovered': 'A subscription that was past due was paid.',
	'refund.created': 'A payment was refunded, in full or in part.',
	'dispute.created':
		'A buyer disputed a payment at their bank. Evidence is due by dueBy.',
	'dispute.updated': 'The status of a dispute changed.',
};

const id = z.string().min(1);
const names = z.enum(Object.keys(events) as [Event, ...Event[]]);
// Test events for payments and subscriptions come without this envelope, and real ones never do.
const incoming = z.looseObject({
	id,
	type: names,
	created_at: z.string(),
	// Holds the payment, subscription, refund or dispute, with the buyer.
	data: z.record(z.string(), z.json()),
});
const normalized = z.object({
	event: names,
	/** The same for every delivery of one event. */
	eventId: id,
	createdAt: z.string(),
	/** The order ID (ORD-...), which transactions.get and transactions.refund take. */
	paymentId: id.optional(),
	/** The checkout session that expired. */
	checkoutSessionId: id.optional(),
	/** The buyer (user_...). Customer operations take another id, which customers.list gives. */
	buyerId: id.optional(),
	/** The product, by its id in letters. */
	productId: id.optional(),
	/** The subscription, by its id in letters. subscriptions.list gives the number other operations take. */
	subscriptionId: id.optional(),
	refundId: id.optional(),
	/** The payment that was refunded. */
	transactionId: id.optional(),
	disputeId: id.optional(),
	/** The status of the payment, subscription, refund or dispute. */
	status: id.optional(),
	/** Why a payment failed, such as card_declined. */
	failureReason: id.optional(),
	/** The last moment to answer a dispute. */
	dueBy: id.optional(),
});

function read({
	id: eventId,
	type,
	created_at,
	data,
}: z.output<typeof incoming>): Payload {
	const subscription = Object(data.subscription);
	const kind = type.split('.')[0];
	const found = {
		paymentId: data.payment_id,
		checkoutSessionId: data.checkout_session_id,
		buyerId: data.customer_id ?? Object(data.buyer).id,
		productId: data.service_id ?? Object(data.item).id,
		subscriptionId: data.subscription_id ?? subscription.id,
		refundId: data.refund_id,
		transactionId: data.refund_transaction_id,
		disputeId: kind === 'dispute' ? data.id : undefined,
		status: kind === 'subscription' ? subscription.status : data.status,
		failureReason: data.failure_reason ?? subscription.failure_reason,
		dueBy: data.due_by,
	};
	return normalized.parse({
		event: type,
		eventId,
		createdAt: created_at,
		// An odd part of a record never hides the event.
		...Object.fromEntries(
			Object.entries(found)
				.filter(
					([, part]) =>
						['string', 'number'].includes(typeof part) && part !== '',
				)
				.map(([name, part]) => [name, String(part)]),
		),
	});
}
type Incoming = z.input<typeof incoming>;
type Payload = z.output<typeof normalized>;

function header(headers: RawWebhookRequest['headers'], name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	// A header sent twice could show one value to the check and another to the reader.
	const value = found.length === 1 ? found[0]![1] : undefined;
	return typeof value === 'string' ? value : undefined;
}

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

type Delivery = { headers: RawWebhookRequest['headers']; rawBody?: string };

const SIGNATURE = /^[0-9a-f]{64}$/i;
// Other services use this header too, so the names of the events decide as well.
const marked = (headers: RawWebhookRequest['headers']) =>
	SIGNATURE.test(header(headers, 'x-webhook-signature') ?? '');

/** Commas signs the raw body, as hex HMAC-SHA256. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const digest = header(headers, 'x-webhook-signature') ?? '';
	return Boolean(
		rawBody &&
			secret.trim() &&
			SIGNATURE.test(digest) &&
			timingSafeEqual(
				Buffer.from(digest, 'hex'),
				createHmac('sha256', secret).update(rawBody).digest(),
			),
	);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<CommasContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Commas signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Commas event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	payment: {
		succeeded: receive('payment.succeeded'),
		failed: receive('payment.failed'),
		expired: receive('payment.expired'),
		canceled: receive('payment.canceled'),
	},
	product: { purchased: receive('product.purchased') },
	subscription: {
		created: receive('subscription.created'),
		renewed: receive('subscription.renewed'),
		completed: receive('subscription.completed'),
		canceled: receive('subscription.canceled'),
		pastDue: receive('subscription.past_due'),
		recovered: receive('subscription.recovered'),
	},
	refund: { created: receive('refund.created') },
	dispute: {
		created: receive('dispute.created'),
		updated: receive('dispute.updated'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Commas sends.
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
	...subscriber(Object.keys(events)),
};

type Result = BeforeHookResult<CommasContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: CommasContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: CommasContext,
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
			async before(ctx: CommasContext, request: WebhookRequest<Incoming>) {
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
