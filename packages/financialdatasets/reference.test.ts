import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { financialdatasets } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = createCorsair({
	plugins: [financialdatasets({ key: 'fd-fixture' })],
}).financialdatasets.api;

afterEach(() => jest.restoreAllMocks());

function wire(
	url: string,
	method: string,
	answer: unknown,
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
			expect(new Headers(init?.headers).get('X-API-KEY')).toBe('fd-fixture');
			if (body === undefined) expect(init?.body).toBeUndefined();
			else expect(JSON.parse(String(init?.body))).toEqual(body);
			return Response.json(answer, { status });
		});
}

it('fetches the price snapshot with the account API key', async () => {
	const response = {
		snapshot: {
			ticker: 'AAPL',
			price: 228.68,
			day_change: 1.22,
			day_change_percent: 0.54,
		},
	};
	wire(
		'https://api.financialdatasets.ai/prices/snapshot?ticker=AAPL',
		'GET',
		response,
	);
	await expect(api.prices.getSnapshot({ ticker: 'AAPL' })).resolves.toEqual(
		response,
	);
});

it('follows the opaque cursor from an income statement list', async () => {
	const first = {
		income_statements: [
			{ ticker: 'AAPL', report_period: '2024-09-28', revenue: 391035000000 },
		],
		next_page_url:
			'https://api.financialdatasets.ai/financials/income-statements?cursor=page%2B2%3D',
	};
	const next = {
		income_statements: [
			{ ticker: 'AAPL', report_period: '2023-09-30', revenue: 383285000000 },
		],
	};
	const fetchMock = wire(
		'https://api.financialdatasets.ai/financials/income-statements?ticker=AAPL&period=annual&limit=25',
		'GET',
		first,
	);
	wire(
		'https://api.financialdatasets.ai/financials/income-statements?cursor=page%2B2%3D',
		'GET',
		next,
	);
	const page = await api.financials.getIncomeStatements({
		ticker: 'AAPL',
		period: 'annual',
		limit: 25,
	});
	expect(page).toEqual(first);
	const cursor =
		new URL(page?.next_page_url ?? '').searchParams.get('cursor') ?? '';
	await expect(
		api.financials.getIncomeStatements({ cursor, limit: 25 }),
	).resolves.toEqual(next);
	expect(fetchMock).toHaveBeenCalledTimes(2);
});

it('keeps the documented authentication failure reason', async () => {
	const response = {
		error: 'Unauthorized',
		message: 'Invalid API key provided',
	};
	wire(
		'https://api.financialdatasets.ai/financial-metrics?ticker=AAPL&period=annual',
		'GET',
		response,
		undefined,
		401,
	);
	const result = api.metrics.list({ ticker: 'AAPL', period: 'annual' });
	await expect(result).rejects.toBeInstanceOf(ApiError);
	await expect(result).rejects.toMatchObject({
		status: 401,
		body: response,
		message: 'FinancialDatasets 401: Invalid API key provided',
	});
	await expect(result.catch(errorHandlers.AUTH_ERROR.match)).resolves.toBe(
		true,
	);
});

it('posts the documented screener filters as a JSON lookup', async () => {
	const query = {
		filters: [
			{ field: 'revenue', operator: 'gt' as const, value: 100000000 },
			{ field: 'pe_ratio', operator: 'lt' as const, value: 20 },
		],
	};
	const response = {
		results: [
			{
				ticker: 'AA',
				pe_ratio: 8.37,
				report_period: '2025-09-30',
				currency: 'USD',
				revenue: 12868000000,
			},
			{
				ticker: 'AAL',
				pe_ratio: 14.65,
				report_period: '2025-09-30',
				currency: 'USD',
				revenue: 54294000000,
			},
		],
	};
	wire(
		'https://api.financialdatasets.ai/financials/search/screener',
		'POST',
		response,
		query,
	);
	await expect(api.financials.searchFinancials(query)).resolves.toEqual(
		response,
	);
});

it('looks up annual financial metrics', async () => {
	const response = {
		financial_metrics: [
			{ ticker: 'AAPL', period: 'annual', price_to_earnings_ratio: 33.54 },
		],
	};
	wire(
		'https://api.financialdatasets.ai/financial-metrics?ticker=AAPL&period=annual&limit=1',
		'GET',
		response,
	);
	await expect(
		api.metrics.list({ ticker: 'AAPL', period: 'annual', limit: 1 }),
	).resolves.toEqual(response);
});

it('repeats filing type query parameters rather than joining them', async () => {
	jest.spyOn(globalThis, 'fetch').mockImplementationOnce(async (input) => {
		const url = new URL(String(input));
		expect(url.pathname).toBe('/filings');
		expect(url.searchParams.getAll('filing_type')).toEqual(['10-Q', '10-K']);
		return Response.json({ filings: [] });
	});
	await expect(
		api.filings.list({ ticker: 'AAPL', filing_type: ['10-Q', '10-K'] }),
	).resolves.toEqual({ filings: [] });
});

it('returns the provider delay on a filing request that is still processing', async () => {
	const requestId = '48805604-29b5-431f-ae85-7a405d576984';
	jest.spyOn(globalThis, 'fetch').mockImplementationOnce(async (input) => {
		expect(String(input)).toBe(
			'https://api.financialdatasets.ai/filings/items/requests/' + requestId,
		);
		return Response.json(
			{ status: 'processing', request_id: requestId },
			{ status: 202, headers: { 'Retry-After': '30' } },
		);
	});
	await expect(
		api.filings.getFilingItemsRequestResult({ request_id: requestId }),
	).resolves.toEqual({
		status: 'processing',
		request_id: requestId,
		retryAfterMs: 30000,
	});
});

it('scrubs the normalized key and an unsolicited email address from provider errors', async () => {
	const padded = createCorsair({
		plugins: [financialdatasets({ key: '  fixture-padded-key  ' })],
	}).financialdatasets.api;
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (_input, init) => {
			expect(new Headers(init?.headers).get('x-api-key')).toBe(
				'fixture-padded-key',
			);
			return Response.json(
				{ message: 'Invalid fixture-padded-key for fixture@example.test' },
				{ status: 403 },
			);
		});
	const error = await padded.prices
		.getSnapshot({ ticker: 'AAPL' })
		.catch((error: unknown) => error);
	expect(error).toBeInstanceOf(ApiError);
	expect(JSON.stringify(error)).not.toMatch(
		/fixture-padded-key|fixture@example[.]test/,
	);
});

it('rejects the screener in operator with a scalar value', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.financials.searchFinancials({
			filters: [{ field: 'ticker', operator: 'in', value: 'AAPL' }],
		}),
	).rejects.toThrow(/filters/);
	expect(fetch).not.toHaveBeenCalled();
});
