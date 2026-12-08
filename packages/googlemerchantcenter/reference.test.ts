import { execute } from './endpoints/execute';
import { googlemerchantcenter } from './index';
import { expectRequest, googleFailure, mockHttp } from './test-http';

const ctx = { key: 'fixture-access-token' };
afterEach(() => jest.restoreAllMocks());

it('follows the documented Merchant products continuation', async () => {
	const first = {
		products: [{ name: 'accounts/123/products/en~US~sku-1' }],
		nextPageToken: 'page-two',
	};
	const second = { products: [{ name: 'accounts/123/products/en~US~sku-2' }] };
	const http = mockHttp()
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const page = await execute('products.list', ctx, {
		parent: 'accounts/123',
		pageSize: 1,
	});
	expect(page).toEqual(first);
	expect(
		await execute('products.list', ctx, {
			parent: 'accounts/123',
			pageSize: 1,
			pageToken: page?.nextPageToken ?? undefined,
		}),
	).toEqual(second);
	expectRequest(
		http,
		0,
		'GET',
		'https://merchantapi.googleapis.com/products/v1/accounts/123/products?pageSize=1',
	);
	expectRequest(
		http,
		1,
		'GET',
		'https://merchantapi.googleapis.com/products/v1/accounts/123/products?pageSize=1&pageToken=page-two',
	);
});

it('retains the Merchant API request reason', async () => {
	const http = mockHttp().mockResolvedValueOnce(
		googleFailure(403, 'PERMISSION_DENIED', 'ACCESS_TOKEN_SCOPE_INSUFFICIENT'),
	);
	await expect(execute('accounts.list', ctx, {})).rejects.toMatchObject({
		name: 'ApiError',
		body: undefined,
		request: expect.objectContaining({ url: '/' }),
		status: 403,
		message:
			'Google API request failed with HTTP 403: PERMISSION_DENIED: ACCESS_TOKEN_SCOPE_INSUFFICIENT: The service is temporarily unavailable.',
	});
	expectRequest(
		http,
		0,
		'GET',
		'https://merchantapi.googleapis.com/accounts/v1/accounts',
	);
});

it('inserts a product input against the specified API data source', async () => {
	const body = {
		offerId: 'sku-123',
		contentLanguage: 'en',
		feedLabel: 'US',
		productAttributes: { title: 'Canvas travel bag' },
	};
	const response = {
		...body,
		name: 'accounts/123456/productInputs/en~US~sku-123',
	};
	const http = mockHttp().mockResolvedValueOnce(Response.json(response));
	expect(
		await execute('productInputs.insert', ctx, {
			parent: 'accounts/123456',
			dataSource: 'accounts/123456/dataSources/104628',
			body,
		}),
	).toEqual(response);
	expectRequest(
		http,
		0,
		'POST',
		'https://merchantapi.googleapis.com/products/v1/accounts/123456/productInputs:insert?dataSource=accounts%2F123456%2FdataSources%2F104628',
		body,
	);
});

it('deletes a product input using Google’s documented base64url resource ID', async () => {
	const http = mockHttp().mockResolvedValueOnce(Response.json({}));
	expect(
		await execute('productInputs.delete', ctx, {
			name: 'accounts/123/productInputs/ZW5-VVN-c2t1LzEyMw',
			dataSource: 'accounts/123/dataSources/104628',
		}),
	).toEqual({});
	expectRequest(
		http,
		0,
		'DELETE',
		'https://merchantapi.googleapis.com/products/v1/accounts/123/productInputs/ZW5-VVN-c2t1LzEyMw?dataSource=accounts%2F123%2FdataSources%2F104628',
	);
});

it('requests the Merchant content scope and refreshes a 401 once', async () => {
	const http = mockHttp()
		.mockResolvedValueOnce(
			googleFailure(401, 'UNAUTHENTICATED', 'ACCESS_TOKEN_EXPIRED'),
		)
		.mockResolvedValueOnce(Response.json({ accounts: [] }));
	const refresh = jest.fn().mockResolvedValue('renewed-token');
	expect(
		await execute('accounts.list', { ...ctx, _refreshAuth: refresh }, {}),
	).toEqual({ accounts: [] });
	expect(refresh).toHaveBeenCalledTimes(1);
	expectRequest(
		http,
		0,
		'GET',
		'https://merchantapi.googleapis.com/accounts/v1/accounts',
	);
	expectRequest(
		http,
		1,
		'GET',
		'https://merchantapi.googleapis.com/accounts/v1/accounts',
		undefined,
		'renewed-token',
	);
	expect(googlemerchantcenter().oauthConfig?.scopes).toEqual([
		'https://www.googleapis.com/auth/content',
	]);
});

it('requires exactly one area in a new region', async () => {
	const args = { parent: 'accounts/123', regionId: 'west' };
	const http = mockHttp().mockResolvedValueOnce(
		Response.json({ name: 'accounts/123/regions/west' }),
	);
	await expect(
		execute('regions.create', ctx, { ...args, body: {} }),
	).rejects.toThrow('Invalid input');
	const body = {
		postalCodeArea: { regionCode: 'US', postalCodes: [{ begin: '94000' }] },
	};
	await expect(
		execute('regions.create', ctx, { ...args, body }),
	).resolves.toEqual({ name: 'accounts/123/regions/west' });
	expectRequest(
		http,
		0,
		'POST',
		'https://merchantapi.googleapis.com/accounts/v1/accounts/123/regions?regionId=west',
		body,
	);
});
