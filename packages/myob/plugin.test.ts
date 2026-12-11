import { createCorsair as createCredentialTestClient } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { myobEndpointMeta } from './endpoints/catalog';
import { myobOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { myob } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof myob>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://api.myob.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Myob ${status}`,
	);
}

describe('myob plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = myob();
		expect(plugin.id).toBe('myob');
		const ids = myobOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(plugin.authConfig?.oauth_2.account).toContain('company_file_token');
	});

	it('prefers the key from options', async () => {
		const plugin = myob({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'default', keys: {} }, 'endpoint'),
		).resolves.toBe('from-options');
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = myob({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = myobOperations.find(
			(o) =>
				myobEndpointMeta[o.id as keyof typeof myobEndpointMeta]?.riskLevel !==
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

it('falls back to option credentials with a database and prefers stored credentials when present', async () => {
	const db = createTestDatabase();
	const optionKey = 'mock-option-credential';
	const storedKey = 'mock-stored-credential';
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({}));
	try {
		await createIntegrationAndAccount(db.db, 'myob');
		const c = createCredentialTestClient({
			plugins: [myob({ key: optionKey, clientId: 'mock-myob-client-id' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const { keys } = c.myob;
		await keys.issue_new_dek();
		expect(await keys.get_access_token()).toBeNull();
		await c.myob.api.companyFiles.get({
			companyId: 'f440dfc5-8bf7-4f18-8c82-895c2eed46a3',
		});
		await keys.set_access_token(storedKey);
		await c.myob.api.companyFiles.get({
			companyId: 'f440dfc5-8bf7-4f18-8c82-895c2eed46a3',
		});
		await keys.set_myob_client_id('mock-stored-myob-client-id');
		await c.myob.api.companyFiles.get({
			companyId: 'f440dfc5-8bf7-4f18-8c82-895c2eed46a3',
		});
		await keys.set_expires_at('1');
		await expect(
			c.myob.api.companyFiles.get({
				companyId: 'f440dfc5-8bf7-4f18-8c82-895c2eed46a3',
			}),
		).rejects.toThrow();
		expect(fetchMock).toHaveBeenCalledTimes(3);
		for (const [i, key] of [optionKey, storedKey, storedKey].entries()) {
			const init = fetchMock.mock.calls[i]?.[1];
			expect(new Headers(init?.headers).get('Authorization')).toEqual(
				`Bearer ${key}`,
			);
			expect(new Headers(init?.headers).get('x-myobapi-key')).toEqual(
				i === 2 ? 'mock-stored-myob-client-id' : 'mock-myob-client-id',
			);
		}
	} finally {
		fetchMock.mockRestore();
		db.cleanup();
	}
});
