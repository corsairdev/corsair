import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { bluebeamEndpointMeta } from './endpoints/catalog';
import { bluebeamOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { bluebeam } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof bluebeam>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://api.bluebeam.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Bluebeam ${status}`,
	);
}

describe('bluebeam plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = bluebeam();
		expect(plugin.id).toBe('bluebeam');
		const ids = bluebeamOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(plugin.authConfig).toEqual({ oauth_2: { account: ['region'] } });
	});

	it.each([
		['us', 'https://api.bluebeam.com'],
		['de', 'https://api.bluebeamstudio.de'],
		['au', 'https://api.bluebeamstudio.com.au'],
		['uk', 'https://api.bluebeamstudio.co.uk'],
		['se', 'https://api.bluebeamstudio.se'],
	] as const)(
		'uses the configured %s region for both OAuth steps',
		(region, origin) => {
			expect(bluebeam({ region }).oauthConfig).toMatchObject({
				authUrl: origin + '/oauth2/authorize',
				tokenUrl: origin + '/oauth2/token',
			});
		},
	);

	it('uses the options token for an unscoped default with no saved token', async () => {
		const plugin = bluebeam({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'default',
					hasExplicitAccount: false,
					keys: { get_access_token: async () => '' },
				},
				'endpoint',
			),
		).resolves.toBe('from-options');
	});

	it('reads the stored key', async () => {
		const plugin = bluebeam({ key: 'option-key' });
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'default',
					keys: { get_access_token: () => Promise.resolve('stored') },
				},
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = bluebeam();
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_access_token: () => Promise.resolve(null) } },
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			keyBuilderOf(plugin)(
				{
					keys: {
						get_access_token: () => Promise.reject(new Error('No DEK found')),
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
		const plugin = bluebeam({ errorHandlers: { DEFAULT: callerDefault } });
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

	it('retries a 5xx only for reads', async () => {
		await expect(
			errorHandlers.SERVER_ERROR.handler(apiError(503, 'GET')),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
		// A route that changes data, picked by its risk level, never by its method.
		const write = bluebeamOperations.find(
			(o) =>
				bluebeamEndpointMeta[o.id as keyof typeof bluebeamEndpointMeta]
					?.riskLevel !== 'read',
		);
		if (!write) throw new Error('no write route');
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, write.method, write.path),
			),
		).resolves.toEqual({ maxRetries: 0 });
	});
});
