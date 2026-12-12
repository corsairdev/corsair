import { ApiError, request } from 'corsair/http';
import { instacart } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;

function ctx() {
	return { key: 'test-key', options: {} } as never;
}

function calls() {
	const plugin = instacart({ key: 'test-key' });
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

describe('instacart endpoints', () => {
	it('creates a recipe page', async () => {
		mockRequest.mockResolvedValue({
			products_link_url: 'https://instacart.com/recipe',
		});
		const result = await calls().recipes.create(ctx(), {
			title: 'Soup',
			ingredients: [{ name: 'onion' }],
		});
		expect(result).toEqual({
			products_link_url: 'https://instacart.com/recipe',
		});
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://connect.instacart.com',
			HEADERS: {
				Accept: 'application/json',
				Authorization: 'Bearer test-key',
			},
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'POST',
			url: '/idp/v1/products/recipe',
			body: { title: 'Soup', ingredients: [{ name: 'onion' }] },
			mediaType: 'application/json',
		});
	});

	it('creates a shopping list page', async () => {
		mockRequest.mockResolvedValue({
			products_link_url: 'https://instacart.com/list',
		});
		await calls().lists.create(ctx(), {
			title: 'Groceries',
			line_items: [{ name: 'milk' }],
		});
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/idp/v1/products/products_link',
			body: {
				title: 'Groceries',
				link_type: 'shopping_list',
				line_items: [{ name: 'milk' }],
			},
		});
	});

	it('creates a recipe link on the products link path', async () => {
		mockRequest.mockResolvedValue({
			products_link_url: 'https://instacart.com/recipe-link',
		});
		await calls().links.create(ctx(), {
			title: 'Soup',
			line_items: [{ name: 'onion' }],
		});
		expect(sent().options).toMatchObject({
			url: '/idp/v1/products/products_link',
			body: {
				title: 'Soup',
				link_type: 'recipe',
				line_items: [{ name: 'onion' }],
			},
		});
	});

	it('lists nearby retailers and drops logos', async () => {
		mockRequest.mockResolvedValue({
			retailers: [
				{
					retailer_key: 'test-retailer',
					name: 'Test Retailer',
					retailer_logo_url: 'https://example.com/logo.png',
				},
			],
		});
		const result = await calls().retailers.list(ctx(), {
			postal_code: '94105',
			country_code: 'US',
		});
		expect(result).toEqual({
			retailers: [{ retailer_key: 'test-retailer', name: 'Test Retailer' }],
		});
		expect(sent().options).toMatchObject({
			method: 'GET',
			url: '/idp/v1/retailers',
			query: { postal_code: '94105', country_code: 'US' },
		});
	});

	it('rejects a postal code that does not match the country', async () => {
		await expect(
			calls().retailers.list(ctx(), {
				postal_code: 'not-a-zip',
				country_code: 'US',
			}),
		).rejects.toThrow('postal_code is invalid');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('strips secrets from api errors', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'GET',
					url: 'https://connect.instacart.com/idp/v1/retailers?access_token=test-key',
				},
				{
					url: 'https://connect.instacart.com/idp/v1/retailers',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: 'bad key test-key' },
				},
				'nope',
			),
		);
		const error = await calls()
			.retailers.list(ctx(), { postal_code: '94105', country_code: 'US' })
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.message).toBe('Instacart HTTP 401');
		expect(api.url).toBe('');
		expect(api.body).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain('test-key');
	});

	it('rejects a key with control characters before sending it', async () => {
		await expect(
			calls().retailers.list({ key: 'test-key\u0000', options: {} } as never, {
				postal_code: '94105',
				country_code: 'US',
			}),
		).rejects.toThrow('api_key');
		expect(mockRequest).not.toHaveBeenCalled();
	});
});
