import type {
	PluginWebhookContract,
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { makeStripeRequest } from '../client';
import { verifyStripeWebhookSignature } from './types';

/** Stripe's event types, and where each one sits in the plugin's webhook tree. */
const EVENT_PATHS: Readonly<Record<string, string>> = {
	'charge.succeeded': 'charge.succeeded',
	'charge.failed': 'charge.failed',
	'charge.refunded': 'charge.refunded',
	'customer.created': 'customer.created',
	'customer.deleted': 'customer.deleted',
	'customer.updated': 'customer.updated',
	'payment_intent.succeeded': 'paymentIntent.succeeded',
	'payment_intent.payment_failed': 'paymentIntent.failed',
	'coupon.created': 'coupon.created',
	'coupon.deleted': 'coupon.deleted',
};

/** `ping.ping` is left out: it belongs to v2 event destinations, and a v1 endpoint can't ask for it. */
export const STRIPE_SUBSCRIBED_EVENTS = Object.keys(EVENT_PATHS);

type SubscribeContext = { key: string; authType?: string };

type Endpoint = {
	id: string;
	url?: string;
	status?: string;
	enabled_events?: string[];
	/** Only in the answer that creates it. */
	secret?: string;
};

type Call = Parameters<typeof makeStripeRequest>[2];

async function call<T>(
	ctx: SubscribeContext,
	path: string,
	options?: Call,
): Promise<T> {
	try {
		return await makeStripeRequest<T>(path, ctx.key, options);
	} catch (error) {
		// A restricted key without "Webhook Endpoints: Write"; Stripe's own name for that permission.
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError('missing_scope', 'rak_webhook_write');
		throw error;
	}
}

// unknown: a catch can hold anything; only an ApiError is read.
const notFound = (error: unknown) =>
	error instanceof ApiError && error.status === 404;

const endpointPath = (id: string) =>
	`webhook_endpoints/${encodeURIComponent(id)}`;

async function remove(ctx: SubscribeContext, id: string): Promise<void> {
	try {
		await call(ctx, endpointPath(id), { method: 'DELETE' });
	} catch (error) {
		if (!notFound(error)) throw error;
	}
}

async function findByUrl(
	ctx: SubscribeContext,
	url: string,
): Promise<Endpoint[]> {
	const found: Endpoint[] = [];
	let after: string | undefined;
	for (;;) {
		const page = await call<{ data: Endpoint[]; has_more?: boolean }>(
			ctx,
			'webhook_endpoints',
			{ query: { limit: 100, starting_after: after } },
		);
		found.push(...page.data.filter((endpoint) => endpoint.url === url));
		after = page.data.at(-1)?.id;
		if (!page.has_more || !after) return found;
	}
}

/** Puts an endpoint someone changed back to what the plugin handles. */
async function repair(
	ctx: SubscribeContext,
	have: Endpoint,
	url: string,
): Promise<void> {
	const events = have.enabled_events ?? [];
	if (
		have.url === url &&
		have.status === 'enabled' &&
		events.length === STRIPE_SUBSCRIBED_EVENTS.length &&
		STRIPE_SUBSCRIBED_EVENTS.every((event) => events.includes(event))
	)
		return;
	await call(ctx, endpointPath(have.id), {
		method: 'POST',
		body: { url, enabled_events: STRIPE_SUBSCRIBED_EVENTS, disabled: false },
	});
}

async function subscribe(
	ctx: SubscribeContext,
	{ target, current }: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	// One-click connections get their events through Corsair's Stripe App; an endpoint of their own would send each one twice.
	if (ctx.authType !== 'api_key')
		throw new WebhookSubscribeError('not_supported');

	if (current) {
		try {
			const have = await call<Endpoint>(ctx, endpointPath(current.vendorId));
			await repair(ctx, have, target);
			return { vendorId: current.vendorId };
		} catch (error) {
			if (!notFound(error)) throw error;
		}
	}

	// Left by a try whose answer never arrived. Stripe shows a secret once, when it makes the endpoint, so these are no use.
	for (const { id } of await findByUrl(ctx, target)) await remove(ctx, id);

	const made = await call<Endpoint>(ctx, 'webhook_endpoints', {
		method: 'POST',
		body: {
			url: target,
			enabled_events: STRIPE_SUBSCRIBED_EVENTS,
			description: 'Corsair',
		},
	});
	if (!made.id || !made.secret)
		throw new Error('Stripe did not return the new webhook endpoint');
	return { vendorId: made.id, secret: made.secret };
}

export const stripeWebhookContract = {
	verify: ({ headers, rawBody }, secret) =>
		verifyStripeWebhookSignature(
			{ payload: undefined, headers, rawBody },
			secret,
		).valid,
	eventName: ({ rawBody }) => {
		try {
			const type = JSON.parse(rawBody)?.type;
			return typeof type === 'string' && Object.hasOwn(EVENT_PATHS, type)
				? (EVENT_PATHS[type] ?? null)
				: null;
		} catch {
			return null;
		}
	},
	subscribe,
	unsubscribe: (ctx: SubscribeContext, { vendorId }) => remove(ctx, vendorId),
} satisfies PluginWebhookContract;
