import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { axiomAccountFields } from './auth';
import { axiomOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { axiom } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof axiom>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://api.axiom.co${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Axiom ${status}`,
	);
}

describe('axiom plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = axiom();
		expect(plugin.id).toBe('axiom');
		const ids = axiomOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: [...axiomAccountFields] },
		});
	});

	it('prefers the key from options', async () => {
		const plugin = axiom({
			...{},
			key: 'xaat-7a6b5c4d-3e2f-4a1b-9c8d-7e6f5a4b3c2d',
		});
		await expect(keyBuilderOf(plugin)({ keys: {} }, 'endpoint')).resolves.toBe(
			'xaat-7a6b5c4d-3e2f-4a1b-9c8d-7e6f5a4b3c2d',
		);
	});

	it('reads the stored key', async () => {
		const plugin = axiom({});
		await expect(
			keyBuilderOf(plugin)(
				{
					keys: {
						get_api_key: () =>
							Promise.resolve('xaat-1b2c3d4e-5f6a-4b7c-8d9e-0f1a2b3c4d5e'),
					},
				},
				'endpoint',
			),
		).resolves.toBe('xaat-1b2c3d4e-5f6a-4b7c-8d9e-0f1a2b3c4d5e');
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = axiom();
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
		const plugin = axiom({ errorHandlers: { DEFAULT: callerDefault } });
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
		const meta = axiom().endpointMeta ?? {};
		const write = axiomOperations.find(
			(o) =>
				o.method !== 'GET' &&
				meta[o.id as keyof typeof meta]?.riskLevel === 'write',
		);
		expect(write).toBeDefined();
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, write?.method ?? 'POST', write?.path ?? '/'),
			),
		).resolves.toEqual({ maxRetries: 0 });
	});
});
