import { createCorsair } from 'corsair/core';
import { ablefy } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const app = (options: Parameters<typeof ablefy>[0]) =>
	createCorsair({
		plugins: [ablefy({ ...options, permissions: { mode: 'open' } })],
	}).ablefy.api;
const json = (body: object, status = 200) => Response.json(body, { status });
// Tokens are kept per credentials, so each test uses its own.
let count = 0;
const partner = () =>
	app({ clientId: `client-${count++}`, clientSecret: 'client-secret' });
const granted = (access_token: string) =>
	json({ access_token, token_type: 'Bearer', expires_in: 7200 });
const bearer = (call: number) =>
	new Headers(mock.mock.calls[call]![1]?.headers).get('Authorization');

test('gets one token for calls at the same time and renews a refused one once', async () => {
	const { orders } = partner();
	const cancelled = { data: { id: '1', attributes: {} } };
	mock
		.mockResolvedValueOnce(granted('session-one'))
		.mockResolvedValueOnce(json({ data: [] }))
		.mockResolvedValueOnce(json({ data: [] }));
	await Promise.all([orders.list({}), orders.list({ page: 2 })]);
	expect(mock).toHaveBeenCalledTimes(3);
	expect([bearer(1), bearer(2)]).toEqual([
		'Bearer session-one',
		'Bearer session-one',
	]);
	mock
		.mockResolvedValueOnce(new Response(null, { status: 401 }))
		.mockResolvedValueOnce(granted('session-two'))
		.mockResolvedValueOnce(json(cancelled));
	await expect(orders.cancel({ id: 1 })).resolves.toEqual(cancelled);
	expect(bearer(5)).toBe('Bearer session-two');
	mock
		.mockResolvedValueOnce(new Response(null, { status: 401 }))
		.mockResolvedValueOnce(granted('session-three'))
		.mockResolvedValueOnce(new Response(null, { status: 401 }));
	await expect(orders.cancel({ id: 1 })).rejects.toMatchObject({ status: 401 });
	expect(mock).toHaveBeenCalledTimes(9);
});

test('says that the client ID or secret is wrong, with status 401', async () => {
	const { account } = partner();
	mock.mockResolvedValueOnce(
		json({ error: 'invalid_client', error_description: 'private' }, 401),
	);
	const failed = account.get({});
	await expect(failed).rejects.toMatchObject({ status: 401 });
	await expect(failed).rejects.toThrow('client ID or client secret is wrong');
});

test('checks an API key at the older API', async () => {
	const { account, classic } = app({
		key: 'seller-key',
		secret: 'seller-secret',
	});
	mock.mockResolvedValueOnce(json({ id: 27310 }));
	expect(await account.get({})).toEqual({
		sign_in: 'api_key',
		details: { id: 27310 },
	});
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://api.myablefy.com/api/me?key=seller-key&secret=seller-secret',
	);
	mock.mockResolvedValueOnce(json({ error: '401 Unauthorized' }, 401));
	const failed = classic.listProducts({});
	await expect(failed).rejects.toMatchObject({ status: 401 });
	await expect(failed).rejects.not.toThrow('seller-key');
});

test('names the credentials an operation needs, and sends nothing', async () => {
	await expect(partner().classic.listProducts({})).rejects.toThrow(
		'Save api_key and api_secret',
	);
	await expect(
		app({ key: 'seller-key', secret: 'seller-secret' }).orders.list({}),
	).rejects.toThrow('save client_id and client_secret');
	expect(mock).not.toHaveBeenCalled();
});

test.each([
	[
		{
			errors: [
				{ status: '422', title: 'Refund failed', detail: 'too_old_transfer' },
			],
		},
		'older than 180 days',
	],
	[
		{
			errors: [
				{
					code: 'missing_scope',
					detail: 'Missing required scope: refunds_write',
				},
			],
		},
		'lacks the permission refunds_write',
	],
	[
		{ errors: [{ detail: 'Seller has not authorized this application' }] },
		'has disconnected it',
	],
	[
		{
			errors: [
				{
					detail: 'Ann Example is not known',
					source: { pointer: '/data/attributes/rate_prices' },
				},
			],
		},
		'Check rate_prices.',
	],
])('explains a refusal: %#', async (body, words) => {
	const { orders } = partner();
	mock
		.mockResolvedValueOnce(granted('session-token'))
		.mockResolvedValueOnce(json(body, 422));
	const failed = orders.refund({ rate_prices: [{ id: 1, refund_amount: 49 }] });
	await expect(failed).rejects.toThrow(words);
	await expect(failed).rejects.not.toThrow('Ann');
});

test('sends no call that is wider or emptier than asked', async () => {
	const { orders, invoices, orderItems } = partner();
	// ablefy ignores an empty filter and would answer with everything.
	await expect(orders.list({ reference_id: '' })).rejects.toThrow(
		'reference_id',
	);
	await expect(orders.list({ payment_state: [] })).rejects.toThrow(
		'payment_state',
	);
	await expect(orders.refund({ rate_prices: [] })).rejects.toThrow(
		'rate_prices',
	);
	await expect(
		orders.refund({ rate_prices: [{ id: 1, refund_amount: 0 }] }),
	).rejects.toThrow('refund_amount');
	await expect(invoices.list({ issued_at_gte: '2026-02-30' })).rejects.toThrow(
		'issued_at_gte',
	);
	// ablefy would turn 200 hours into 72 without a word.
	await expect(
		orderItems.renewDownloadLinks({ id: 1, extend_duration: 200 }),
	).rejects.toThrow('extend_duration');
	expect(mock).not.toHaveBeenCalled();
});

test('hides what the address of a webhook carries', async () => {
	const { webhookEndpoints } = partner();
	const url = 'https://yourapp.com/hook?token=private';
	const endpoint = { id: '1406', attributes: { name: 'Sync', url } };
	mock
		.mockResolvedValueOnce(granted('session-token'))
		.mockResolvedValueOnce(json({ data: [endpoint] }));
	expect(await webhookEndpoints.list({})).toEqual({
		data: [
			{
				id: '1406',
				attributes: { name: 'Sync', url: 'https://yourapp.com/[set]' },
			},
		],
	});
	await expect(
		webhookEndpoints.update({
			id: 1406,
			url: 'https://yourapp.com/[set]',
		}),
	).rejects.toThrow('stands for a value');
});

test('renews a token once for calls that were refused together', async () => {
	const { orders } = partner();
	let issued = 0;
	mock.mockImplementation(async (input, init) => {
		if (String(input).endsWith('/oauth/token'))
			return granted(`session-${++issued}`);
		return new Headers(init?.headers).get('Authorization') ===
			'Bearer session-1'
			? new Response(null, { status: 401 })
			: json({ data: [] });
	});
	const pages = [1, 2, 3].map((page) => orders.list({ page }));
	await expect(Promise.all(pages)).resolves.toHaveLength(3);
	expect(issued).toBe(2);
});

test('checks both pairs when both are saved, and refuses half a pair', async () => {
	const pairs = {
		clientId: 'client-both',
		clientSecret: 'client-secret',
		key: 'seller-key',
		secret: 'seller-secret',
	};
	let classic = 401;
	mock.mockImplementation(async (input) => {
		const { pathname } = new URL(String(input));
		if (pathname === '/api/me') return json({ id: 1 }, classic);
		if (pathname.endsWith('/oauth/token')) return granted('session-both');
		return json({ scope: ['orders_read'] });
	});
	await expect(app(pairs).account.get({})).rejects.toMatchObject({
		status: 401,
	});
	classic = 200;
	await expect(app(pairs).account.get({})).resolves.toEqual({
		sign_in: 'client_credentials',
		details: { scope: ['orders_read'] },
	});
	for (const half of ['clientSecret', 'secret'] as const)
		await expect(
			app({ ...pairs, [half]: undefined }).account.get({}),
		).rejects.toThrow('belong together');
});

test('takes a start without a link for unclear, not for done', async () => {
	const { checkout } = partner();
	mock
		.mockResolvedValueOnce(granted('session-link'))
		.mockResolvedValueOnce(json({ data: { id: '1', attributes: {} } }));
	await expect(
		checkout.start({
			product_id: 5,
			return_url: 'https://yourapp.com/checkout/complete',
		}),
	).rejects.toThrow('Check the outcome before retrying.');
});

test('never adds a seller from the options to a saved account', async () => {
	const plugin = ablefy({ sellerId: 'other', key: 'other', secret: 'other' });
	const resolved = await plugin.keyBuilder!(
		{
			tenantId: 'default',
			authType: 'api_key',
			hasExplicitAccount: false,
			keys: {
				get_client_id: async () => 'saved',
				get_client_secret: async () => 'saved-secret',
			},
			// Only what the key builder reads.
		} as never,
		'endpoint',
	);
	expect(JSON.parse(String(resolved))).toEqual({
		clientId: 'saved',
		clientSecret: 'saved-secret',
	});
});

test('gives the payment lines a refund needs', async () => {
	const { orders } = partner();
	// https://developer.ablefy.io/docs/guides/automate-support
	const line = {
		id: '1010349',
		type: 'order_rate_prices',
		attributes: {
			order_rate_id: 959991,
			amount: 49.0,
			state: 'paid',
			refunded_amount: 0.0,
			refundable_amount: 49.0,
		},
	};
	mock
		.mockResolvedValueOnce(granted('session-lines'))
		.mockResolvedValueOnce(json({ data: [], included: [line] }))
		.mockResolvedValueOnce(json({ data: { id: '1' }, included: [line] }))
		.mockResolvedValueOnce(json({ data: { id: '7712' } }));
	const include = ['order_rate_prices'] as const;
	const list = await orders.list({ include: [...include] });
	// Typed: no cast is needed to read a line.
	const amounts = list.included?.map((l) => l.attributes?.refundable_amount);
	expect(amounts).toEqual([49]);
	const { included } = await orders.get({ id: 1, include: [...include] });
	expect(included).toEqual([line]);
	const [{ id }] = included as [typeof line];
	await orders.refund({ rate_prices: [{ id, refund_amount: 49 }] });
	expect(String(mock.mock.calls[3]![1]?.body)).toContain('1010349');
});
