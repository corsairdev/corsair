import { createHmac } from 'node:crypto';
import type { ZernioContext } from '../index';
import { zernio } from '../index';
import {
	zernioWebhookContract as webhookContract,
	ZERNIO_SUBSCRIBED_EVENTS,
} from './contract';

const ID = '6b2500d3453fecdd462e566f';
const TARGET = 'https://hub.example/wh/zernio/sub1';
const ctx = { key: 'sk_test' } as ZernioContext;
const request = { target: TARGET, secret: 'hub-secret', resource: '' };
const settings = {
	url: TARGET,
	secret: 'hub-secret',
	events: ZERNIO_SUBSCRIBED_EVENTS,
	isActive: true,
};

const delivery = (event: string, header = event) => {
	const rawBody = JSON.stringify({ id: '1', event, timestamp: 'now' });
	return {
		headers: {
			'x-zernio-event': header,
			'x-zernio-signature': createHmac('sha256', 'hub-secret')
				.update(rawBody)
				.digest('hex'),
		},
		rawBody,
		query: {},
		url: TARGET,
	};
};

// unknown: the JSON sent and the JSON answered differ with every call.
let calls: { method: string; url: string; body?: unknown }[];
function respond(...answers: [number, unknown][]) {
	calls = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		calls.push({
			method: init?.method ?? 'GET',
			url: String(input),
			body: init?.body ? JSON.parse(String(init.body)) : undefined,
		});
		const next = answers.shift();
		if (!next) throw new Error(`unexpected call ${String(input)}`);
		return new Response(JSON.stringify(next[1]), {
			status: next[0],
			headers: { 'content-type': 'application/json' },
		});
	});
}
afterEach(() => jest.restoreAllMocks());

it('is what the plugin gives Hub', () => {
	expect(zernio().webhookContract).toBe(webhookContract);
});

it('accepts a delivery signed with our secret and refuses a changed one', () => {
	const signed = delivery('post.scheduled');
	expect(webhookContract.verify(signed, 'hub-secret')).toBe(true);
	expect(webhookContract.verify(signed, 'other')).toBe(false);
	expect(
		webhookContract.verify({ ...signed, rawBody: '{}' }, 'hub-secret'),
	).toBe(false);
});

it('names events from the signed body, not the header', () => {
	expect(
		webhookContract.eventName(delivery('post.pending_approval', 'post.failed')),
	).toBe('posts.pendingApproval');
	const names = Object.entries(zernio().webhooks ?? {}).flatMap(
		([group, events]) => Object.keys(events).map((name) => `${group}.${name}`),
	);
	for (const event of [...ZERNIO_SUBSCRIBED_EVENTS, 'webhook.test'])
		expect(names).toContain(webhookContract.eventName(delivery(event)));
	for (const event of ['message.received', 'constructor'])
		expect(webhookContract.eventName(delivery(event))).toBeNull();
});

it('makes a webhook with our secret', async () => {
	respond([200, { webhooks: [] }], [200, { webhook: { _id: ID } }]);
	expect(await webhookContract.subscribe(ctx, request)).toEqual({
		vendorId: ID,
	});
	expect(calls[1]).toMatchObject({
		method: 'POST',
		body: { name: 'Corsair', ...settings },
	});
});

it('writes the settings again on the one it has, or one left for the address', async () => {
	respond([200, {}]);
	await webhookContract.subscribe(ctx, {
		...request,
		current: { vendorId: ID },
	});
	expect(calls[0]).toMatchObject({
		method: 'PUT',
		body: { webhookId: ID, ...settings },
	});

	respond([200, { webhooks: [{ _id: ID, url: TARGET }] }], [200, {}]);
	expect(await webhookContract.subscribe(ctx, request)).toEqual({
		vendorId: ID,
	});
	expect(calls[1]).toMatchObject({ method: 'PUT' });
});

it('makes a new one when someone deleted the one it had', async () => {
	respond(
		[404, {}],
		[200, { webhooks: [] }],
		[200, { webhook: { _id: 'new' } }],
	);
	expect(
		await webhookContract.subscribe(ctx, {
			...request,
			current: { vendorId: ID },
		}),
	).toEqual({ vendorId: 'new' });
});

it('takes it down, and is fine with one already gone', async () => {
	respond([200, {}], [404, {}], [500, {}]);
	const gone = { vendorId: ID, resource: '' };
	await webhookContract.unsubscribe(ctx, gone);
	expect(calls[0]).toMatchObject({ method: 'DELETE' });
	expect(calls[0]?.url).toContain(`webhookId=${ID}`);
	await webhookContract.unsubscribe(ctx, gone);
	await expect(webhookContract.unsubscribe(ctx, gone)).rejects.toThrow();
});
