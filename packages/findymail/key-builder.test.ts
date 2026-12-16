import { resolveManagedPricingApiKey } from 'corsair/hub';
import { findymail } from './index';

jest.mock('corsair/hub', () => ({
	createManagedPricingCredentialCache: jest.fn(() => ({})),
	resolveManagedPricingApiKey: jest.fn().mockResolvedValue('fm-metered-key'),
}));

const mockResolveManaged = jest.mocked(resolveManagedPricingApiKey);

// The key builder only reads authType, keys and meteredOperationId.
function keyContext(
	authType: 'api_key' | 'managed_pricing',
	meteredOperationId?: string,
) {
	return {
		authType,
		options: {},
		tenantId: 'default',
		meteredOperationId,
		keys: { get_api_key: jest.fn().mockResolvedValue('stored-key') },
	};
}

function buildKey(
	plugin: ReturnType<typeof findymail>,
	ctx: ReturnType<typeof keyContext>,
	source: 'endpoint' | 'webhook' = 'endpoint',
) {
	// The fake context is not a full KeyBuilderContext.
	return plugin.keyBuilder?.(ctx as never, source);
}

describe('findymail key builder', () => {
	beforeEach(() => mockResolveManaged.mockClear());

	it('asks Hub for the key of the metered operation', async () => {
		const ctx = keyContext('managed_pricing', 'verification.verify');
		await expect(
			buildKey(findymail({ authType: 'managed_pricing' }), ctx),
		).resolves.toBe('fm-metered-key');
		expect(mockResolveManaged).toHaveBeenCalledWith(
			ctx,
			expect.objectContaining({
				plugin: 'findymail',
				operation: 'verification.verify',
			}),
		);
		expect(ctx.keys.get_api_key).not.toHaveBeenCalled();
	});

	it('keeps reading the stored key on api_key', async () => {
		const ctx = keyContext('api_key');
		await expect(buildKey(findymail(), ctx)).resolves.toBe('stored-key');
		expect(mockResolveManaged).not.toHaveBeenCalled();
	});

	it('never falls back to FINDYMAIL_API_KEY on managed pricing, even with no ctx.authType', async () => {
		const previous = process.env.FINDYMAIL_API_KEY;
		process.env.FINDYMAIL_API_KEY = 'env-key';
		try {
			// Without a database core leaves ctx.authType unset.
			const ctx = { ...keyContext('api_key'), authType: undefined };
			await expect(
				findymail({ authType: 'managed_pricing' }).keyBuilder?.(
					// The fake context is not a full KeyBuilderContext.
					ctx as never,
					'endpoint',
				),
			).resolves.toBe('fm-metered-key');
		} finally {
			if (previous === undefined)
				Reflect.deleteProperty(process.env, 'FINDYMAIL_API_KEY');
			else process.env.FINDYMAIL_API_KEY = previous;
		}
	});

	it('gives webhooks no key: the plugin has none', async () => {
		const ctx = keyContext('managed_pricing');
		await expect(
			buildKey(findymail({ authType: 'managed_pricing' }), ctx, 'webhook'),
		).resolves.toBe('');
		expect(mockResolveManaged).not.toHaveBeenCalled();
	});
});
