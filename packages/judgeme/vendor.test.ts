import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { judgeme } from './index';

const { api } = createCorsair({
	plugins: [
		judgeme({ key: 'mock-private-token', shopDomain: 'fixture.myshopify.com' }),
	],
}).judgeme;
const callback =
	'https://example.com/webhook/fixture.myshopify.com/settings/updated';

beforeEach(() => {
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});
afterEach(() => jest.restoreAllMocks());

it('uses the documented review paging parameters', async () => {
	const first = {
		current_page: 1,
		per_page: 1,
		reviews: [{ id: 111, rating: 5 }],
	};
	const second = { current_page: 2, per_page: 1, reviews: [] };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const page = await api.reviews.list({ page: 1, per_page: 1 });
	expect(page).toEqual(first);
	await expect(
		api.reviews.list({ page: (page.current_page ?? 0) + 1, per_page: 1 }),
	).resolves.toEqual(second);
	for (const [index, [url, init]] of fetch.mock.calls.entries()) {
		const request = new URL(String(url));
		expect(request.origin + request.pathname).toBe(
			'https://api.judge.me/api/v1/reviews',
		);
		expect(Object.fromEntries(request.searchParams)).toEqual({
			page: String(index + 1),
			per_page: '1',
			shop_domain: 'fixture.myshopify.com',
		});
		expect(init).toMatchObject({ method: 'GET', body: undefined });
	}
});

it('creates the webhook with the documented nested body', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json({
			shop_id: 111,
			shop_domain: 'fixture.myshopify.com',
			webhook: {
				id: 111,
				failure_count: 0,
				key: 'review/created',
				url: callback,
			},
		}),
	);
	await expect(
		api.webhooks.create({ webhook: { key: 'review/created', url: callback } }),
	).resolves.toMatchObject({ webhook: { id: 111 } });
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://api.judge.me/api/v1/webhooks?shop_domain=fixture.myshopify.com',
	);
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual({
		webhook: { key: 'review/created', url: callback },
	});
});

it('deletes webhook matches using the documented JSON selector', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({}));
	await expect(
		api.webhooks.deleteMany({ key: 'review/created', url: callback }),
	).resolves.toEqual({});
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://api.judge.me/api/v1/webhooks?shop_domain=fixture.myshopify.com',
	);
	expect(init?.method).toBe('DELETE');
	expect(JSON.parse(String(init?.body))).toEqual({
		key: 'review/created',
		url: callback,
	});
});

it('preserves the invalid token error reason', async () => {
	const message = 'Failed to authenticate. Shop domain or Api Token is wrong';
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ error: message }, { status: 401 }));
	const error = await api.shops.get({}).catch((failure: unknown) => failure);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 401,
		message: `Judge.me 401: ${message}`,
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://api.judge.me/api/v1/shops/info?shop_domain=fixture.myshopify.com',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
});

it('binds the X-Api-Token header to the configured shop query', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ shop_id: 111, shop_domain: 'fixture.myshopify.com' }),
		);
	await expect(api.shops.get({})).resolves.toMatchObject({ shop_id: 111 });
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://api.judge.me/api/v1/shops/info?shop_domain=fixture.myshopify.com',
	);
	expect(init?.method).toBe('GET');
	expect(new Headers(init?.headers).get('x-api-token')).toBe(
		'mock-private-token',
	);
	expect(new Headers(init?.headers).has('authorization')).toBe(false);
});

it('returns the review count and encoded widget markup', async () => {
	const markup = '<div class="jdgm-widget">Review widget</div>';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ count: 111 }))
		.mockResolvedValueOnce(
			new Response(markup, { headers: { 'content-type': 'text/html' } }),
		);
	await expect(api.reviews.count({})).resolves.toEqual({ count: 111 });
	await expect(api.widgets.getPreviewBadge({ id: 123 })).resolves.toEqual({
		text: markup,
		contentType: 'text/html',
	});
});
