import { createHmac } from 'node:crypto';
import { stripe } from '../index';
import {
	STRIPE_SUBSCRIBED_EVENTS,
	stripeWebhookContract as webhookContract,
} from './contract';

const SECRET = 'whsec_test';
const TARGET = 'https://hub.example/wh/stripe/sub1';
const ctx = { key: 'sk_test_1', authType: 'api_key' };
const request = { target: TARGET, secret: 'hub-secret', resource: '' };

const delivery = (body: object, secret = SECRET) => {
	const rawBody = JSON.stringify(body, null, 2);
	const at = Math.floor(Date.now() / 1000);
	const v1 = createHmac('sha256', secret)
		.update(`${at}.${rawBody}`)
		.digest('hex');
	return {
		headers: { 'stripe-signature': `t=${at},v1=${v1}` },
		rawBody,
		query: {},
		url: TARGET,
	};
};

type Call = { method: string; path: string; body: URLSearchParams };
let calls: Call[];
function respond(...answers: [number, object][]) {
	calls = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = new URL(String(input));
		calls.push({
			method: init?.method ?? 'GET',
			path: url.pathname + url.search,
			body: new URLSearchParams(String(init?.body ?? '')),
		});
		const next = answers.shift();
		if (!next) throw new Error(`unexpected call ${url.pathname}`);
		return new Response(JSON.stringify(next[1]), {
			status: next[0],
			headers: { 'content-type': 'application/json' },
		});
	});
}
const endpoint = (over: object = {}) => ({
	id: 'we_1',
	url: TARGET,
	status: 'enabled',
	enabled_events: STRIPE_SUBSCRIBED_EVENTS,
	...over,
});
const missing = { error: { message: 'No such webhook endpoint' } };
afterEach(() => jest.restoreAllMocks());

it('is what the plugin gives Hub', () => {
	expect(stripe().webhookContract).toBe(webhookContract);
});

it('accepts a delivery Stripe signed and refuses a changed one', () => {
	const signed = delivery({ type: 'coupon.created' });
	expect(webhookContract.verify(signed, SECRET)).toBe(true);
	expect(webhookContract.verify(signed, 'whsec_other')).toBe(false);
	expect(
		webhookContract.verify(
			{ ...signed, rawBody: `${signed.rawBody} ` },
			SECRET,
		),
	).toBe(false);
});

it('names every event it asks for, as the webhook tree does', () => {
	expect(
		webhookContract.eventName(delivery({ type: 'payment_intent.succeeded' })),
	).toBe('paymentIntent.succeeded');
	// unknown: the tree's type names each group; here they are looked up by a name from a string.
	const tree = stripe().webhooks as unknown as Record<string, object>;
	for (const type of STRIPE_SUBSCRIBED_EVENTS) {
		const [group = '', event = ''] = (
			webhookContract.eventName(delivery({ type })) ?? ''
		).split('.');
		expect(Object.keys(tree[group] ?? {})).toContain(event);
	}
	for (const type of ['invoice.paid', 'constructor', undefined])
		expect(webhookContract.eventName(delivery({ type }))).toBeNull();
});

it('makes an endpoint for exactly those events and returns the secret Stripe made', async () => {
	respond([200, { data: [] }], [200, endpoint({ secret: 'whsec_new' })]);
	expect(await webhookContract.subscribe(ctx, request)).toEqual({
		vendorId: 'we_1',
		secret: 'whsec_new',
	});
	expect(calls[1]).toMatchObject({
		method: 'POST',
		path: '/v1/webhook_endpoints',
	});
	expect(calls[1]?.body.get('url')).toBe(TARGET);
	expect(
		[...(calls[1]?.body ?? [])]
			.filter(([name]) => name.startsWith('enabled_events'))
			.map(([, value]) => value),
	).toEqual(STRIPE_SUBSCRIBED_EVENTS);
});

it('replaces one left by an earlier try, whose secret nobody has, on any page', async () => {
	respond(
		[
			200,
			{ data: [endpoint({ id: 'we_0', url: 'https://x' })], has_more: true },
		],
		[200, { data: [endpoint({ id: 'we_old' })] }],
		[200, {}],
		[200, endpoint({ secret: 'whsec_new' })],
	);
	await webhookContract.subscribe(ctx, request);
	expect(calls.map(({ method, path }) => `${method} ${path}`)).toEqual([
		'GET /v1/webhook_endpoints?limit=100',
		'GET /v1/webhook_endpoints?limit=100&starting_after=we_0',
		'DELETE /v1/webhook_endpoints/we_old',
		'POST /v1/webhook_endpoints',
	]);
});

it('keeps the endpoint it has, and repairs one someone switched off', async () => {
	const renewal = { ...request, current: { vendorId: 'we_1' } };
	respond([200, endpoint()]);
	expect(await webhookContract.subscribe(ctx, renewal)).toEqual({
		vendorId: 'we_1',
	});
	expect(calls).toHaveLength(1);

	respond([200, endpoint({ status: 'disabled' })], [200, endpoint()]);
	await webhookContract.subscribe(ctx, renewal);
	expect(calls[1]?.body.get('disabled')).toBe('false');
});

it('makes a new one when someone deleted the one it had', async () => {
	respond(
		[404, missing],
		[200, { data: [] }],
		[200, endpoint({ id: 'we_2', secret: 'whsec_2' })],
	);
	expect(
		await webhookContract.subscribe(ctx, {
			...request,
			current: { vendorId: 'we_1' },
		}),
	).toEqual({ vendorId: 'we_2', secret: 'whsec_2' });
});

it('says which permission a restricted key lacks', async () => {
	respond([403, { error: { message: 'no permission' } }]);
	await expect(webhookContract.subscribe(ctx, request)).rejects.toMatchObject({
		code: 'missing_scope',
		scope: 'rak_webhook_write',
	});
});

it.each(['managed', 'oauth_2'])(
	'leaves a %s connection alone',
	async (authType) => {
		respond();
		await expect(
			webhookContract.subscribe({ ...ctx, authType }, request),
		).rejects.toMatchObject({ code: 'not_supported' });
		expect(calls).toHaveLength(0);
	},
);

it('takes it down, and is fine with one already gone', async () => {
	respond([200, {}], [404, missing], [500, {}]);
	const gone = { vendorId: 'we_1', resource: '' };
	await webhookContract.unsubscribe(ctx, gone);
	expect(calls[0]).toMatchObject({
		method: 'DELETE',
		path: '/v1/webhook_endpoints/we_1',
	});
	await webhookContract.unsubscribe(ctx, gone);
	await expect(webhookContract.unsubscribe(ctx, gone)).rejects.toThrow();
});
