import { AuthMissingError } from 'corsair/core';
import { oksign } from './index';

const key = '100693;463204-5BC1F362-85AD-34A3-9DB5-DC891D20979E;marketing';

describe('oksign key builder', () => {
	it('uses the option key', async () => {
		const plugin = oksign({ key: `  ${key}  ` });
		await expect(plugin.keyBuilder?.({} as never, 'endpoint')).resolves.toBe(
			key,
		);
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
