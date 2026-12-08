import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { crowdinAccountFields, resolveCrowdinTarget } from './auth';
import { crowdinOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { crowdin } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof crowdin>): KeyBuilder {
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
		`Crowdin ${status}`,
	);
}

describe('crowdin plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = crowdin();
		expect(plugin.id).toBe('crowdin');
		const ids = crowdinOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: [...crowdinAccountFields] },
		});
	});

	it('prefers the key from options', async () => {
		const plugin = crowdin({ ...{}, key: 'from-options' });
		await expect(keyBuilderOf(plugin)({ keys: {} }, 'endpoint')).resolves.toBe(
			'from-options',
		);
	});

	it('reads the stored key', async () => {
		const plugin = crowdin({});
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_api_key: () => Promise.resolve('stored') } },
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('keeps the organization selected with the stored token for this call', async () => {
		const tenant = {
			keys: {
				get_api_key: async () => 'stored-fixture',
				get_organization: jest
					.fn()
					.mockResolvedValueOnce('original')
					.mockResolvedValue('other'),
			},
		};
		const key = await keyBuilderOf(crowdin())(tenant, 'endpoint');
		const target = await resolveCrowdinTarget({ ...tenant, key, options: {} });
		expect(target.base).toBe('https://original.api.crowdin.com/api/v2');
		expect(tenant.keys.get_organization).toHaveBeenCalledTimes(1);
	});

	it.each([
		['original', 'https://original.api.crowdin.com/api/v2'],
		[undefined, 'https://api.crowdin.com/api/v2'],
	])(
		'keeps the organization selected with the factory key for this call',
		async (organization, base) => {
			const tenant = {
				keys: {
					get_organization: jest
						.fn()
						.mockResolvedValueOnce(organization)
						.mockResolvedValue('other'),
				},
			};
			const key = await keyBuilderOf(crowdin({ key: 'app-fixture' }))(
				tenant,
				'endpoint',
			);
			const target = await resolveCrowdinTarget({
				...tenant,
				key,
				options: {},
			});
			expect(target.base).toBe(base);
			expect(tenant.keys.get_organization).toHaveBeenCalledTimes(1);
		},
	);

	it('asks for a connection when no key is stored', async () => {
		const plugin = crowdin();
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
		const plugin = crowdin({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = crowdinOperations.find((o) => o.method === 'DELETE');
		if (write) {
			await expect(
				errorHandlers.SERVER_ERROR.handler(
					apiError(503, write.method, write.path),
				),
			).resolves.toEqual({ maxRetries: 0 });
		}
	});
});
