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

it('creates a data source without a name, which Google assigns', async () => {
	const body = {
		displayName: 'API products',
		primaryProductDataSource: {
			contentLanguage: 'en',
			feedLabel: 'US',
			countries: ['US'],
		},
	};
	const response = {
		...body,
		name: 'accounts/123456/dataSources/104628',
		dataSourceId: '104628',
		input: 'API',
	};
	const http = mockHttp().mockResolvedValueOnce(Response.json(response));
	expect(
		await execute('dataSources.create', ctx, {
			parent: 'accounts/123456',
			body,
		}),
	).toEqual(response);
	expectRequest(
		http,
		0,
		'POST',
		'https://merchantapi.googleapis.com/datasources/v1/accounts/123456/dataSources',
		body,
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

it.each([
	['QUOTA_TOO_MANY_REQUESTS', false],
	['QUOTA_REQUEST_RATE_TOO_HIGH', true],
] as const)(
	'uses the Merchant API quota reason %s to decide whether to retry',
	async (reason, retry) => {
		const response = Response.json(
			{
				error: {
					code: 429,
					status: 'RESOURCE_EXHAUSTED',
					message: retry
						? 'Quota per minute exceeded.'
						: 'Daily request quota exceeded.',
					details: [
						{
							'@type': 'type.googleapis.com/google.rpc.ErrorInfo',
							reason: 'quotaExceeded',
							domain: 'merchantapi.googleapis.com',
							metadata: { REASON: reason },
						},
					],
				},
			},
			{ status: 429, headers: { 'Retry-After': '0' } },
		);
		const http = mockHttp()
			.mockResolvedValueOnce(response)
			.mockResolvedValueOnce(Response.json({ accounts: [] }));
		const request = execute('accounts.list', ctx, {});
		if (retry) {
			await expect(request).resolves.toEqual({ accounts: [] });
		} else {
			await expect(request).rejects.toMatchObject({
				status: 429,
				message: expect.stringContaining('Daily request quota exceeded.'),
			});
		}
		expect(http).toHaveBeenCalledTimes(retry ? 2 : 1);
	},
);
