import { AuthMissingError } from 'corsair/core';
import { helpdesk } from './index';

const key = '1001:pat_secret';

describe('helpdesk key builder', () => {
	it('uses the option key', async () => {
		await expect(
			helpdesk({ key: `  ${key}  ` }).keyBuilder?.({} as never, 'endpoint'),
		).resolves.toBe(key);
	});

	it('uses a stored key', async () => {
		await expect(
			helpdesk().keyBuilder?.(
				{
					keys: { get_api_key: async () => key },
				} as never,
				'endpoint',
			),
		).resolves.toBe(key);
	});

	it('returns an empty key outside an endpoint', async () => {
		await expect(
			helpdesk({ key }).keyBuilder?.({} as never, 'webhook'),
		).resolves.toBe('');
	});

	it('throws when no key is available', async () => {
		await expect(
			helpdesk().keyBuilder?.({} as never, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});
