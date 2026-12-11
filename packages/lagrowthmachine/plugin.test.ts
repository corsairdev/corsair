import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { lagrowthmachineEndpointMeta } from './endpoints/catalog';
import { lagrowthmachineOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { lagrowthmachine } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof lagrowthmachine>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://apiv2.lagrowthmachine.com/flow${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`LaGrowthMachine ${status}`,
	);
}

describe('lagrowthmachine plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = lagrowthmachine();
		expect(plugin.id).toBe('lagrowthmachine');
		const ids = lagrowthmachineOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig?.api_key.account).toContain('workspace_id');
	});

	it('uses the option if the default tenant has no stored key', async () => {
		const plugin = lagrowthmachine({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)(
				{ tenantId: 'default', keys: { get_api_key: async () => null } },
				'endpoint',
			),
		).resolves.toBe('from-options');
	});

	it('reads the stored key', async () => {
		const plugin = lagrowthmachine();
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_api_key: () => Promise.resolve('stored') } },
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = lagrowthmachine();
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
		const plugin = lagrowthmachine({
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
			errorHandlers.SERVER_ERROR.handler(apiError(503, 'GET', '/workspaces')),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, 'GET', '/leads/enrich/{enrichRequestId}'),
			),
		).resolves.toEqual({ maxRetries: 0 });
		// A route that changes data, picked by its risk level, never by its method.
		const write = lagrowthmachineOperations.find(
			(o) =>
				lagrowthmachineEndpointMeta[
					o.id as keyof typeof lagrowthmachineEndpointMeta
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
