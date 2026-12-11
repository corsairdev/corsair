import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { savvycalOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { savvycal } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof savvycal>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://example.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Savvycal ${status}`,
	);
}

describe('savvycal plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = savvycal();
		expect(plugin.id).toBe('savvycal');
		const ids = savvycalOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: ['webhook_id'] },
			oauth_2: { account: ['webhook_id'] },
		});
	});

	it('prefers the key from options', async () => {
		const plugin = savvycal({ key: 'from-options' });
		await expect(keyBuilderOf(plugin)({ keys: {} }, 'endpoint')).resolves.toBe(
			'from-options',
		);
	});

	it('reads the stored key', async () => {
		const plugin = savvycal();
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_api_key: () => Promise.resolve('stored') } },
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = savvycal();
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_api_key: () => Promise.resolve(null) } },
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			keyBuilderOf(plugin)(
				{
					keys: {
						get_api_key: () => Promise.reject(new Error('No DEK found')),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = savvycal({ errorHandlers: { DEFAULT: callerDefault } });
		const keys = Object.keys(plugin.errorHandlers ?? {});
		expect(keys[keys.length - 1]).toBe('DEFAULT');
		expect(plugin.errorHandlers?.DEFAULT).toBe(callerDefault);
	});
});

describe('error handlers', () => {
	it('does not retry a 429 again (core already did)', async () => {
		expect(errorHandlers.RATE_LIMIT_ERROR.match(apiError(429))).toBe(true);
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('matches auth, not found and validation statuses', () => {
		expect(errorHandlers.AUTH_ERROR.match(apiError(401))).toBe(true);
		expect(errorHandlers.AUTH_ERROR.match(apiError(403))).toBe(true);
		expect(errorHandlers.NOT_FOUND_ERROR.match(apiError(404))).toBe(true);
		expect(errorHandlers.BAD_REQUEST_ERROR.match(apiError(422))).toBe(true);
		expect(errorHandlers.SERVER_ERROR.match(apiError(503))).toBe(true);
	});

	it('returns a 5xx without a short automatic retry', async () => {
		await expect(errorHandlers.SERVER_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});
});

it('refreshes an expired OAuth token at the SavvyCal form endpoint', async () => {
	const setAccess = jest.fn();
	const setRefresh = jest.fn();
	const provider = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(
			JSON.stringify({
				access_token: 'savvycal-refreshed-test-token',
				refresh_token: 'savvycal-rotated-test-token',
				expires_in: 3600,
			}),
			{ headers: { 'content-type': 'application/json' } },
		),
	);
	const plugin = savvycal({ authType: 'oauth_2' });
	await expect(
		keyBuilderOf(plugin)(
			{
				authType: 'oauth_2',
				tenantId: 'calendar-team',
				keys: {
					get_integration_credentials: async () => ({
						client_id: 'test-client',
						client_secret: 'test-client-secret',
					}),
					get_access_token: async () => 'test-expired-access-token',
					get_expires_at: async () => new Date(0).toISOString(),
					get_refresh_token: async () => 'test-refresh-token',
					set_access_token: setAccess,
					set_refresh_token: setRefresh,
					set_expires_at: jest.fn(),
				},
			},
			'endpoint',
		),
	).resolves.toBe('savvycal-refreshed-test-token');
	const [target, request] = provider.mock.calls[0] ?? [];
	expect(target).toBe('https://savvycal.com/oauth/token');
	expect(
		Object.fromEntries(new URLSearchParams(String(request?.body))),
	).toEqual({
		client_id: 'test-client',
		client_secret: 'test-client-secret',
		grant_type: 'refresh_token',
		refresh_token: 'test-refresh-token',
	});
	expect(setAccess).toHaveBeenCalledWith('savvycal-refreshed-test-token');
	expect(setRefresh).toHaveBeenCalledWith('savvycal-rotated-test-token');
});
