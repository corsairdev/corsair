import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { readwiseEndpointMeta } from './endpoints/catalog';
import { readwiseOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { readwise } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof readwise>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://readwise.io/api${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Readwise ${status}`,
	);
}

describe('readwise plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = readwise();
		expect(plugin.id).toBe('readwise');
		const ids = readwiseOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({ api_key: {} });
	});

	it('registers the documented webhook events and the endpoint test', () => {
		const plugin = readwise();
		expect(Object.keys(plugin.webhookSchemas ?? {}).sort()).toEqual([
			'documents.anyCreated',
			'documents.archived',
			'documents.feedCreated',
			'documents.finished',
			'documents.movedToInbox',
			'documents.movedToLater',
			'documents.nonFeedCreated',
			'documents.shortlisted',
			'documents.tagsUpdated',
			'endpoint.tested',
			'highlights.created',
		]);
	});

	it('uses the key option for the default tenant', async () => {
		const plugin = readwise({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'default', keys: {} }, 'endpoint'),
		).resolves.toBe('from-options');
	});

	it("uses a named tenant's stored key, not the key option (X19)", async () => {
		const plugin = readwise({ key: 'default-tenant-token' });
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'acme',
					keys: { get_api_key: () => Promise.resolve('acme-token') },
				},
				'endpoint',
			),
		).resolves.toBe('acme-token');
		// A named tenant without a stored key is asked to connect, never handed the default one.
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'acme',
					keys: { get_api_key: () => Promise.resolve(null) },
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('reads the stored key', async () => {
		const plugin = readwise();
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'default',
					keys: { get_api_key: () => Promise.resolve('stored') },
				},
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('asks for a connection when no key is stored', async () => {
		const plugin = readwise();
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'default',
					keys: { get_api_key: () => Promise.resolve(null) },
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'default',
					keys: {
						get_api_key: () => Promise.reject(new Error('No DEK found')),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('gives webhooks the webhook secrets, the option only to the default tenant', async () => {
		const plugin = readwise({
			key: 'token',
			webhookSecret: ['first-secret', 'second-secret'],
		});
		await expect(
			keyBuilderOf(plugin)({ tenantId: 'default', keys: {} }, 'webhook'),
		).resolves.toBe('first-secret,second-secret');
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'acme',
					keys: {
						get_webhook_signature: () => Promise.resolve('acme-a acme-b'),
					},
				},
				'webhook',
			),
		).resolves.toBe('acme-a acme-b');
		// Nothing stored: an empty secret, which no delivery matches.
		await expect(
			keyBuilderOf(readwise())(
				{
					tenantId: 'acme',
					keys: { get_webhook_signature: () => Promise.resolve(null) },
				},
				'webhook',
			),
		).resolves.toBe('');
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = readwise({ errorHandlers: { DEFAULT: callerDefault } });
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

	it('retries a 5xx only for reads, decided per operation', async () => {
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, 'GET', '/v2/highlights/{id}/'),
			),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
		// Every operation that isn't a read, by its risk level.
		const changes = readwiseOperations.filter(
			(o) =>
				readwiseEndpointMeta[o.id as keyof typeof readwiseEndpointMeta]
					?.riskLevel !== 'read',
		);
		expect(changes.length).toBeGreaterThan(0);
		for (const operation of changes) {
			await expect(
				errorHandlers.SERVER_ERROR.handler(
					apiError(503, operation.method, operation.path),
				),
			).resolves.toEqual({ maxRetries: 0 });
		}
	});
});
