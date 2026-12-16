import { AuthMissingError } from 'corsair/core';
import { l2s, l2sAuthConfig } from './index';

function keyBuilderOf(plugin: { keyBuilder?: unknown }) {
	const keyBuilder = plugin.keyBuilder;
	if (typeof keyBuilder !== 'function') {
		throw new Error('keyBuilder is not registered');
	}
	return keyBuilder as (ctx: unknown, source: string) => Promise<string>;
}

describe('l2s plugin registration', () => {
	it('registers api_key and no webhooks', () => {
		expect(l2sAuthConfig).toEqual({ api_key: {} });
		expect(l2s().webhooks).toEqual({});
	});

	it('returns a direct key when provided', async () => {
		const keyed = l2s({ key: 'direct-token' });
		const token = await keyBuilderOf(keyed)(
			{ authType: 'api_key' },
			'endpoint',
		);
		expect(token).toBe('direct-token');
	});

	it('throws AuthMissingError when no key is stored', async () => {
		const plugin = l2s();
		await expect(
			keyBuilderOf(plugin)(
				{
					authType: 'api_key',
					keys: { get_api_key: async () => null },
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('throws AuthMissingError when the account has no DEK', async () => {
		const plugin = l2s();
		await expect(
			keyBuilderOf(plugin)(
				{
					authType: 'api_key',
					keys: {
						get_api_key: async () => {
							throw new Error(
								'No DEK found for account (tenant: "default", integration: "l2s")',
							);
						},
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('keeps DEFAULT last when custom handlers are merged', () => {
		const plugin = l2s({
			errorHandlers: {
				CUSTOM: {
					match: () => false,
					handler: async () => ({ maxRetries: 0 }),
				},
			},
		});
		const keys = Object.keys(plugin.errorHandlers ?? {});
		expect(keys.at(-1)).toBe('DEFAULT');
		expect(keys).toContain('CUSTOM');
	});
});
