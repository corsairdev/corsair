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
const words = <T>(promise: Promise<T>) =>
	promise.then(
		() => 'no failure',
		(error: Error) => error.message,
	);
const id = '5cbb3832-7b5f-4cf2-b04e-ca6a4289d896';
const key = '3f1b6c0e-7a52-4c8d-9b1e-2d4f6a8c0e12';
/** Answers the sign-in, and everything else by its method. */
const answers = (read: () => Response, change: () => Response) =>
	mock.mockImplementation(async (address, init) =>
		String(address) === SIGN_IN
			? Response.json({ access_token: 'granted', expires_in: '86400' })
			: init?.method === 'GET'
				? read()
				: change(),
	);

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
		[1, 2, 3].map((n) =>
			api.sales.refund({ id: `${id}-${n}`, pixKey: 'ana@acme.test' }),
		),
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
	answers(
		() => Response.json({ id: key, amount: 4633, status: 'pending_review' }),
		() => Response.json({ id: key }),
	);
	await connect().payouts.create({ amount: 5000, idempotency_key: key });
	const [address, init] = mock.mock.calls[1]!;
	expect(String(address)).toBe('https://public-api.kiwify.com/v1/payouts/');
	expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({ amount: 5000 });
	expect(urls().at(-1)).toBe(`https://public-api.kiwify.com/v1/payouts/${key}`);
	for (const args of [
		{ amount: 5000 },
		{ amount: 5000, idempotency_key: 'again' },
		{ amount: 0, idempotency_key: key },
		{ amount: 50.5, idempotency_key: key },
	])
		expect(inputs['payouts.create'].safeParse(args).success).toBe(false);
	expect(endpointMeta['payouts.create']).toMatchObject({
		riskLevel: 'destructive',
		description: expect.stringMatching(
			/R\$ 3\.67.*pending_review|pending_review.*R\$ 3\.67/,
		),
	});
});

test('a repeated key shows as the earlier payout, not as a new one', async () => {
	const ask = (amount: number) =>
		connect().payouts.create({ amount, idempotency_key: key });
	const now = new Date().toISOString();
	const payout =
		(amount: number, created_at = now) =>
		() =>
			Response.json({ id: key, amount, status: 'pending_review', created_at });
	const made = () => Response.json({ id: key });
	// The examples of Kiwify show 49633 and 99633: what was asked for, less the fee of R$ 3.67.
	for (const shown of [50000, 49633]) {
		answers(payout(shown), made);
		const done = await ask(50000);
		expect(done).toMatchObject({ amount: shown, status: 'pending_review' });
		expect(done).not.toHaveProperty('note');
	}
	const old = '2026-01-02T10:00:00Z';
	// Old with another amount: proven to be an earlier payout, so another one needs a new key.
	for (const shown of [4633, 90000]) {
		answers(payout(shown, old), made);
		const text = await words(ask(50000));
		expect(text).toContain(`an earlier payout of ${shown}`);
		expect(text).toContain('Nothing new was paid out');
	}
	// Old with the same amount.
	answers(payout(49633, old), made);
	expect(await ask(50000)).toMatchObject({
		amount: 49633,
		note: expect.stringContaining('Nothing new was paid out'),
	});
	// New, or of unknown age, with an odd amount: it may be the real one, so nobody is sent to pay again.
	for (const created_at of [
		now,
		undefined,
		null,
		'yesterday',
		old.replace('Z', ''),
	]) {
		answers(
			() =>
				Response.json({
					id: key,
					amount: 48000,
					status: 'pending_review',
					created_at,
				}),
			made,
		);
		const { note, ...shown } = await ask(50000);
		expect(shown).toMatchObject({
			id: key,
			amount: 48000,
			status: 'pending_review',
		});
		expect(note).toContain(
			'the amount shown is 48000 and not what was asked for',
		);
		expect(note).toContain('Do not ask again with a new key');
	}
	// A little less that is no fee shows up as well. US$ 1.00 is the fee abroad, and the reply names no currency.
	for (const shown of [49950, 49900]) {
		answers(payout(shown), made);
		expect(await ask(50000)).toMatchObject({
			amount: shown,
			note: expect.stringContaining('not what was asked for'),
		});
	}
	// Old and less by the fee abroad: the same payout asked for again.
	answers(payout(49900, old), made);
	expect(await ask(50000)).toMatchObject({
		amount: 49900,
		note: expect.stringContaining('Nothing new was paid out'),
	});
	// Reading it back can fail. The payout is requested all the same.
	for (const read of [
		() => new Response(null, { status: 500 }),
		() => Response.json({ id: key }),
		...[
			'unavailable',
			'',
			null,
			true,
			[],
			'9'.repeat(400),
			'50000.00000000000001',
		].map(
			(amount) => () => Response.json({ id: key, amount, created_at: old }),
		),
	]) {
		answers(read, made);
		expect(await ask(50000)).toEqual({
			id: key,
			note: expect.stringContaining('Do not ask again'),
		});
	}
	answers(payout(50000), () =>
		Response.json({ id: '9b1e6c0e-7a52-4c8d-9b1e-2d4f6a8c0e12' }),
	);
	expect(await words(ask(50000))).toContain(
		'another payout than the one asked for',
	);
	mock.mockClear();
	expect(
		await words(
			connect().payouts.create({
				amount: 5000,
				idempotency_key: '8606AAE0-e036-4e55-998a-e0a8de7bf54f',
			}),
		),
	).toContain('stands in the documentation');
	expect(mock).not.toHaveBeenCalled();
});

test('a boleto is refunded only with a Pix key', async () => {
	const done = () => Response.json({ refunded: true });
	answers(() => Response.json({ id, payment_method: 'boleto' }), done);
	expect(await words(connect().sales.refund({ id }))).toContain('give pixKey');
	expect(
		mock.mock.calls.some(([address]) => String(address).endsWith('/refund')),
	).toBe(false);
	await expect(
		connect().sales.refund({ id, pixKey: 'ana@acme.test' }),
	).resolves.toEqual({ refunded: true });
	expect(sent().body).toEqual({ pixKey: 'ana@acme.test' });
	// A card needs none, and a sale that cannot be read is left to Kiwify.
	for (const read of [
		() => Response.json({ id, payment_method: 'credit_card' }),
		() => Response.json({ error: 'forbidden' }, { status: 403 }),
	]) {
		answers(read, done);
		await expect(connect().sales.refund({ id })).resolves.toEqual({
			refunded: true,
		});
	}
});

test('names the permission a key lacks, also when the answer is a 401', async () => {
	// A 401 would read as a bad key, so it becomes a 403. The others keep the status Kiwify gave.
	for (const [status, body, shown] of [
		[403, { error: 'forbidden', message: 'Missing permission' }, 403],
		[
			401,
			{
				error: 'auth_error',
				message: 'Insufficient scope: token lacks financial',
			},
			403,
		],
		[400, { error: 'insufficient_scope' }, 400],
	] as const) {
		mock.mockClear();
		serve(() =>
			Response.json(body, { status, headers: { 'Retry-After': '2' } }),
		);
		const failed = connect().balances.list({});
		await expect(failed).rejects.toMatchObject({
			status: shown,
			retryAfter: 2000,
		});
		await expect(failed).rejects.toThrow('lacks the permission financial');
		// The token is good, so nobody signs in again.
		expect(urls()).toHaveLength(2);
	}
	// Without a word about permissions a 403 is only a hint.
	serve(() => new Response('blocked', { status: 403 }));
	await expect(connect().balances.list({})).rejects.toThrow(
		'look whether the API key has the permission financial',
	);
	serve(() => Response.json({ error: 'insufficient_scope' }, { status: 403 }));
	await expect(connect().sales.refund({ id, pixKey: 'k' })).rejects.toThrow(
		'sales_refund',
	);
	await expect(connect().sales.getStats({})).rejects.toThrow(
		'permission stats',
	);
	await expect(
		connect().participants.list({ product_id: 'p1' }),
	).rejects.toThrow('permission events');
});

test('a sign-in that is turned away does not blame the secret, and keeps its waiting time', async () => {
	mock.mockResolvedValueOnce(new Response('blocked', { status: 403 }));
	const blocked = connect().account.get({});
	await expect(blocked).rejects.toMatchObject({ status: 403 });
	await expect(blocked).rejects.toThrow(
		'not because of the client ID or secret',
	);
	// The same holds for the sign-in after a refused token.
	let signed = 0;
	mock.mockImplementation(async (address) => {
		if (String(address) !== SIGN_IN)
			return Response.json(
				{ error: 'auth_error', message: 'Invalid token' },
				{ status: 401 },
			);
		return signed++
			? new Response(null, { status: 429, headers: { 'Retry-After': '2' } })
			: Response.json({ access_token: 'granted', expires_in: '86400' });
	});
	await expect(
		connect().sales.refund({ id, pixKey: 'k' }),
	).rejects.toMatchObject({ status: 429, retryAfter: 2000 });
});

test('a token without a lifetime is not kept', async () => {
	mock.mockImplementation(async (address) =>
		String(address) === SIGN_IN
			? Response.json({ access_token: 'granted' })
			: Response.json({ id: 'a1' }),
	);
	const api = connect();
	await api.account.get({});
	await api.account.get({});
	expect(urls().filter((url) => url === SIGN_IN)).toHaveLength(2);
});

test('a refund is done only when Kiwify says so', async () => {
	for (const refunded of [false, 'false', 'no']) {
		serve(() => Response.json({ refunded }));
		expect(await words(connect().sales.refund({ id }))).toContain(
			'Check the outcome before retrying.',
		);
	}
	// The specification prints it as text, and its page as a plain true.
	for (const refunded of [true, 'true']) {
		serve(() => Response.json({ refunded }));
		await expect(connect().sales.refund({ id })).resolves.toEqual({ refunded });
	}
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
	for (const commission of [-1, 0, 8501, 99999])
		expect(update({ commission, status: 'active' })).toBe(false);
	expect(update({ commission: 8500, status: 'active' })).toBe(true);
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
	await expect(
		connect().webhooks.create({
			...values,
			url: 'https://example.com/hooks/kiwify',
		} as never),
	).rejects.toThrow('only for examples');
	await expect(
		connect().webhooks.update({
			id: 'w1',
			...values,
			token: 'use-a-long-random-text',
		} as never),
	).rejects.toThrow('Take one of your own');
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
	// Kiwify makes tokens of 11 characters itself, and an update has to be able to keep one.
	expect(
		inputs['webhooks.update'].safeParse({
			id: 'w1',
			...hook,
			products: 'all',
			token: 'w9i3pvutvxe',
		}).success,
	).toBe(true);
	expect(make({ triggers: [] })).toBe(false);
	expect(make({ url: 'http://example.com/hook' })).toBe(false);
	expect(
		inputs['webhooks.update'].safeParse({ id: 'w1', name: 'Orders' }).success,
	).toBe(false);
});
