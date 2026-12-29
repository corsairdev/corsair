import { AuthMissingError } from 'corsair/core';
import { resolveManagedPricingApiKey } from 'corsair/hub';
import { icypeas } from './index';

jest.mock('corsair/hub', () => ({
	createManagedPricingCredentialCache: jest.fn(() => ({})),
	resolveManagedPricingApiKey: jest.fn().mockResolvedValue('icy-metered-key'),
}));

const mockResolveManaged = jest.mocked(resolveManagedPricingApiKey);

// The key builder only reads authType, tenantId, keys and meteredOperationId.
function keyContext(
	authType: 'api_key' | 'managed_pricing',
	meteredOperationId?: string,
) {
	return {
		authType,
		options: {},
		tenantId: 'default',
		meteredOperationId,
		keys: {
			get_api_key: jest.fn().mockResolvedValue('stored-key'),
			get_webhook_signature: jest.fn().mockResolvedValue('whsec'),
			get_webhook_path: jest.fn().mockResolvedValue('/webhooks/icypeas'),
		},
	};
}

function buildKey(
	plugin: ReturnType<typeof icypeas>,
	ctx: ReturnType<typeof keyContext>,
	source: 'endpoint' | 'webhook' = 'endpoint',
) {
	// The fake context is not a full KeyBuilderContext.
	return plugin.keyBuilder?.(ctx as never, source);
}

describe('icypeas key builder', () => {
	beforeEach(() => mockResolveManaged.mockClear());

	it('asks Hub for the key of the metered operation', async () => {
		const ctx = keyContext('managed_pricing', 'emails.search');
		await expect(
			buildKey(icypeas({ authType: 'managed_pricing' }), ctx),
		).resolves.toBe('icy-metered-key');
		expect(mockResolveManaged).toHaveBeenCalledWith(
			ctx,
			expect.objectContaining({
				plugin: 'icypeas',
				operation: 'emails.search',
			}),
		);
		expect(ctx.keys.get_api_key).not.toHaveBeenCalled();
	});

	it('keeps reading the stored key on api_key', async () => {
		const ctx = keyContext('api_key');
		await expect(buildKey(icypeas(), ctx)).resolves.toBe('stored-key');
		expect(mockResolveManaged).not.toHaveBeenCalled();
	});

	it("refuses webhooks on managed pricing: Corsair's signing secret is not the tenant's", async () => {
		const ctx = keyContext('managed_pricing');
		await expect(
			buildKey(icypeas({ authType: 'managed_pricing' }), ctx, 'webhook'),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(ctx.keys.get_webhook_signature).not.toHaveBeenCalled();
		expect(mockResolveManaged).not.toHaveBeenCalled();
	});

	it('still verifies webhooks with the stored secret on api_key', async () => {
		const ctx = keyContext('api_key');
		await expect(buildKey(icypeas(), ctx, 'webhook')).resolves.toContain(
			'whsec',
		);
	});
});
