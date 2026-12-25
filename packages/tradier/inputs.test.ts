import type { z } from 'zod';
import { tradierEndpointInputSchemas as inputs } from './index';

const good = (id: keyof typeof inputs, value: object) =>
	// Each operation has a schema of its own; here they are read as plain ones.
	(inputs[id] as z.ZodType).safeParse(value).success;
const account_id = 'VA000001';
const option = 'AAPL261218C00125000';
const share = {
	account_id,
	symbol: 'AAPL',
	side: 'buy',
	quantity: 1,
	duration: 'day',
};
const net = {
	account_id,
	symbol: 'AAPL',
	duration: 'day',
	legs: [
		{ option_symbol: option, side: 'buy_to_open', quantity: 1 },
		{ option_symbol: 'AAPL261218C00130000', side: 'sell_to_open', quantity: 1 },
	],
};
const one = { symbol: 'AAPL', side: 'sell', quantity: 1 };
const limit = { ...one, type: 'limit', price: 150 };
const stop = { ...one, type: 'stop', stop: 100 };
const pair = { account_id, duration: 'gtc' };

test.each([
	['orders.placeEquity', { ...share, type: 'market' }],
	['orders.placeEquity', { ...share, type: 'stop_limit', price: 1, stop: 2 }],
	[
		'orders.placeEquity',
		{ ...share, type: 'limit', price: 1, duration: 'pre' },
	],
	['orders.placeMultileg', { ...net, type: 'even', price: 0 }],
	['orders.placeMultileg', { ...net, type: 'market' }],
	['orders.placeOco', { ...pair, legs: [limit, stop] }],
	[
		'orders.placeOto',
		{ ...pair, duration: 'day', legs: [limit, { ...one, type: 'market' }] },
	],
	['orders.previewOto', { ...pair, legs: [limit, stop] }],
	[
		'orders.placeOco',
		{
			...pair,
			legs: [
				{ ...limit, option_symbol: option, side: 'sell_to_close' },
				{ ...stop, option_symbol: option, side: 'sell_to_close' },
			],
		},
	],
	['orders.change', { account_id, order_id: 1, duration: 'gtc' }],
	// The type of the open order stays, and only Tradier knows it.
	['orders.change', { account_id, order_id: 1, duration: 'post' }],
	['orders.change', { account_id, order_id: 1, type: 'limit', price: 1 }],
	[
		'prices.listHistory',
		{ symbol: 'SPY', start: '2026-11-02', end: '2026-11-02' },
	],
	[
		'prices.listTimeSales',
		{ symbol: 'SPY', interval: '1min', start: '2026-12-01 09:30' },
	],
] as const)('%s takes %j', (id, value) => {
	expect(good(id, value)).toBe(true);
});

test.each([
	// Every type of order needs its own prices, and no others.
	['orders.placeEquity', share],
	['orders.placeEquity', { ...share, type: 'limit' }],
	['orders.placeEquity', { ...share, type: 'market', price: 1 }],
	['orders.placeEquity', { ...share, type: 'stop', stop: 1, price: 1 }],
	['orders.placeEquity', { ...share, type: 'stop_limit', price: 1 }],
	['orders.placeEquity', { ...share, type: 'market', duration: 'gtc' }],
	['orders.placeEquity', { ...share, type: 'market', duration: 'post' }],
	['orders.placeEquity', { ...share, type: 'market', quantity: 0 }],
	['orders.placeEquity', { ...share, type: 'market', quantity: 1.5 }],
	['orders.placeEquity', { ...share, type: 'market', symbol: 'AAPL,SPY' }],
	['orders.placeEquity', { ...share, type: 'market', side: 'buy_to_open' }],
	['orders.placeMultileg', { ...net, type: 'debit' }],
	['orders.placeMultileg', { ...net, type: 'credit', price: 0 }],
	['orders.placeMultileg', { ...net, type: 'market', price: 1 }],
	['orders.placeMultileg', { ...net, type: 'market', legs: [] }],
	['orders.placeOco', { ...pair, legs: [limit] }],
	['orders.placeOco', { ...pair, legs: [limit, limit] }],
	['orders.placeOco', { ...pair, legs: [limit, { ...stop, symbol: 'SPY' }] }],
	['orders.placeOco', { ...pair, legs: [limit, { ...one, type: 'market' }] }],
	[
		'orders.placeOco',
		{ ...pair, legs: [limit, { ...stop, option_symbol: option }] },
	],
	['orders.placeOto', { ...pair, legs: [{ ...one, type: 'market' }, limit] }],
	['orders.placeOto', { ...pair, legs: [limit, { ...one, type: 'market' }] }],
	['orders.previewOto', { ...pair, legs: [limit, { ...one, type: 'market' }] }],
	['orders.placeMultileg', { ...net, type: 'even', price: 5 }],
	[
		'orders.change',
		{ account_id, order_id: 1, type: 'market', duration: 'gtc' },
	],
	[
		'orders.change',
		{ account_id, order_id: 1, type: 'stop', stop: 5, duration: 'post' },
	],
	['orders.placeOtoco', { ...pair, legs: [limit, stop] }],
	['orders.placeOtoco', { ...pair, legs: [limit, limit, limit] }],
	['orders.change', { account_id, order_id: 1 }],
	['orders.change', { account_id, order_id: 1, type: 'limit' }],
	['orders.change', { account_id, order_id: 1, quantity: 1 }],
	['quotes.list', { symbols: [] }],
	['watchlists.create', { name: 'a', symbols: [] }],
	['watchlists.addSymbols', { watchlist_id: 'a', symbols: [] }],
	['options.listChain', { symbol: 'SPY' }],
	[
		'prices.listHistory',
		{ symbol: 'SPY', start: '2026-11-30', end: '2026-11-02' },
	],
	['prices.listHistory', { symbol: 'SPY', start: '2026-02-30' }],
	['prices.listTimeSales', { symbol: 'SPY' }],
	[
		'prices.listTimeSales',
		{ symbol: 'SPY', interval: '1min', start: '2026-12-01 25:00' },
	],
] as const)('%s refuses %j', (id, value) => {
	expect(good(id, value)).toBe(false);
});
