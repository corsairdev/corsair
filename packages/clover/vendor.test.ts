import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { clover, exchangeCloverAuthorizationCode } from './index';

const merchant = '3D19QN31ANYR5';
const { api } = createCorsair({
	plugins: [clover({ key: 'mock-clover-token', sandbox: true })],
}).clover;

beforeEach(() => {
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});
afterEach(() => jest.restoreAllMocks());

// Clover inventory reference and platform pagination guide.
it('pages inventory by the requested limit and offset', async () => {
	const first = {
		elements: [{ id: '7G9V9DP834ZY2', name: 'Orange Juice', price: 600 }],
	};
	const second = { elements: [] };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const page = await api.items.list({ mId: merchant, offset: 0, limit: 1 });
	expect(page).toEqual(first);
	await expect(
		api.items.list({
			mId: merchant,
			offset: page.elements?.length ?? 0,
			limit: 1,
		}),
	).resolves.toEqual(second);
	expect(
		fetch.mock.calls.map(([url, init]) => [url, init?.method, init?.body]),
	).toEqual([
		[
			'https://apisandbox.dev.clover.com/v3/merchants/3D19QN31ANYR5/items?offset=0&limit=1',
			'GET',
			undefined,
		],
		[
			'https://apisandbox.dev.clover.com/v3/merchants/3D19QN31ANYR5/items?offset=1&limit=1',
			'GET',
			undefined,
		],
	]);
});

it('creates an inventory item using the name and price in cents', async () => {
	const result = { id: '7G9V9DP834ZY2', name: 'Orange Juice', price: 600 };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	await expect(
		api.items.create({ mId: merchant, name: 'Orange Juice', price: 600 }),
	).resolves.toEqual(result);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://apisandbox.dev.clover.com/v3/merchants/3D19QN31ANYR5/items',
	);
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'Orange Juice',
		price: 600,
	});
});

it('deletes a single item through the inventory DELETE route', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		api.items.delete({ mId: merchant, itemId: '7G9V9DP834ZY2' }),
	).resolves.toEqual({ success: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://apisandbox.dev.clover.com/v3/merchants/3D19QN31ANYR5/items/7G9V9DP834ZY2',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('preserves the resource-missing message from the Ecommerce error envelope', async () => {
	const body = {
		error: {
			type: 'invalid_request_error',
			code: 'resource_missing',
			message: 'No such charge',
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(body, { status: 404 }));
	const error = await api.charges
		.get({ chargeId: 'CHARGE12' })
		.catch((failure: unknown) => failure);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 404,
		message: 'Clover 404: No such charge',
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://scl-sandbox.dev.clover.com/v1/charges/CHARGE12',
		expect.objectContaining({ method: 'GET', body: undefined }),
	);
});

it('exchanges the high-trust authorization code as JSON with Clover', async () => {
	const response = {
		access_token: 'fake-access-token',
		access_token_expiration: 1677875430,
		refresh_token: 'fake-refresh-token',
		refresh_token_expiration: 1709497830,
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(response));
	await expect(
		exchangeCloverAuthorizationCode({
			clientId: 'APP_ID',
			clientSecret: 'APP_SECRET',
			code: 'AUTHORIZATION_CODE',
			sandbox: true,
		}),
	).resolves.toEqual(response);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://apisandbox.dev.clover.com/oauth/v2/token');
	expect(init?.method).toBe('POST');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		client_id: 'APP_ID',
		client_secret: 'APP_SECRET',
		code: 'AUTHORIZATION_CODE',
	});
});

it('refreshes an expired token once for concurrent callers and stores the rotated pair', async () => {
	const now = Math.floor(Date.now() / 1000);
	const keyBuilder = clover({ sandbox: true }).keyBuilder as (
		context: unknown,
		source: 'endpoint',
	) => Promise<string>;
	const keys = {
		get_access_token: jest.fn().mockResolvedValue('expired-token'),
		get_expires_at: jest.fn().mockResolvedValue(String(now - 1)),
		get_integration_credentials: jest
			.fn()
			.mockResolvedValue({ client_id: 'APP_ID' }),
		get_refresh_token: jest.fn().mockResolvedValue('old-refresh'),
		set_refresh_token: jest.fn(),
		set_access_token: jest.fn(),
		set_expires_at: jest.fn(),
	};
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json({
			access_token: 'new-access',
			access_token_expiration: now + 3_600,
			refresh_token: 'new-refresh',
			refresh_token_expiration: now + 86_400,
		}),
	);
	const context = { authType: 'oauth_2', keys };
	await expect(
		Promise.all([
			keyBuilder(context, 'endpoint'),
			keyBuilder(context, 'endpoint'),
		]),
	).resolves.toEqual(['new-access', 'new-access']);
	expect(fetch).toHaveBeenCalledTimes(1);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://apisandbox.dev.clover.com/oauth/v2/refresh');
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual({
		client_id: 'APP_ID',
		refresh_token: 'old-refresh',
	});
	expect(keys.set_refresh_token).toHaveBeenCalledWith('new-refresh');
	expect(keys.set_access_token).toHaveBeenCalledWith('new-access');
	expect(keys.set_expires_at).toHaveBeenCalledWith(String(now + 3_600));
});
