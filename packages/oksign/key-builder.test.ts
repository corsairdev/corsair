import { AuthMissingError } from 'corsair/core';
import { oksign } from './index';

const key = '100693;463204-5BC1F362-85AD-34A3-9DB5-DC891D20979E;marketing';

describe('oksign key builder', () => {
	it('uses the option key for the default account', async () => {
		const plugin = oksign({ key: `  ${key}  ` });
		await expect(
			plugin.keyBuilder?.(
				{ tenantId: 'default', hasExplicitAccount: false } as never,
				'endpoint',
			),
		).resolves.toBe(key);
	});

	it('prefers the stored key over the option key', async () => {
		const plugin = oksign({ key: '1;configured-token;org' });
		await expect(
			plugin.keyBuilder?.(
				{
					tenantId: 'default',
					hasExplicitAccount: false,
					keys: { get_api_key: async () => key },
				} as never,
				'endpoint',
			),
		).resolves.toBe(key);
	});

	it('does not send the option key for a selected account', async () => {
		const plugin = oksign({ key });
		for (const ctx of [
			{ tenantId: 'tenant-a', hasExplicitAccount: false },
			{ tenantId: 'default', hasExplicitAccount: true },
		]) {
			await expect(
				plugin.keyBuilder?.(
					{ ...ctx, keys: { get_api_key: async () => null } } as never,
					'endpoint',
				),
			).rejects.toBeInstanceOf(AuthMissingError);
		}
	});

	it('uses a stored key', async () => {
		const plugin = oksign();
		await expect(
			plugin.keyBuilder?.(
				{
					keys: { get_api_key: async () => key },
				} as never,
				'endpoint',
			),
		).resolves.toBe(key);
	});

	it('returns an empty key outside an endpoint', async () => {
		await expect(
			oksign({ key }).keyBuilder?.({} as never, 'webhook'),
		).resolves.toBe('');
	});

	it('throws when no key is available', async () => {
		await expect(
			oksign().keyBuilder?.({} as never, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});
