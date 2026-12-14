import { AuthMissingError } from 'corsair/core';
import { timelinesai } from '.';

function builder(plugin: ReturnType<typeof timelinesai>) {
	if (!plugin.keyBuilder) throw new Error('missing keyBuilder');
	return plugin.keyBuilder;
}

describe('timelinesai key builder', () => {
	it('returns an explicit key', async () => {
		const plugin = timelinesai({ key: 'explicit-key' });
		await expect(
			builder(plugin)({ authType: 'api_key' } as never, 'endpoint'),
		).resolves.toBe('explicit-key');
	});

	it('returns a stored key', async () => {
		const plugin = timelinesai();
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
		const plugin = timelinesai();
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

	it('uses a selected account key instead of the configured key', async () => {
		const plugin = timelinesai({ key: 'default-key' });
		await expect(
			builder(plugin)(
				{
					authType: 'api_key',
					hasExplicitAccount: true,
					keys: { get_api_key: async () => 'account-key' },
				} as never,
				'endpoint',
			),
		).resolves.toBe('account-key');
	});

	it('does not fall back to the configured key for a selected account', async () => {
		const plugin = timelinesai({ key: 'default-key' });
		await expect(
			builder(plugin)(
				{
					authType: 'api_key',
					hasExplicitAccount: true,
					keys: { get_api_key: async () => null },
				} as never,
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('uses a tenant key instead of the configured key', async () => {
		const plugin = timelinesai({ key: 'default-key' });
		await expect(
			builder(plugin)(
				{
					authType: 'api_key',
					tenantId: 'acme',
					keys: { get_api_key: async () => 'tenant-key' },
				} as never,
				'endpoint',
			),
		).resolves.toBe('tenant-key');
		await expect(
			builder(plugin)(
				{
					authType: 'api_key',
					tenantId: 'acme',
					keys: { get_api_key: async () => null },
				} as never,
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('returns an empty key outside an endpoint', async () => {
		const plugin = timelinesai();
		await expect(
			builder(plugin)({ authType: 'api_key' } as never, 'webhook'),
		).resolves.toBe('');
	});
});
