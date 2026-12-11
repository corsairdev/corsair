import { helixdb } from './index';

type Builder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function builder(options: Parameters<typeof helixdb>[0] = {}): Builder {
	return helixdb(options).keyBuilder as unknown as Builder;
}

describe('helixdb key builder', () => {
	it('does not give the inline key to a named tenant', async () => {
		await expect(
			builder({ key: 'opt-key' })(
				{
					authType: 'api_key',
					tenantId: 'customer',
					keys: { get_api_key: async () => 'tenant-key' },
				},
				'endpoint',
			),
		).resolves.toBe('tenant-key');
	});

	it('uses the key option first', async () => {
		await expect(
			builder({ key: 'opt-key' })(
				{ authType: 'api_key', keys: { get_api_key: async () => 'stored' } },
				'endpoint',
			),
		).resolves.toBe('opt-key');
	});

	it('uses the stored key', async () => {
		await expect(
			builder()(
				{ authType: 'api_key', keys: { get_api_key: async () => 'stored' } },
				'endpoint',
			),
		).resolves.toBe('stored');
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
});
