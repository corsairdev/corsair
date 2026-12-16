import { AuthMissingError } from 'corsair/core';
import { planyo } from './index';

const key = 'planyo_secret_key';

describe('planyo key builder', () => {
	it('uses the option key', async () => {
		await expect(
			planyo({ key: `  ${key}  ` }).keyBuilder?.({} as never, 'endpoint'),
		).resolves.toBe(key);
	});

	it('uses a stored key', async () => {
		await expect(
			planyo().keyBuilder?.(
				{ keys: { get_api_key: async () => key } } as never,
				'endpoint',
			),
		).resolves.toBe(key);
	});

	it('returns an empty key outside an endpoint', async () => {
		await expect(
			planyo({ key }).keyBuilder?.({} as never, 'webhook'),
		).resolves.toBe('');
	});

	it('throws when no key is available', async () => {
		await expect(
			planyo().keyBuilder?.({} as never, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});
