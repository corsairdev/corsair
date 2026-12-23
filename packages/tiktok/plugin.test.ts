import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { tiktokEndpointMeta } from './endpoints/catalog';
import { tiktokDefinitions, tiktokOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import type { TikTokPluginOptions } from './index';
import { tiktok } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: { keyBuilder?: unknown }): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://open.tiktokapis.com/v2${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`TikTok ${status}`,
	);
}

describe('tiktok plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = tiktok();
		expect(plugin.id).toBe('tiktok');
		const ids = tiktokOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: {},
			oauth_2: {},
			managed: {},
		});
	});

	it('says how to follow a post or a draft to its end', () => {
		const jobs = Object.entries(tiktokEndpointMeta).flatMap(([id, meta]) =>
			'job' in meta ? [{ id, job: meta.job }] : [],
		);
		// Reads and the cancel start nothing to wait for.
		expect(jobs.map((j) => j.id)).toEqual([
			'photos.post',
			'videos.post',
			'videos.upload',
		]);
		// `unknown` because the manifest's definitions are untyped JSON Schema.
		const { properties } = tiktokDefinitions.PublishStatus as unknown as {
			properties: { data: { properties: { status: { enum: string[] } } } };
		};
		const statuses = properties.data.properties.status.enum;
		for (const { job } of jobs) {
			expect(tiktokOperations.some((o) => o.id === job.status.op)).toBe(true);
			// Every status TikTok documents either ends the job or is still processing.
			expect([...job.status.done, ...job.status.failed].sort()).toEqual(
				statuses.filter((s) => !s.startsWith('PROCESSING_')).sort(),
			);
		}
	});

	it('prefers the key from options', async () => {
		const plugin = tiktok({ key: 'from-options' });
		await expect(keyBuilderOf(plugin)({ keys: {} }, 'endpoint')).resolves.toBe(
			'from-options',
		);
	});

	it('reads the stored key', async () => {
		const plugin = tiktok();
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_api_key: () => Promise.resolve('stored') } },
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = tiktok();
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
		const plugin = tiktok({ errorHandlers: { DEFAULT: callerDefault } });
		const keys = Object.keys(plugin.errorHandlers ?? {});
		expect(keys[keys.length - 1]).toBe('DEFAULT');
		expect(plugin.errorHandlers?.DEFAULT).toBe(callerDefault);
	});
});

describe('error handlers', () => {
	it('does not retry a 429 (one-minute windows, no reset header)', async () => {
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
		const write = tiktokOperations.find(
			(o) =>
				tiktokEndpointMeta[o.id as keyof typeof tiktokEndpointMeta]
					.riskLevel !== 'read',
		);
		expect(write).toBeDefined();
		if (!write) throw new Error('No operation writes');
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, write.method, write.path),
			),
		).resolves.toEqual({ maxRetries: 0 });
	});
});

describe('tiktok auth type', () => {
	// The annotations fail type-checking if the factory's type names another auth type.
	it('types and picks api_key when only a key is passed', () => {
		const withKey: 'api_key' | undefined = tiktok({ key: 'k3y-for-tests' })
			.options?.authType;
		expect(withKey).toBe('api_key');
		const byDefault: 'api_key' | undefined = tiktok().options?.authType;
		expect(byDefault).toBe('api_key');
		const chosen: 'oauth_2' | undefined = tiktok({
			key: 'k3y-for-tests',
			authType: 'oauth_2',
		}).options?.authType;
		expect(chosen).toBe('oauth_2');
	});

	it('types an empty key, an optional authType and an unset one as the factory picks them', () => {
		const empty: 'api_key' | undefined = tiktok({ key: '' }).options?.authType;
		expect(empty).toBe('api_key');
		// A key that may be left out but can only be empty picks nothing else.
		const maybeEmpty: { key?: '' } = {};
		const optionalEmpty: 'api_key' | undefined =
			tiktok(maybeEmpty).options?.authType;
		expect(optionalEmpty).toBe('api_key');
		const unset: 'api_key' | undefined = tiktok({
			authType: undefined,
		}).options?.authType;
		expect(unset).toBe('api_key');
		const loose: { key: string; authType?: 'oauth_2' } = {
			key: 'k3y-for-tests',
			authType: 'oauth_2',
		};
		const plugin = tiktok(loose);
		const picked: 'api_key' | 'oauth_2' | undefined = plugin.options?.authType;
		expect(picked).toBe('oauth_2');
		// Reading a field fails type-checking if the options collapsed to `never`.
		const key: string | undefined = plugin.options?.key;
		expect(key).toBe('k3y-for-tests');
	});

	it('keeps every auth type for options typed as TikTokPluginOptions', () => {
		const broad: TikTokPluginOptions = {
			authType: 'api_key',
			key: 'k3y-for-tests',
		};
		const picked = tiktok(broad).options?.authType;
		// Fails type-checking if the picked type drops api_key or oauth_2.
		const both: ['api_key', 'oauth_2'] extends [typeof picked, typeof picked]
			? true
			: false = true;
		expect(both).toBe(true);
		expect(picked).toBe('api_key');
	});
});
