import { AuthMissingError } from 'corsair/core';
import { dpd2 } from '.';

function builder(plugin: ReturnType<typeof dpd2>) {
	if (!plugin.keyBuilder) throw new Error('missing keyBuilder');
	return plugin.keyBuilder;
}

describe('dpd2 key builder', () => {
	it('returns an explicit key', async () => {
		const plugin = dpd2({ key: 'shop:secret-pass' });
		await expect(
			builder(plugin)({ authType: 'api_key' } as never, 'endpoint'),
		).resolves.toBe('shop:secret-pass');
	});

	it('returns a stored key', async () => {
		const plugin = dpd2();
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
		const plugin = dpd2();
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
		const plugin = dpd2();
		await expect(
			builder(plugin)({ authType: 'api_key' } as never, 'webhook'),
		).resolves.toBe('');
	});
});
