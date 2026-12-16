import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { baseUrlOf, COINRANKING_API_BASE, withoutRequestData } from './client';
import {
	getCoinrankingInputSchema,
	getCoinrankingOutputSchema,
} from './endpoints/openapi-schema';
import { errorHandlers } from './error-handlers';
import { coinranking } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = createCorsair({
	plugins: [coinranking({ key: 'fixture-access-token' })],
}).coinranking.api;

afterEach(() => jest.restoreAllMocks());

let fetchSpy: jest.SpyInstance<
	ReturnType<typeof fetch>,
	Parameters<typeof fetch>
>;
beforeEach(() => {
	fetchSpy = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected fetch'));
});

function expectGet(
	url: string,
	body: object,
	status = 200,
	headers?: Record<string, string>,
) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			const actual = new URL(String(input));
			const expected = new URL(url);
			actual.searchParams.sort();
			expected.searchParams.sort();
			expect(actual.href).toBe(expected.href);
			expect(init?.method).toBe('GET');
			expect(init?.body).toBeUndefined();
			expect(new Headers(init?.headers).get('Authorization')).toBe(
				'Bearer fixture-access-token',
			);
			return Response.json(body, { status, headers });
		});
}

it('follows nextCursor with the original filters and sort order', async () => {
	// https://coinranking.com/api/documentation/pagination
	const first = {
		status: 'success',
		data: {
			coins: [{ uuid: 'Qwsogvtv82FCd', symbol: 'BTC', name: 'Bitcoin' }],
		},
		pagination: {
			limit: 10,
			hasNextPage: true,
			hasPreviousPage: false,
			nextCursor: 'eyJ0IjoxLCJyIjoxMjM0NTY3ODkwLC...',
			previousCursor: null,
		},
	};
	const second = {
		status: 'success',
		data: {
			coins: [{ uuid: 'razxDUgYGNAdQ', symbol: 'ETH', name: 'Ethereum' }],
		},
		pagination: {
			limit: 10,
			hasNextPage: true,
			hasPreviousPage: true,
			nextCursor: 'eyJ0IjoyLCJyIjo5ODc2NTQzMjEwLC...',
			previousCursor: first.pagination.nextCursor,
		},
	};
	expectGet(
		'https://api.coinranking.com/v2/coins?limit=10&symbols%5B%5D=BTC&symbols%5B%5D=ETH&orderBy=marketCap',
		first,
	);
	expectGet(
		'https://api.coinranking.com/v2/coins?limit=10&symbols%5B%5D=BTC&symbols%5B%5D=ETH&orderBy=marketCap&cursor=eyJ0IjoxLCJyIjoxMjM0NTY3ODkwLC...',
		second,
	);
	const input = {
		limit: 10,
		symbols: ['BTC', 'ETH'],
		orderBy: 'marketCap',
	} as const;
	const page = await api.coins.list({ ...input, symbols: [...input.symbols] });
	expect(page).toEqual(first);
	const cursor = page.pagination?.nextCursor;
	expect(cursor).toBe(first.pagination.nextCursor);
	await expect(
		api.coins.list({
			...input,
			symbols: [...input.symbols],
			cursor: cursor ?? undefined,
		}),
	).resolves.toEqual(second);
});

it('keeps Coinranking decimal prices as strings', async () => {
	// https://coinranking.com/api/documentation/coins/coin-price
	const body = {
		status: 'success',
		data: { price: '5563.8184581811', timestamp: 1549383360 },
	};
	expectGet('https://api.coinranking.com/v2/coin/Qwsogvtv82FCd/price', body);
	await expect(api.coins.getPrice({ uuid: 'Qwsogvtv82FCd' })).resolves.toEqual(
		body,
	);
});

it('sends the documented reference currency query', async () => {
	// https://coinranking.com/api/documentation/coins/coin-details
	const body = {
		status: 'success',
		data: { coin: { uuid: 'Qwsogvtv82FCd', symbol: 'BTC', name: 'Bitcoin' } },
	};
	expectGet(
		'https://api.coinranking.com/v2/coin/Qwsogvtv82FCd?referenceCurrencyUuid=5k-_VTxqtCEI',
		body,
	);
	await expect(
		api.coins.get({
			uuid: 'Qwsogvtv82FCd',
			referenceCurrencyUuid: '5k-_VTxqtCEI',
		}),
	).resolves.toEqual(body);
});

it('classifies the documented coin-not-found error', async () => {
	// https://coinranking.com/api/documentation/errors
	expectGet(
		'https://api.coinranking.com/v2/coin/missing-coin',
		{
			status: 'fail',
			type: 'COIN_NOT_FOUND',
			message: 'Coin not found',
		},
		404,
	);
	const result = api.coins.get({ uuid: 'missing-coin' });
	await expect(result).rejects.toBeInstanceOf(ApiError);
	await expect(result).rejects.toMatchObject({
		status: 404,
		message: expect.stringContaining('Coin not found'),
	});
	await expect(result.catch(errorHandlers.NOT_FOUND_ERROR.match)).resolves.toBe(
		true,
	);
});

it('returns an exhausted credit response after one request', async () => {
	const mock = expectGet(
		'https://api.coinranking.com/v2/coins',
		{
			status: 'fail',
			code: 'credits_exhausted',
			message: 'Not enough credits',
		},
		429,
		{ 'RateLimit-Remaining': '0', 'RateLimit-Limit': '100' },
	);
	await expect(api.coins.list({})).rejects.toMatchObject({
		status: 429,
		message: expect.stringContaining('Not enough credits'),
		rateLimitRemaining: 0,
		rateLimitLimit: 100,
	});
	expect(mock).toHaveBeenCalledTimes(1);
});

it('keeps documented missing asset prices and historical paging', async () => {
	const assets = {
		data: { stocks: [{ symbol: 'AAPL', sparkline: ['235.74', null] }] },
	};
	expectGet(
		'https://api.coinranking.com/v2/assets?types%5B%5D=stocks&limit=1',
		assets,
	);
	await expect(
		api.assets.list({ types: ['stocks'], limit: 1 }),
	).resolves.toEqual(assets);

	const page = { data: { ohlc: [], paging: { next: 1609545600 } } };
	expectGet(
		'https://api.coinranking.com/v2/coin/Qwsogvtv82FCd/ohlcv?from=1609459200&to=1609632000',
		page,
	);
	await expect(
		api.coins.listOhlcv({
			uuid: 'Qwsogvtv82FCd',
			from: 1609459200,
			to: 1609632000,
		}),
	).resolves.toEqual(page);

	await expect(
		api.coins.listOhlcv({ uuid: 'Qwsogvtv82FCd', to: 1609459200 }),
	).rejects.toThrow(/Invalid input/);
	await expect(
		api.coins.listOhlcv({
			uuid: 'Qwsogvtv82FCd',
			from: 1609459200,
			to: 1609459200,
		}),
	).rejects.toThrow(/Invalid input/);
	expect(fetchSpy).toHaveBeenCalledTimes(2);
});

it('limits the proxy option to the default tenant', () => {
	const options = { baseUrl: 'https://proxy.coinranking.com' };
	expect(baseUrlOf({ key: 'fixture-key', tenantId: 'default', options })).toBe(
		options.baseUrl,
	);
	expect(
		baseUrlOf({ key: 'fixture-key', tenantId: 'named-tenant', options }),
	).toBe(COINRANKING_API_BASE);
});

it('redacts a normalized query echo without obscuring a documented error identifier', () => {
	const original = new ApiError(
		{
			method: 'GET',
			url: '/search-suggestions',
			query: { search: ' Bitcoin ', cursor: 'INVALID_CURSOR' },
		},
		{
			url: COINRANKING_API_BASE + '/search-suggestions',
			ok: false,
			status: 400,
			statusText: '',
			body: { type: 'INVALID_CURSOR', message: 'Cannot find Bitcoin' },
		},
		'Bad Request',
	);
	expect(withoutRequestData(original, COINRANKING_API_BASE)).toMatchObject({
		status: 400,
		body: { code: 'INVALID_CURSOR' },
		message: 'Coinranking HTTP 400: Cannot find [REDACTED]',
	});
});

it('validates OHLCV bounds and exposes the DEX market active value', () => {
	const candle = getCoinrankingInputSchema('coins.listOhlcv');
	const uuid = 'Qwsogvtv82FCd';
	expect(candle.safeParse({ uuid, from: -1, to: 1 }).success).toBe(false);
	expect(candle.safeParse({ uuid, from: 0, to: 4102444801 }).success).toBe(
		false,
	);
	expect(candle.safeParse({ uuid, from: 0, to: 4102444800 }).success).toBe(
		true,
	);
	const market = getCoinrankingOutputSchema('dexs.listMarkets');
	expect(market.parse({ data: { markets: [{ active: 1 }] } })).toEqual({
		data: { markets: [{ active: 1 }] },
	});
	expect(market.safeParse({ data: { markets: [{}] } }).success).toBe(true);
});
