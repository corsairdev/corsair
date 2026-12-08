import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { squarespace } from './index';

const { api } = createCorsair({
	plugins: [squarespace({ key: 'mock-site-key' })],
}).squarespace;

beforeEach(() =>
	jest.spyOn(console, 'warn').mockImplementation(() => undefined),
);
afterEach(() => jest.restoreAllMocks());

// Commerce API Inventory, Products, and Website Profile references.
it('uses the inventory cursor returned in the previous response', async () => {
	const cursor =
		'ewogICJhIiA6ICI2OWNhOWExZjgxNGMwYTY0MmIwMTIzYzkiLAogICJiIiA6ICJJRCIKfQ';
	const first = {
		inventory: [
			{
				descriptor: 'descriptor',
				isUnlimited: true,
				quantity: 0,
				sku: 'sku',
				variantId: 'variantId',
			},
		],
		pagination: {
			hasNextPage: true,
			nextPageCursor: cursor,
			nextPageUrl: '/1.0/commerce/inventory?cursor=' + cursor,
		},
	};
	const second = {
		inventory: [],
		pagination: { hasNextPage: false, nextPageCursor: null, nextPageUrl: null },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const page = await api.inventory.list({});
	expect(page).toEqual(first);
	await expect(
		api.inventory.list({ cursor: page.pagination?.nextPageCursor ?? '' }),
	).resolves.toEqual(second);
	expect(
		fetch.mock.calls.map(([url, init]) => [url, init?.method, init?.body]),
	).toEqual([
		['https://api.squarespace.com/1.0/commerce/inventory', 'GET', undefined],
		[
			'https://api.squarespace.com/1.0/commerce/inventory?cursor=ewogICJhIiA6ICI2OWNhOWExZjgxNGMwYTY0MmIwMTIzYzkiLAogICJiIiA6ICJJRCIKfQ',
			'GET',
			undefined,
		],
	]);
});

it('passes an inventory update with the documented idempotency header and body', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		api.inventory.adjust({
			idempotencyKey: 'stock-adjustment-01',
			incrementOperations: [{ quantity: 1, variantId: 'variantId' }],
		}),
	).resolves.toEqual({ success: true });
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://api.squarespace.com/1.0/commerce/inventory/adjustments',
	);
	expect(init?.method).toBe('POST');
	expect(new Headers(init?.headers).get('idempotency-key')).toBe(
		'stock-adjustment-01',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		incrementOperations: [{ quantity: 1, variantId: 'variantId' }],
	});
});

it('uses the v2 product delete route and accepts a 204', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		api.products.delete({ productId: 'productId' }),
	).resolves.toEqual({ success: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://api.squarespace.com/v2/commerce/products/productId',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('preserves the vendor reason for an invalid inventory cursor', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				type: 'INVALID_REQUEST_ERROR',
				subtype: 'INVALID_ARGUMENT',
				message: 'The cursor parameter contains an invalid value.',
				contextId: 'contextId',
			},
			{ status: 400 },
		),
	);
	const error = await api.inventory
		.list({ cursor: 'bad-cursor' })
		.catch((failure: unknown) => failure);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 400,
		message: 'Squarespace 400: The cursor parameter contains an invalid value.',
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://api.squarespace.com/1.0/commerce/inventory?cursor=bad-cursor',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
});

it('sends a Bearer key and descriptive User-Agent to the website profile route', async () => {
	const result = {
		id: 'id',
		siteId: 'siteId',
		currency: 'USD',
		title: 'title',
		language: 'en',
		timeZone: 'timeZone',
		url: 'url',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	await expect(api.websites.get({})).resolves.toEqual(result);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://api.squarespace.com/1.0/authorization/website');
	expect(init?.method).toBe('GET');
	const headers = new Headers(init?.headers);
	expect(headers.get('authorization')).toBe('Bearer mock-site-key');
	expect(headers.get('user-agent')).toBe('Corsair Squarespace Integration');
});
