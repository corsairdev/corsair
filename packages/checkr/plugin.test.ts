import { AuthMissingError } from 'corsair/core';
import { checkrOperations } from './endpoints/manifest';
import { checkr } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof checkr>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

describe('checkr plugin', () => {
	it('registers every operation with meta and schemas, API key auth', () => {
		const plugin = checkr();
		expect(plugin.id).toBe('checkr');
		const ids = checkrOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: ['account_id', 'webhook_signature'] },
		});
	});

	it('uses the key option for the default tenant only (X54)', async () => {
		const plugin = checkr({ key: 'from-options' });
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
					keys: { get_api_key: () => Promise.resolve('harbor-key') },
				},
				'endpoint',
			),
		).resolves.toBe('harbor-key');
		await expect(
			keyBuilderOf(checkr())(
				{
					tenantId: 'harbor',
					authType: 'api_key',
					keys: { get_api_key: () => Promise.resolve(null) },
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it("checks webhooks with the stored signing key, else the tenant's API key", async () => {
		const plugin = checkr();
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'harbor',
					authType: 'api_key',
					keys: {
						get_webhook_signature: () => Promise.resolve('oldest-secret-key'),
						get_api_key: () => Promise.resolve('harbor-key'),
					},
				},
				'webhook',
			),
		).resolves.toBe('oldest-secret-key');
		await expect(
			keyBuilderOf(plugin)(
				{
					tenantId: 'harbor',
					authType: 'api_key',
					keys: {
						get_webhook_signature: () => Promise.resolve(null),
						get_api_key: () => Promise.resolve('harbor-key'),
					},
				},
				'webhook',
			),
		).resolves.toBe('harbor-key');
	});
});
