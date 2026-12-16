import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { highlevelAccountFields } from './auth';
import { highlevelOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import {
	HIGHLEVEL_AGENCY_ONLY_SCOPES,
	HIGHLEVEL_MANAGED_SCOPES,
	HIGHLEVEL_SUB_ACCOUNT_SCOPES,
	highlevel,
} from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof highlevel>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	const build = plugin.keyBuilder as unknown as KeyBuilder;
	return (ctx, source) =>
		build(
			{
				tenantId: 'default',
				authType: plugin.options?.authType,
				options: plugin.options,
				...(ctx as object),
			},
			source,
		);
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
		`HighLevel ${status}`,
	);
}

describe('highlevel plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = highlevel();
		expect(plugin.id).toBe('highlevel');
		const ids = highlevelOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: [...highlevelAccountFields] },
			oauth_2: { account: ['location_id', 'company_id'] },
			managed: { account: ['location_id', 'company_id'] },
		});
	});

	it('prefers the key from options', async () => {
		const plugin = highlevel({ ...{}, key: 'from-options' });
		await expect(keyBuilderOf(plugin)({ keys: {} }, 'endpoint')).resolves.toBe(
			'from-options',
		);
	});

	it('reads the stored key', async () => {
		const plugin = highlevel({});
		await expect(
			keyBuilderOf(plugin)(
				{ keys: { get_api_key: () => Promise.resolve('stored') } },
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = highlevel();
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

	describe('managed', () => {
		function managedContext(withHub = true) {
			return {
				authType: 'managed',
				hub: withHub ? {} : undefined,
				keys: {
					get_access_token: () => Promise.resolve('managed-token'),
					get_expires_at: () =>
						Promise.resolve(String(Math.floor(Date.now() / 1000) + 86_400)),
					get_refresh_token: () => Promise.resolve('refresh'),
				},
			};
		}

		it('uses the token Hub delivered, never a key from options', async () => {
			const plugin = highlevel({ authType: 'managed', key: 'from-options' });
			await expect(
				keyBuilderOf(plugin)(managedContext(), 'endpoint'),
			).resolves.toBe('managed-token');
		});

		it('needs Hub config', async () => {
			const plugin = highlevel({ authType: 'managed' });
			await expect(
				keyBuilderOf(plugin)(managedContext(false), 'endpoint'),
			).rejects.toThrow('Hub config is required for managed auth');
		});

		it('requests only scopes a sub-account token can use', () => {
			const requested = highlevel().oauthConfig?.scopes ?? [];
			expect(HIGHLEVEL_SUB_ACCOUNT_SCOPES).toEqual(
				requested.filter((s) => !HIGHLEVEL_AGENCY_ONLY_SCOPES.includes(s)),
			);
			expect(requested.length - HIGHLEVEL_SUB_ACCOUNT_SCOPES.length).toBe(
				HIGHLEVEL_AGENCY_ONLY_SCOPES.length,
			);
			// users.write is Sensitive on HighLevel; Corsair's app holds it anyway.
			expect(HIGHLEVEL_SUB_ACCOUNT_SCOPES).toContain('users.write');
			expect(HIGHLEVEL_SUB_ACCOUNT_SCOPES).toContain('contacts.write');
			expect(HIGHLEVEL_SUB_ACCOUNT_SCOPES).not.toContain('locations.write');
		});

		it('asks the managed app for the agency-to-sub-account swap too', () => {
			expect(HIGHLEVEL_MANAGED_SCOPES).toEqual([
				...HIGHLEVEL_SUB_ACCOUNT_SCOPES,
				'oauth.readonly',
				'oauth.write',
			]);
			// An app of your own isn't asked for them unless you opt in.
			expect(highlevel().oauthConfig?.scopes).not.toContain('oauth.write');
		});
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = highlevel({ errorHandlers: { DEFAULT: callerDefault } });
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
		const write = highlevelOperations.find((o) => o.method === 'DELETE');
		if (write) {
			await expect(
				errorHandlers.SERVER_ERROR.handler(
					apiError(503, write.method, write.path),
				),
			).resolves.toEqual({ maxRetries: 0 });
		}
	});
});
