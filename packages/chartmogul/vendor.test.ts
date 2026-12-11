import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { makeChartMogulRequest } from './client';
import { chartmogul } from './index';

const key = 'mock-chartmogul-key';
const { api } = createCorsair({ plugins: [chartmogul({ key })] }).chartmogul;
const customer = 'cus_ee325d54-7ab4-421b-cdb2-eb6b9e546034';
const source = 'ds_fef05d54-47b4-431b-aed2-eb6b9e545430';

beforeEach(() => {
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});
afterEach(() => jest.restoreAllMocks());

it('passes the customer cursor returned by ChartMogul', async () => {
	const first = {
		entries: [{ uuid: customer, external_id: 'cus_0001' }],
		has_more: true,
		cursor: 'aabbccdd',
	};
	const second = { entries: [], has_more: false, cursor: null };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const page = await api.customers.list({ per_page: 50 });
	expect(page).toEqual(first);
	const cursor = page.cursor ?? undefined;
	await expect(api.customers.list({ per_page: 50, cursor })).resolves.toEqual(
		second,
	);
	expect(
		fetch.mock.calls.map(([url, init]) => [url, init?.method, init?.body]),
	).toEqual([
		['https://api.chartmogul.com/v1/customers?per_page=50', 'GET', undefined],
		[
			'https://api.chartmogul.com/v1/customers?cursor=aabbccdd&per_page=50',
			'GET',
			undefined,
		],
	]);
});

it('creates a customer using the documented source and external ID', async () => {
	const result = {
		uuid: customer,
		data_source_uuid: source,
		external_id: 'cus_0001',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	await expect(
		api.customers.create({ data_source_uuid: source, external_id: 'cus_0001' }),
	).resolves.toEqual(result);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://api.chartmogul.com/v1/customers');
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual({
		data_source_uuid: 'ds_fef05d54-47b4-431b-aed2-eb6b9e545430',
		external_id: 'cus_0001',
	});
});

it('deletes the customer with the documented exclude parameter', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		api.customers.delete({ customer_uuid: customer, exclude: true }),
	).resolves.toEqual({ success: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://api.chartmogul.com/v1/customers/cus_ee325d54-7ab4-421b-cdb2-eb6b9e546034?exclude=true',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('reports the documented rate-limit message', async () => {
	const message = 'Your request rate has exceeded our rate limit.';
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ error: message }, { status: 429 }));
	const error = await makeChartMogulRequest(
		{ key, options: {} },
		{ method: 'GET', path: '/v1/ping', singleAttempt: true },
	).catch((failure: unknown) => failure);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 429,
		message: `ChartMogul 429: ${message}`,
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://api.chartmogul.com/v1/ping',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
});

it('sends Basic authentication with an empty password', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ data: 'pong!' }));
	await expect(api.account.ping({})).resolves.toEqual({ data: 'pong!' });
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://api.chartmogul.com/v1/ping');
	expect(init?.method).toBe('GET');
	expect(new Headers(init?.headers).get('authorization')).toBe(
		`Basic ${Buffer.from('mock-chartmogul-key:').toString('base64')}`,
	);
});

it('imports invoices using the documented nested body', async () => {
	const invoices = [
		{
			customer_external_id: 'cus_0001',
			data_source_uuid: source,
			external_id: 'inv_0001',
			date: '2025-11-10 00:00:00',
			currency: 'USD',
			line_items: [{ type: 'one_time', amount_in_cents: 2500, quantity: 1 }],
			transactions: [
				{ date: '2025-11-10 00:00:00', type: 'payment', result: 'successful' },
			],
		},
	];
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ invoices: [] }));
	await api.invoices.createById({ invoices });
	expect(fetch).toHaveBeenCalledWith(
		'https://api.chartmogul.com/v1/import/invoices',
		expect.objectContaining({
			method: 'POST',
			body: JSON.stringify({ invoices }),
		}),
	);
});

it('uses the UUID-less route only with a complete external selector', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ disabled: true }));
	await expect(
		// @ts-expect-error Missing the required data-source selector.
		api.transactions.disable({ external_id: 'trans_00241', disabled: true }),
	).rejects.toThrow(/data_source_uuid/);
	await expect(
		api.transactions.disable({
			external_id: '',
			data_source_uuid: source,
			disabled: true,
		}),
	).rejects.toThrow(/external_id/);
	expect(fetch).not.toHaveBeenCalled();
	await api.transactions.disable({
		external_id: 'trans_00241',
		data_source_uuid: source,
		disabled: true,
	});
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(new URL(String(url)).pathname).toBe('/v1/transactions/disabled_state');
	expect(Object.fromEntries(new URL(String(url)).searchParams)).toEqual({
		external_id: 'trans_00241',
		data_source_uuid: source,
	});
	expect(init?.method).toBe('PATCH');
	expect(init?.body).toBe('{"disabled":true}');
});

it('normalizes copied CFL and exposes fractional metrics', async () => {
	const response = {
		entries: [
			{ date: '2026-10-31', value: 109900, 'percentage-change': 690.65 },
		],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json(response));
	for (const filters of [
		"currency~ANY~'USD'",
		'filters=currency~ANY~%27USD%27',
	]) {
		const result = await api.metrics.getMrr({
			start: '2026-08-01',
			end: '2026-10-31',
			interval: 'month',
			filters,
		});
		expect(result.entries?.[0]?.['percentage-change']).toBe(690.65);
	}
	const urls = fetch.mock.calls.map(([url]) => String(url));
	expect(urls[0]).toBe(urls[1]);
	expect(new URL(urls[0] ?? '').searchParams.get('filters')).toBe(
		"currency~ANY~'USD'",
	);
});

it('requires each custom attribute value and accepts numeric values', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ custom: { age: 8 } }));
	const custom = [{ type: 'Integer', key: 'age', value: 8 }];
	await api.customers.attributes({ customer_uuid: customer, custom });
	expect(fetch).toHaveBeenCalledWith(
		'https://api.chartmogul.com/v1/customers/cus_ee325d54-7ab4-421b-cdb2-eb6b9e546034/attributes/custom',
		expect.objectContaining({
			method: 'POST',
			body: JSON.stringify({ custom }),
		}),
	);
});

it('masks numeric custom attributes echoed by ChartMogul', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json(
				{ message: 'Attribute age cannot be 8', age: 8 },
				{ status: 422 },
			),
		);
	const failure = await api.customers
		.attributes({
			customer_uuid: customer,
			custom: [{ type: 'Integer', key: 'age', value: 8 }],
		})
		.catch((error: unknown) => error);
	expect(failure).toBeInstanceOf(ApiError);
	const error = failure as ApiError;
	expect(error.status).toBe(422);
	expect(Object.values(error.body as Record<string, unknown>)).not.toContain(8);
	expect(error.message).toContain('cannot be [REDACTED]');
});
