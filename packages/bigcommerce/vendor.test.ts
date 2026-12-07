import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { makeBigCommerceRequest } from './client';
import { bigcommerce } from './index';

const options = { key: 'mock-token', storeHash: 'storehash' };
const { api } = createCorsair({ plugins: [bigcommerce(options)] }).bigcommerce;

beforeEach(() =>
	jest.spyOn(console, 'warn').mockImplementation(() => undefined),
);
afterEach(() => jest.restoreAllMocks());

// Catalog REST reference, Working with Products, and documented error envelopes.
it('follows the documented page and limit parameters', async () => {
	const first = {
		data: [],
		meta: {
			pagination: {
				total: 25,
				count: 5,
				per_page: 5,
				current_page: 1,
				total_pages: 5,
				links: { next: '?limit=5&page=2', current: '?limit=5&page=1' },
				too_many: false,
			},
		},
	};
	const second = {
		data: [],
		meta: {
			pagination: {
				...first.meta.pagination,
				current_page: 2,
				links: { next: '?limit=5&page=3', current: '?limit=5&page=2' },
			},
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const page = await api.products.list({ limit: 5, page: 1 });
	expect(page).toEqual(first);
	const next = new URLSearchParams(page.meta?.pagination?.links?.next ?? '');
	await expect(
		api.products.list({
			limit: Number(next.get('limit')),
			page: Number(next.get('page')),
		}),
	).resolves.toEqual(second);
	expect(
		fetch.mock.calls.map(([url, init]) => [url, init?.method, init?.body]),
	).toEqual([
		[
			'https://api.bigcommerce.com/stores/storehash/v3/catalog/products?page=1&limit=5',
			'GET',
			undefined,
		],
		[
			'https://api.bigcommerce.com/stores/storehash/v3/catalog/products?page=2&limit=5',
			'GET',
			undefined,
		],
	]);
});

it('sends the product creation body in the catalog reference', async () => {
	const body = {
		name: 'Smith Journal 13',
		type: 'physical' as const,
		weight: 0,
		price: 0,
		categories: [0],
	};
	const result = { data: { id: 158, ...body }, meta: {} };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result, { status: 201 }));
	await expect(api.products.create(body)).resolves.toEqual(result);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://api.bigcommerce.com/stores/storehash/v3/catalog/products',
	);
	expect(init?.method).toBe('POST');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'Smith Journal 13',
		type: 'physical',
		weight: 0,
		price: 0,
		categories: [0],
	});
});

it('uses the individual product delete route and accepts a 204', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(api.products.delete({ product_id: 158 })).resolves.toBeDefined();
	expect(fetch).toHaveBeenCalledWith(
		'https://api.bigcommerce.com/stores/storehash/v3/catalog/products/158',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('maps a catalog problem details body to ApiError', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				status: 404,
				title: 'The requested resource was not found.',
				type: 'https://developer.bigcommerce.com/api-docs/getting-started/api-status-codes',
			},
			{ status: 404 },
		),
	);
	const error = await api.products
		.get({ product_id: 158 })
		.catch((failure: unknown) => failure);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 404,
		message: 'BigCommerce 404: The requested resource was not found.',
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://api.bigcommerce.com/stores/storehash/v3/catalog/products/158',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
});

it('pairs the store hash with the X-Auth-Token credential', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ name: 'My Store' }));
	await expect(api.store.getStoreInformation({})).resolves.toEqual({
		name: 'My Store',
	});
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://api.bigcommerce.com/stores/storehash/v2/store');
	expect(init?.method).toBe('GET');
	expect(new Headers(init?.headers).get('x-auth-token')).toBe('mock-token');
	expect(new Headers(init?.headers).has('authorization')).toBe(false);
});

it('treats the quota reset header as milliseconds and preserves quota fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{ status: 429, title: 'Too Many Requests' },
			{
				status: 429,
				headers: {
					'X-Rate-Limit-Time-Reset-Ms': '1250',
					'X-Rate-Limit-Requests-Left': '0',
					'X-Rate-Limit-Requests-Quota': '150',
				},
			},
		),
	);
	await expect(
		makeBigCommerceRequest(
			{ key: options.key, options },
			{ method: 'GET', path: '/v3/catalog/products', singleAttempt: true },
		),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 1250,
		rateLimitRemaining: 0,
		rateLimitLimit: 150,
	});
});

it('scrubs the storefront token from BigCommerce error diagnostics', async () => {
	const supplied = 'mock-storefront-jwt';
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				title: `Could not revoke ${supplied}`,
			},
			{ status: 400 },
		),
	);
	const error = await makeBigCommerceRequest(
		{ key: options.key, options },
		{
			method: 'DELETE',
			path: '/v3/storefront/api-token',
			headers: { 'Sf-Api-Token': supplied },
		},
	).catch((failure: unknown) => failure);
	expect(error).toMatchObject({
		status: 400,
		message: 'BigCommerce 400: Could not revoke [REDACTED]',
		body: { title: 'Could not revoke [REDACTED]' },
	});
});

it('returns an exhausted daily quota without replaying the request', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				title: 'Daily API quota exhausted',
			},
			{ status: 429, headers: { 'X-Rate-Limit-Time-Reset-Ms': '10' } },
		),
	);
	await expect(
		makeBigCommerceRequest(
			{ key: options.key, options },
			{
				method: 'GET',
				path: '/v3/catalog/products',
			},
		),
	).rejects.toMatchObject({
		status: 429,
		message: 'BigCommerce 429: Daily API quota exhausted',
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});
