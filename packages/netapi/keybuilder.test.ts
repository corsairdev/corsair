import type { NetapiPluginOptions } from './index';
import { netapi } from './index';

type KeyBuilder = NonNullable<ReturnType<typeof netapi>['keyBuilder']>;
type KeyContext = Parameters<KeyBuilder>[0];

function ctx(get: () => Promise<string | null>): KeyContext {
	return {
		tenantId: 'default',
		authType: 'api_key',
		keys: { get_api_key: jest.fn(get) },
		// unknown: a partial key context with only the lookup the keyBuilder calls.
	} as unknown as KeyContext;
}

describe('netapi keyBuilder (the key is optional)', () => {
	it('returns the stored token', async () => {
		const plugin = netapi();
		await expect(
			plugin.keyBuilder?.(
				ctx(async () => 'tok'),
				'endpoint',
			),
		).resolves.toBe('tok');
	});

	it('goes anonymous when no key is stored', async () => {
		const plugin = netapi();
		await expect(
			plugin.keyBuilder?.(
				ctx(async () => null),
				'endpoint',
			),
		).resolves.toBe('');
	});

	it('goes anonymous when the tenant has no NetAPI account yet', async () => {
		const plugin = netapi();
		await expect(
			plugin.keyBuilder?.(
				ctx(async () => {
					throw new Error(
						'Account not found for tenant "t" and integration "netapi". Make sure to create the account first.',
					);
				}),
				'endpoint',
			),
		).resolves.toBe('');
	});

	it('goes anonymous when the account has no key material yet', async () => {
		const plugin = netapi();
		await expect(
			plugin.keyBuilder?.(
				ctx(async () => {
					throw new Error(
						'No DEK found for account (tenant: "t", integration: "netapi"). Initialize the account first.',
					);
				}),
				'endpoint',
			),
		).resolves.toBe('');
	});

	it('passes other key lookup failures on instead of dropping the token', async () => {
		const plugin = netapi();
		await expect(
			plugin.keyBuilder?.(
				ctx(async () => {
					throw new Error('Unsupported state or unable to authenticate data');
				}),
				'endpoint',
			),
		).rejects.toThrow('unable to authenticate');
	});
});

describe('netapi keyBuilder options', () => {
	it('prefers the key passed in the options', async () => {
		const options: NetapiPluginOptions = { key: 'from-options' };
		const plugin = netapi(options);
		await expect(
			plugin.keyBuilder?.(
				ctx(async () => 'stored'),
				'endpoint',
			),
		).resolves.toBe('from-options');
	});

	it.each([
		['an account named in the call', { hasExplicitAccount: true }],
		['another tenant', { tenantId: 'acme' }],
	])('does not lend that key to %s', async (_, scope) => {
		const options: NetapiPluginOptions = { key: 'from-options' };
		const plugin = netapi(options);
		const picked = (get: () => Promise<string | null>): KeyContext => ({
			...ctx(get),
			...scope,
		});
		await expect(
			plugin.keyBuilder?.(
				picked(async () => 'account-b'),
				'endpoint',
			),
		).resolves.toBe('account-b');
		await expect(
			plugin.keyBuilder?.(
				picked(async () => null),
				'endpoint',
			),
		).resolves.toBe('');
	});
});
