import { mobbin, mobbinEndpointMeta } from './index';

// The real keyBuilder takes a full MobbinKeyBuilderContext (database, Hub,
// key manager). These tests pass only the fields it reads, so the builder is
// typed loosely here; `unknown` because each test builds its own partial context.
type Builder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function builder(options: Parameters<typeof mobbin>[0] = {}): Builder {
	return mobbin(options).keyBuilder as unknown as Builder;
}

describe('mobbin plugin', () => {
	it('uses the key option first', async () => {
		await expect(
			builder({ key: 'opt-key' })(
				{ authType: 'api_key', keys: { get_api_key: async () => 'stored' } },
				'endpoint',
			),
		).resolves.toBe('opt-key');
	});

	it("uses the tenant's stored key when no option is set", async () => {
		await expect(
			builder()(
				{ authType: 'api_key', keys: { get_api_key: async () => ' stored ' } },
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('treats an account without a DEK as having no key', async () => {
		await expect(
			builder()(
				{
					authType: 'api_key',
					keys: {
						get_api_key: async () => {
							throw new Error('No DEK found for account a1');
						},
					},
				},
				'endpoint',
			),
		).rejects.toThrow(/api_key/);
	});

	it('passes other key-store failures through', async () => {
		await expect(
			builder()(
				{
					authType: 'api_key',
					keys: {
						get_api_key: async () => {
							throw new Error('decryption failed');
						},
					},
				},
				'endpoint',
			),
		).rejects.toThrow('decryption failed');
	});

	it('throws when the stored key is missing', async () => {
		await expect(
			builder()(
				{ authType: 'api_key', keys: { get_api_key: async () => undefined } },
				'endpoint',
			),
		).rejects.toThrow(/api_key/);
	});

	it('has no webhook key', async () => {
		await expect(
			builder()(
				{ authType: 'api_key', keys: { get_api_key: async () => 'stored' } },
				'webhook',
			),
		).resolves.toBe('');
	});

	it('registers one read operation and no webhooks', () => {
		const plugin = mobbin();
		expect(plugin.id).toBe('mobbin');
		expect(plugin.options?.authType).toBe('api_key');
		expect(Object.keys(plugin.webhooks ?? {})).toHaveLength(0);
		expect(Object.keys(mobbinEndpointMeta)).toEqual(['screens.search']);
		expect(mobbinEndpointMeta['screens.search'].riskLevel).toBe('read');
	});
});
