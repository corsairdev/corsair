import {
	AuthMissingError,
	createCorsair as createCredentialTestClient,
} from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { revolutbusinessEndpointMeta } from './endpoints/catalog';
import { revolutbusinessOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { revolutbusiness } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof revolutbusiness>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://b2b.revolut.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`RevolutBusiness ${status}`,
	);
}

describe('revolutbusiness plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = revolutbusiness();
		expect(plugin.id).toBe('revolutbusiness');
		const ids = revolutbusinessOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig?.api_key.account).toContain('signing_private_key');
	});

	it('prefers the key from options', async () => {
		const plugin = revolutbusiness({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'default', keys: {} }, 'endpoint'),
		).resolves.toBe('from-options');
	});

	it('reads the stored key', async () => {
		const plugin = revolutbusiness();
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_api_key: () => Promise.resolve('stored') } },
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = revolutbusiness();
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
		const plugin = revolutbusiness({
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
		// A route that changes data, picked by its risk level, never by its method.
		const write = revolutbusinessOperations.find(
			(o) =>
				revolutbusinessEndpointMeta[
					o.id as keyof typeof revolutbusinessEndpointMeta
				]?.riskLevel !== 'read',
		);
		if (!write) throw new Error('no write route');
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, write.method, write.path),
			),
		).resolves.toEqual({ maxRetries: 0 });
	});
});

it('falls back to option credentials with a database and prefers stored credentials when present', async () => {
	const db = createTestDatabase();
	const optionKey = 'mock-option-credential';
	const storedKey = 'mock-stored-credential';
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json([]));
	try {
		await createIntegrationAndAccount(db.db, 'revolutbusiness');
		const c = createCredentialTestClient({
			plugins: [revolutbusiness({ key: optionKey, sandbox: true })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const { keys } = c.revolutbusiness;
		await keys.issue_new_dek();
		await keys.set_environment('production');
		expect(await keys.get_api_key()).toBeNull();
		await c.revolutbusiness.api.accounts.list({});
		await keys.set_api_key(storedKey);
		await c.revolutbusiness.api.accounts.list({});
		await keys.set_environment(null);
		await c.revolutbusiness.api.accounts.list({});
		expect(fetchMock).toHaveBeenCalledTimes(3);
		expect(String(fetchMock.mock.calls[0]?.[0])).toMatch(
			/^https:\/\/sandbox-b2b\.revolut\.com\//,
		);
		expect(String(fetchMock.mock.calls[1]?.[0])).toMatch(
			/^https:\/\/b2b\.revolut\.com\//,
		);
		expect(String(fetchMock.mock.calls[2]?.[0])).toMatch(
			/^https:\/\/sandbox-b2b\.revolut\.com\//,
		);
		for (const [i, key] of [optionKey, storedKey, storedKey].entries()) {
			const init = fetchMock.mock.calls[i]?.[1];
			expect(new Headers(init?.headers).get('Authorization')).toEqual(
				`Bearer ${key}`,
			);
		}
	} finally {
		fetchMock.mockRestore();
		db.cleanup();
	}
});
