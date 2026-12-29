import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { requestSubdomain, wufooOrigin } from './auth';
import { wufooEndpointMeta } from './endpoints/catalog';
import { wufooOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { wufoo } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof wufoo>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://corsair-test.wufoo.com/api/v3${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Wufoo ${status}`,
	);
}

describe('wufoo plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = wufoo();
		expect(plugin.id).toBe('wufoo');
		const ids = wufooOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({ api_key: { account: ['subdomain'] } });
	});

	it('uses the key and subdomain options for the default tenant only', async () => {
		const plugin = wufoo({ key: 'from-options', subdomain: 'acme' });
		const ctx: Record<string | symbol, unknown> = {
			tenantId: 'default',
			options: plugin.options,
			keys: {},
		};
		await expect(keyBuilderOf(plugin)(ctx, 'endpoint')).resolves.toBe(
			'from-options',
		);
		expect(ctx[requestSubdomain]).toBe('acme');
		// Another tenant connects its own Wufoo account: neither option applies.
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
		const plugin = wufoo({ subdomain: 'acme' });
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
		const plugin = wufoo();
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

	it('keeps only the subdomain of a pasted URL, and refuses a run of slashes at once', () => {
		expect(wufooOrigin('https://acme.wufoo.com/forms/abc')).toBe(
			'https://acme.wufoo.com',
		);
		expect(wufooOrigin('acme.wufoo.com/')).toBe('https://acme.wufoo.com');
		expect(() => wufooOrigin('evil.example/acme.wufoo.com')).toThrow(
			'Wufoo account subdomain',
		);
		const started = Date.now();
		expect(() => wufooOrigin(`${'/'.repeat(100_000)}x`)).toThrow(
			'Wufoo account subdomain',
		);
		expect(Date.now() - started).toBeLessThan(500);
		// A malformed URL: the same error, without the parser's (which holds the input).
		let thrown: unknown;
		try {
			wufooOrigin('https://user:p4ss@acme.wufoo.com:99999/');
		} catch (error) {
			thrown = error;
		}
		expect(thrown).toBeInstanceOf(Error);
		expect((thrown as Error).message).toBe(
			'Enter your Wufoo account subdomain, such as acme for acme.wufoo.com',
		);
		expect(JSON.stringify(thrown)).not.toContain('p4ss');
		expect((thrown as { input?: unknown }).input).toBeUndefined();
		expect((thrown as { cause?: unknown }).cause).toBeUndefined();
		// A pasted URL on another host; a bare label is still a label.
		expect(() => wufooOrigin('https://intranet/')).toThrow(
			'Wufoo account subdomain',
		);
		expect(wufooOrigin('intranet')).toBe('https://intranet.wufoo.com');
	});

	it('uses the stored key when the key option is empty', async () => {
		const plugin = wufoo({ key: '', subdomain: 'acme' });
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

	it('sends the key option only with the subdomain option, never to a stored subdomain', async () => {
		const ctx = {
			tenantId: 'default',
			keys: {
				get_api_key: () => Promise.resolve('stored-key'),
				get_subdomain: () => Promise.resolve('globex'),
			},
		};
		const keyOnly = wufoo({ key: 'from-options' });
		await expect(
			keyBuilderOf(keyOnly)({ ...ctx, options: keyOnly.options }, 'endpoint'),
		).rejects.toThrow('set the subdomain option with the key option');
		const paired = wufoo({ key: 'from-options', subdomain: 'globex' });
		const call: Record<string | symbol, unknown> = {
			...ctx,
			options: paired.options,
		};
		await expect(keyBuilderOf(paired)(call, 'endpoint')).resolves.toBe(
			'from-options',
		);
		expect(call[requestSubdomain]).toBe('globex');
		const other = wufoo({ key: 'from-options', subdomain: 'acme' });
		await expect(
			keyBuilderOf(other)({ ...ctx, options: other.options }, 'endpoint'),
		).rejects.toThrow('belong to a different account');
	});

	it('gives webhooks the default tenant option or the stored secrets', async () => {
		await expect(
			keyBuilderOf(wufoo({ webhookSecret: ['handshake-a', 'handshake-b'] }))(
				{ tenantId: 'default', keys: {} },
				'webhook',
			),
		).resolves.toBe('handshake-a,handshake-b');
		// Another tenant reads its own account's secrets, never the option.
		await expect(
			keyBuilderOf(wufoo({ webhookSecret: 'handshake-a' }))(
				{
					tenantId: 'globex',
					keys: { get_webhook_signature: () => Promise.resolve('handshake-g') },
				},
				'webhook',
			),
		).resolves.toBe('handshake-g');
		await expect(
			keyBuilderOf(wufoo())(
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
		const plugin = wufoo({ errorHandlers: { DEFAULT: callerDefault } });
		const keys = Object.keys(plugin.errorHandlers ?? {});
		expect(keys[keys.length - 1]).toBe('DEFAULT');
		expect(plugin.errorHandlers?.DEFAULT).toBe(callerDefault);
	});
});

describe('error handlers', () => {
	it('never retries a 429 or the daily limit (421): both need minutes or hours', async () => {
		expect(errorHandlers.RATE_LIMIT_ERROR.match(apiError(429))).toBe(true);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(apiError(421))).toBe(true);
		expect(
			errorHandlers.RATE_LIMIT_ERROR.match(
				new Error('You have exceeded your daily API usage'),
			),
		).toBe(true);
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('matches auth, not found and validation statuses', () => {
		expect(errorHandlers.AUTH_ERROR.match(apiError(401))).toBe(true);
		expect(errorHandlers.AUTH_ERROR.match(apiError(403))).toBe(true);
		expect(errorHandlers.NOT_FOUND_ERROR.match(apiError(404))).toBe(true);
		expect(errorHandlers.BAD_REQUEST_ERROR.match(apiError(422))).toBe(true);
		// A paid feature on a free plan (webhooks.add, live 2026-12-08).
		expect(errorHandlers.BAD_REQUEST_ERROR.match(apiError(402))).toBe(true);
		expect(errorHandlers.SERVER_ERROR.match(apiError(503))).toBe(true);
	});

	it('retries a 5xx only for reads', async () => {
		await expect(
			errorHandlers.SERVER_ERROR.handler(apiError(503, 'GET')),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
		// A route that changes data, picked by its risk level, never by its method.
		const write = wufooOperations.find(
			(o) =>
				wufooEndpointMeta[o.id as keyof typeof wufooEndpointMeta]?.riskLevel !==
				'read',
		);
		if (!write) throw new Error('no write route');
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, write.method, write.path),
			),
		).resolves.toEqual({ maxRetries: 0 });
	});
});
