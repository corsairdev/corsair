import { AuthMissingError } from 'corsair/core';
import { goodbits } from '.';

function builder(plugin: ReturnType<typeof goodbits>) {
	if (!plugin.keyBuilder) throw new Error('missing keyBuilder');
	return plugin.keyBuilder;
}

describe('goodbits key builder', () => {
	it('does not give the inline key to a named tenant', async () => {
		const plugin = goodbits({ key: 'explicit-key' });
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
		const plugin = goodbits({ key: 'explicit-token' });
		await expect(
			builder(plugin)({ authType: 'api_key' } as never, 'endpoint'),
		).resolves.toBe('explicit-token');
	});

	it('returns a stored key', async () => {
		const plugin = goodbits();
		await expect(
			builder(plugin)(
				{
					authType: 'api_key',
					keys: { get_api_key: async () => 'stored-token' },
				} as never,
				'endpoint',
			),
		).resolves.toBe('stored-token');
	});

	it('treats a missing encryption key as no stored key', async () => {
		const plugin = goodbits();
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
		const plugin = goodbits();
		await expect(
			builder(plugin)({ authType: 'api_key' } as never, 'webhook'),
		).resolves.toBe('');
	});
});
