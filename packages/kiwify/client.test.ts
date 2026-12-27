import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import { kiwifyEndpointInputSchemas as inputs, kiwify } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
let next = 0;
/** A new API key each time, so no test sees the token of another. */
const connect = () =>
	createCorsair({
		plugins: [
			kiwify({
				clientId: `id-${next++}`,
				clientSecret: 'private-secret',
				accountId: 'a1',
				permissions: { mode: 'open' },
			}),
		],
	}).kiwify.api;
const SIGN_IN = 'https://public-api.kiwify.com/v1/oauth/token';
const urls = () => mock.mock.calls.map(([address]) => String(address));
const sent = () => {
	const [, init] = mock.mock.calls.at(-1)!;
	return {
		headers: new Headers(init?.headers),
		body: init?.body ? JSON.parse(String(init.body)) : null,
	};
};
/** Answers the sign-in with a token and everything else with `reply`. */
const serve = (reply: () => Response) =>
	mock.mockImplementation(async (address) =>
		String(address) === SIGN_IN
			? Response.json({ access_token: 'granted', expires_in: '86400' })
			: reply(),
	);
const words = (promise: Promise<unknown>) =>
	promise.then(
		() => 'no failure',
		(error: Error) => error.message,
	);
const id = '5cbb3832-7b5f-4cf2-b04e-ca6a4289d896';
const key = '8606aae0-e036-4e55-998a-e0a8de7bf54f';

test('shares one token, and replaces a refused one once, for a change too', async () => {
	const api = connect();
	let value = 0;
	mock.mockImplementation(async (address, init) => {
		if (String(address) === SIGN_IN)
			return Response.json({ access_token: `t${++value}`, expires_in: 86400 });
		return new Headers(init?.headers).get('Authorization') === 'Bearer t2'
			? Response.json({ refunded: true })
			: Response.json(
					{
						error: 'auth_error',
						message: 'Invalid token: access token is invalid',
					},
					{ status: 401 },
				);
	});
	await Promise.all(
		[1, 2, 3].map((n) => api.sales.refund({ id: `${id}-${n}` })),
	);
	expect(urls().filter((url) => url === SIGN_IN)).toHaveLength(2);
	expect(urls()).toHaveLength(8);
});

test('a wrong API key is a failed sign-in, whatever status says so', async () => {
	mock.mockImplementation(async () =>
		Response.json(
			{ error: 'auth_error', message: 'Invalid client: client is invalid' },
			{ status: 400 },
		),
	);
	await expect(connect().account.get({})).rejects.toMatchObject({
		status: 401,
	});
	expect(mock).toHaveBeenCalledTimes(1);
	// The reference shows a refused token with 400, the service answers 401.
	for (const status of [400, 401]) {
		mock.mockClear();
		serve(() =>
			Response.json(
				{
					error: 'auth_error',
					message: 'Invalid token: access token is invalid',
				},
				{ status },
			),
		);
		const failed = connect().account.get({});
		await expect(failed).rejects.toMatchObject({ status: 401 });
		await expect(failed).rejects.toThrow('the account ID was not accepted');
		expect(urls()).toHaveLength(4);
	}
	mock.mockClear();
	serve(() =>
		Response.json(
			{ error: 'validation_error', message: 'ValidationError: private' },
			{ status: 400 },
		),
	);
	const other = connect().account.get({});
	await expect(other).rejects.toMatchObject({ status: 400 });
	await expect(other).rejects.toThrow('validation_error');
	await expect(other).rejects.not.toThrow('private');
	expect(urls()).toHaveLength(2);
	mock
		.mockReset()
		.mockResolvedValueOnce(Response.json({ access_token: 'bad token' }));
	await expect(connect().account.get({})).rejects.toThrow('gave no token');
});

test('a payout carries its key as a header, and never goes without one', async () => {
	serve(() => Response.json({ id: key }));
	await connect().payouts.create({ amount: 5000, idempotency_key: key });
	expect(sent().headers.get('Idempotency-Key')).toBe(key);
	expect(sent().body).toEqual({ amount: 5000 });
	expect(urls().at(-1)).toBe('https://public-api.kiwify.com/v1/payouts/');
	for (const args of [
		{ amount: 5000 },
		{ amount: 5000, idempotency_key: 'again' },
		{ amount: 0, idempotency_key: key },
		{ amount: 50.5, idempotency_key: key },
	])
		expect(inputs['payouts.create'].safeParse(args).success).toBe(false);
	expect(endpointMeta['payouts.create']).toMatchObject({
		riskLevel: 'destructive',
	});
});

test('a refund is done only when Kiwify says so', async () => {
	serve(() => Response.json({ refunded: false }));
	expect(await words(connect().sales.refund({ id }))).toContain(
		'Check the outcome before retrying.',
	);
	serve(() => Response.json({ refunded: true }));
	await expect(connect().sales.refund({ id })).resolves.toEqual({
		refunded: true,
	});
	expect(sent().body).toEqual({});
});

test('a search covers at most 90 days', () => {
	const sales = (start_date: string, end_date: string) =>
		inputs['sales.list'].safeParse({ start_date, end_date }).success;
	expect(sales('2026-09-01', '2026-11-30')).toBe(true);
	expect(sales('2026-09-01', '2026-12-01')).toBe(false);
	expect(sales('2026-11-30', '2026-11-01')).toBe(false);
	expect(sales('2026-02-30', '2026-03-01')).toBe(false);
	expect(inputs['sales.list'].safeParse({}).success).toBe(false);
	expect(
		inputs['installmentPlans.list'].safeParse({ created_start: '2026-11-01' })
			.success,
	).toBe(false);
	expect(inputs['installmentPlans.list'].safeParse({}).success).toBe(true);
});

test('an affiliate keeps nothing by accident', () => {
	const update = (more: object) =>
		inputs['affiliates.update'].safeParse({ id, ...more }).success;
	expect(update({ commission: 4600, status: 'active' })).toBe(true);
	expect(update({ commission: 4600 })).toBe(false);
	expect(update({ status: 'blocked' })).toBe(false);
	expect(update({ commission: -1, status: 'active' })).toBe(false);
});

test('shows the signing token once and never the path of an address', async () => {
	const hook = {
		id: 'w1',
		name: 'Orders',
		url: 'https://bob:pw@crm.example/in/s3cr3t?k=1',
		products: 'all',
		triggers: ['compra_aprovada'],
		token: 'a-long-random-token',
	};
	const { id: _, ...values } = hook;
	const { token, ...plain } = { ...hook, url: 'https://crm.example/[set]' };
	serve(() => Response.json(hook));
	await expect(connect().webhooks.create(values as never)).resolves.toEqual({
		...plain,
		token,
	});
	await expect(connect().webhooks.get({ id: 'w1' })).resolves.toEqual(plain);
	await expect(
		connect().webhooks.update({ id: 'w1', ...values } as never),
	).resolves.toEqual(plain);
	serve(() => Response.json({ pagination: { count: 1 }, data: [hook] }));
	await expect(connect().webhooks.list({})).resolves.toMatchObject({
		data: [plain],
	});
	mock.mockClear();
	await expect(
		connect().webhooks.update({ id: 'w1', ...values, url: plain.url } as never),
	).rejects.toThrow('Give the whole value');
	expect(mock).not.toHaveBeenCalled();
});

test('a webhook is signed, and trial events are for own products', () => {
	const hook = {
		name: 'Orders',
		url: 'https://example.com/hook',
		products: 'all',
		triggers: ['subscription_trial_started'],
		token: 'a-long-random-token',
	};
	const make = (more: object) =>
		inputs['webhooks.create'].safeParse({ ...hook, ...more }).success;
	expect(make({})).toBe(true);
	expect(make({ products: 'all_affiliations' })).toBe(false);
	expect(
		make({ products: 'all_affiliations', triggers: ['compra_aprovada'] }),
	).toBe(true);
	expect(make({ token: undefined })).toBe(false);
	expect(make({ token: 'short' })).toBe(false);
	expect(make({ triggers: [] })).toBe(false);
	expect(make({ url: 'http://example.com/hook' })).toBe(false);
	expect(
		inputs['webhooks.update'].safeParse({ id: 'w1', name: 'Orders' }).success,
	).toBe(false);
});
