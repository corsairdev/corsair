import { AuthMissingError } from 'corsair/core';
import { samsaraOperations } from './endpoints/manifest';
import { samsara } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof samsara>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

describe('samsara plugin', () => {
	it('registers every operation with meta and schemas, API token by default', () => {
		const plugin = samsara();
		expect(plugin.id).toBe('samsara');
		const ids = samsaraOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: ['region', 'org_id', 'webhook_signature'] },
			oauth_2: { account: ['org_id', 'webhook_signature'] },
		});
		expect(plugin.oauthConfig).toMatchObject({
			authUrl: 'https://api.samsara.com/oauth2/authorize',
			tokenUrl: 'https://api.samsara.com/oauth2/token',
			scopes: ['admin:write'],
			tokenAuthMethod: 'basic',
		});
	});

	it('uses the key option for the default tenant only (X54)', async () => {
		const plugin = samsara({ key: 'from-options' });
		await expect(
			keyBuilderOf(plugin)(
				{ tenantId: 'default', authType: 'api_key', keys: {} },
				'endpoint',
			),
		).resolves.toBe('from-options');
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'acme',
					authType: 'api_key',
					keys: { get_api_key: () => Promise.resolve('acme-stored-token') },
				},
				'endpoint',
			),
		).resolves.toBe('acme-stored-token');
	});

	it('refuses a named tenant with no stored token', async () => {
		await expect(
			keyBuilderOf(samsara())(
				{
					tenantId: 'acme',
					authType: 'api_key',
					keys: { get_api_key: () => Promise.resolve(null) },
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('checks webhooks with the option for the default tenant and the stored keys otherwise', async () => {
		const plugin = samsara({ webhookSecret: 'b3B0aW9uLWtleQ==' });
		await expect(
			keyBuilderOf(plugin)(
				{ tenantId: 'default', authType: 'api_key', keys: {} },
				'webhook',
			),
		).resolves.toBe('b3B0aW9uLWtleQ==');
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'acme',
					authType: 'api_key',
					keys: {
						get_webhook_signature: () => Promise.resolve('c3RvcmVkLWtleQ=='),
					},
				},
				'webhook',
			),
		).resolves.toBe('c3RvcmVkLWtleQ==');
	});

	it("signs in on the option's region for every OAuth tenant", () => {
		const plugin = samsara({ authType: 'oauth_2', region: 'ca' });
		expect(plugin.oauthConfig?.authUrl).toBe(
			'https://api.ca.samsara.com/oauth2/authorize',
		);
		expect(plugin.oauthConfig?.tokenUrl).toBe(
			'https://api.ca.samsara.com/oauth2/token',
		);
	});
});
