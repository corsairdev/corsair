import { signwell } from '../index';
import { signwellWebhookContract as webhookContract } from './contract';
import { expectedSignature, SIGNWELL_EVENT_TYPES } from './events';

const ID = 'b43f9a3e-b48e-4bf6-a750-338281925195';
const TARGET = 'https://hub.example/wh/signwell/sub1';
const ctx = { key: 'token' };
const request = { target: TARGET, secret: 'hub-secret', resource: '' };

const delivery = (type: string, id = ID, time = 1_797_000_000) => ({
	headers: {},
	rawBody: JSON.stringify({
		event: { hash: expectedSignature(id, type, time), time, type },
		data: { object: { id: 'doc' } },
	}),
	query: {},
	url: TARGET,
});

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
		return new Response(next[0] === 204 ? null : JSON.stringify(next[1]), {
			status: next[0],
			headers: { 'content-type': 'application/json' },
		});
	});
}
afterEach(() => jest.restoreAllMocks());

it('is what the plugin gives Hub', () => {
	expect(signwell().webhookContract).toBe(webhookContract);
});

it('accepts a delivery hashed with the webhook id and refuses another account’s', () => {
	const signed = delivery('document_created');
	expect(webhookContract.verify(signed, ID)).toBe(true);
	expect(webhookContract.verify(signed, 'another-id')).toBe(false);
	expect(
		webhookContract.verify(
			{
				...signed,
				rawBody: signed.rawBody.replace('document_created', 'document_signed'),
			},
			ID,
		),
	).toBe(false);
	expect(webhookContract.verify({ ...signed, rawBody: '[]' }, ID)).toBe(false);
});

it('names every event as the webhook tree does', () => {
	expect(webhookContract.eventName(delivery('document_in_progress'))).toBe(
		'document.inProgress',
	);
	for (const type of SIGNWELL_EVENT_TYPES)
		expect(
			Object.keys(signwell().webhooks?.document ?? {}).map(
				(name) => `document.${name}`,
			),
		).toContain(webhookContract.eventName(delivery(type)));
	for (const type of ['template_created', 'constructor'])
		expect(webhookContract.eventName(delivery(type))).toBeNull();
});

it('makes a webhook and returns its id as the secret', async () => {
	respond(
		[200, [{ id: 'other', callback_url: 'https://x' }]],
		[201, { id: ID, callback_url: TARGET }],
	);
	expect(await webhookContract.subscribe(ctx, request)).toEqual({
		vendorId: ID,
		secret: ID,
	});
	expect(calls[1]).toMatchObject({
		method: 'POST',
		body: { callback_url: TARGET },
	});
});

it('keeps the webhook already there for the address', async () => {
	respond([200, [{ id: ID, callback_url: TARGET }]]);
	expect(
		await webhookContract.subscribe(ctx, {
			...request,
			current: { vendorId: ID },
		}),
	).toEqual({ vendorId: ID, secret: ID });
	expect(calls).toHaveLength(1);
});

it('replaces one that still has an old address', async () => {
	respond(
		[200, [{ id: 'old', callback_url: 'https://old.example/wh' }]],
		[201, { id: ID, callback_url: TARGET }],
		[204, null],
	);
	expect(
		await webhookContract.subscribe(ctx, {
			...request,
			current: { vendorId: 'old' },
		}),
	).toEqual({ vendorId: ID, secret: ID });
	expect(calls[2]).toMatchObject({ method: 'DELETE' });
	expect(calls[2]?.url).toContain('/v1/hooks/old');
});

it('takes it down, and is fine with one already gone', async () => {
	respond([204, null], [404, { message: 'not found' }], [500, {}]);
	const gone = { vendorId: ID, resource: '' };
	await webhookContract.unsubscribe(ctx, gone);
	expect(calls[0]).toMatchObject({ method: 'DELETE' });
	expect(calls[0]?.url).toContain(`/v1/hooks/${ID}`);
	await webhookContract.unsubscribe(ctx, gone);
	await expect(webhookContract.unsubscribe(ctx, gone)).rejects.toThrow();
});
