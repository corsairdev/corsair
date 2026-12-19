import { AuthMissingError } from 'corsair/core';
import { sidetracker } from './index';

const key = 'st_secret_key';

describe('sidetracker key builder', () => {
	it('uses the option key', async () => {
		await expect(
			sidetracker({ key: `  ${key}  ` }).keyBuilder?.({} as never, 'endpoint'),
		).resolves.toBe(key);
	});

	it('uses a stored key', async () => {
		await expect(
			sidetracker().keyBuilder?.(
				{ keys: { get_api_key: async () => key } } as never,
				'endpoint',
			),
		).resolves.toBe(key);
	});

	it('returns an empty key outside an endpoint', async () => {
		await expect(
			sidetracker({ key }).keyBuilder?.({} as never, 'webhook'),
		).resolves.toBe('');
	});

	it('throws when no key is available', async () => {
		await expect(
			sidetracker().keyBuilder?.({} as never, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});
