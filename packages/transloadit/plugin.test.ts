import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { transloaditAccountFields } from './auth';
import { transloaditOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import type { TransloaditPluginOptions } from './index';
import { transloadit } from './index';
import { getTransloaditToken, invalidateTransloaditToken } from './token';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof transloadit>): KeyBuilder {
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
		`Transloadit ${status}`,
	);
}

describe('transloadit plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = transloadit();
		expect(plugin.id).toBe('transloadit');
		const ids = transloaditOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: [...transloaditAccountFields] },
		});
	});

	it('prefers the key from options', async () => {
		const plugin = transloadit({
			...{ authSecret: 'fixture-auth-secret' },
			key: 'from-options',
		});
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'default', keys: {} }, 'endpoint'),
		).resolves.toBe(
			JSON.stringify({
				authKey: 'from-options',
				authSecret: 'fixture-auth-secret',
			}),
		);
	});

	it('reads the stored key', async () => {
		const plugin = transloadit({ authSecret: 'fixture-auth-secret' });
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'default',
					keys: { get_api_key: () => Promise.resolve('stored') },
				},
				'endpoint',
			),
		).resolves.toBe(
			JSON.stringify({ authKey: 'stored', authSecret: 'fixture-auth-secret' }),
		);
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = transloadit();
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'default',
					keys: {
						get_auth_secret: () => Promise.resolve(null),
						get_api_key: () => Promise.resolve(null),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			keyBuilderOf(plugin)(
				{
					keys: {
						get_auth_secret: () => Promise.resolve('fixture-auth-secret'),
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
		const plugin = transloadit({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = transloaditOperations.find((o) => o.method === 'DELETE');
		if (write) {
			await expect(
				errorHandlers.SERVER_ERROR.handler(
					apiError(503, write.method, write.path),
				),
			).resolves.toEqual({ maxRetries: 0 });
		}
	});
});

it('uses explicit default webhook secrets without key storage', async () => {
	for (const options of [
		{ webhookSecret: 'fixture-secret' },
		{ webhookSecrets: ['fixture-secret'] },
	]) {
		const buildKey = keyBuilderOf(
			transloadit<TransloaditPluginOptions>(options),
		);
		await expect(buildKey({ tenantId: 'default' }, 'webhook')).resolves.toBe(
			'["fixture-secret"]',
		);
		await expect(
			buildKey(
				{
					tenantId: 'named',
					keys: {
						get_webhook_signature: async () => 'fixture-stored-signature',
						get_auth_secret: async () => 'fixture-stored-auth-secret',
					},
				},
				'webhook',
			),
		).resolves.toBe('["fixture-stored-signature"]');
	}
});

it('keeps a newer bearer when a stale request receives an unauthorized response', async () => {
	const credentials = {
		authKey: 'fixture-race-key',
		authSecret: 'fixture-race-secret',
	};
	const now = jest.spyOn(Date, 'now').mockReturnValue(100_000);
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: 'fixture-old-bearer', expires_in: 10 }),
		)
		.mockResolvedValueOnce(
			Response.json({ access_token: 'fixture-new-bearer', expires_in: 10 }),
		)
		.mockResolvedValueOnce(
			Response.json({ access_token: 'fixture-next-bearer', expires_in: 10 }),
		);
	try {
		const old = await getTransloaditToken(credentials);
		now.mockReturnValue(111_000);
		const current = await getTransloaditToken(credentials);
		invalidateTransloaditToken(credentials, old);
		await expect(getTransloaditToken(credentials)).resolves.toBe(current);
		expect(fetch).toHaveBeenCalledTimes(2);
		invalidateTransloaditToken(credentials, current);
		await expect(getTransloaditToken(credentials)).resolves.toBe(
			'fixture-next-bearer',
		);
	} finally {
		now.mockRestore();
		fetch.mockRestore();
	}
});
