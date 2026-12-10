import { AuthMissingError } from 'corsair/core';
import { clioOperations } from './endpoints/manifest';
import { clio } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof clio>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

describe('clio plugin', () => {
	it('registers every operation with meta and schemas, OAuth 2 by default', () => {
		const plugin = clio();
		expect(plugin.id).toBe('clio');
		const ids = clioOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(plugin.authConfig).toEqual({
			api_key: { account: ['region', 'webhook_signature'] },
			oauth_2: { account: ['webhook_signature'] },
		});
		expect(plugin.oauthConfig).toMatchObject({
			authUrl: 'https://app.clio.com/oauth/authorize',
			tokenUrl: 'https://app.clio.com/oauth/token',
			scopes: [],
			tokenAuthMethod: 'body',
		});
	});

	it('uses the key option for the default tenant only (X54)', async () => {
		const plugin = clio({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)(
				{ tenantId: 'default', authType: 'api_key', keys: {} },
				'endpoint',
			),
		).resolves.toBe('from-options');
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'harbor',
					authType: 'api_key',
					keys: { get_api_key: () => Promise.resolve('harbor-stored-token') },
				},
				'endpoint',
			),
		).resolves.toBe('harbor-stored-token');
	});

	it('refuses a named tenant with no stored token', async () => {
		await expect(
			keyBuilderOf(clio())(
				{
					tenantId: 'harbor',
					authType: 'api_key',
					keys: { get_api_key: () => Promise.resolve(null) },
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('checks webhooks with the option for the default tenant and the stored secrets otherwise', async () => {
		const plugin = clio({ webhookSecret: 'option-hook-secret' });
		await expect(
			keyBuilderOf(plugin)(
				{ tenantId: 'default', authType: 'oauth_2', keys: {} },
				'webhook',
			),
		).resolves.toBe('option-hook-secret');
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'harbor',
					authType: 'oauth_2',
					keys: {
						get_webhook_signature: () => Promise.resolve('stored-hook-secret'),
					},
				},
				'webhook',
			),
		).resolves.toBe('stored-hook-secret');
	});

	it('accepts both the option and the secrets webhooks.create stored, for the default tenant', async () => {
		const plugin = clio({ webhookSecret: 'option-hook-secret' });
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'default',
					authType: 'oauth_2',
					keys: {
						get_webhook_signature: () => Promise.resolve('created-hook-secret'),
					},
				},
				'webhook',
			),
		).resolves.toBe('option-hook-secret\ncreated-hook-secret');
	});

	it("signs in on the option's region for every OAuth tenant", () => {
		const plugin = clio({ region: 'au' });
		expect(plugin.oauthConfig?.authUrl).toBe(
			'https://au.app.clio.com/oauth/authorize',
		);
		expect(plugin.oauthConfig?.tokenUrl).toBe(
			'https://au.app.clio.com/oauth/token',
		);
	});
});
