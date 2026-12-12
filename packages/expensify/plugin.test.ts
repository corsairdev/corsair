import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { expensifyEndpointMeta } from './endpoints/catalog';
import { expensifyOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { expensify } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof expensify>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://integrations.expensify.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Expensify ${status}`,
	);
}

describe('expensify plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = expensify();
		expect(plugin.id).toBe('expensify');
		const ids = expensifyOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig?.api_key?.account).toEqual([
			'partner_user_id',
			'partner_user_secret',
			'auth_token',
		]);
	});

	it('uses the stored partner ID and falls back when the stored secret is empty', async () => {
		const plugin = expensify({
			partnerUserID: 'default-partner',
			partnerUserSecret: 'default-secret',
		});
		const keys = {
			get_partner_user_id: async () => 'stored-partner',
			get_partner_user_secret: async () => '',
			get_auth_token: async () => null,
		};
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'default', keys }, 'endpoint'),
		).resolves.toBe(
			JSON.stringify({
				partnerUserID: 'stored-partner',
				partnerUserSecret: 'default-secret',
			}),
		);
	});

	it('requires credentials for a tenant without stored values', async () => {
		await expect(
			keyBuilderOf(expensify())({ tenantId: 'other' }, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = expensify({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = expensifyOperations.find(
			(o) =>
				expensifyEndpointMeta[o.id as keyof typeof expensifyEndpointMeta]
					?.riskLevel &&
				String(
					expensifyEndpointMeta[o.id as keyof typeof expensifyEndpointMeta]
						?.riskLevel,
				) !== 'read',
		);
		if (!write) throw new Error('no write route');
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, write.method, write.path),
			),
		).resolves.toEqual({ maxRetries: 0 });
	});
});
