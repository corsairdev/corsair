import { AuthMissingError } from 'corsair/core';
import { serveravatar } from './index';

const key = 'sa_secret_key';

describe('serveravatar key builder', () => {
	it('uses the option key', async () => {
		await expect(
			serveravatar({ key: `  ${key}  ` }).keyBuilder?.({} as never, 'endpoint'),
		).resolves.toBe(key);
	});

	it('uses a stored key', async () => {
		await expect(
			serveravatar().keyBuilder?.(
				{ keys: { get_api_key: async () => key } } as never,
				'endpoint',
			),
		).resolves.toBe(key);
	});

	it('returns an empty key outside an endpoint', async () => {
		await expect(
			serveravatar({ key }).keyBuilder?.({} as never, 'webhook'),
		).resolves.toBe('');
	});

	it('throws when no key is available', async () => {
		await expect(
			serveravatar().keyBuilder?.({} as never, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});
