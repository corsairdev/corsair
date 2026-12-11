import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { finnhubEndpointMeta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import { finnhub } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = createCorsair({ plugins: [finnhub({ key: 'finnhub-fixture' })] })
	.finnhub.api;
const quote = {
	c: 261.74,
	h: 263.31,
	l: 260.68,
	o: 261.07,
	pc: 259.45,
	t: 1796060700,
};

afterEach(() => jest.restoreAllMocks());

function expectRequest(
	url: string,
	method: string,
	response: unknown,
	body?: unknown,
	status = 200,
) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			const actual = new URL(String(input));
			const expected = new URL(url);
			actual.searchParams.sort();
			expected.searchParams.sort();
			expect(actual.href).toBe(expected.href);
			expect(init?.method).toBe(method);
			expect(new Headers(init?.headers).get('x-finnhub-token')).toBe(
				'finnhub-fixture',
			);
			if (body === undefined) {
				expect(init?.body).toBeUndefined();
			} else {
				expect(new Headers(init?.headers).get('content-type')).toBe(
					'application/json',
				);
				expect(JSON.parse(String(init?.body))).toEqual(body);
			}
			return Response.json(response, { status });
		});
}

describe('Finnhub REST reference', () => {
	// https://finnhub.io/docs/api#quote
	it('reads a quote using the account token header', async () => {
		expectRequest('https://finnhub.io/api/v1/quote?symbol=AAPL', 'GET', quote);
		await expect(api.stocks.getQuote({ symbol: 'AAPL' })).resolves.toEqual(
			quote,
		);
	});

	// https://finnhub.io/docs/api#tick-data
	it('reads the next tick page using the returned count and skip', async () => {
		const first = {
			s: 'AAPL',
			skip: 0,
			count: 1,
			total: 2,
			v: [100],
			p: [265.02],
			t: [1776864600000],
			x: ['Q'],
			c: [[]],
		};
		const second = {
			s: 'AAPL',
			skip: 1,
			count: 1,
			total: 2,
			v: [50],
			p: [265.06],
			t: [1776864600001],
			x: ['Q'],
			c: [[]],
		};
		const fetchMock = expectRequest(
			'https://finnhub.io/api/v1/stock/tick?symbol=AAPL&date=2026-04-22&limit=1&skip=0&format=json',
			'GET',
			first,
		);
		expectRequest(
			'https://finnhub.io/api/v1/stock/tick?symbol=AAPL&date=2026-04-22&limit=1&skip=1&format=json',
			'GET',
			second,
		);
		const page = await api.stocks.getTick({
			symbol: 'AAPL',
			date: '2026-04-22',
			limit: 1,
			skip: 0,
		});
		expect(page).toEqual(first);
		const skip = Number(page.skip) + Number(page.count);
		await expect(
			api.stocks.getTick({
				symbol: 'AAPL',
				date: '2026-04-22',
				limit: 1,
				skip,
			}),
		).resolves.toEqual(second);
		expect(fetchMock).toHaveBeenCalledTimes(2);
	});

	it('preserves the provider error body and classifies invalid credentials', async () => {
		const body = { error: 'Invalid API key' };
		expectRequest(
			'https://finnhub.io/api/v1/quote?symbol=AAPL',
			'GET',
			body,
			undefined,
			401,
		);
		const result = api.stocks.getQuote({ symbol: 'AAPL' });
		await expect(result).rejects.toBeInstanceOf(ApiError);
		await expect(result).rejects.toMatchObject({
			status: 401,
			body,
			message: 'Finnhub 401: Invalid API key',
		});
		await expect(result.catch(errorHandlers.AUTH_ERROR.match)).resolves.toBe(
			true,
		);
	});

	// https://finnhub.io/docs/api#ai-copilot
	it('sends the documented Copilot JSON body as a destructive operation', async () => {
		const body = {
			messages: [
				{ role: 'system', content: 'Be precise and concise.' },
				{ role: 'user', content: 'What is the current price of NVDA?' },
			],
		};
		const response = {
			content: 'The latest quote is 180.35.',
			tickers: [],
			widgets: ['price'],
			relatedQueries: ['What is the daily change?'],
		};
		expectRequest('https://finnhub.io/api/v1/ai-chat', 'POST', response, body);
		await expect(api.copilot.chat(body)).resolves.toEqual(response);
		expect(finnhubEndpointMeta['copilot.chat'].riskLevel).toBe('destructive');
	});

	// https://finnhub.io/docs/api#filings-search
	it('sends a filings search as a read with an exact JSON body', async () => {
		const body = {
			query: 'artificial intelligence',
			symbols: 'AAPL,GOOGL,TSLA',
			fromDate: '2010-01-01',
			toDate: '2022-09-30',
		};
		const response = { count: 0, took: 7, page: 1, filings: [] };
		expectRequest(
			'https://finnhub.io/api/v1/global-filings/search',
			'POST',
			response,
			body,
		);
		await expect(api.globalFilings.search(body)).resolves.toEqual(response);
		expect(finnhubEndpointMeta['globalFilings.search'].riskLevel).toBe('read');
	});
});

it('accepts the company profile employee count as reported in the reference', async () => {
	const output = { name: 'Apple Inc', employeeTotal: '137000' };
	expectRequest(
		'https://finnhub.io/api/v1/stock/profile?symbol=AAPL',
		'GET',
		output,
	);
	await expect(
		api.stocks.getCompanyProfile({ symbol: 'AAPL' }),
	).resolves.toEqual(output);
});

it('keeps a quoted fragment of a Copilot prompt out of the error', async () => {
	const body = {
		messages: [
			{
				role: 'user',
				content: 'Check holdings for fixture@example.test today',
			},
		],
	};
	expectRequest(
		'https://finnhub.io/api/v1/ai-chat',
		'POST',
		{ error: 'Blocked fixture@example.test' },
		body,
		400,
	);
	const error = await api.copilot.chat(body).catch((error: unknown) => error);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({ status: 400, body: undefined });
	expect(JSON.stringify(error)).not.toContain('fixture@example.test');
});

it('rejects conflicting or incomplete selectors before sending an API request', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.stocks.getSimilarityIndex({ freq: 'annual' }),
	).rejects.toThrow(/symbol/i);
	await expect(
		api.etfs.getHoldings({ symbol: 'SPY', skip: 1, date: '2026-01-06' }),
	).rejects.toThrow(/skip/i);
	await expect(
		api.stocks.getTick({
			symbol: 'AAPL',
			date: '2026-01-06',
			limit: 25001,
			skip: 0,
		}),
	).rejects.toThrow(/limit/i);
	expect(fetch).not.toHaveBeenCalled();
});

it('keeps a caller-defined indicator query name out of API errors', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ error: 'Invalid parameter fixture-private-label' },
				{ status: 400 },
			),
		);
	const error = await api.technicalAnalysis
		.getIndicator({
			symbol: 'AAPL',
			resolution: 'D',
			from: 1583098857,
			to: 1584308457,
			indicator: 'rsi',
			indicatorFields: { 'fixture-private-label': 3 },
		})
		.catch((error: unknown) => error);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({ status: 400 });
	expect(JSON.stringify(error)).not.toContain('fixture-private-label');
});
