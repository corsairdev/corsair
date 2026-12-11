import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { fellowOrigin, requestSubdomain } from './auth';
import { fellowEndpointMeta } from './endpoints/catalog';
import { fellowOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { fellow } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof fellow>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://corsair-test.fellow.app/api/v1${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Fellow ${status}`,
	);
}

describe('fellow plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = fellow();
		expect(plugin.id).toBe('fellow');
		const ids = fellowOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({ api_key: { account: ['subdomain'] } });
	});

	it('uses the key and subdomain options for the default tenant only', async () => {
		const plugin = fellow({ key: 'from-options', subdomain: 'acme' });
		const ctx: Record<string | symbol, unknown> = {
			tenantId: 'default',
			options: plugin.options,
			keys: {},
		};
		await expect(keyBuilderOf(plugin)(ctx, 'endpoint')).resolves.toBe(
			'from-options',
		);
		expect(ctx[requestSubdomain]).toBe('acme');
		// Another tenant connects its own Fellow workspace: neither option applies.
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'globex',
					options: plugin.options,
					keys: {
						get_api_key: () => Promise.resolve('globex-key'),
						get_subdomain: () => Promise.resolve(null),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('reads the stored key and subdomain', async () => {
		const plugin = fellow({ subdomain: 'acme' });
		const ctx: Record<string | symbol, unknown> = {
			tenantId: 'globex',
			options: plugin.options,
			keys: {
				get_api_key: () => Promise.resolve('stored'),
				get_subdomain: () => Promise.resolve('globex'),
			},
		};
		await expect(keyBuilderOf(plugin)(ctx, 'endpoint')).resolves.toBe('stored');
		expect(ctx[requestSubdomain]).toBe('globex');
	});

	it('asks for a connection when no key or subdomain is stored', async () => {
		const plugin = fellow();
		const subdomain = { get_subdomain: () => Promise.resolve('acme') };
		await expect(
			keyBuilderOf(plugin)(
				{
					options: {},
					keys: { ...subdomain, get_api_key: () => Promise.resolve(null) },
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
						get_subdomain: () => Promise.reject(new Error('No DEK found')),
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
						get_subdomain: () => Promise.resolve(null),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('refuses a pasted URL on another host, and a malformed one, with the generic error', () => {
		for (const pasted of [
			'https://intranet/',
			'https://acme.example.com/notes',
			'https://user:p4ss@acme.fellow.app:99999/',
		]) {
			let thrown: unknown;
			try {
				fellowOrigin(pasted);
			} catch (error) {
				thrown = error;
			}
			expect((thrown as Error).message).toBe(
				'Enter your Fellow workspace subdomain, such as acme for acme.fellow.app',
			);
			expect(JSON.stringify(thrown)).not.toContain('p4ss');
			expect((thrown as { cause?: unknown }).cause).toBeUndefined();
		}
		// A bare label is still a label.
		expect(fellowOrigin('intranet')).toBe('https://intranet.fellow.app');
	});

	it('uses the stored key when the key option is empty', async () => {
		const plugin = fellow({ key: '', subdomain: 'acme' });
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'default',
					options: plugin.options,
					keys: {
						get_api_key: () => Promise.resolve('stored'),
						get_subdomain: () => Promise.resolve('acme'),
					},
				},
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('keeps only the subdomain of a pasted URL, and refuses a run of slashes at once', () => {
		expect(fellowOrigin('https://acme.fellow.app/notes/abc')).toBe(
			'https://acme.fellow.app',
		);
		expect(fellowOrigin('acme.fellow.app/')).toBe('https://acme.fellow.app');
		expect(() => fellowOrigin('evil.example/acme.fellow.app')).toThrow(
			'Fellow workspace subdomain',
		);
		const started = Date.now();
		expect(() => fellowOrigin(`${'/'.repeat(100_000)}x`)).toThrow(
			'Fellow workspace subdomain',
		);
		expect(Date.now() - started).toBeLessThan(500);
	});

	it('gives webhooks the default tenant option or the stored secrets', async () => {
		await expect(
			keyBuilderOf(fellow({ webhookSecret: ['whsec_a', 'whsec_b'] }))(
				{ tenantId: 'default', keys: {} },
				'webhook',
			),
		).resolves.toBe('whsec_a,whsec_b');
		// Another tenant reads its own account's secrets, never the option.
		await expect(
			keyBuilderOf(fellow({ webhookSecret: 'whsec_a' }))(
				{
					tenantId: 'globex',
					keys: { get_webhook_signature: () => Promise.resolve('whsec_g') },
				},
				'webhook',
			),
		).resolves.toBe('whsec_g');
		await expect(
			keyBuilderOf(fellow())(
				{
					tenantId: 'globex',
					keys: {
						get_webhook_signature: () =>
							Promise.reject(new Error('No DEK found')),
					},
				},
				'webhook',
			),
		).resolves.toBe('');
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = fellow({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = fellowOperations.find(
			(o) =>
				fellowEndpointMeta[o.id as keyof typeof fellowEndpointMeta]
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
