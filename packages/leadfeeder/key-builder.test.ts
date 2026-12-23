import { AuthMissingError } from 'corsair/core';
import { leadfeeder } from '.';

function builder(plugin: ReturnType<typeof leadfeeder>) {
	if (!plugin.keyBuilder) throw new Error('missing keyBuilder');
	return plugin.keyBuilder;
}

describe('leadfeeder key builder', () => {
	it('returns an explicit key', async () => {
		const plugin = leadfeeder({ key: 'explicit-key' });
		await expect(
			builder(plugin)({ authType: 'api_key' } as never, 'endpoint'),
		).resolves.toBe('explicit-key');
	});

	it('returns a stored key', async () => {
		const plugin = leadfeeder();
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
		const plugin = leadfeeder();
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
		const plugin = leadfeeder();
		await expect(
			builder(plugin)({ authType: 'api_key' } as never, 'webhook'),
		).resolves.toBe('');
	});
});
