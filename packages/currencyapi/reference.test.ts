import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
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
			expect(Object.fromEntries(url.searchParams)).toEqual({
				...values,
				apikey: 'mock-account-key',
			});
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
	expectGet(
		'/v3/latest',
		{ format: 'xlsx' },
		new Response(new Uint8Array([80, 75, 3, 4]), {
			headers: { 'content-type': contentType },
		}),
	);
	await expect(api.rates.getLatest({ format: 'xlsx' })).resolves.toEqual({
		filename: 'currencyapi-rates-latest.xlsx',
		byteLength: 4,
		contentBase64: 'UEsDBA==',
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
