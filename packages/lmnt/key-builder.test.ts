import { AuthMissingError } from 'corsair/core';
import { lmnt } from './index';

const key = 'secretToken123';

describe('lmnt key builder', () => {
	it('uses the option key', async () => {
		await expect(
			lmnt({ key: `  ${key}  ` }).keyBuilder?.({} as never, 'endpoint'),
		).resolves.toBe(key);
	});

	it('uses a stored key', async () => {
		await expect(
			lmnt().keyBuilder?.(
				{
					keys: { get_api_key: async () => key },
				} as never,
				'endpoint',
			),
		).resolves.toBe(key);
	});

	it('returns an empty key outside an endpoint', async () => {
		await expect(
			lmnt({ key }).keyBuilder?.({} as never, 'webhook'),
		).resolves.toBe('');
	});

	it('throws when no key is available', async () => {
		await expect(
			lmnt().keyBuilder?.({} as never, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});
