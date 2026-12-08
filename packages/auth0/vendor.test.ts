import { ApiError } from 'corsair/http';
import { createAuth0TokenResolver } from './auth';
import { errorHandlers } from './error-handlers';
import type {
	Auth0Context,
	Auth0KeyBuilderContext,
	Auth0PluginOptions,
} from './index';
import { auth0, createAuth0Operation } from './index';

const instanceUrl = 'https://demo.us.auth0.com';
const ctx = {
	key: 'management-token-fixture',
	options: { instanceUrl },
	$getAccountId: async () => 'test-account',
} as Auth0Context;
const fetchMock = () => jest.spyOn(globalThis, 'fetch');
const role = {
	id: 'rol_9ajQFrkK9SbNNzU9',
	name: 'Support Agent',
	description: 'Support portal access.',
};

afterEach(() => jest.restoreAllMocks());

// Auth0 Management API reference: GET /users with include_totals=true.
it('reads the next offset page of users from the documented page envelope', async () => {
	const first = {
		start: 0,
		limit: 1,
		length: 1,
		total: 2,
		users: [{ user_id: 'auth0|507f1f77bcf86cd799439011' }],
	};
	const second = {
		start: 1,
		limit: 1,
		length: 1,
		total: 2,
		users: [{ user_id: 'auth0|507f1f77bcf86cd799439012' }],
	};
	const fetch = fetchMock()
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const list = createAuth0Operation('users.list');
	const page = await list(ctx, { page: 0, per_page: 1, include_totals: true });
	expect(page).toEqual(first);
	if (
		!page ||
		Array.isArray(page) ||
		page.start == null ||
		page.limit == null
	) {
		throw new Error('Expected an Auth0 offset page with totals');
	}
	await expect(
		list(ctx, {
			page: (page.start + page.limit) / page.limit,
			per_page: 1,
			include_totals: true,
		}),
	).resolves.toEqual(second);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://demo.us.auth0.com/api/v2/users?page=0&per_page=1&include_totals=true',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://demo.us.auth0.com/api/v2/users?page=1&per_page=1&include_totals=true',
		expect.objectContaining({ method: 'GET' }),
	);
});

// Auth0 Management API reference: POST /roles returns a 409 for a duplicate.
it('preserves the role conflict reason and classifies it by status', async () => {
	const fetch = fetchMock().mockResolvedValue(
		Response.json(
			{
				statusCode: 409,
				error: 'Conflict',
				message: 'The role already exists.',
			},
			{ status: 409 },
		),
	);
	const outcome = await createAuth0Operation('roles.create')(ctx, {
		name: 'Support Agent',
	}).catch((error: unknown) => error);
	expect(fetch).toHaveBeenCalledWith(
		'https://demo.us.auth0.com/api/v2/roles',
		expect.objectContaining({
			method: 'POST',
			body: '{"name":"Support Agent"}',
		}),
	);
	expect(outcome).toBeInstanceOf(ApiError);
	expect(outcome).toMatchObject({
		status: 409,
		message: 'Auth0 409: The role already exists.',
	});
	expect(errorHandlers.BAD_REQUEST_ERROR.match(outcome as Error)).toBe(true);
});

it('creates a role with the documented request properties', async () => {
	const fetch = fetchMock().mockResolvedValue(Response.json(role));
	await expect(
		createAuth0Operation('roles.create')(ctx, {
			name: 'Support Agent',
			description: 'Support portal access.',
		}),
	).resolves.toEqual(role);
	expect(fetch).toHaveBeenCalledWith(
		'https://demo.us.auth0.com/api/v2/roles',
		expect.objectContaining({
			method: 'POST',
			body: '{"name":"Support Agent","description":"Support portal access."}',
		}),
	);
});

it('deletes a role by ID and accepts the documented bodyless 200', async () => {
	const fetch = fetchMock().mockResolvedValue(
		new Response(null, { status: 200 }),
	);
	await expect(
		createAuth0Operation('roles.delete')(ctx, { id: 'rol_9ajQFrkK9SbNNzU9' }),
	).resolves.toEqual({ success: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://demo.us.auth0.com/api/v2/roles/rol_9ajQFrkK9SbNNzU9',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

// Auth0 production Management API token guide: POST /oauth/token.
it('binds a cached client-credentials token and sends it in the Management API bearer header', async () => {
	const fetch = fetchMock()
		.mockResolvedValueOnce(
			Response.json({
				access_token: 'eyJ...Ggg',
				expires_in: 86400,
				scope: 'read:users',
				token_type: 'Bearer',
			}),
		)
		.mockResolvedValueOnce(Response.json([]));
	const plugin = auth0<Auth0PluginOptions>({
		instanceUrl,
		clientId: 'm2m-client',
		clientSecret: 'fixture-secret',
	});
	const keyBuilder = plugin.keyBuilder!;
	const builderContext = { tenantId: 'default' } as Auth0KeyBuilderContext;
	const tokens = await Promise.all([
		keyBuilder(builderContext, 'endpoint'),
		keyBuilder(builderContext, 'endpoint'),
	]);
	expect(tokens).toEqual(['eyJ...Ggg', 'eyJ...Ggg']);
	await expect(
		createAuth0Operation('users.list')({ ...ctx, key: tokens[0]! }, {}),
	).resolves.toEqual([]);
	expect(fetch).toHaveBeenCalledTimes(2);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://demo.us.auth0.com/oauth/token',
		expect.objectContaining({
			method: 'POST',
			body: '{"grant_type":"client_credentials","client_id":"m2m-client","client_secret":"fixture-secret","audience":"https://demo.us.auth0.com/api/v2/"}',
		}),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://demo.us.auth0.com/api/v2/users',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(fetch.mock.calls[1]?.[1]?.headers).get('Authorization'),
	).toBe('Bearer eyJ...Ggg');
});

it('renews an expiring token and keeps tenants isolated', async () => {
	const clock = jest.spyOn(Date, 'now').mockReturnValue(0);
	const fetch = fetchMock()
		.mockResolvedValueOnce(
			Response.json({ access_token: 'first', expires_in: 60 }),
		)
		.mockResolvedValueOnce(
			Response.json({ access_token: 'second-tenant', expires_in: 60 }),
		)
		.mockResolvedValueOnce(
			Response.json({ access_token: 'renewed', expires_in: 60 }),
		);
	const resolve = createAuth0TokenResolver();
	const factoryOptions = { instanceUrl, key: 'default-tenant-token' };
	const stored = {
		get_instance_url: async () => 'https://checkout.us.auth0.com',
		get_client_id: async () => 'checkout-m2m',
		get_client_secret: async () => 'checkout-test-secret',
	};
	await expect(resolve('one', factoryOptions, stored)).resolves.toBe('first');
	await expect(resolve('two', factoryOptions, stored)).resolves.toBe(
		'second-tenant',
	);
	clock.mockReturnValue(55_000);
	await expect(
		Promise.all([
			resolve('one', factoryOptions, stored),
			resolve('one', factoryOptions, stored),
		]),
	).resolves.toEqual(['renewed', 'renewed']);
	expect(fetch).toHaveBeenCalledTimes(3);
	expect(fetch).toHaveBeenCalledWith(
		'https://checkout.us.auth0.com/oauth/token',
		expect.objectContaining({ method: 'POST' }),
	);
});

it('uses the existing token when both optional client credential fields are blank', async () => {
	const fetch = fetchMock();
	await expect(
		createAuth0TokenResolver()('default', {
			instanceUrl,
			key: 'existing-token',
			clientId: '',
			clientSecret: '',
		}),
	).resolves.toBe('existing-token');
	expect(fetch).not.toHaveBeenCalled();
});

it('preserves status and Retry-After when Auth0 rate limits the token exchange', async () => {
	fetchMock().mockResolvedValue(
		new Response(null, { status: 429, headers: { 'Retry-After': '5' } }),
	);
	await expect(
		createAuth0TokenResolver()('default', {
			instanceUrl,
			clientId: 'm2m-client',
			clientSecret: 'fixture-secret',
		}),
	).rejects.toMatchObject({ status: 429, retryAfter: 5000 });
});

it('requires a fixed tenant origin for app-provided credentials', async () => {
	const fetch = fetchMock();
	const stored = {
		get_instance_url: async () => 'https://connected-tenant.example.com',
	};
	const resolve = createAuth0TokenResolver();
	await expect(
		resolve(
			'default',
			{ clientId: 'app-client', clientSecret: 'app-fixture-secret' },
			stored,
		),
	).rejects.toMatchObject({
		message: expect.stringContaining('Set instanceUrl'),
	});
	await expect(
		resolve('default', { key: 'operator-token' }, stored),
	).rejects.toMatchObject({
		message: expect.stringContaining('Set instanceUrl'),
	});
	expect(fetch).not.toHaveBeenCalled();
});

it('uses the connected tenant origin for a named tenant API request', async () => {
	const fetch = fetchMock().mockResolvedValueOnce(Response.json([]));
	await expect(
		createAuth0Operation('users.list')(
			{
				...ctx,
				tenantId: 'checkout',
				keys: { get_instance_url: async () => 'https://checkout.us.auth0.com' },
			} as unknown as Auth0Context,
			{},
		),
	).resolves.toEqual([]);
	expect(fetch).toHaveBeenCalledWith(
		'https://checkout.us.auth0.com/api/v2/users',
		expect.objectContaining({ method: 'GET' }),
	);
});
