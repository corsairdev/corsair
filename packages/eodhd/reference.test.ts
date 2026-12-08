import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { eodhd } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = createCorsair({ plugins: [eodhd({ key: 'eodhd-fixture' })] }).eodhd
	.api;

afterEach(() => jest.restoreAllMocks());

function expectGet(url: string, response: Response) {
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
			expect(new Headers(init?.headers).has('Authorization')).toBe(false);
			return response;
		});
}

describe('EODHD REST reference', () => {
	// https://eodhistoricaldata.github.io/EODHD-openapi/redoc.html
	it('uses query token auth and requests JSON historical prices', async () => {
		const response = [
			{
				date: '2022-01-03',
				open: 177.83,
				high: 182.88,
				low: 177.71,
				close: 182.01,
				adjusted_close: 179.2736,
				volume: 104487900,
			},
		];
		expectGet(
			'https://eodhd.com/api/eod/AAPL.US?from=2022-01-03&to=2022-01-03&fmt=json&api_token=eodhd-fixture',
			Response.json(response),
		);
		await expect(
			api.prices.getEod({
				ticker: 'AAPL.US',
				from: '2022-01-03',
				to: '2022-01-03',
			}),
		).resolves.toEqual(response);
	});

	// https://eodhd.com/financial-apis/exchanges-api-list-of-tickers-and-trading-hours
	it('lists supported exchanges through the JSON-only route', async () => {
		const response = [
			{
				Name: 'USA Stocks',
				Code: 'US',
				OperatingMIC: 'XNAS, XNYS, OTCM',
				Country: 'USA',
				Currency: 'USD',
				CountryISO2: 'US',
				CountryISO3: 'USA',
			},
		];
		expectGet(
			'https://eodhd.com/api/exchanges-list?api_token=eodhd-fixture',
			Response.json(response),
		);
		await expect(api.exchanges.list({})).resolves.toEqual(response);
	});

	it('uses the bracketed offset and limit to follow an identifier mapping page', async () => {
		const first = [
			{ Code: 'AAPL', Exchange: 'US', Name: 'Apple Inc', ISIN: 'US0378331005' },
		];
		const second = [
			{
				Code: 'AMZN',
				Exchange: 'US',
				Name: 'Amazon.com Inc',
				ISIN: 'US0231351067',
			},
		];
		const fetchMock = expectGet(
			'https://eodhd.com/api/id-mapping?page%5Blimit%5D=1&page%5Boffset%5D=0&fmt=json&api_token=eodhd-fixture',
			Response.json(first),
		);
		expectGet(
			'https://eodhd.com/api/id-mapping?page%5Blimit%5D=1&page%5Boffset%5D=1&fmt=json&api_token=eodhd-fixture',
			Response.json(second),
		);
		const page = await api.exchanges.getIdMapping({
			pageLimit: 1,
			pageOffset: 0,
		});
		expect(page).toEqual(first);
		await expect(
			api.exchanges.getIdMapping({
				pageLimit: 1,
				pageOffset: Array.isArray(page) ? page.length : 0,
			}),
		).resolves.toEqual(second);
		expect(fetchMock).toHaveBeenCalledTimes(2);
	});

	it('encodes the symbol search path and preserves the search response', async () => {
		const response = [
			{
				Code: 'AAPL',
				Exchange: 'US',
				Name: 'Apple Inc',
				Type: 'Common Stock',
				Country: 'USA',
				Currency: 'USD',
				ISIN: 'US0378331005',
				previousClose: 230.76,
				previousCloseDate: '2024-10-23',
			},
		];
		expectGet(
			'https://eodhd.com/api/search/Apple%20Inc?limit=1&fmt=json&api_token=eodhd-fixture',
			Response.json(response),
		);
		await expect(
			api.symbols.search({ query: 'Apple Inc', limit: 1 }),
		).resolves.toEqual(response);
	});

	// https://eodhd.com/financial-apis/api-limits
	it('preserves the daily quota reason and suppresses endpoint retries', async () => {
		const reason =
			'API Rate Limit Exceeded. Please, contact our support team: support@eodhistoricaldata.com';
		const fetchMock = expectGet(
			'https://eodhd.com/api/eod/AAPL.US?fmt=json&api_token=eodhd-fixture',
			new Response(reason, { status: 402 }),
		);
		const result = api.prices.getEod({ ticker: 'AAPL.US' });
		await expect(result).rejects.toBeInstanceOf(ApiError);
		await expect(result).rejects.toMatchObject({
			status: 402,
			message: `Eodhd 402: ${reason}`,
		});
		await expect(
			result.catch(errorHandlers.DAILY_QUOTA_ERROR.match),
		).resolves.toBe(true);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});
});

// EODHD Academy documents the live envelope and its bracketed paging inputs.
// https://course.eodhd.com/lessons/dfx-commodity-series-anatomy
it('preserves the commodity observation envelope and its page link', async () => {
	const response = {
		meta: {
			name: 'Crude Oil Prices: West Texas Intermediate (WTI) - Cushing, Oklahoma',
			interval: 'monthly',
			unit: 'Dollars per Barrel',
			offset: 0,
			limit: 1,
			total: 486,
		},
		data: [{ date: '2026-06-01', value: 70.56 }],
		links: {
			next: 'https://eodhd.com/api/commodities/historical/WTI?interval=monthly&page%5Blimit%5D=1&page%5Boffset%5D=1',
		},
	};
	expectGet(
		'https://eodhd.com/api/commodities/historical/WTI?interval=monthly&page%5Blimit%5D=1&fmt=json&api_token=eodhd-fixture',
		Response.json(response),
	);
	await expect(
		api.economics.getCommodityHistoricalData({
			code: 'WTI',
			interval: 'monthly',
			pageLimit: 1,
		}),
	).resolves.toEqual(response);
});

// https://eodhd.com/financial-apis/live-v2-for-us-stocks-extended-quotes-2025
it('preserves the per-symbol delayed quotes and nullable fields', async () => {
	const response = {
		meta: { count: 2 },
		data: {
			'AAPL.US': {
				symbol: 'AAPL.US',
				exchange: 'XNAS',
				lastTradePrice: 327.5,
				changePercent: null,
			},
			'MSFT.US': {
				symbol: 'MSFT.US',
				exchange: 'XNAS',
				lastTradePrice: 512.09,
				currency: 'USD',
			},
		},
		links: { next: null },
	};
	expectGet(
		'https://eodhd.com/api/us-quote-delayed?s=AAPL.US%2CMSFT.US&fmt=json&api_token=eodhd-fixture',
		Response.json(response),
	);
	await expect(
		api.prices.getUSQuoteDelayed({ s: 'AAPL.US,MSFT.US' }),
	).resolves.toEqual(response);
});

it('follows a Cboe indices link using the account token', async () => {
	const row = {
		id: 'BAT20P',
		type: 'cboe-index',
		attributes: {
			region: 'Austria',
			index_code: 'BAT20P',
			feed_type: 'snapshot_official_closing',
			date: '2017-04-12',
			index_close: 10549.68,
			index_divisor: 4269150.786625,
		},
	};
	const link = 'https://eodhd.com/api/cboe/indices?page%5Boffset%5D=1';
	expectGet(
		'https://eodhd.com/api/cboe/indices?fmt=json&api_token=eodhd-fixture',
		Response.json({
			meta: { total: 2 },
			data: [row],
			links: { next: `${link}&api_token=eodhd-fixture` },
		}),
	);
	const second = { meta: { total: 2 }, data: [], links: { next: null } };
	expectGet(
		'https://eodhd.com/api/cboe/indices?fmt=json&page%5Boffset%5D=1&api_token=eodhd-fixture',
		Response.json(second),
	);
	const page = await api.cboe.listIndices({});
	expect(page?.links?.next).toBe(link);
	await expect(
		api.cboe.listIndices({ nextPageUrl: page?.links?.next ?? undefined }),
	).resolves.toEqual(second);
});

it.each([
	{ path: 'fundamentals', call: api.fundamentals.getFundamentalData },
	{ path: 'v1.1/fundamentals', call: api.fundamentals.getExtended },
])(
	'preserves EODHD keyed statements and a selected scalar on /$path',
	async ({ path, call }) => {
		const statement = {
			Financials: {
				Balance_Sheet: {
					quarterly: { '2024-06-30': { totalAssets: '331612000000' } },
				},
			},
			Earnings: { History: { '2024-06-30': { epsActual: 1.4 } } },
			Holders: {
				Institutions: { '0': { name: 'Fixture Fund', totalShares: 4 } },
			},
			InsiderTransactions: {
				'0': { date: '2024-06-30', transactionAmount: 3 },
			},
			outstandingShares: {
				annual: { '0': { date: '2024-06-30', shares: 10 } },
			},
		};
		const base =
			'https://eodhd.com/api/' +
			path +
			'/AAPL.US?api_token=eodhd-fixture&fmt=json';
		expectGet(base, Response.json(statement));
		await expect(call({ ticker: 'AAPL.US' })).resolves.toEqual(statement);

		const filter =
			'Financials::Balance_Sheet::quarterly::2024-06-30::totalAssets';
		expectGet(
			base + '&filter=' + encodeURIComponent(filter),
			Response.json('331612000000'),
		);
		await expect(call({ ticker: 'AAPL.US', filter })).resolves.toBe(
			'331612000000',
		);
	},
);

it('omits blank filters and validates the full result as JSON', async () => {
	const request = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ General: { Code: 'AAPL' } }));
	await expect(
		api.fundamentals.getFundamentalData({ ticker: 'AAPL.US', filter: ' ' }),
	).resolves.toMatchObject({ General: { Code: 'AAPL' } });
	expect(
		new URL(String(request.mock.calls[0]?.[0])).searchParams.has('filter'),
	).toBe(false);
});

it('distinguishes a JSON scalar from a proxy text response', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response('upstream unavailable', { status: 200 }),
		)
		.mockResolvedValueOnce(Response.json('AAPL'));
	const input = { ticker: 'AAPL.US', filter: 'General::Code' };
	await expect(api.fundamentals.getFundamentalData(input)).rejects.toThrow(
		'not JSON',
	);
	await expect(api.fundamentals.getFundamentalData(input)).resolves.toBe(
		'AAPL',
	);
});
