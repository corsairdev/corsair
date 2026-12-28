import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair, processWebhook } from 'corsair';
import { commas } from './index';

const secret = 'whsk_9f2c4e6a8b0d1f3a5c7e9b2d4f6a8c0e';
const options = { key: 'fixture-key', webhookSecret: secret };
const plugin = commas(options);
const contract = plugin.webhookContract!;
/** As https://commasdocs.com says: hex HMAC-SHA256 of the raw body in x-webhook-signature. */
const signed = (body: object, by = secret) => {
	const rawBody = JSON.stringify(body);
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		headers: {
			'Content-Type': 'application/json',
			'x-webhook-signature': createHmac('sha256', by)
				.update(rawBody)
				.digest('hex'),
		} as Record<string, string>,
	};
};
type Sent = {
	id: string;
	type: string;
	created_at: string;
	data: Record<string, never>;
};
// Every example of the event reference.
const examples: Record<string, Sent> = JSON.parse(
	readFileSync(join(__dirname, 'webhooks/examples.json'), 'utf8'),
);
const paid = {
	buyerId: 'user_4Kd9mQ2xZ7Lp',
	productId: 'NLxj6',
	subscriptionId: 'qYyEp',
};
const events: Record<string, [string, object]> = {
	'payment.succeeded': [
		'payment.succeeded',
		{ ...paid, paymentId: 'ORD-8F3K-2MQ9-X7LP', status: 'succeeded' },
	],
	'payment.failed': [
		'payment.failed',
		{
			...paid,
			paymentId: 'ORD-8F3K-2MQ9-X7LP',
			failureReason: 'card_declined',
		},
	],
	'payment.expired': [
		'payment.expired',
		{
			checkoutSessionId: '345424',
			productId: 'NLxj6',
			failureReason: 'Payment session expired',
		},
	],
	'payment.canceled': [
		'payment.canceled',
		{
			paymentId: 'ORD-8F3K-2MQ9-X7LP',
			buyerId: 'user_4Kd9mQ2xZ7Lp',
			failureReason: 'requested_by_customer',
		},
	],
	'product.purchased': [
		'product.purchased',
		{
			paymentId: 'ORD-8F3K-2MQ9-X7LP',
			buyerId: 'user_4Kd9mQ2xZ7Lp',
			productId: 'kQ7wR',
			status: 'succeeded',
		},
	],
	'subscription.created': [
		'subscription.created',
		{ ...paid, paymentId: 'ORD-8F3K-2MQ9-X7LP', status: 'active' },
	],
	'subscription.renewed': [
		'subscription.renewed',
		{ ...paid, paymentId: 'ORD-3LV8-6PD1-H9SN', status: 'active' },
	],
	'subscription.completed': [
		'subscription.completed',
		{ ...paid, productId: 'wS8cM', status: 'completed' },
	],
	'subscription.canceled': [
		'subscription.canceled',
		{ ...paid, status: 'cancelled' },
	],
	'subscription.past_due': [
		'subscription.pastDue',
		{ ...paid, status: 'past_due', failureReason: 'card_declined' },
	],
	'subscription.recovered': [
		'subscription.recovered',
		{ ...paid, status: 'active' },
	],
	'refund.created': [
		'refund.created',
		{
			buyerId: 'user_4Kd9mQ2xZ7Lp',
			productId: 'NLxj6',
			refundId: 'd8Kw2',
			transactionId: 'pX9vQ',
			status: 'success',
		},
	],
	'dispute.created': [
		'dispute.created',
		{
			buyerId: 'user_4Kd9mQ2xZ7Lp',
			productId: 'NLxj6',
			disputeId: 'gT5mN',
			status: 'needs_response',
			dueBy: '2026-03-01T23:59:59+00:00',
		},
	],
	'dispute.updated': [
		'dispute.updated',
		{
			buyerId: 'user_4Kd9mQ2xZ7Lp',
			productId: 'NLxj6',
			disputeId: 'gT5mN',
			status: 'won',
			dueBy: '2026-03-01T23:59:59+00:00',
		},
	],
};

test('has every event of the reference', () => {
	expect(Object.keys(events)).toHaveLength(14);
	expect(Object.keys(events).sort()).toEqual(Object.keys(examples).sort());
});

test('accepts what Commas signs and nothing else', async () => {
	const event = examples['payment.succeeded']!;
	const good = signed(event);
	const digest = good.headers['x-webhook-signature']!;
	expect(await contract.verify(good, secret)).toBe(true);
	for (const bad of [
		signed(event, 'other'),
		{ ...good, rawBody: good.rawBody.replace('29.99', '99.29') },
		{ ...good, rawBody: undefined },
		{ ...good, headers: {} },
		{ ...good, headers: { 'x-webhook-signature': digest.slice(2) } },
		{
			...good,
			headers: { 'x-webhook-signature': digest, 'X-Webhook-Signature': digest },
		},
	])
		expect(await contract.verify(bad as typeof good, secret)).toBe(false);
	expect(await contract.verify(good, ' ')).toBe(false);
	expect(
		contract.eventName(signed({ ...event, type: 'payment.unknown' })),
	).toBeNull();
	// The flat body of a test call is not an event.
	expect(contract.eventName(signed(event.data))).toBeNull();
});

test('leaves the deliveries of other services alone', async () => {
	const { headers, rawBody } = signed({
		id: 'evt_1',
		type: 'order.paid',
		created_at: '2026-07-13',
		data: {},
	});
	const corsair = createCorsair({ plugins: [commas(options)] });
	expect(await processWebhook(corsair, headers, rawBody)).toMatchObject({
		plugin: null,
	});
});

test.each(Object.keys(events))(
	'%s hands on ids without personal data',
	async (type) => {
		const event = examples[type]!;
		const [action, more] = events[type]!;
		const [group, verb] = action.split('.');
		const seen = jest.fn();
		const corsair = createCorsair({
			plugins: [
				commas({
					...options,
					webhookHooks: {
						[group!]: {
							[verb!]: {
								before: (ctx: object, args: { payload: object }) => {
									seen(args.payload);
									return { ctx, args };
								},
							},
						},
					},
				}),
			],
		});
		const { headers, rawBody } = signed(event);
		expect(contract.eventName(signed(event))).toBe(action);
		expect(await processWebhook(corsair, headers, rawBody)).toMatchObject({
			plugin: 'commas',
			action,
			response: { success: true },
		});
		const got = seen.mock.calls[0]![0];
		expect(got).toEqual({
			event: type,
			eventId: event.id,
			createdAt: event.created_at,
			...more,
		});
		expect(JSON.stringify(got)).not.toMatch(
			/jane|Doe|13055550100|Miami|29\.99/i,
		);
		expect(
			plugin.webhookSchemas![action]!.payload!.safeParse(got).success,
		).toBe(true);
	},
);

describe('setup', () => {
	const target = 'https://hub.example/webhooks/a1?t=x';
	const ctx = { key: JSON.stringify({ key: 'setup' }) } as never;
	const mock = jest.spyOn(globalThis, 'fetch');
	const yes = (data: object | null) =>
		Response.json({ status: 'success', message: 'ok', data });
	let hooks: { id: string; webhook_url: string; event_types?: string[] }[];
	let sent: string[];
	let made: object;
	beforeEach(() => {
		sent = [];
		made = { id: '185', secret_key: secret };
		hooks = [
			{ id: '183', webhook_url: 'https://x.example' },
			{ id: '184', webhook_url: target },
		];
		mock.mockReset().mockImplementation(async (address, init) => {
			const id = new URL(String(address)).pathname.split('/')[3];
			sent.push([init?.method, id].filter(Boolean).join(' '));
			if (init?.method === 'GET') return yes(hooks);
			if (init?.method === 'POST') {
				const body = JSON.parse(String(init.body));
				hooks.push({ id: '185', ...body });
				return yes({ ...body, ...made });
			}
			hooks = hooks.filter((row) => row.id !== id);
			return yes([]);
		});
	});
	afterAll(() => {
		mock.mockRestore();
	});
	const subscribe = () =>
		contract.subscribe!(ctx, {
			target,
			secret: 'from Hub',
			resource: '',
		} as never);

	test('makes a webhook first, then removes only its own old one', async () => {
		expect(await subscribe()).toEqual({ vendorId: `185 ${target}`, secret });
		expect(sent).toEqual(['GET', 'POST', 'DELETE 184']);
		expect(hooks.map(({ id }) => id)).toEqual(['183', '185']);
		expect([...hooks[1]!.event_types!].sort()).toEqual(
			Object.keys(events).sort(),
		);
	});

	test('keeps the old one when no secret comes back', async () => {
		made = {};
		await expect(subscribe()).rejects.toThrow();
		expect(sent).toEqual(['GET', 'POST']);
	});

	test('says when the key lacks the permission', async () => {
		mock.mockReset().mockResolvedValue(
			Response.json(
				{
					status: 'error',
					message:
						'API key does not have permission for this resource. Required scope(s): webhooks',
				},
				{ status: 403 },
			),
		);
		await expect(subscribe()).rejects.toMatchObject({
			code: 'missing_scope',
			scope: 'webhooks',
			message: expect.stringContaining('lacks the webhooks permission'),
		});
	});

	test('removes every webhook at our address and no other', async () => {
		const drop = (vendorId: string) =>
			contract.unsubscribe!(ctx, { vendorId } as never);
		await drop('184 https://elsewhere.example');
		expect(sent).toEqual(['GET']);
		// An earlier setup could not remove 184, and 185 is the one that was saved.
		hooks.push({ id: '185', webhook_url: target });
		await drop(`185 ${target}`);
		expect(sent.slice(1, 2)).toEqual(['GET']);
		expect(sent.slice(2, 4).sort()).toEqual(['DELETE 184', 'DELETE 185']);
		expect(hooks.map(({ id }) => id)).toEqual(['183']);
	});

	test('looks again after a deletion, and fails when a webhook is still there', async () => {
		const drop = () =>
			contract.unsubscribe!(ctx, { vendorId: `184 ${target}` } as never);
		const usual = mock.getMockImplementation()!;
		// A good status, and the webhook stays.
		mock.mockImplementation(async (address, init) =>
			init?.method === 'DELETE' ? yes([]) : usual(address, init),
		);
		await expect(drop()).rejects.toThrow(
			'still lists the webhook at our address',
		);
		mock.mockImplementation(usual);
		sent = [];
		await drop();
		expect(sent).toEqual(['GET', 'DELETE 184', 'GET']);
	});

	test('says so when one of them could not be removed, after trying all', async () => {
		hooks.push({ id: '185', webhook_url: target });
		const usual = mock.getMockImplementation()!;
		mock.mockImplementation(async (address, init) =>
			init?.method === 'DELETE' && String(address).endsWith('184')
				? Response.json({ status: 'error' }, { status: 500 })
				: usual(address, init),
		);
		await expect(
			contract.unsubscribe!(ctx, { vendorId: `185 ${target}` } as never),
		).rejects.toMatchObject({ status: 500 });
		expect(hooks.map(({ id }) => id)).toEqual(['183', '184']);
	});
});
