import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { tiingo } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = createCorsair({ plugins: [tiingo({ key: 'tiingo-fixture' })] })
	.tiingo.api;

afterEach(() => jest.restoreAllMocks());

function expectGet(url: string, response: unknown, contentType?: string) {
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
			const headers = new Headers(init?.headers);
			expect(headers.get('Authorization')).toBe('Token tiingo-fixture');
			if (contentType) expect(headers.get('Content-Type')).toBe(contentType);
			return Response.json(response);
		});
}

describe('Tiingo REST reference', () => {
	// https://www.tiingo.com/documentation/general/connecting
	it('uses the documented headers to check an account token', async () => {
		const response = { message: 'You successfully sent a request' };
		expectGet('https://api.tiingo.com/api/test/', response, 'application/json');
		await expect(api.account.test({})).resolves.toEqual(response);
	});

	it('classifies the credential check HTTP 200 auth error as unauthorized', async () => {
		const response = { message: "'AUTHORIZATION header' was not set" };
		expectGet('https://api.tiingo.com/api/test/', response, 'application/json');
		const result = api.account.test({});
		await expect(result).rejects.toBeInstanceOf(ApiError);
		await expect(result).rejects.toMatchObject({ status: 401, body: response });
		await expect(result.catch(errorHandlers.AUTH_ERROR.match)).resolves.toBe(
			true,
		);
	});

	// https://www.tiingo.com/documentation/news
	it('follows the news offset with the selected ticker and page size', async () => {
		const first = [{ id: 100, title: 'News Story A', tickers: ['AAPL'] }];
		const second = [{ id: 99, title: 'News Story B', tickers: ['AAPL'] }];
		const fetchMock = expectGet(
			'https://api.tiingo.com/tiingo/news?tickers=aapl&limit=1&offset=0',
			first,
		);
		expectGet(
			'https://api.tiingo.com/tiingo/news?tickers=aapl&limit=1&offset=1',
			second,
		);
		const page = await api.news.list({ tickers: 'aapl', limit: 1, offset: 0 });
		expect(page).toEqual(first);
		await expect(
			api.news.list({
				tickers: 'aapl',
				limit: 1,
				offset: Array.isArray(page) ? page.length : 0,
			}),
		).resolves.toEqual(second);
		expect(fetchMock).toHaveBeenCalledTimes(2);
	});

	// https://www.tiingo.com/documentation/end-of-day
	it('sends date filters and preserves adjusted end-of-day price fields', async () => {
		const response = [
			{
				date: '2020-01-02T00:00:00.000Z',
				close: 300.35,
				adjClose: 72.47,
				divCash: 0,
				splitFactor: 1,
			},
		];
		expectGet(
			'https://api.tiingo.com/tiingo/daily/aapl/prices?startDate=2020-01-02&endDate=2020-01-02',
			response,
		);
		await expect(
			api.daily.getPrices({
				ticker: 'aapl',
				startDate: '2020-01-02',
				endDate: '2020-01-02',
			}),
		).resolves.toEqual(response);
	});

	// https://www.tiingo.com/documentation/utilities/search
	it('passes the search term in the query string', async () => {
		const response = [
			{ ticker: 'AAPL', name: 'Apple Inc', assetType: 'Stock' },
		];
		expectGet(
			'https://api.tiingo.com/tiingo/utilities/search?query=apple',
			response,
		);
		await expect(api.symbols.search({ query: 'apple' })).resolves.toEqual(
			response,
		);
	});
});

it('sends the documented selectors for intraday prices, fundamentals and crypto exchanges', async () => {
	const response = [{ date: '2026-08-04T16:00:00Z', close: 104, volume: 100 }];
	const equity =
		'https://api.tiingo.com/tiingo/equity/intraday/aapl/prices?columns=close,volume';
	const iex = 'https://api.tiingo.com/iex/aapl/prices?columns=close,volume';
	for (const [url, getPrices] of [
		[equity, api.equity.getPrices],
		[iex, api.iex.getPrices],
	] as const) {
		expectGet(url, response);
		await expect(
			getPrices({ ticker: 'aapl', columns: 'close,volume' }),
		).resolves.toEqual(response);
	}
	const daily = [{ date: '2026-08-04', marketCap: 90, peRatio: 10 }];
	expectGet(
		'https://api.tiingo.com/tiingo/fundamentals/aapl/daily?columns=marketCap,peRatio',
		daily,
	);
	await expect(
		api.fundamentals.getDaily({ ticker: 'aapl', columns: 'marketCap,peRatio' }),
	).resolves.toEqual(daily);

	const crypto = [{ ticker: 'btcusd', priceData: [], exchangeData: {} }];
	expectGet(
		'https://api.tiingo.com/tiingo/crypto/prices?tickers=btcusd&includeRawExchangeData=true',
		crypto,
	);
	await expect(
		api.crypto.getPrices({ tickers: 'btcusd', includeRawExchangeData: true }),
	).resolves.toEqual(crypto);
});

it.each([
	['message', 'Bad search format', 'Bad search format'],
	['A', 'No match for A', 'No match for [REDACTED]'],
])(
	'retains the error reason and scrubs search input %s',
	async (query, message, reason) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ message }, { status: 400 }));
		await expect(api.symbols.search({ query })).rejects.toMatchObject({
			status: 400,
			message: 'Tiingo 400: ' + reason,
		});
	},
);
