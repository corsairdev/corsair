import { AuthMissingError } from 'corsair/core';
import { humanloop } from './index';

const key = 'hl_secret_key';

describe('humanloop key builder', () => {
	it('uses the option key', async () => {
		await expect(
			humanloop({ key: `  ${key}  ` }).keyBuilder?.({} as never, 'endpoint'),
		).resolves.toBe(key);
	});

	it('uses a stored key', async () => {
		await expect(
			humanloop().keyBuilder?.(
				{
					keys: { get_api_key: async () => key },
				} as never,
				'endpoint',
			),
		).resolves.toBe(key);
	});

	it('returns an empty key outside an endpoint', async () => {
		await expect(
			humanloop({ key }).keyBuilder?.({} as never, 'webhook'),
		).resolves.toBe('');
	});

	it('throws when no key is available', async () => {
		await expect(
			humanloop().keyBuilder?.({} as never, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});
