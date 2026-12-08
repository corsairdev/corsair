import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { kintoneOrigin, requestDomain } from './auth';
import { kintoneEndpointMeta } from './endpoints/catalog';
import { kintoneOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { kintone } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof kintone>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://corsair-test.kintone.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Kintone ${status}`,
	);
}

describe('kintone plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = kintone();
		expect(plugin.id).toBe('kintone');
		const ids = kintoneOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({ api_key: { account: ['domain'] } });
	});

	it('uses the key and domain options for the default tenant only', async () => {
		const plugin = kintone({ key: 'from-options', domain: 'acme.kintone.com' });
		const ctx: Record<string | symbol, unknown> = {
			tenantId: 'default',
			options: plugin.options,
			keys: {},
		};
		await expect(keyBuilderOf(plugin)(ctx, 'endpoint')).resolves.toBe(
			'from-options',
		);
		expect(ctx[requestDomain]).toBe('acme.kintone.com');
		// Another tenant connects its own Kintone: neither option applies.
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'globex',
					options: plugin.options,
					keys: {
						get_api_key: () => Promise.resolve('globex-token'),
						get_domain: () => Promise.resolve(null),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('reads the stored key and domain', async () => {
		const plugin = kintone({ domain: 'acme.kintone.com' });
		const ctx: Record<string | symbol, unknown> = {
			tenantId: 'globex',
			options: plugin.options,
			keys: {
				get_api_key: () => Promise.resolve('stored'),
				get_domain: () => Promise.resolve('globex.cybozu.com'),
			},
		};
		await expect(keyBuilderOf(plugin)(ctx, 'endpoint')).resolves.toBe('stored');
		expect(ctx[requestDomain]).toBe('globex.cybozu.com');
	});

	it('asks for a connection when no key or domain is stored', async () => {
		const plugin = kintone();
		const domain = { get_domain: () => Promise.resolve('acme.kintone.com') };
		await expect(
			keyBuilderOf(plugin)(
				{
					options: {},
					keys: { ...domain, get_api_key: () => Promise.resolve(null) },
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			keyBuilderOf(plugin)(
				{
					options: {},
					keys: {
						get_api_key: () => Promise.reject(new Error('No DEK found')),
						get_domain: () => Promise.reject(new Error('No DEK found')),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			keyBuilderOf(plugin)(
				{
					options: {},
					keys: {
						get_api_key: () => Promise.resolve('stored'),
						get_domain: () => Promise.resolve(null),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('keeps only the hostname of a pasted URL, and refuses a run of slashes at once', () => {
		expect(kintoneOrigin('https://acme.kintone.com/k/1/')).toBe(
			'https://acme.kintone.com',
		);
		expect(kintoneOrigin('acme.cybozu.com/k/')).toBe('https://acme.cybozu.com');
		expect(() => kintoneOrigin('evil.example/acme.kintone.com')).toThrow(
			'Kintone hostname',
		);
		const started = Date.now();
		expect(() => kintoneOrigin(`${'/'.repeat(100_000)}x`)).toThrow(
			'Kintone hostname',
		);
		expect(Date.now() - started).toBeLessThan(500);
	});

	it('has no webhook key: Kintone webhooks are unsigned', async () => {
		await expect(
			keyBuilderOf(kintone({ key: 'k' }))({ keys: {} }, 'webhook'),
		).resolves.toBe('');
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = kintone({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = kintoneOperations.find(
			(o) =>
				kintoneEndpointMeta[o.id as keyof typeof kintoneEndpointMeta]
					?.riskLevel !== 'read',
		);
		if (!write) throw new Error('no write route');
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, write.method, write.path),
			),
		).resolves.toEqual({ maxRetries: 0 });
	});

	it('never replays a cursor page read, on a normal or a guest route', async () => {
		// Each Get Cursor call with the same id returns the next page.
		for (const url of [
			'/k/v1/records/cursor.json',
			'/k/guest/3/v1/records/cursor.json',
		]) {
			await expect(
				errorHandlers.SERVER_ERROR.handler(apiError(503, 'GET', url)),
			).resolves.toEqual({ maxRetries: 0 });
		}
		// Other reads, guest ones included, are still retried.
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, 'GET', '/k/guest/3/v1/records.json'),
			),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
	});
});
