import { AuthMissingError } from 'corsair/core';
import { adrapid } from './index';

const key = 'secretToken123';

describe('adrapid key builder', () => {
	it('uses the option key', async () => {
		await expect(
			adrapid({ key: `  ${key}  ` }).keyBuilder?.(
				{ tenantId: 'default', hasExplicitAccount: false } as never,
				'endpoint',
			),
		).resolves.toBe(key);
	});

	it('uses a stored key', async () => {
		await expect(
			adrapid().keyBuilder?.(
				{
					keys: { get_api_key: async () => key },
				} as never,
				'endpoint',
			),
		).resolves.toBe(key);
	});

	it('returns an empty key outside an endpoint', async () => {
		await expect(
			adrapid({ key }).keyBuilder?.({} as never, 'webhook'),
		).resolves.toBe('');
	});

	it('throws when no key is available', async () => {
		await expect(
			adrapid().keyBuilder?.(
				{ tenantId: 'default', hasExplicitAccount: false } as never,
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it.each([
		['default', true],
		['tenant-b', false],
	] as const)(
		'isolates scoped credentials for %s',
		async (tenantId, hasExplicitAccount) => {
			const plugin = adrapid({ key });
			const ctx = { tenantId, hasExplicitAccount };
			await expect(
				plugin.keyBuilder?.(ctx as never, 'endpoint'),
			).rejects.toBeInstanceOf(AuthMissingError);
			await expect(
				plugin.keyBuilder?.(
					{ ...ctx, keys: { get_api_key: async () => 'selected' } } as never,
					'endpoint',
				),
			).resolves.toBe('selected');
		},
	);
});
