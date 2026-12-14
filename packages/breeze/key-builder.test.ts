import { AuthMissingError } from 'corsair/core';
import { breeze } from './index';

const key = '6dasdg782';

describe('breeze key builder', () => {
	it('uses the option key', async () => {
		const plugin = breeze({ key: `  ${key}  ` });
		await expect(plugin.keyBuilder?.({} as never, 'endpoint')).resolves.toBe(
			key,
		);
	});

	it('uses a stored key', async () => {
		const plugin = breeze();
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
			breeze({ key }).keyBuilder?.({} as never, 'webhook'),
		).resolves.toBe('');
	});

	it('throws when no key is available', async () => {
		await expect(
			breeze().keyBuilder?.({} as never, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});
