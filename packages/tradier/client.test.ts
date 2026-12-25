import { createCorsair } from 'corsair/core';
import { tradier } from './index';

const app = createCorsair({
	plugins: [
		{
			...tradier({ permissions: { mode: 'open' } }),
			// oauth.test.ts checks how the token is found.
			keyBuilder: async () => 'token',
		},
	],
}).tradier.api;
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const answer = (body: object) =>
	mock.mockResolvedValueOnce(Response.json(body));
const refuse = (body: string, status = 400) =>
	mock.mockResolvedValueOnce(new Response(body, { status }));
const form = () =>
	Object.fromEntries(new URLSearchParams(String(mock.mock.lastCall![1]?.body)));

const account_id = 'VA000001';
const share = {
	account_id,
	symbol: 'AAPL',
	side: 'buy',
	quantity: 1,
	type: 'limit',
	duration: 'day',
	price: 129.5,
} as const;
const option_symbol = 'AAPL261218C00125000';
const buy = { option_symbol, side: 'buy_to_open', quantity: 1 } as const;
const sell = {
	option_symbol: 'AAPL261218C00130000',
	side: 'sell_to_open',
	quantity: 1,
} as const;
const net = {
	account_id,
	symbol: 'AAPL',
	type: 'debit',
	duration: 'day',
	price: 1.5,
} as const;
const leg = (type: 'limit' | 'stop', value: number) =>
	({
		symbol: 'AAPL',
		side: 'sell',
		quantity: 1,
		type,
		[type === 'limit' ? 'price' : 'stop']: value,
	}) as const;
const pair = { account_id, duration: 'gtc' } as const;
const entry = { ...leg('limit', 120), side: 'buy' } as const;

const orders = [
	['Equity', share],
	[
		'Option',
		{
			...net,
			type: 'market',
			price: undefined,
			option_symbol,
			side: 'buy_to_open',
			quantity: 1,
		},
	],
	['Multileg', { ...net, legs: [buy, sell] }],
	[
		'Combo',
		{ ...net, equity: { side: 'buy', quantity: 100 }, options: [sell] },
	],
	['Oco', { ...pair, legs: [leg('limit', 150), leg('stop', 100)] }],
	['Oto', { ...pair, legs: [entry, leg('stop', 100)] }],
	['Otoco', { ...pair, legs: [entry, leg('limit', 150), leg('stop', 100)] }],
] as const;

it.each(orders)(
	'previews %s only as a preview, and places without',
	async (kind, order) => {
		const bodies: Record<string, string>[] = [];
		for (const verb of ['preview', 'place'] as const) {
			answer({ order: { id: 1, status: 'ok' } });
			// Each operation has arguments of its own; here they are called as plain ones.
			const call = app.orders[`${verb}${kind}`] as (
				a: object,
			) => Promise<object>;
			await call(order);
			const [url, init] = mock.mock.lastCall!;
			expect(String(url)).toBe(
				`https://api.tradier.com/v1/accounts/${account_id}/orders`,
			);
			expect(init?.method).toBe('POST');
			expect(form().class).toBe(kind.toLowerCase());
			bodies.push(form());
		}
		const [{ preview, ...checked }, placed] = bodies as [
			Record<string, string>,
			Record<string, string>,
		];
		expect(preview).toBe('true');
		expect(placed).not.toHaveProperty('preview');
		expect(checked).toEqual(placed);
	},
);

it('numbers the legs of an order', async () => {
	answer({ order: { id: 1, status: 'ok' } });
	await app.orders.placeMultileg({ ...net, legs: [buy, sell] });
	expect(form()).toEqual({
		class: 'multileg',
		symbol: 'AAPL',
		type: 'debit',
		duration: 'day',
		price: '1.5',
		'option_symbol[0]': option_symbol,
		'side[0]': 'buy_to_open',
		'quantity[0]': '1',
		'option_symbol[1]': sell.option_symbol,
		'side[1]': 'sell_to_open',
		'quantity[1]': '1',
	});
});

it('takes no preview argument, so no order can hide behind it', async () => {
	await expect(
		app.orders.placeEquity({ ...share, ...{ preview: true } }),
	).rejects.toThrow();
	await expect(
		app.orders.previewEquity({ ...share, ...{ preview: false } }),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

it('sends an order once, also after a lost answer', async () => {
	await expect(app.orders.placeEquity(share)).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
	answer({ order: { status: 'ok' } });
	await expect(app.orders.placeEquity(share)).rejects.toThrow(
		'Look in orders.list before you try again',
	);
	expect(mock).toHaveBeenCalledTimes(2);
});

it('makes a list of a single entry, and no list of the text null', async () => {
	answer({ orders: { order: { id: 1, status: 'open' } } });
	expect(await app.orders.list({ account_id })).toMatchObject({
		orders: { order: [{ id: 1, status: 'open' }] },
	});
	answer({ orders: 'null' });
	expect(await app.orders.list({ account_id })).toEqual({ orders: null });
	answer({
		watchlist: {
			id: 'a',
			name: 'null',
			items: { item: { symbol: 'A', id: 'a' } },
		},
	});
	expect(await app.watchlists.get({ watchlist_id: 'a' })).toMatchObject({
		watchlist: { name: 'null', items: { item: [{ symbol: 'A' }] } },
	});
});

it('sends a list as one text', async () => {
	answer({ quotes: { quote: { symbol: 'AAPL' } } });
	await app.quotes.list({ symbols: ['AAPL', 'SPY'] });
	expect(
		new URL(String(mock.mock.lastCall![0])).searchParams.getAll('symbols'),
	).toEqual(['AAPL,SPY']);
	answer({ quotes: { quote: [] } });
	await app.quotes.listMany({ symbols: ['AAPL', 'SPY'] });
	expect(form()).toEqual({ symbols: 'AAPL,SPY' });
});

it('says why an order was refused, in the words of the reference', async () => {
	refuse('Invalid Access Token', 401);
	await expect(app.account.getProfile({})).rejects.toMatchObject({
		status: 401,
	});
	for (const body of [
		'InitialMargin',
		JSON.stringify({
			errors: {
				error: 'Backoffice rejected override of the order. InitialMargin',
			},
		}),
	]) {
		refuse(body);
		await expect(app.orders.placeEquity(share)).rejects.toThrow(
			'InitialMargin',
		);
	}
	// Anything else could hold data of the account.
	refuse('Unknown thing for 6YA00001');
	const other = await app.orders.placeEquity(share).catch(String);
	expect(other).not.toContain('6YA00001');
});

it('treats too many calls as a limit, though Tradier answers 400', async () => {
	refuse(`Quota Violation: Expires ${Date.now() + 90_000}`);
	const error = await app.orders.placeEquity(share).catch((e) => e);
	expect(error).toMatchObject({ status: 429 });
	expect(error.retryAfter).toBeGreaterThan(60_000);
	expect(mock).toHaveBeenCalledTimes(1);
});
