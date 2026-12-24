import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { plugandpay } from './index';
import { webhookContract, webhookSchemas } from './webhooks';

// The payload in the reference, byte for byte, spaces and all.
const rawBody = `{
  "event": {
    "trigger_type": "order_created",
    "triggerable_id": 231,
    "triggerable_type": "order"
  },
  "rule_id": 45,
  "sent_at": "2025-11-05 16:25:07.372232",
  "tenant_id": 3
}`;
const key = 'your-webhook-key-here';
// Made with `openssl dgst -sha256 -hmac` over that text, as hash_hmac does in the reference.
const SIGNATURE =
	'c6fc4245c271fc2687d5c37a8f12a8e0839ee7f612f08e8bedccd9ed46cf236e';
const request = (body: string, signature: string) => ({
	headers: { 'X-Signature': signature, 'User-Agent': 'PlugAndPay/2.0' },
	rawBody: body,
	url: 'https://example.org/hook',
	query: {},
});

it('accepts the documented delivery and refuses a changed one', async () => {
	expect(await webhookContract.verify(request(rawBody, SIGNATURE), key)).toBe(
		true,
	);
	expect(
		await webhookContract.verify(
			request(rawBody.replace('231', '232'), SIGNATURE),
			key,
		),
	).toBe(false);
	expect(await webhookContract.verify(request(rawBody, SIGNATURE), 'x')).toBe(
		false,
	);
	expect(await webhookContract.verify(request(rawBody, SIGNATURE), '')).toBe(
		false,
	);
	expect(webhookContract.eventName(request(rawBody, SIGNATURE))).toBe(
		'order.created',
	);
	expect(
		webhookContract.eventName(
			request(rawBody.replace('order_created', 'something_new'), SIGNATURE),
		),
	).toBeNull();
});

it('runs hooks with the ID to look up, only for signed deliveries', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			plugandpay({
				webhookSecret: key,
				webhookHooks: { order: { created: { after } } },
			}),
		],
	});
	const body = JSON.stringify(JSON.parse(rawBody));
	const sign = createHmac('sha256', key).update(body).digest('hex');
	await processWebhook(app, request(body, 'f'.repeat(64)).headers, body);
	expect(after.mock.calls.filter(([, r]) => r?.success)).toHaveLength(0);
	after.mockClear();
	const { response } = await processWebhook(
		app,
		request(body, sign).headers,
		body,
	);
	expect(response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		data: { event: 'order_created', id: 231, type: 'order', ruleId: 45 },
	});
});

describe('setting itself up', () => {
	const events = Object.keys(webhookSchemas).length;
	// A small stand-in for the vendor's rules, shared by the calls under test.
	let rules: { id: number; name: string; trigger_type: string; key: string }[];
	const mock = jest.spyOn(globalThis, 'fetch');
	const ctx = { key: 'fixture' };
	const target = 'https://example.org/hook';
	beforeEach(() => {
		rules = [
			{ id: 1, name: 'Mine', trigger_type: 'order_created', key: 'theirs' },
		];
		let next = 2;
		mock.mockReset().mockImplementation(async (input, init) => {
			const url = new URL(String(input));
			const id = Number(url.pathname.split('/')[3]);
			const body = init?.body ? JSON.parse(String(init.body)) : {};
			const values = {
				name: body.name,
				trigger_type: body.trigger_type,
				key: body.action_data?.api_key,
			};
			if (init?.method === 'POST') rules.push({ id: next++, ...values });
			if (init?.method === 'PATCH')
				Object.assign(rules.find((r) => r.id === id)!, values);
			if (init?.method === 'DELETE') {
				rules = rules.filter((r) => r.id !== id);
				return new Response(null, { status: 204 });
			}
			// Two pages, so our rules are found beyond the first one.
			const page = Number(url.searchParams.get('page') ?? 1);
			return Response.json({
				data:
					init?.method === 'GET'
						? page === 1
							? rules.slice(0, 1)
							: rules.slice(1)
						: { id: 1 },
				meta: { last_page: 2 },
			});
		});
	});
	afterAll(() => {
		mock.mockRestore();
	});

	it('adds one rule per event, repairs them, and moves to a new address', async () => {
		const request = { target, secret: 'first', resource: '' };
		const current = await webhookContract.subscribe!(ctx, request);
		expect(rules).toHaveLength(events + 1);
		const again = await webhookContract.subscribe!(ctx, {
			...request,
			secret: 'second',
			current,
		});
		expect(again).toEqual(current);
		expect(rules).toHaveLength(events + 1);
		expect(new Set(rules.slice(1).map((r) => r.key))).toEqual(
			new Set(['second']),
		);
		// A rule someone pointed at another event is set right, and a copy is removed.
		rules[1]!.trigger_type = rules[2]!.trigger_type;
		rules.push({ ...rules[3]!, id: 99 });
		await webhookContract.subscribe!(ctx, { ...request, current });
		expect(rules).toHaveLength(events + 1);
		expect(new Set(rules.slice(1).map((r) => r.trigger_type)).size).toBe(
			events,
		);
		await webhookContract.subscribe!(ctx, {
			...request,
			target: target + '/new',
			current,
		});
		expect(rules).toHaveLength(events + 1);
		expect(rules.some((r) => r.name.startsWith(current.vendorId))).toBe(false);
	});

	it('removes only its own rules', async () => {
		const current = await webhookContract.subscribe!(ctx, {
			target,
			secret: 'first',
			resource: '',
		});
		await webhookContract.unsubscribe!(ctx, { vendorId: 'Mine', resource: '' });
		expect(rules).toHaveLength(events + 1);
		await webhookContract.unsubscribe!(ctx, { ...current, resource: '' });
		expect(rules.map((r) => r.name)).toEqual(['Mine']);
	});
});
