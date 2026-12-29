import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { requestTarget } from './auth';
import { odooEndpointMeta } from './endpoints/catalog';
import { odooOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { odoo } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof odoo>): KeyBuilder {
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
		`Odoo ${status}`,
	);
}

describe('odoo plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = odoo();
		expect(plugin.id).toBe('odoo');
		const ids = odooOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: ['url', 'database'] },
		});
	});

	it('uses the key, url and database options for the default tenant only', async () => {
		const plugin = odoo({
			key: 'from-options',
			url: 'https://acme.odoo.com',
			database: 'acme',
		});
		const ctx: Record<string | symbol, unknown> = {
			tenantId: 'default',
			options: plugin.options,
			keys: {},
		};
		await expect(keyBuilderOf(plugin)(ctx, 'endpoint')).resolves.toBe(
			'from-options',
		);
		expect(ctx[requestTarget]).toEqual({
			origin: 'https://acme.odoo.com',
			database: 'acme',
		});
		// Another tenant connects its own Odoo: none of the options apply.
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'globex',
					options: plugin.options,
					keys: {
						get_api_key: () => Promise.resolve('globex-key'),
						get_url: () => Promise.resolve(null),
						get_database: () => Promise.resolve(null),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('reads the stored key, url and database', async () => {
		const plugin = odoo({ url: 'https://acme.odoo.com', database: 'acme' });
		const ctx: Record<string | symbol, unknown> = {
			tenantId: 'globex',
			options: plugin.options,
			keys: {
				get_api_key: () => Promise.resolve('stored'),
				get_url: () => Promise.resolve('https://erp.globex.example'),
				get_database: () => Promise.resolve('globex_prod'),
			},
		};
		await expect(keyBuilderOf(plugin)(ctx, 'endpoint')).resolves.toBe('stored');
		expect(ctx[requestTarget]).toEqual({
			origin: 'https://erp.globex.example',
			database: 'globex_prod',
		});
	});

	it('asks for a connection when no key or address is stored', async () => {
		const plugin = odoo();
		const url = { get_url: () => Promise.resolve('https://acme.odoo.com') };
		await expect(
			keyBuilderOf(plugin)(
				{
					options: {},
					keys: { ...url, get_api_key: () => Promise.resolve(null) },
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
						get_url: () => Promise.reject(new Error('No DEK found')),
						get_database: () => Promise.reject(new Error('No DEK found')),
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
						get_url: () => Promise.resolve(null),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('has no webhook key: Odoo webhooks are unsigned', async () => {
		const plugin = odoo({ key: 'k' });
		await expect(keyBuilderOf(plugin)({ keys: {} }, 'webhook')).resolves.toBe(
			'',
		);
		expect(plugin.webhooks).toEqual({});
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = odoo({ errorHandlers: { DEFAULT: callerDefault } });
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

	it('retries a 502-504 only for reads, and never a 500', async () => {
		const read = odooOperations.find((o) => o.id === 'contacts.list');
		if (!read) throw new Error('no read route');
		await expect(
			errorHandlers.SERVER_ERROR.handler(apiError(503, read.method, read.path)),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
		// Odoo's 500 is a method that raised: the same call fails the same way.
		await expect(
			errorHandlers.SERVER_ERROR.handler(apiError(500, read.method, read.path)),
		).resolves.toEqual({ maxRetries: 0 });
		// A route that changes data, picked by its risk level, never by its method.
		const write = odooOperations.find(
			(o) =>
				odooEndpointMeta[o.id as keyof typeof odooEndpointMeta]?.riskLevel !==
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
