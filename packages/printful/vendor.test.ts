import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { printful } from './index';

const { api } = createCorsair({
	plugins: [printful({ key: 'mock-private-token' })],
}).printful;

beforeEach(() =>
	jest.spyOn(console, 'warn').mockImplementation(() => undefined),
);
afterEach(() => jest.restoreAllMocks());

// Printful v1 Orders, File Library and Store Information references.
it('follows the offset and limit in Printful order paging', async () => {
	const first = {
		code: 200,
		result: [{ id: 12, external_id: null, status: 'draft' }],
		paging: { total: 2, offset: 0, limit: 1 },
	};
	const second = {
		code: 200,
		result: [{ id: 13, external_id: null, status: 'draft' }],
		paging: { total: 2, offset: 1, limit: 1 },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const page = await api.legacyOrders.list({
		offset: 0,
		limit: 1,
		storeId: '123',
	});
	expect(page).toEqual(first);
	const { offset = 0, limit = 1 } = page.paging ?? {};
	await expect(
		api.legacyOrders.list({
			offset: (offset ?? 0) + (limit ?? 1),
			limit: limit ?? 1,
			storeId: '123',
		}),
	).resolves.toEqual(second);
	expect(
		fetch.mock.calls.map(([url, init]) => [url, init?.method, init?.body]),
	).toEqual([
		['https://api.printful.com/orders?offset=0&limit=1', 'GET', undefined],
		['https://api.printful.com/orders?offset=1&limit=1', 'GET', undefined],
	]);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('x-pf-store-id'),
	).toBe('123');
});

it('sends the documented file library URL body', async () => {
	const body = { url: 'http://www.example.com/files/tshirts/example.png' };
	const result = { code: 200, result: { id: 12, status: 'waiting', ...body } };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	await expect(api.legacyFiles.create(body)).resolves.toEqual(result);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://api.printful.com/files');
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual({
		url: 'http://www.example.com/files/tshirts/example.png',
	});
});

it('cancels a v1 order with DELETE and reads the order envelope', async () => {
	const result = { code: 200, result: { id: 12, status: 'canceled' } };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	await expect(api.legacyOrders.cancel({ id: '12' })).resolves.toEqual(result);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.printful.com/orders/12',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('retains the message and reason code in Printful’s 404 envelope', async () => {
	const body = {
		code: 404,
		result: 'Not Found',
		error: { reason: 'NotFound', message: 'Not Found' },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(body, { status: 404 }));
	const error = await api.legacyOrders
		.get({ id: '12' })
		.catch((failure: unknown) => failure);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 404,
		message: 'Printful 404: Not Found',
		body,
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://api.printful.com/orders/12',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
});

it('sends the private token as Bearer when reading accessible stores', async () => {
	const result = {
		code: 200,
		result: [{ id: 123, name: 'My Photos Store' }],
		paging: { total: 1, offset: 0, limit: 20 },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	await expect(api.legacyStores.list({})).resolves.toEqual(result);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://api.printful.com/stores');
	expect(init?.method).toBe('GET');
	expect(new Headers(init?.headers).get('authorization')).toBe(
		'Bearer mock-private-token',
	);
});
