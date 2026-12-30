import { ApiError } from 'corsair/http';
import { bingwebmasterOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { bingwebmaster } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof bingwebmaster>): KeyBuilder {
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
		`Bingwebmaster ${status}`,
	);
}

describe('bingwebmaster plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = bingwebmaster();
		expect(plugin.id).toBe('bingwebmaster');
		const ids = bingwebmasterOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(plugin.authConfig).toEqual({ oauth_2: {}, managed: {} });
	});

	it('prefers the key from options', async () => {
		const plugin = bingwebmaster({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'default', keys: {} }, 'endpoint'),
		).resolves.toBe('from-options');
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = bingwebmaster({ errorHandlers: { DEFAULT: callerDefault } });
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
		const removeSite = bingwebmasterOperations.find(
			(o) => o.id === 'sites.delete',
		);
		const listChildren = bingwebmasterOperations.find(
			(o) => o.id === 'urls.listChildren',
		);
		expect(removeSite?.method).toBe('POST');
		expect(listChildren?.method).toBe('POST');
		const response = (url: string) =>
			new ApiError(
				{ method: 'POST', url },
				{
					url,
					status: 503,
					statusText: 'Service Unavailable',
					ok: false,
					body: undefined,
				},
				'Service Unavailable',
			);
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				response('/webmaster/api.svc/json/RemoveSite'),
			),
		).resolves.toEqual({ maxRetries: 0 });
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				response('/webmaster/api.svc/json/GetChildrenUrlInfo'),
			),
		).resolves.toEqual({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff',
		});
	});
});
