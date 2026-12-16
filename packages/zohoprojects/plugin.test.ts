import { ApiError } from 'corsair/http';
import { zohoprojectsOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { zohoprojects } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof zohoprojects>): KeyBuilder {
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
		`ZohoProjects ${status}`,
	);
}

describe('zohoprojects plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = zohoprojects();
		expect(plugin.id).toBe('zohoprojects');
		const ids = zohoprojectsOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(plugin.authConfig).toEqual({
			oauth_2: { account: ['api_domain', 'webhook_signature'] },
			managed: { account: ['api_domain', 'webhook_signature'] },
		});
	});

	it('uses the configured Accounts region when starting OAuth', () => {
		const { oauthConfig } = zohoprojects({ region: 'ca' });
		expect(oauthConfig?.authUrl).toBe(
			'https://accounts.zohocloud.ca/oauth/v2/auth',
		);
		expect(oauthConfig?.tokenUrl).toBe(
			'https://accounts.zohocloud.ca/oauth/v2/token',
		);
		expect(oauthConfig?.tokenAuthMethod).toBe('body');
		expect(oauthConfig?.scopes[0]?.split(',')).toContain(
			'ZohoProjects.portals.READ',
		);
	});

	it('resolves the webhook secret for the webhook handler', async () => {
		const secret = 'mock-projects-webhook-secret';
		await expect(
			keyBuilderOf(zohoprojects())(
				{
					keys: { get_webhook_signature: async () => secret },
				},
				'webhook',
			),
		).resolves.toBe(secret);
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = zohoprojects({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = zohoprojectsOperations.find((o) => o.method === 'DELETE');
		if (write) {
			await expect(
				errorHandlers.SERVER_ERROR.handler(
					apiError(503, write.method, write.path),
				),
			).resolves.toEqual({ maxRetries: 0 });
		}
	});
});
