import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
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
		expect(plugin.authConfig?.api_key).toEqual({
			account: ['partner_user_id'],
		});
	});

	it('prefers saved credentials and rejects a partially stored partner pair', async () => {
		const plugin = expensify({
			partnerUserID: 'default-partner',
			partnerUserSecret: 'default-secret',
		});
		const build = keyBuilderOf(plugin);
		const context = (saved: string | null) => ({
			tenantId: 'default',
			keys: { get_api_key: async () => saved },
		});
		await expect(
			build(context('{"authToken":"saved-token"}'), 'endpoint'),
		).resolves.toBe('{"authToken":"saved-token"}');
		await expect(
			build(context('{"partnerUserID":"partial-account"}'), 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(build(context(null), 'endpoint')).resolves.toBe(
			'{"partnerUserID":"default-partner","partnerUserSecret":"default-secret"}',
		);
	});

	it('joins the saved partner user ID and secret, and never fills one from the options', async () => {
		const build = keyBuilderOf(
			expensify({
				partnerUserID: 'default-partner',
				partnerUserSecret: 'default-secret',
			}),
		);
		const context = (secret: string, id: string | null) => ({
			tenantId: 'default',
			keys: {
				get_api_key: async () => secret,
				get_partner_user_id: async () => id,
			},
		});
		// An all-digit secret is valid JSON too, and must still be read as a secret.
		for (const secret of ['0a1b2c3d', '12345678'])
			await expect(build(context(secret, 'aa_ada'), 'endpoint')).resolves.toBe(
				JSON.stringify({ partnerUserID: 'aa_ada', partnerUserSecret: secret }),
			);
		await expect(
			build(context('0a1b2c3d', null), 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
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

	it('leaves retries on the shared POST route to the job-aware client', async () => {
		await expect(errorHandlers.SERVER_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});
});
