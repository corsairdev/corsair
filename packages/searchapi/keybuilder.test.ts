import { AuthMissingError } from 'corsair/core';
import { resolveManagedPricingApiKey } from 'corsair/hub';
import type { SearchApiPluginOptions } from './index';
import { searchapi } from './index';

type KeyBuilder = NonNullable<ReturnType<typeof searchapi>['keyBuilder']>;
type KeyContext = Parameters<KeyBuilder>[0];

function ctx(stored: string | null): KeyContext {
	return {
		authType: 'api_key',
		keys: { get_api_key: jest.fn().mockResolvedValue(stored) },
		// unknown: a partial key context with only the lookup the keyBuilder calls.
	} as unknown as KeyContext;
}

jest.mock('corsair/hub', () => ({
	createManagedPricingCredentialCache: jest.fn(() => ({})),
	resolveManagedPricingApiKey: jest.fn().mockResolvedValue('metered-key'),
}));

describe('searchapi keyBuilder', () => {
	it('asks Hub for the managed key, per operation', async () => {
		const options: SearchApiPluginOptions = { authType: 'managed_pricing' };
		const plugin = searchapi(options);
		const metered = {
			authType: 'managed_pricing',
			tenantId: 't1',
			meteredOperationId: 'searches.run',
			keys: {},
			// unknown: a partial key context with only what the keyBuilder reads.
		} as unknown as KeyContext;
		await expect(plugin.keyBuilder?.(metered, 'endpoint')).resolves.toBe(
			'metered-key',
		);
		expect(resolveManagedPricingApiKey).toHaveBeenCalledWith(
			metered,
			expect.objectContaining({
				plugin: 'searchapi',
				operation: 'searches.run',
			}),
		);
	});

	it('returns the stored key', async () => {
		const plugin = searchapi();
		await expect(plugin.keyBuilder?.(ctx('stored'), 'endpoint')).resolves.toBe(
			'stored',
		);
	});

	it('throws AuthMissingError when no key is stored, so Corsair can offer a connect link', async () => {
		const plugin = searchapi();
		await expect(
			plugin.keyBuilder?.(ctx(null), 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});
