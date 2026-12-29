import { ApiError, request } from 'corsair/http';
import { headout } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;

function ctx() {
	return { key: 'test-key', options: {} } as never;
}

function calls() {
	const plugin = headout({ key: 'test-key' });
	if (!plugin.endpoints) throw new Error('missing endpoints');
	return plugin.endpoints;
}

function sent() {
	return {
		config: mockRequest.mock.calls[0]?.[0],
		options: mockRequest.mock.calls[0]?.[1],
	};
}

beforeEach(() => {
	mockRequest.mockReset();
});

describe('headout endpoints', () => {
	it('lists cities and drops images', async () => {
		mockRequest.mockResolvedValue({
			cities: [
				{ code: 'NEW_YORK', name: 'New York', image: { url: 'https://cdn' } },
			],
		});
		const result = await calls().cities.list(ctx(), {});
		expect(result).toEqual({
			cities: [{ code: 'NEW_YORK', name: 'New York' }],
		});
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://www.headout.com',
			HEADERS: { Accept: 'application/json', 'Headout-Auth': 'test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'GET',
			url: '/api/public/v2/cities/',
		});
	});

	it('lists categories for a city', async () => {
		mockRequest.mockResolvedValue({
			categories: [{ id: '24', name: 'Broadway', canonicalUrl: 'https://x' }],
		});
		const result = await calls().categories.list(ctx(), {
			city_code: 'NEW_YORK',
		});
		expect(result).toEqual({ items: [{ id: '24', name: 'Broadway' }] });
		expect(sent().options).toMatchObject({
			method: 'GET',
			url: '/api/public/v2/categories',
			query: { cityCode: 'NEW_YORK' },
		});
	});

	it('lists collections for a city', async () => {
		mockRequest.mockResolvedValue({
			collections: [{ id: '24', name: 'Broadway' }],
		});
		const result = await calls().collections.list(ctx(), {
			city_code: 'NEW_YORK',
		});
		expect(result).toEqual({ items: [{ id: '24', name: 'Broadway' }] });
		expect(sent().options).toMatchObject({
			url: '/api/public/v2/collections',
			query: { cityCode: 'NEW_YORK' },
		});
	});

	it('lists subcategories for a city', async () => {
		mockRequest.mockResolvedValue({
			subCategories: [{ id: '9', name: 'Musicals' }],
		});
		const result = await calls().subcategories.list(ctx(), {
			city_code: 'NEW_YORK',
		});
		expect(result).toEqual({ items: [{ id: '9', name: 'Musicals' }] });
		expect(sent().options).toMatchObject({
			url: '/api/public/v2/subcategories',
			query: { cityCode: 'NEW_YORK' },
		});
	});

	it('lists products and drops prices', async () => {
		mockRequest.mockResolvedValue({
			products: [{ id: '18969', name: 'Wicked', pricing: { netPrice: 10 } }],
		});
		const result = await calls().products.list(ctx(), {
			city_code: 'NEW_YORK',
			limit: 20,
		});
		expect(result).toEqual({ items: [{ id: '18969', name: 'Wicked' }] });
		expect(sent().options).toMatchObject({
			url: '/api/public/v2/products',
			query: { cityCode: 'NEW_YORK', limit: '20' },
		});
	});

	it('reads one product', async () => {
		mockRequest.mockResolvedValue({
			id: 512,
			name: 'Wicked',
			pricing: { netPrice: 10 },
		});
		const result = await calls().products.get(ctx(), { product_id: '512' });
		expect(result).toEqual({ id: '512', name: 'Wicked' });
		expect(sent().options).toMatchObject({
			url: '/api/public/v2/products/512',
		});
	});

	it('lists products in a category', async () => {
		mockRequest.mockResolvedValue({
			items: [{ id: '1', name: 'Tour', price: 40 }],
		});
		const result = await calls().products.byCategory(ctx(), {
			category_id: '3956',
			language: 'EN',
		});
		expect(result).toEqual({ items: [{ id: '1', name: 'Tour' }] });
		expect(sent().options).toMatchObject({
			url: '/api/v1/product/listing/list-by/category',
			query: { categoryId: '3956', language: 'EN' },
		});
	});

	it('lists inventory and drops prices', async () => {
		mockRequest.mockResolvedValue({
			items: [
				{
					id: '1212121',
					startDateTime: '2017-03-30T15:30:00',
					remaining: 5,
					pricing: { persons: [{ price: 100 }] },
				},
			],
		});
		const result = await calls().inventory.list(ctx(), { variant_id: '2671' });
		expect(result).toEqual({
			slots: [
				{
					id: '1212121',
					start_date_time: '2017-03-30T15:30:00',
					remaining: 5,
				},
			],
		});
		expect(sent().options).toMatchObject({
			url: '/api/public/v1/inventory/list-by/variant',
			query: { variantId: '2671' },
		});
	});

	it('rejects a city code with a slash', async () => {
		await expect(
			calls().categories.list(ctx(), { city_code: '../x' }),
		).rejects.toThrow('invalid city_code');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('strips secrets from api errors', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'GET',
					url: 'https://www.headout.com/api/public/v2/cities/?token=test-key',
				},
				{
					url: 'https://www.headout.com/api/public/v2/cities/',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: 'bad key test-key' },
				},
				'nope',
			),
		);
		const error = await calls()
			.cities.list(ctx(), {})
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.message).toBe('Headout HTTP 401');
		expect(api.url).toBe('');
		expect(api.body).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain('test-key');
	});

	it('rejects a key with control characters before sending it', async () => {
		await expect(
			calls().cities.list({ key: 'test-key\u0000', options: {} } as never, {}),
		).rejects.toThrow('api_key');
		expect(mockRequest).not.toHaveBeenCalled();
	});
});
