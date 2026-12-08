import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { strToU8, zipSync } from 'fflate';
import {
	getCurrencyapiInputSchema,
	getCurrencyapiOutputSchema,
} from './endpoints/openapi-schema';
import { currencyapi } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = createCorsair({
	plugins: [currencyapi({ key: 'mock-account-key' })],
}).currencyapi.api;
afterEach(() => jest.restoreAllMocks());

function expectGet(
	path: string,
	values: Record<string, string>,
	response: Response,
) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			const url = new URL(String(input));
			expect(url.origin).toBe('https://api.currencyapi.com');
			expect(url.pathname).toBe(path);
			expect(Object.fromEntries(url.searchParams)).toEqual(values);
			expect(new Headers(init?.headers).get('apikey')).toBe('mock-account-key');
			expect(init?.method).toBe('GET');
			return response;
		});
}

// https://currencyapi.com/docs/historical/
it('returns each billed close in a multi-date request without renaming the data keys', async () => {
	const dates = ['2022-01-31', '2022-02-28'];
	const body = {
		meta: { dates, base_currency: 'USD' },
		data: { '2022-01-31': { EUR: 0.89 }, '2022-02-28': { EUR: 0.9 } },
	};
	expectGet(
		'/v3/historical',
		{
			dates: dates.join(','),
			base_currency: 'USD',
			currencies: 'EUR',
			shape: 'compact',
		},
		Response.json(body),
	);
	await expect(
		api.rates.getHistorical({
			dates,
			base_currency: 'USD',
			currencies: ['EUR'],
			shape: 'compact',
		}),
	).resolves.toEqual(body);
});

it('returns the documented pair rate as text on request', async () => {
	expectGet(
		'/v3/rate',
		{ from: 'EUR', to: 'USD', format: 'text' },
		new Response('1.08', { headers: { 'content-type': 'text/plain' } }),
	);
	await expect(
		api.rates.getPair({ from: 'EUR', to: 'USD', format: 'text' }),
	).resolves.toEqual({ text: '1.08', contentType: 'text/plain' });
});

it('returns a spreadsheet as a file with a filename and byte length', async () => {
	const contentType =
		'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
	const workbook = zipSync({
		'[Content_Types].xml': strToU8(
			'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>',
		),
		'_rels/.rels': strToU8(
			'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>',
		),
		'xl/workbook.xml': strToU8(
			'<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Rates" sheetId="1" r:id="rId1"/></sheets></workbook>',
		),
		'xl/_rels/workbook.xml.rels': strToU8(
			'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>',
		),
		'xl/worksheets/sheet1.xml': strToU8(
			'<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData/></worksheet>',
		),
	});
	expectGet(
		'/v3/latest',
		{ format: 'xlsx' },
		new Response(new Uint8Array(workbook), {
			headers: { 'content-type': contentType },
		}),
	);
	await expect(api.rates.getLatest({ format: 'xlsx' })).resolves.toEqual({
		filename: 'currencyapi-rates-latest.xlsx',
		byteLength: workbook.byteLength,
		contentBase64: Buffer.from(workbook).toString('base64'),
		contentType,
	});
});

it('returns a CSV file and rejects an HTML error page mislabeled as CSV', async () => {
	expectGet(
		'/v3/latest',
		{ format: 'csv' },
		new Response('currency,value\nEUR,0.9\n', {
			headers: { 'content-type': 'text/csv' },
		}),
	);
	await expect(api.rates.getLatest({ format: 'csv' })).resolves.toMatchObject({
		filename: 'currencyapi-rates-latest.csv',
		text: 'currency,value\nEUR,0.9\n',
		contentType: 'text/csv',
	});
	jest.restoreAllMocks();
	expectGet(
		'/v3/latest',
		{ format: 'csv' },
		new Response('<!doctype html>', {
			headers: { 'content-type': 'text/csv' },
		}),
	);
	await expect(api.rates.getLatest({ format: 'csv' })).rejects.toThrow(
		'HTML page instead of an export',
	);
});

it('returns the requested HTML currency list', async () => {
	const headers = { 'content-type': 'text/html;charset=utf-8' };
	const html = '<html><body>EUR</body></html>';
	expectGet(
		'/v3/currencies',
		{ as_html: 'true' },
		new Response(html, { headers }),
	);
	await expect(api.currencies.list({ as_html: true })).resolves.toEqual({
		text: html,
		contentType: 'text/html;charset=utf-8',
	});
});

it('surfaces a monthly quota error without retrying or exposing request data', async () => {
	const response = Response.json(
		{ error: { code: 'quota_exceeded', message: 'mock-account-key' } },
		{ status: 429, headers: { 'retry-after': '7200' } },
	);
	const request = expectGet('/v3/latest', {}, response);
	const result = api.rates.getLatest({});
	await expect(result).rejects.toBeInstanceOf(ApiError);
	await expect(result).rejects.toMatchObject({
		status: 429,
		body: { code: 'quota_exceeded' },
		retryAfter: 7_200_000,
		message: expect.stringContaining('monthly request quota is exhausted'),
	});
	expect(request).toHaveBeenCalledTimes(1);
});

it('retries the request rate limit without using the quota retry path', async () => {
	const response = Response.json(
		{ error: { code: 'rate_limit_exceeded', message: 'Too many requests' } },
		{ status: 429, headers: { 'retry-after': '0' } },
	);
	const fetchMock = expectGet('/v3/latest', {}, response);
	const rates = { data: { EUR: { code: 'EUR', value: 0.9 } } };
	expectGet('/v3/latest', {}, Response.json(rates));
	await expect(api.rates.getLatest({})).resolves.toEqual(rates);
	expect(fetchMock).toHaveBeenCalledTimes(2);
});

it('rejects an HTML response on the default JSON route', async () => {
	expectGet(
		'/v3/latest',
		{},
		new Response('<!doctype html>', {
			headers: { 'content-type': 'text/html' },
		}),
	);
	await expect(api.rates.getLatest({})).rejects.toThrow('not JSON');
});

it('rejects a truncated XLSX package', async () => {
	expectGet(
		'/v3/latest',
		{ format: 'xlsx' },
		new Response(new Uint8Array([80, 75, 3, 4]), {
			headers: {
				'content-type':
					'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
			},
		}),
	);
	await expect(api.rates.getLatest({ format: 'xlsx' })).rejects.toThrow(
		'without a spreadsheet',
	);
});

it('rejects invalid dates and chooses the multi-date response contract', async () => {
	await expect(api.rates.getHistorical({ date: '2026-02-30' })).rejects.toThrow(
		'date',
	);
	expectGet(
		'/v3/historical',
		{ dates: '2022-01-31' },
		Response.json({ data: { '2022-01-31': { EUR: 'bad' } } }),
	);
	await expect(
		api.rates.getHistorical({ dates: ['2022-01-31'] }),
	).rejects.toThrow('documented schema');
});

it('validates exclusive conversion inputs and positional compact results', async () => {
	const convert = getCurrencyapiInputSchema('rates.convert');
	const historical = getCurrencyapiInputSchema('rates.getHistorical');
	for (const args of [
		{},
		{ value: 10, values: [20] },
		{ value: 10, shape: 'compact', round_step: 0.05 },
		{ value: 10, round_step: 1, price_ending: 0.99 },
	]) {
		expect(convert.safeParse(args).success).toBe(false);
	}
	expect(convert.safeParse({ value: 10, price_ending: 0.99 }).success).toBe(
		true,
	);
	expect(historical.safeParse({}).success).toBe(false);
	expect(
		historical.safeParse({ date: '2022-01-31', dates: ['2022-02-28'] }).success,
	).toBe(false);
	const point = '2026-09-28T00:00:00Z';
	const range = getCurrencyapiOutputSchema('rates.listRange', false);
	expect(range.safeParse({ data: { EUR: [[point, 0.9]] } }).success).toBe(true);
	expect(range.safeParse({ data: { EUR: [[0.9, point]] } }).success).toBe(
		false,
	);
	const ohlc = getCurrencyapiOutputSchema('rates.listOhlc', false);
	expect(
		ohlc.safeParse({ data: { EUR: [[point, 0.9, 1, 0.8, 0.95]] } }).success,
	).toBe(true);
	expect(ohlc.safeParse({ data: { EUR: [[point, 0.9, 1]] } }).success).toBe(
		false,
	);
});

it('preserves an exact account ID string and quota when the numeric ID is unsafe', async () => {
	const quotas = { month: { total: 200, used: 14, remaining: 186 } };
	expectGet(
		'/v3/status',
		{},
		Response.json({
			account_id: 9_007_199_254_740_992,
			account_id_str: '9007199254740993',
			quotas,
		}),
	);
	await expect(api.status.get({})).resolves.toEqual({
		account_id_str: '9007199254740993',
		quotas,
	});
});

it('rejects conflicting date selectors for conversion and pair rates', () => {
	const selectors = { date: '2022-01-31', datetime: '2022-01-31T12:00:00Z' };
	expect(
		getCurrencyapiInputSchema('rates.convert').safeParse({
			value: 10,
			...selectors,
		}).success,
	).toBe(false);
	expect(
		getCurrencyapiInputSchema('rates.getPair').safeParse({
			from: 'EUR',
			to: 'USD',
			...selectors,
		}).success,
	).toBe(false);
});

it('rejects a single-value response from a multi-value conversion', async () => {
	expectGet(
		'/v3/convert',
		{ values: '10,20' },
		Response.json({ data: { EUR: { code: 'EUR', value: 9 } } }),
	);
	await expect(api.rates.convert({ values: [10, 20] })).rejects.toThrow(
		'documented schema',
	);
});

it('retries a temporary quota code even when it matches a sent source', async () => {
	const query = {
		base_currency: 'EUR',
		currency: 'USD',
		sources: 'rate_limit_exceeded',
	};
	const request = expectGet(
		'/v3/official/compare',
		query,
		Response.json(
			{ error: { code: 'rate_limit_exceeded' } },
			{ status: 429, headers: { 'retry-after': '0' } },
		),
	);
	expectGet('/v3/official/compare', query, Response.json({}));
	await expect(
		api.official.compare({ ...query, sources: ['rate_limit_exceeded'] }),
	).resolves.toEqual({});
	expect(request).toHaveBeenCalledTimes(2);
});

it('uses normal backoff for a negative Retry-After header', async () => {
	const timeouts = jest.spyOn(globalThis, 'setTimeout');
	expectGet(
		'/v3/latest',
		{},
		Response.json(
			{ error: { code: 'rate_limit_exceeded' } },
			{ status: 429, headers: { 'retry-after': '-1' } },
		),
	);
	expectGet('/v3/latest', {}, Response.json({ data: {} }));
	await expect(api.rates.getLatest({})).resolves.toEqual({ data: {} });
	expect(timeouts).toHaveBeenCalledWith(expect.any(Function), 1000);
});
