import { createHmac } from 'node:crypto';
import { createCorsair, processWebhook } from 'corsair';
import { jumpseller } from './index';

const secret = 'store-hooks-token';
const options = {
	login: 'fixture-login',
	key: 'fixture-token',
	webhookSecret: secret,
};
const plugin = jumpseller(options);
const contract = plugin.webhookContract!;
const now = () => 1811851200;
/** Signed as the API page says: base64 HMAC-SHA256 of "{timestamp}.{delivery id}.{raw body}". */
// The clock stands still, so a time at the edge of the window stays there.
const NOW = Date.parse('2027-06-01T12:00:00.500Z');
beforeEach(() => {
	jest.spyOn(Date, 'now').mockReturnValue(NOW);
});
const signed = (
	event: string,
	body: object,
	by = secret,
	time = String(now()),
) => {
	const rawBody = JSON.stringify(body);
	const hmac = (text: string) =>
		createHmac('sha256', by).update(text).digest('base64');
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		headers: {
			'Content-Type': 'application/json',
			'Jumpseller-Store-Code': 'your-store',
			'Jumpseller-Event': event,
			'Jumpseller-Hmac-Sha256': hmac(rawBody),
			'Jumpseller-Timestamp': time,
			'Jumpseller-Delivery-Id': 'd-1',
			'Jumpseller-Signature': hmac(`${time}.d-1.${rawBody}`),
		} as Record<string, string>,
	};
};
// Cut from the delivery in https://jumpseller.com/support/webhooks/
const order = {
	order: {
		id: 1026,
		created_at: '2023-02-10 13:56:35 UTC',
		status: 'Pending Payment',
		currency: 'USD',
		total: 369.2,
		checkout_url: 'https://your-store.jumpseller.com/checkout?token=private',
		customer: { id: '123', email: 'private@example.com' },
		products: [{ id: 10732902, name: 'Black' }],
	},
};
// The fields the same page names for a subscription.
const subscription = {
	id: 7,
	status: 'active',
	next_order_date: '2027-06-01',
	recurring_period: 30,
	customer: { id: 123, email: 'private@example.com' },
	product: { id: 55, name: 'Coffee' },
};

test('accepts a signed delivery and names it', async () => {
	const request = signed('order_pending_payment', order);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe('order.pending');
	expect(
		await contract.verify(
			{ ...request, rawBody: request.rawBody.replace('1026', '1027') },
			secret,
		),
	).toBe(false);
});

test('refuses another secret, an old time, and a missing or doubled header', async () => {
	const good = signed('order_paid', order);
	const without = (name: string) => ({
		...good,
		headers: Object.fromEntries(
			Object.entries(good.headers).filter(([key]) => key !== name),
		),
	});
	for (const bad of [
		signed('order_paid', order, 'other'),
		signed('order_paid', order, secret, String(now() - 301)),
		signed('order_paid', order, secret, String(now() + 301)),
		signed('order_paid', order, secret, 'soon'),
		without('Jumpseller-Signature'),
		without('Jumpseller-Timestamp'),
		without('Jumpseller-Delivery-Id'),
		{ ...good, rawBody: undefined },
		{ ...good, headers: { ...good.headers, 'jumpseller-signature': 'x' } },
	])
		expect(await contract.verify(bad as typeof good, secret)).toBe(false);
	expect(await contract.verify(signed('order_paid', order, ' '), ' ')).toBe(
		false,
	);
});

test('names a payment only when the signed body says so', () => {
	const paid = (status?: string) =>
		contract.eventName(
			signed('order_paid', { order: { ...order.order, status } }),
		);
	expect(paid('Paid')).toBe('order.paid');
	for (const status of ['Pending Payment', 'Canceled', undefined])
		expect(paid(status)).toBeNull();
});

test('names no event whose body does not fit it', () => {
	for (const request of [
		signed('product_deleted', order),
		signed('order_paid', { product: { id: 1 } }),
		signed('subscription_created', order),
		signed('contact', order),
		signed('contact', { customer: { id: 1, email: 'private@example.com' } }),
		signed('store_deleted', order),
		signed('constructor', order),
	])
		expect(contract.eventName(request)).toBeNull();
});

const cases: [string, string, object, object][] = [
	[
		'order_updated',
		'order.updated',
		order,
		{ id: '1026', status: 'Pending Payment', customerId: '123' },
	],
	[
		'order_abandoned',
		'order.abandoned',
		{ order: { ...order.order, id: null } },
		{ status: 'Pending Payment', customerId: '123' },
	],
	[
		'product_stock_updated',
		'product.stockUpdated',
		{ product: { id: 5, name: 'private', status: 'available' } },
		{ id: '5', status: 'available' },
	],
	[
		'customer_created',
		'customer.created',
		{ customer: { id: 9, email: 'private@example.com' } },
		{ id: '9' },
	],
	[
		'subscription_created',
		'subscription.created',
		subscription,
		{ id: '7', status: 'active', customerId: '123', productId: '55' },
	],
	[
		'subscription_canceled',
		'subscription.canceled',
		{ subscription },
		{ id: '7', status: 'active', customerId: '123', productId: '55' },
	],
	[
		'contact',
		'contact.received',
		{ name: 'Ann', message: 'Do you ship to Porto?' },
		{ contact: { name: 'Ann', message: 'Do you ship to Porto?' } },
	],
];
test.each(cases)(
	'hands on %s with ids only',
	async (type, name, body, more) => {
		const [group, verb] = name.split('.');
		const seen = jest.fn();
		const corsair = createCorsair({
			plugins: [
				jumpseller({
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
		const { headers, rawBody } = signed(type, body);
		expect(await processWebhook(corsair, headers, rawBody)).toMatchObject({
			plugin: 'jumpseller',
			action: name,
			response: { success: true },
		});
		const got = seen.mock.calls[0]![0];
		expect(got).toEqual({
			event: type,
			deliveryId: 'd-1',
			store: 'your-store',
			...more,
		});
		expect(JSON.stringify(got)).not.toContain('private');
		expect(plugin.webhookSchemas![name]!.payload!.safeParse(got).success).toBe(
			true,
		);
	},
);

describe('setup', () => {
	const target = 'https://hub.example/webhooks/a1';
	const ctx = {
		key: JSON.stringify({ login: 'fixture-login', key: 'fixture-token' }),
	} as never;
	const app = { key: JSON.stringify({ token: 'fixture-oauth' }) } as never;
	const mock = jest.spyOn(globalThis, 'fetch');
	type Hook = { id: number; event: string; url: string; token?: string };
	let hooks: Hook[];
	let sent: string[];
	let shared: string | null;
	beforeEach(() => {
		sent = [];
		shared = secret;
		mock.mockReset().mockImplementation(async (address, init) => {
			const url = new URL(String(address));
			if (url.pathname === '/v1/store/info.json')
				return Response.json({ store: { code: 'a', hooks_token: shared } });
			const id = Number(/hooks\/(\d+)\.json/.exec(url.pathname)?.[1]);
			const method = init!.method!;
			if (method === 'GET')
				return Response.json(
					hooks
						.slice(0, Number(url.searchParams.get('limit') ?? 50))
						.map((hook) => ({ hook })),
				);
			sent.push(`${method} ${id || ''}`.trim());
			if (method === 'DELETE') {
				hooks = hooks.filter((hook) => hook.id !== id);
				return Response.json({ message: 'OK' });
			}
			const { hook: body } = JSON.parse(String(init!.body));
			const row = hooks.find((hook) => hook.id === id) ?? {
				id: hooks.length + 100,
			};
			Object.assign(row, body);
			if (method === 'POST') hooks.push(row as Hook);
			return Response.json({ hook: { ...row, token: '*****def' } });
		});
	});
	afterAll(() => {
		mock.mockRestore();
	});
	const subscribe = (
		saved = 'made-by-hub',
		current?: { vendorId: string },
		by = ctx,
	) =>
		contract.subscribe!(by, {
			target,
			secret: saved,
			resource: '',
			current,
		} as never);

	test('makes one webhook for each event, signed with the token of the store', async () => {
		hooks = [];
		expect(await subscribe()).toEqual({ vendorId: target, secret });
		expect(sent).toHaveLength(19);
		expect(new Set(hooks.map(({ event }) => event)).size).toBe(19);
		expect(hooks.every((hook) => hook.url === target && !hook.token)).toBe(
			true,
		);
	});
	test('keeps what is there, adds what is missing and removes a double', async () => {
		hooks = [
			{ id: 1, event: 'order_paid', url: target },
			{ id: 2, event: 'order_paid', url: target },
			{ id: 3, event: 'order_paid', url: 'https://someone.example/hook' },
		];
		await subscribe();
		expect(sent.filter((line) => line === 'PUT 1')).toHaveLength(1);
		expect(sent.filter((line) => line === 'POST')).toHaveLength(18);
		expect(sent.at(-1)).toBe('DELETE 2');
		expect(hooks.some(({ id }) => id === 3)).toBe(true);
	});
	test('chooses a signing key where the token of the store is out of reach, and keeps it', async () => {
		hooks = [];
		for (const value of [null, '*****abc']) {
			shared = value;
			const first = await subscribe(undefined, undefined, app);
			expect(first.secret).toMatch(/^[0-9a-f]{32}$/);
			expect(hooks.every(({ token }) => token === first.secret)).toBe(true);
			const again = await subscribe(first.secret, { vendorId: target }, app);
			expect(again.secret).toBe(first.secret);
		}
	});
	test('stops when a login cannot read the token that signs', async () => {
		hooks = [];
		for (const value of [null, '*****abc']) {
			shared = value;
			await expect(subscribe()).rejects.toMatchObject({
				code: 'missing_scope',
			});
		}
		expect(sent).toEqual([]);
	});
	test('finds its webhooks among more than 50', async () => {
		hooks = [
			...Array.from({ length: 55 }, (_, n) => ({
				id: n + 1,
				event: 'order_paid',
				url: 'https://someone.example/hook',
			})),
			{ id: 60, event: 'order_paid', url: target },
		];
		await subscribe();
		expect(sent.filter((line) => line === 'POST')).toHaveLength(18);
		expect(sent).toContain('PUT 60');
	});
	test('takes back what it made when a first setup breaks off', async () => {
		hooks = [
			{ id: 1, event: 'order_paid', url: 'https://someone.example/hook' },
		];
		const answer = mock.getMockImplementation()!;
		mock.mockImplementation(async (address, init) =>
			init?.method === 'POST' && hooks.length === 4
				? Response.json(
						{ message: 'Too many requests to add hooks.' },
						{ status: 429 },
					)
				: answer(address, init),
		);
		await expect(subscribe()).rejects.toMatchObject({ status: 429 });
		expect(hooks.map(({ id }) => id)).toEqual([1]);
	});
	test('keeps a working setup when a double cannot be removed', async () => {
		hooks = [
			{ id: 1, event: 'order_paid', url: target },
			{ id: 2, event: 'order_paid', url: target },
		];
		const answer = mock.getMockImplementation()!;
		mock.mockImplementation(async (address, init) =>
			init?.method === 'DELETE'
				? Response.json({ message: 'fault' }, { status: 500 })
				: answer(address, init),
		);
		expect(await subscribe()).toEqual({ vendorId: target, secret });
		expect(new Set(hooks.map(({ event }) => event)).size).toBe(19);
	});
	test('removes only the webhooks at its own address', async () => {
		hooks = [
			{ id: 1, event: 'order_paid', url: target },
			{ id: 2, event: 'order_paid', url: `${target}?b` },
		];
		await contract.unsubscribe!(ctx, { vendorId: target } as never);
		expect(hooks.map(({ id }) => id)).toEqual([2]);
	});
	test('says which permission is missing', async () => {
		mock
			.mockReset()
			.mockResolvedValueOnce(
				Response.json({ message: 'Missing permissions.' }, { status: 403 }),
			);
		await expect(subscribe()).rejects.toMatchObject({ code: 'missing_scope' });
	});
});
