import { AuthMissingError } from 'corsair/core';
import { dromo } from './index';

const key = 'secretToken123';

describe('dromo key builder', () => {
	it('uses the option key', async () => {
		await expect(
			dromo({ key: `  ${key}  ` }).keyBuilder?.({} as never, 'endpoint'),
		).resolves.toBe(key);
	});

	it('uses a stored key', async () => {
		await expect(
			dromo().keyBuilder?.(
				{
					keys: { get_api_key: async () => key },
				} as never,
				'endpoint',
			),
		).resolves.toBe(key);
	});

	it('returns an empty key outside an endpoint', async () => {
		await expect(
			dromo({ key }).keyBuilder?.({} as never, 'webhook'),
		).resolves.toBe('');
	});

	it('throws when no key is available', async () => {
		await expect(
			dromo().keyBuilder?.({} as never, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});
