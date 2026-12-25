import { createHash, createHmac, randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { signed } from './client';
import { endpointMeta } from './endpoints';
import { kraken, krakenEndpointInputSchemas } from './index';

type Case = {
	id: keyof typeof endpointMeta;
	args: object;
	method: string;
	url: string;
	auth: string;
	// The fixture table covers every response shape, including binary exports.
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
const attempt = (id: keyof typeof endpointMeta) => {
	const c = cases.find((value) => value.id === id)!;
	const [group, action] = id.split('.');
	return Reflect.get(
		Reflect.get(c.auth === 'futures' ? futures : spot, group!),
		action!,
	)(c.args);
};
it.each([
	'account.getAccountBalance',
	'account.getOpenOrders',
	'account.getTradeHistory',
] as const)('%s accepts an account with no activity', async (id) => {
	mock.mockResolvedValueOnce(Response.json({ error: [] }));
	await expect(attempt(id)).resolves.toEqual({ error: [] });
});
it('requires a result for key validation and public reads', async () => {
	mock.mockImplementation(async () => Response.json({ error: [] }));
	await expect(spot.access.check({})).rejects.toThrow();
	await expect(spot.markets.getServerTime({})).rejects.toThrow();
});
it.each([
	'EService:Deadline elapsed',
	'EService:Unavailable',
	'EService:Market in post_only mode',
	'EGeneral:Internal error:5',
	'EUnknown:Unexpected',
])('checks the outcome before retrying %s', async (code) => {
	for (const id of ['orders.addOrder', 'funding.createWithdrawal'] as const) {
		mock.mockResolvedValueOnce(Response.json({ error: [code] }));
		await expect(attempt(id)).rejects.toThrow(/history before retrying/);
	}
	expect(mock).toHaveBeenCalledTimes(2);
});
it('treats a Futures server error as an uncertain outcome', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ result: 'error', error: 'Server Error' }),
	);
	await expect(attempt('futuresOrders.sendOrder')).rejects.toThrow(
		/Server Error.*history before retrying/,
	);
});
it.each([
	'EOrder:Insufficient margin',
	'EFunding:Max fee exceeded',
	'EGeneral:Temporary lockout',
])('passes on the known refusal %s', async (code) => {
	mock.mockResolvedValueOnce(Response.json({ error: [code] }));
	await expect(attempt('orders.addOrder')).rejects.toThrow(code);
});
it('passes on known short codes and never echoes unknown server text', async () => {
	mock
		.mockResolvedValueOnce(
			Response.json({ result: 'error', error: 'accountInactive' }),
		)
		.mockResolvedValueOnce(Response.json({ error: ['EUnknown:' + key] }));
	await expect(attempt('futuresOrders.sendOrder')).rejects.toThrow(
		'accountInactive',
	);
	await expect(attempt('orders.addOrder')).rejects.not.toThrow(key);
});
it('blocks retired conditional closes and missing Futures actions', async () => {
	const leg = { type: 'buy', ordertype: 'market', volume: '1' };
	for (const [id, args] of [
		[
			'orders.addOrder',
			{ ...leg, pair: 'XBTUSD', 'close[ordertype]': 'limit' },
		],
		[
			'orders.addOrderBatch',
			{
				pair: 'XBTUSD',
				orders: [leg, { ...leg, close: { ordertype: 'limit' } }],
			},
		],
		[
			'futuresOrders.sendBatchOrder',
			{ json: { batchOrder: [{ order_id: '123' }] } },
		],
		[
			'futuresOrders.sendBatchOrder',
			{
				json: {
					batchOrder: [
						{
							order_tag: '1',
							orderType: 'lmt',
							symbol: 'PF_XBTUSD',
							side: 'buy',
							size: 1,
						},
					],
				},
			},
		],
	] as const)
		expect(krakenEndpointInputSchemas[id].safeParse(args).success).toBe(false);
	expect(mock).not.toHaveBeenCalled();
});

// Public, nonfunctional example from https://docs.kraken.com/exchange/guides/rest/authentication
it('matches the published Kraken AddOrder form signature', () => {
	const vector = {
		example:
			'kQH5HW/8p1uGOVjbgWA7FunAmGO8lsSUXNsu3eow76sz84Q18fWxnyRzBHCd3pd5nE9qa99HAZtuZuj6F1huXg==',
		nonce: '1616492376594',
		form: 'nonce=1616492376594&ordertype=limit&pair=XBTUSD&price=37500&type=buy&volume=1.25',
		path: '/0/private/AddOrder',
		expected:
			'4/dpxb3iT4tp/ZCVEwSnEsLxx0bqyhLpdfOpc6fn7OR8+UClSV5n9E6aSS8MPtnRfp32bAb0nmbRn6H8ndwLUQ==',
	};
	const headers = signed(
		{ market: 'spot', key, privateKey: vector.example },
		'spot',
		new URL('https://api.kraken.com' + vector.path),
		vector.form,
		vector.nonce,
	);
	expect('API-Sign' in headers && headers['API-Sign']).toBe(vector.expected);
});
const leg = { ordertype: 'market', volume: '1', type: 'buy' } as const;
const batch = () =>
	spot.orders.addOrderBatch({
		pair: 'XBTUSD',
		orders: [leg, leg],
		validate: true,
	});
it.each([
	{ error: [['EOrder:Insufficient funds']] },
	{ error: [['EOrder:Insufficient funds']], result: { orders: [] } },
	{ error: [], result: { orders: [{ error: 'EOrder:Insufficient funds' }] } },
	{
		error: [['EOrder:Insufficient funds']],
		result: { orders: [{ error: 'Insufficient funds' }] },
	},
])('reports refused Spot batch or legs %#', async (reply) => {
	mock.mockResolvedValueOnce(Response.json(reply));
	await expect(batch()).rejects.toThrow(/Insufficient funds/);
	expect(mock).toHaveBeenCalledTimes(1);
});
it('checks the outcome of a nested deadline error', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			error: [['EOrder:Insufficient funds'], ['EService:Deadline elapsed']],
		}),
	);
	await expect(batch()).rejects.toThrow(/Check your order/);
});
it('preserves every placed ID and refused leg together', async () => {
	const reply = {
		error: [[], ['EOrder:Insufficient funds']],
		result: { orders: [{ txid: 'first' }, { error: 'Insufficient funds' }] },
	};
	mock.mockResolvedValueOnce(Response.json(reply));
	expect(await batch()).toEqual(reply);
});
it('accepts flat warnings on the grouped order book', async () => {
	const reply = { error: ['WGeneral:Warning'], result: { bids: [], asks: [] } };
	mock.mockResolvedValueOnce(Response.json(reply));
	expect(await spot.markets.getGroupedOrderBook({ pair: 'XBTUSD' })).toEqual(
		reply,
	);
});
