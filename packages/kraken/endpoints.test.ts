import { createHash, createHmac, randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import { kraken } from './index';

type Case = {
	id: keyof typeof endpointMeta;
	args: object;
	method: string;
	url: string;
	auth: string;
	reply: unknown;
	query?: string[][];
	form?: string[][];
	headers?: Record<string, string>;
	body?: object;
};
// Kraken's Exchange OpenAPI examples and representative fixtures from the schema where no complete example exists.
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(12).toString('hex');
const secret = randomBytes(64);
function connect(market: 'spot' | 'futures', apiKey = key) {
	return createCorsair({
		plugins: [
			kraken({
				key: apiKey,
				privateKey: secret.toString('base64'),
				market,
				permissions: { mode: 'open' },
			}),
		],
	}).kraken.api;
}
const spot = connect('spot');
const futures = connect('futures');
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('offline')));
afterAll(() => mock.mockRestore());

it('exercises every route', () =>
	expect([...cases.map((c) => c.id), 'access.check'].sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	));
it.each(cases)(
	'$id sends the documented request and parses the result',
	async (c) => {
		const api = c.auth === 'futures' ? futures : spot;
		const [group, action] = c.id.split('.');
		const file = c.reply === 'export';
		mock.mockResolvedValueOnce(
			file
				? new Response('csv', { headers: { 'content-type': 'text/csv' } })
				: Response.json(c.reply),
		);
		const result = await Reflect.get(Reflect.get(api, group!), action!)(c.args);
		if (file) expect(result).toMatchObject({ filename: 'kraken.csv' });
		else expect(result).toEqual(c.reply);
		const [uri, opts] = mock.mock.calls[0]!;
		const url = new URL(String(uri));
		expect(url.origin + url.pathname).toBe(c.url);
		expect([...url.searchParams]).toEqual(c.query ?? []);
		expect(opts?.method).toBe(c.method);
		expect(opts?.redirect).toBe('manual');
		const h = new Headers(opts?.headers);
		for (const [name, value] of Object.entries(c.headers ?? {}))
			expect(h.get(name)).toBe(value);
		const raw = String(opts?.body ?? '');
		if (c.auth === 'public') {
			expect(h.has('API-Key') || h.has('APIKey')).toBe(false);
			expect(raw).toBe('');
		} else if (c.auth === 'futures') {
			expect(h.get('APIKey')).toBe(key);
			if (c.method === 'POST') {
				expect(h.get('Content-Type')).toBe('application/x-www-form-urlencoded');
				expect([...new URLSearchParams(raw)]).toEqual(c.form ?? []);
			} else expect(raw).toBe('');
			const extension = url.pathname.slice(url.pathname.indexOf('/api/'));
			const signedData =
				(raw || url.search.substring(1)) + h.get('Nonce') + extension;
			expect(h.get('Authent')).toBe(
				createHmac('sha512', secret)
					.update(createHash('sha256').update(signedData).digest())
					.digest('base64'),
			);
		} else {
			expect(h.get('API-Key')).toBe(key);
			const nonce =
				c.auth === 'spot' ? JSON.parse(raw).nonce : h.get('API-Nonce');
			expect(String(nonce)).toMatch(/^\d+$/);
			if (c.method === 'POST' || c.method === 'PUT') {
				expect(h.get('content-type')).toBe('application/json');
				expect(JSON.parse(raw)).toEqual({
					...c.body,
					...(c.auth === 'spot' ? { nonce } : {}),
				});
			} else expect(raw).toBe('');
			const data = Buffer.concat([
				Buffer.from(url.pathname + url.search),
				createHash('sha256')
					.update(String(nonce) + raw)
					.digest(),
			]);
			expect(h.get('API-Sign')).toBe(
				createHmac('sha512', secret).update(data).digest('base64'),
			);
		}
	},
);
it('checks the selected market and removes only its API key', async () => {
	mock
		.mockResolvedValueOnce(
			Response.json({
				result: { api_key: key, api_key_name: 'desk' },
				error: [],
			}),
		)
		.mockResolvedValueOnce(Response.json({ apiKey: key, accountUid: 'abc' }));
	await expect(spot.access.check({})).resolves.toEqual({
		result: { api_key_name: 'desk' },
		error: [],
	});
	await expect(futures.access.check({})).resolves.toEqual({
		accountUid: 'abc',
	});
	await expect(spot.futuresAccount.getAccounts({})).rejects.toThrow('Futures');
	expect(mock).toHaveBeenCalledTimes(2);
});
it('refuses malformed credentials and unsafe path segments before sending', async () => {
	await expect(connect('spot', 'bad\nkey').access.check({})).rejects.toThrow();
	await expect(
		futures.futuresMarkets.getTicker({ symbol: '..' }),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('encodes deep funding parameters, repeated filters and opaque cursors', async () => {
	mock
		.mockResolvedValueOnce(Response.json({ deposits: [] }))
		.mockResolvedValueOnce(Response.json({ tickers: [], result: 'success' }));
	await spot.funding.listDeposits({
		asset: { class: 'currency', name: 'USD' },
		cursor: 'a+b/c=',
	});
	await futures.futuresMarkets.getTickers({ symbol: ['A', 'B'] });
	expect([...new URL(String(mock.mock.calls[0]![0])).searchParams]).toEqual([
		['asset[class]', 'currency'],
		['asset[name]', 'USD'],
		['cursor', 'a+b/c='],
	]);
	expect(
		new URL(String(mock.mock.calls[1]![0])).searchParams.getAll('symbol'),
	).toEqual(['A', 'B']);
});
it('preserves partial fills, warnings, dry runs and empty acknowledgements', async () => {
	const partial = {
		error: ['EOrder:Insufficient funds'],
		result: { orders: [{ txid: 'first' }, { error: 'Insufficient funds' }] },
	};
	const warning = {
		error: ['WOrder:Warning'],
		result: { descr: { order: 'validated' } },
	};
	mock
		.mockResolvedValueOnce(Response.json(partial))
		.mockResolvedValueOnce(Response.json(warning))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const order = {
		type: 'buy',
		ordertype: 'market',
		volume: '1',
		pair: 'XBTUSD',
		validate: true,
	} as const;
	const leg = {
		type: order.type,
		ordertype: order.ordertype,
		volume: order.volume,
	};
	await expect(
		spot.orders.addOrderBatch({
			orders: [leg, leg],
			pair: order.pair,
			validate: true,
		}),
	).resolves.toEqual(partial);
	await expect(spot.orders.addOrder(order)).resolves.toEqual(warning);
	await expect(spot.orders.cancelAllOrders({})).resolves.toBeNull();
});
it('never repeats an ambiguous trade or echoes the connection error', async () => {
	mock.mockRejectedValueOnce(new Error(key));
	await expect(spot.orders.cancelAllOrders({})).rejects.toThrow(
		/history before retrying/,
	);
	expect(mock).toHaveBeenCalledTimes(1);
});
it('rejects spot and futures errors inside HTTP 200', async () => {
	mock
		.mockResolvedValueOnce(
			Response.json({ error: ['EOrder:Insufficient funds'] }),
		)
		.mockResolvedValueOnce(
			Response.json({ result: 'error', error: 'authenticationError' }),
		);
	await expect(spot.orders.cancelAllOrders({})).rejects.toThrow(
		'Insufficient funds',
	);
	await expect(futures.futuresAccount.getAccounts({})).rejects.toThrow(/401/);
});
it('uses increasing nonces and preserves customer asset names', async () => {
	const result = { api_key: '2', USD: '1' };
	mock.mockImplementation(async () => Response.json({ error: [], result }));
	const balances = await Promise.all([
		spot.account.getAccountBalance({}),
		spot.account.getAccountBalance({}),
	]);
	expect(balances[0]?.result).toEqual(result);
	const values = mock.mock.calls.map(
		([, opts]) => JSON.parse(String(opts?.body)).nonce,
	);
	expect(values[1]).toBeGreaterThan(values[0]);
});
it('does not mistake a missing list for a successful empty page', async () => {
	mock
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(Response.json({ deposits: [] }));
	await expect(spot.funding.listDeposits({})).rejects.toThrow('Empty Kraken');
	await expect(spot.funding.listDeposits({})).resolves.toEqual({
		deposits: [],
	});
});
