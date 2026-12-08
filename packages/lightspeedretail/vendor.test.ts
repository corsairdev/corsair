import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { makeLightspeedRetailRequest } from './client';
import { lightspeedretail } from './index';

const options = { key: 'mock-retailer-token', store: 'fixture' };
const { api } = createCorsair({
	plugins: [lightspeedretail(options)],
}).lightspeedretail;
const id = '0624dbcd-ef13-11e6-e986-fcc1c366e772';

beforeEach(() => {
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});
afterEach(() => jest.restoreAllMocks());

it('follows the product version cursor', async () => {
	const first = {
		data: [{ id, name: 'Post Shave Balm', version: 1165 }],
		version: { min: 1165, max: 1165 },
	};
	const second = { data: [], version: { min: 1165, max: 1165 } };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const page = await api.products.list({ page_size: 1 });
	expect(page).toEqual(first);
	const cursor = (page as typeof first).version.max;
	await expect(
		api.products.list({ after: cursor, page_size: 1 }),
	).resolves.toEqual(second);
	expect(
		fetch.mock.calls.map(([url, init]) => [url, init?.method, init?.body]),
	).toEqual([
		[
			'https://fixture.retail.lightspeed.app/api/2026-10/products?page_size=1',
			'GET',
			undefined,
		],
		[
			'https://fixture.retail.lightspeed.app/api/2026-10/products?after=1165&page_size=1',
			'GET',
			undefined,
		],
	]);
});

it('creates a brand using the documented name and description', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ data: id }));
	await expect(
		api.brands.create({ name: 'Harrys', description: 'Shaving supplies' }),
	).resolves.toEqual({ data: id });
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://fixture.retail.lightspeed.app/api/2026-10/brands');
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'Harrys',
		description: 'Shaving supplies',
	});
});

it('deletes one product with the 2026-10 API', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(api.products.delete({ id })).resolves.toEqual({ success: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://fixture.retail.lightspeed.app/api/2026-10/products/0624dbcd-ef13-11e6-e986-fcc1c366e772',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('keeps the documented rate-limit reason and interprets Retry-After as an HTTP date', async () => {
	const now = Date.now();
	jest.spyOn(Date, 'now').mockReturnValue(now);
	const reset = new Date(now + 10_000).toUTCString();
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				error: 'Too Many Requests',
				message: 'Rate limiting enforced',
			},
			{
				status: 429,
				headers: {
					'Retry-After': reset,
					'X-RateLimit-Limit': '100',
					'X-RateLimit-Remaining': '0',
				},
			},
		),
	);
	const error = await makeLightspeedRetailRequest(
		{ key: options.key, options },
		{
			method: 'GET',
			path: '/api/2026-10/products',
			singleAttempt: true,
		},
	).catch((failure: unknown) => failure);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 429,
		message: 'Lightspeed Retail 429: Rate limiting enforced',
		retryAfter: Date.parse(reset) - now,
		rateLimitRemaining: 0,
		rateLimitLimit: 100,
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://fixture.retail.lightspeed.app/api/2026-10/products',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
});

it('sends the retailer token only to its configured domain', async () => {
	const result = { data: { id, name: 'Fixture Retail' } };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	await expect(api.retailer.get({})).resolves.toEqual(result);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://fixture.retail.lightspeed.app/api/2026-10/retailer',
	);
	expect(init?.method).toBe('GET');
	expect(new Headers(init?.headers).get('authorization')).toBe(
		'Bearer mock-retailer-token',
	);
});

it('returns packing slip HTML and rejects proxy or empty responses', async () => {
	const slip = '<html><title>Packing slip</title><body>Order 101</body></html>';
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(slip, { headers: { 'content-type': 'text/html' } }),
		)
		.mockResolvedValueOnce(
			new Response(
				'<html><title>Sign in</title><input type="password"></html>',
				{ headers: { 'content-type': 'text/html' } },
			),
		)
		.mockResolvedValueOnce(
			new Response('', { headers: { 'content-type': 'text/html' } }),
		);
	await expect(api.packingSlip.get({ pickListGroupID: 17 })).resolves.toEqual({
		text: slip,
		contentType: 'text/html',
	});
	await expect(api.packingSlip.get({ pickListGroupID: 17 })).rejects.toThrow(
		'not the expected packing slip',
	);
	await expect(api.packingSlip.get({ pickListGroupID: 17 })).rejects.toThrow(
		'not the expected packing slip',
	);
	expect(fetch).toHaveBeenCalledWith(
		'https://fixture.retail.lightspeed.app/api/2026-10/packing_slip/17',
		expect.objectContaining({ method: 'GET' }),
	);
});
