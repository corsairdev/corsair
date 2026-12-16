import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { microsoftadvertisingEndpointMeta } from './endpoints/catalog';
import { microsoftadvertisingOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import type { MicrosoftAdvertisingPluginOptions } from './index';
import { microsoftadvertising } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(
	plugin: ReturnType<typeof microsoftadvertising>,
): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://campaign.api.bingads.microsoft.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`MicrosoftAdvertising ${status}`,
	);
}

describe('microsoftadvertising plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = microsoftadvertising();
		expect(plugin.id).toBe('microsoftadvertising');
		const ids = microsoftadvertisingOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(plugin.authConfig).toEqual({
			api_key: {
				account: [
					'developer_token',
					'customer_id',
					'account_id',
					'environment',
				],
			},
			oauth_2: {
				integration: ['developer_token'],
				account: ['customer_id', 'account_id', 'environment'],
			},
		});
	});

	it('prefers the key from options', async () => {
		const plugin = microsoftadvertising({ key: 'from-options' });
		await expect(keyBuilderOf(plugin)({ keys: {} }, 'endpoint')).resolves.toBe(
			'from-options',
		);
	});

	it('reads the stored key', async () => {
		const plugin = microsoftadvertising();
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_api_key: () => Promise.resolve('stored') } },
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = microsoftadvertising();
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
		const plugin = microsoftadvertising({
			errorHandlers: { DEFAULT: callerDefault },
		});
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
		const write = microsoftadvertisingOperations.find(
			(o) =>
				microsoftadvertisingEndpointMeta[
					o.id as keyof typeof microsoftadvertisingEndpointMeta
				].riskLevel !== 'read',
		);
		expect(write).toBeDefined();
		if (!write) throw new Error('No operation writes');
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, write.method, write.path),
			),
		).resolves.toEqual({ maxRetries: 0 });
	});
});

describe('microsoftadvertising auth type', () => {
	// The annotations fail type-checking if the factory's type names another auth type.
	it('types and picks api_key when only a key is passed', () => {
		const withKey: 'api_key' | undefined = microsoftadvertising({
			key: 'k3y-for-tests',
		}).options?.authType;
		expect(withKey).toBe('api_key');
		const byDefault: 'oauth_2' | undefined =
			microsoftadvertising().options?.authType;
		expect(byDefault).toBe('oauth_2');
		const chosen: 'oauth_2' | undefined = microsoftadvertising({
			key: 'k3y-for-tests',
			authType: 'oauth_2',
		}).options?.authType;
		expect(chosen).toBe('oauth_2');
	});

	it('types an empty key, an optional authType and an unset one as the factory picks them', () => {
		const empty: 'oauth_2' | undefined = microsoftadvertising({ key: '' })
			.options?.authType;
		expect(empty).toBe('oauth_2');
		// A key that may be left out but can only be empty picks nothing else.
		const maybeEmpty: { key?: '' } = {};
		const optionalEmpty: 'oauth_2' | undefined =
			microsoftadvertising(maybeEmpty).options?.authType;
		expect(optionalEmpty).toBe('oauth_2');
		const unset: 'oauth_2' | undefined = microsoftadvertising({
			authType: undefined,
		}).options?.authType;
		expect(unset).toBe('oauth_2');
		const loose: { key: string; authType?: 'oauth_2' } = {
			key: 'k3y-for-tests',
			authType: 'oauth_2',
		};
		const plugin = microsoftadvertising(loose);
		const picked: 'api_key' | 'oauth_2' | undefined = plugin.options?.authType;
		expect(picked).toBe('oauth_2');
		// Reading a field fails type-checking if the options collapsed to `never`.
		const key: string | undefined = plugin.options?.key;
		expect(key).toBe('k3y-for-tests');
	});

	it('keeps every auth type for options typed as MicrosoftAdvertisingPluginOptions', () => {
		const broad: MicrosoftAdvertisingPluginOptions = {
			authType: 'api_key',
			key: 'k3y-for-tests',
		};
		const picked = microsoftadvertising(broad).options?.authType;
		// Fails type-checking if the picked type drops api_key or oauth_2.
		const both: ['api_key', 'oauth_2'] extends [typeof picked, typeof picked]
			? true
			: false = true;
		expect(both).toBe(true);
		expect(picked).toBe('api_key');
	});
});
