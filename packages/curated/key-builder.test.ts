import { AuthMissingError } from 'corsair/core';
import { curated } from '.';

function builder(plugin: ReturnType<typeof curated>) {
	if (!plugin.keyBuilder) throw new Error('missing keyBuilder');
	return plugin.keyBuilder;
}

describe('curated key builder', () => {
	it('does not give the inline key to a named tenant', async () => {
		const plugin = curated({ key: 'explicit-key' });
		await expect(
			builder(plugin)(
				{
					authType: 'api_key',
					tenantId: 'customer',
					keys: { get_api_key: async () => 'tenant-key' },
				} as never,
				'endpoint',
			),
		).resolves.toBe('tenant-key');
	});

	it('returns an explicit key', async () => {
		const plugin = curated({ key: 'explicit-key' });
		await expect(
			builder(plugin)({ authType: 'api_key' } as never, 'endpoint'),
		).resolves.toBe('explicit-key');
	});

	it('returns a stored key', async () => {
		const plugin = curated();
		await expect(
			builder(plugin)(
				{
					authType: 'api_key',
					keys: { get_api_key: async () => 'stored-key' },
				} as never,
				'endpoint',
			),
		).resolves.toBe('stored-key');
	});

	it('treats a missing encryption key as no stored key', async () => {
		const plugin = curated();
		await expect(
			builder(plugin)(
				{
					authType: 'api_key',
					keys: {
						get_api_key: async () => {
							throw new Error('No DEK found');
						},
					},
				} as never,
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('returns an empty key outside an endpoint', async () => {
		const plugin = curated();
		await expect(
			builder(plugin)({ authType: 'api_key' } as never, 'webhook'),
		).resolves.toBe('');
	});
});
