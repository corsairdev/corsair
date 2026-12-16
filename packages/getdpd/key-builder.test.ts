import { AuthMissingError } from 'corsair/core';
import { getdpd } from '.';

function builder(plugin: ReturnType<typeof getdpd>) {
	if (!plugin.keyBuilder) throw new Error('missing keyBuilder');
	return plugin.keyBuilder;
}

describe('getdpd key builder', () => {
	it('returns an explicit key for the default account', async () => {
		const plugin = getdpd({ key: 'shop:secret-pass' });
		await expect(
			builder(plugin)(
				{
					authType: 'api_key',
					tenantId: 'default',
					hasExplicitAccount: false,
				} as never,
				'endpoint',
			),
		).resolves.toBe('shop:secret-pass');
	});

	it('prefers the stored key over the configured key', async () => {
		const plugin = getdpd({ key: 'shop:secret-pass' });
		await expect(
			builder(plugin)(
				{
					authType: 'api_key',
					tenantId: 'default',
					hasExplicitAccount: false,
					keys: { get_api_key: async () => 'shop:stored-pass' },
				} as never,
				'endpoint',
			),
		).resolves.toBe('shop:stored-pass');
	});

	it('does not send the configured key for a selected account', async () => {
		const plugin = getdpd({ key: 'shop:secret-pass' });
		for (const ctx of [
			{ tenantId: 'tenant-a', hasExplicitAccount: false },
			{ tenantId: 'default', hasExplicitAccount: true },
		]) {
			await expect(
				builder(plugin)(
					{
						authType: 'api_key',
						...ctx,
						keys: { get_api_key: async () => null },
					} as never,
					'endpoint',
				),
			).rejects.toBeInstanceOf(AuthMissingError);
		}
	});

	it('returns a stored key', async () => {
		const plugin = getdpd();
		await expect(
			builder(plugin)(
				{
					authType: 'api_key',
					keys: { get_api_key: async () => 'shop:stored-pass' },
				} as never,
				'endpoint',
			),
		).resolves.toBe('shop:stored-pass');
	});

	it('treats a missing encryption key as no stored key', async () => {
		const plugin = getdpd();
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
		const plugin = getdpd();
		await expect(
			builder(plugin)({ authType: 'api_key' } as never, 'webhook'),
		).resolves.toBe('');
	});
});
