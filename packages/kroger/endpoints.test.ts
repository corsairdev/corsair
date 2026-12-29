import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { kroger } from './index';

const token = 'mock-kroger-shopper-token';
const shop = { locationId: '01400751', name: 'Kroger On the Rhine' };
// Kroger's Identity API reference example.
const profileId = '53990804-cfd1-43f3-8256-bdc9817a4fd0';
const product = {
	productId: '0001111040101',
	upc: '0001111040101',
	description: 'Kroger Milk',
};

function connect() {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unmocked Kroger request'));
	return {
		fetchMock,
		api: createCorsair({ plugins: [kroger({ key: token })] }).kroger.api,
	};
}

afterEach(() => jest.restoreAllMocks());

// Literal routes and response envelopes from Kroger's Public APIs collection.
it('sends the detail, collection and existence requests from the public collection', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(Response.json({ data: product, meta: {} }));
	await expect(
		api.products.get({ productId: '0001111040101', locationId: '01400751' }),
	).resolves.toEqual({ data: product, meta: {} });
	fetchMock.mockResolvedValueOnce(Response.json({ data: [shop], meta: {} }));
	await expect(
		api.locations.list({ zipCode: '45202', limit: 200 }),
	).resolves.toEqual({ data: [shop], meta: {} });
	fetchMock.mockResolvedValueOnce(Response.json({ data: shop, meta: {} }));
	await expect(api.locations.get({ locationId: '01400751' })).resolves.toEqual({
		data: shop,
		meta: {},
	});
	fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(
		api.locations.exists({ locationId: '01400751' }),
	).resolves.toEqual({ exists: true });
	fetchMock.mockResolvedValueOnce(
		Response.json({
			data: [{ name: 'Kroger', divisionNumbers: ['014'] }],
			meta: {},
		}),
	);
	await expect(api.chains.list({})).resolves.toEqual({
		data: [{ name: 'Kroger', divisionNumbers: ['014'] }],
		meta: {},
	});
	fetchMock.mockResolvedValueOnce(
		Response.json({ data: { name: 'Kroger' }, meta: {} }),
	);
	await expect(api.chains.get({ name: 'Kroger' })).resolves.toEqual({
		data: { name: 'Kroger' },
		meta: {},
	});
	fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(api.chains.exists({ name: 'Kroger' })).resolves.toEqual({
		exists: true,
	});
	fetchMock.mockResolvedValueOnce(
		Response.json({
			data: [{ departmentId: 'pharmacy', name: 'Pharmacy' }],
			meta: {},
		}),
	);
	await expect(api.departments.list({})).resolves.toEqual({
		data: [{ departmentId: 'pharmacy', name: 'Pharmacy' }],
		meta: {},
	});
	fetchMock.mockResolvedValueOnce(
		Response.json({
			data: { departmentId: 'pharmacy', name: 'Pharmacy' },
			meta: {},
		}),
	);
	await expect(
		api.departments.get({ departmentId: 'pharmacy' }),
	).resolves.toEqual({
		data: { departmentId: 'pharmacy', name: 'Pharmacy' },
		meta: {},
	});
	fetchMock.mockResolvedValueOnce(new Response(null, { status: 404 }));
	await expect(
		api.departments.exists({ departmentId: 'pharmacy' }),
	).resolves.toEqual({ exists: false });
	fetchMock.mockResolvedValueOnce(
		Response.json({ data: { id: profileId }, meta: {} }),
	);
	await expect(api.identity.getProfile({})).resolves.toEqual({
		data: { id: profileId },
		meta: {},
	});
	expect(
		fetchMock.mock.calls.map(([url, init]) => [
			init?.method,
			url,
			new Headers(init?.headers).get('authorization'),
			init?.body,
		]),
	).toEqual([
		[
			'GET',
			'https://api.kroger.com/v1/products/0001111040101?filter.locationId=01400751',
			`Bearer ${token}`,
			undefined,
		],
		[
			'GET',
			'https://api.kroger.com/v1/locations?filter.zipCode.near=45202&filter.limit=200',
			`Bearer ${token}`,
			undefined,
		],
		[
			'GET',
			'https://api.kroger.com/v1/locations/01400751',
			`Bearer ${token}`,
			undefined,
		],
		[
			'HEAD',
			'https://api.kroger.com/v1/locations/01400751',
			`Bearer ${token}`,
			undefined,
		],
		['GET', 'https://api.kroger.com/v1/chains', `Bearer ${token}`, undefined],
		[
			'GET',
			'https://api.kroger.com/v1/chains/Kroger',
			`Bearer ${token}`,
			undefined,
		],
		[
			'HEAD',
			'https://api.kroger.com/v1/chains/Kroger',
			`Bearer ${token}`,
			undefined,
		],
		[
			'GET',
			'https://api.kroger.com/v1/departments',
			`Bearer ${token}`,
			undefined,
		],
		[
			'GET',
			'https://api.kroger.com/v1/departments/pharmacy',
			`Bearer ${token}`,
			undefined,
		],
		[
			'HEAD',
			'https://api.kroger.com/v1/departments/pharmacy',
			`Bearer ${token}`,
			undefined,
		],
		[
			'GET',
			'https://api.kroger.com/v1/identity/profile',
			`Bearer ${token}`,
			undefined,
		],
	]);
});

it('accepts the lettered eight-character store IDs Kroger returns', async () => {
	const { api, fetchMock } = connect();
	const store = { locationId: '542FC200', name: 'Harris Teeter' };
	fetchMock.mockResolvedValueOnce(Response.json({ data: store, meta: {} }));
	await expect(api.locations.get({ locationId: '542FC200' })).resolves.toEqual({
		data: store,
		meta: {},
	});
	expect(fetchMock.mock.calls[0]?.[0]).toBe(
		'https://api.kroger.com/v1/locations/542FC200',
	);
	await expect(api.locations.get({ locationId: '../12345' })).rejects.toThrow(
		'locationId (invalid_format)',
	);
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('uses the published product pagination example and follows the next page', async () => {
	const { api, fetchMock } = connect();
	const firstPage = [
		{ productId: '0001111043115', upc: '0001111043115', brand: 'Kroger' },
		{ productId: '0001111042210', upc: '0001111042210', brand: 'Kroger' },
	];
	fetchMock.mockResolvedValueOnce(
		Response.json({
			data: firstPage,
			meta: { pagination: { start: 1, total: 3104, limit: 2 } },
		}),
	);
	fetchMock.mockResolvedValueOnce(
		Response.json({
			data: [{ productId: '0001111040102' }],
			meta: { pagination: { start: 3, total: 3104, limit: 2 } },
		}),
	);
	const first = await api.products.list({ term: 'milk', limit: 2 });
	expect(first.data).toEqual(firstPage);
	const paging = first.meta?.pagination;
	const next = await api.products.list({
		term: 'milk',
		start: Number(paging?.start) + Number(paging?.limit),
		limit: 2,
	});
	expect(next.data).toEqual([{ productId: '0001111040102' }]);
	expect(
		fetchMock.mock.calls.map(([url, init]) => [init?.method, url]),
	).toEqual([
		[
			'GET',
			'https://api.kroger.com/v1/products?filter.term=milk&filter.limit=2',
		],
		[
			'GET',
			'https://api.kroger.com/v1/products?filter.term=milk&filter.start=3&filter.limit=2',
		],
	]);
});

it('sends the documented cart PUT with an exact item body', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(
		api.cart.add({ items: [{ upc: '0001111040101', quantity: 1 }] }),
	).resolves.toEqual({ success: true });
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('https://api.kroger.com/v1/cart/add');
	expect(init?.method).toBe('PUT');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		items: [{ upc: '0001111040101', quantity: 1 }],
	});
});

it('preserves the reason in the documented errors envelope', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.json(
			{
				errors: { reason: 'Forbidden', code: '403', timestamp: 1731000000000 },
			},
			{ status: 403 },
		),
	);
	const error = await api.identity
		.getProfile({})
		.catch((failure: unknown) => failure);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 403,
		message: 'Kroger 403: Forbidden',
		body: { code: '403', reason: 'Forbidden' },
	});
	expect(fetchMock.mock.calls[0]?.[0]).toBe(
		'https://api.kroger.com/v1/identity/profile',
	);
	expect(fetchMock.mock.calls[0]?.[1]?.method).toBe('GET');
});

it('exchanges app credentials once and reuses the scoped token', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unmocked Kroger request'));
	fetchMock.mockResolvedValueOnce(
		Response.json({
			access_token: 'mock-app-access',
			token_type: 'bearer',
			expires_in: 1800,
		}),
	);
	fetchMock.mockResolvedValueOnce(Response.json({ data: [product] }));
	fetchMock.mockResolvedValueOnce(Response.json({ data: [shop] }));
	const app = createCorsair({
		plugins: [
			kroger({
				authType: 'api_key',
				clientId: 'mock-app',
				clientSecret: 'mock-app-secret',
			}),
		],
	}).kroger.api;
	await Promise.all([
		app.products.list({ limit: 1 }),
		app.locations.list({ zipCode: '45202' }),
	]);
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('https://api.kroger.com/v1/connect/oauth2/token');
	expect(init?.method).toBe('POST');
	expect(new Headers(init?.headers).get('authorization')).toBe(
		`Basic ${Buffer.from('mock-app:mock-app-secret').toString('base64')}`,
	);
	expect(init?.body).toBe(
		'grant_type=client_credentials&scope=product.compact',
	);
	expect(
		fetchMock.mock.calls
			.slice(1)
			.map(([, request]) => new Headers(request?.headers).get('authorization')),
	).toEqual(['Bearer mock-app-access', 'Bearer mock-app-access']);
	await expect(
		app.cart.add({ items: [{ upc: '0001111040101', quantity: 1 }] }),
	).rejects.toThrow('shopper account');
	expect(fetchMock).toHaveBeenCalledTimes(3);
});

it('uses a named tenant’s stored application and scope', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: 'tenant-access-token', expires_in: 1800 }),
		);
	const plugin = kroger({
		authType: 'api_key',
		clientId: 'default-kroger-app',
		clientSecret: 'mock-default-secret',
	});
	const context = {
		authType: 'api_key',
		tenantId: 'shopper-team',
		options: plugin.options,
		keys: {
			get_kroger_client_id: async () => 'shopper-team-app',
			get_api_key: async () => 'mock-shopper-team-secret',
			get_kroger_client_scope: async () => 'locations-only',
		},
	} as Parameters<NonNullable<typeof plugin.keyBuilder>>[0];
	await expect(plugin.keyBuilder?.(context, 'endpoint')).resolves.toBe(
		'tenant-access-token',
	);
	const [, request] = fetchMock.mock.calls[0] ?? [];
	expect(request?.body).toBe('grant_type=client_credentials');
	expect(new Headers(request?.headers).get('Authorization')).toBe(
		`Basic ${Buffer.from('shopper-team-app:mock-shopper-team-secret').toString('base64')}`,
	);
});

it('exchanges a fresh token after the app secret rotates', async () => {
	const { getKrogerAppToken } = await import('./auth');
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: 'before-rotation', expires_in: 7200 }),
		)
		.mockResolvedValueOnce(
			Response.json({ access_token: 'after-rotation', expires_in: 7200 }),
		);
	await expect(
		getKrogerAppToken(
			'rotating-team',
			'rotating-app',
			'old-mock-secret',
			'product.compact',
		),
	).resolves.toBe('before-rotation');
	await expect(
		getKrogerAppToken(
			'rotating-team',
			'rotating-app',
			'new-mock-secret',
			'product.compact',
		),
	).resolves.toBe('after-rotation');
	await expect(
		getKrogerAppToken(
			'rotating-team',
			'rotating-app',
			'new-mock-secret',
			'product.compact',
		),
	).resolves.toBe('after-rotation');
	expect(fetchMock).toHaveBeenCalledTimes(2);
});

it('caches tokens per tenant when stored app credentials change', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected Kroger token exchange'));
	for (const accessToken of [
		'east-token',
		'west-token',
		'east-rotated-token',
	]) {
		fetchMock.mockResolvedValueOnce(
			Response.json({ access_token: accessToken, expires_in: 1800 }),
		);
	}
	const plugin = kroger({ authType: 'api_key' });
	const tokenFor = (tenantId: string, secret: string) =>
		plugin.keyBuilder?.(
			{
				authType: 'api_key',
				tenantId,
				options: plugin.options,
				keys: {
					get_kroger_client_id: async () => 'mock-grocery-app',
					get_api_key: async () => secret,
					get_kroger_client_scope: async () => 'product.compact',
				},
			} as Parameters<NonNullable<typeof plugin.keyBuilder>>[0],
			'endpoint',
		);
	await expect(tokenFor('east', 'mock-east-secret')).resolves.toBe(
		'east-token',
	);
	await expect(tokenFor('west', 'mock-west-secret')).resolves.toBe(
		'west-token',
	);
	await expect(tokenFor('east', 'mock-east-secret')).resolves.toBe(
		'east-token',
	);
	await expect(tokenFor('east', 'mock-west-secret')).resolves.toBe(
		'east-rotated-token',
	);
	await expect(tokenFor('west', 'mock-west-secret')).resolves.toBe(
		'west-token',
	);
	await expect(tokenFor('east', 'mock-west-secret')).resolves.toBe(
		'east-rotated-token',
	);
	expect(fetchMock).toHaveBeenCalledTimes(3);
});

it('uses the Hub-managed shopper token when Corsair owns the Kroger app', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	const plugin = kroger();
	const context = {
		authType: 'managed',
		tenantId: 'shopper',
		options: plugin.options,
		hub: {
			apiUrl: 'https://hub.test',
			projectApiKey: 'ck_test',
			signingSecret: 'mock-signing-secret',
		},
		keys: {
			get_access_token: async () => 'managed-shopper-token',
			get_expires_at: async () => String(Math.floor(Date.now() / 1000) + 3600),
			get_refresh_token: async () => 'managed-refresh-token',
		},
	} as unknown as Parameters<NonNullable<typeof plugin.keyBuilder>>[0];
	await expect(plugin.keyBuilder?.(context, 'endpoint')).resolves.toBe(
		'managed-shopper-token',
	);
	expect(fetchMock).not.toHaveBeenCalled();
});
