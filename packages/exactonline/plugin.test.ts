import { createCorsair as createCredentialTestClient } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { exactonlineEndpointMeta } from './endpoints/catalog';
import { exactonlineOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { exactonline } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof exactonline>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://start.exactonline.nl${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`ExactOnline ${status}`,
	);
}

describe('exactonline plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = exactonline();
		expect(plugin.id).toBe('exactonline');
		const ids = exactonlineOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(plugin.authConfig?.oauth_2.account).toContain('webhook_division');
	});

	it('prefers the key from options', async () => {
		const plugin = exactonline({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'default', keys: {} }, 'endpoint'),
		).resolves.toBe('from-options');
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = exactonline({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = exactonlineOperations.find(
			(o) =>
				exactonlineEndpointMeta[o.id as keyof typeof exactonlineEndpointMeta]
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

it('falls back to option credentials with a database and prefers stored credentials when present', async () => {
	const db = createTestDatabase();
	const optionKey = 'mock-option-credential';
	const storedKey = 'mock-stored-credential';
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ d: { results: [] } }));
	try {
		await createIntegrationAndAccount(db.db, 'exactonline');
		const c = createCredentialTestClient({
			plugins: [exactonline({ key: optionKey, site: 'be' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const { keys } = c.exactonline;
		await keys.issue_new_dek();
		expect(await keys.get_access_token()).toBeNull();
		await c.exactonline.api.accounts.list({
			division: 123456,
			filter: "Code eq '1000'",
		});
		await keys.set_access_token(storedKey);

		await c.exactonline.api.accounts.list({
			division: 123456,
			filter: "Code eq '1000'",
		});
		await keys.set_expires_at('1');
		await expect(
			c.exactonline.api.accounts.list({
				division: 123456,
				filter: "Code eq '1000'",
			}),
		).rejects.toThrow();
		expect(fetchMock).toHaveBeenCalledTimes(2);
		for (const [i, key] of [optionKey, storedKey].entries()) {
			const [url, init] = fetchMock.mock.calls[i] ?? [];
			expect(new URL(String(url)).hostname).toBe('start.exactonline.be');
			expect(new Headers(init?.headers).get('Authorization')).toEqual(
				`Bearer ${key}`,
			);
		}
	} finally {
		fetchMock.mockRestore();
		db.cleanup();
	}
});
