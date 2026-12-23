import { AuthMissingError } from 'corsair/core';
import { resolveManagedPricingApiKey } from 'corsair/hub';
import { tomba } from './index';

jest.mock('corsair/hub', () => ({
	createManagedPricingCredentialCache: jest.fn(() => ({})),
	resolveManagedPricingApiKey: jest
		.fn()
		.mockResolvedValue('{"apiKey":"hub-key","apiSecret":"hub-secret"}'),
}));

const mockResolveManaged = jest.mocked(resolveManagedPricingApiKey);

// The key builder only reads authType, keys and meteredOperationId.
function keyContext(fields: {
	authType: 'api_key' | 'managed_pricing';
	meteredOperationId?: string;
}) {
	return {
		authType: fields.authType,
		options: {},
		tenantId: 't1',
		meteredOperationId: fields.meteredOperationId,
		keys: {
			get_api_key: jest.fn().mockResolvedValue('stored-key'),
			get_api_secret: jest.fn().mockResolvedValue('stored-secret'),
		},
	};
}

function buildKey(
	plugin: ReturnType<typeof tomba>,
	ctx: ReturnType<typeof keyContext>,
	source: 'endpoint' | 'webhook' = 'endpoint',
) {
	// The fake context is not a full KeyBuilderContext.
	return plugin.keyBuilder?.(ctx as never, source);
}

describe('tomba key builder on managed pricing', () => {
	beforeEach(() => mockResolveManaged.mockClear());

	it('asks Hub for the key of the metered operation', async () => {
		const ctx = keyContext({
			authType: 'managed_pricing',
			meteredOperationId: 'finder.email',
		});
		await expect(
			buildKey(tomba({ authType: 'managed_pricing' }), ctx),
		).resolves.toBe('{"apiKey":"hub-key","apiSecret":"hub-secret"}');
		expect(mockResolveManaged).toHaveBeenCalledWith(
			ctx,
			expect.objectContaining({ plugin: 'tomba', operation: 'finder.email' }),
		);
		expect(ctx.keys.get_api_key).not.toHaveBeenCalled();
		expect(ctx.keys.get_api_secret).not.toHaveBeenCalled();
	});

	it('keeps reading the stored key and secret on api_key', async () => {
		const ctx = keyContext({ authType: 'api_key' });
		await expect(buildKey(tomba(), ctx)).resolves.toBe(
			JSON.stringify({ apiKey: 'stored-key', apiSecret: 'stored-secret' }),
		);
		expect(mockResolveManaged).not.toHaveBeenCalled();
	});

	it('refuses a pasted key or secret on managed pricing', () => {
		expect(() => tomba({ authType: 'managed_pricing', key: 'own' })).toThrow(
			/managed_pricing/,
		);
		expect(() =>
			tomba({ authType: 'managed_pricing', apiSecret: 'own' }),
		).toThrow(/managed_pricing/);
	});

	it('gives webhooks no key: the plugin has none', async () => {
		const ctx = keyContext({ authType: 'managed_pricing' });
		await expect(
			buildKey(tomba({ authType: 'managed_pricing' }), ctx, 'webhook'),
		).resolves.toBe('');
		expect(mockResolveManaged).not.toHaveBeenCalled();
	});

	it('still throws AuthMissingError for an auth type it does not know', async () => {
		const ctx = { ...keyContext({ authType: 'api_key' }), authType: 'oauth_2' };
		await expect(
			// The fake context is not a full KeyBuilderContext.
			tomba().keyBuilder?.(ctx as never, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});
