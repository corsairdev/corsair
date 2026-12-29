import { resolveManagedPricingApiKey } from 'corsair/hub';
import { leadmagic } from './index';

jest.mock('corsair/hub', () => ({
	createManagedPricingCredentialCache: jest.fn(() => ({})),
	resolveManagedPricingApiKey: jest.fn().mockResolvedValue('metered-key'),
}));

// The real keyBuilder takes a full LeadmagicKeyBuilderContext (database, Hub,
// key manager). These tests pass only the fields it reads, so the builder is
// typed loosely here; `unknown` because each test builds its own partial context.
type Builder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function builder(options: Parameters<typeof leadmagic>[0] = {}): Builder {
	return leadmagic(options).keyBuilder as unknown as Builder;
}

describe('leadmagic key builder on managed pricing', () => {
	it('asks Hub for the managed key for the operation', async () => {
		await expect(
			builder({ authType: 'managed_pricing' })(
				{
					authType: 'managed_pricing',
					tenantId: 't1',
					meteredOperationId: 'people.findWorkEmail',
					keys: {},
				},
				'endpoint',
			),
		).resolves.toBe('metered-key');
		expect(resolveManagedPricingApiKey).toHaveBeenCalledWith(
			expect.objectContaining({ tenantId: 't1' }),
			expect.objectContaining({
				plugin: 'leadmagic',
				operation: 'people.findWorkEmail',
			}),
		);
	});

	it('refuses a pasted key on managed pricing', () => {
		expect(() =>
			leadmagic({ authType: 'managed_pricing', key: 'secret' }),
		).toThrow(/managed_pricing/);
	});

	it('refuses a baseUrl on managed pricing, so Corsair’s key only goes to LeadMagic', () => {
		expect(() =>
			leadmagic({
				authType: 'managed_pricing',
				baseUrl: 'https://proxy.example.com',
			}),
		).toThrow(/baseUrl/);
	});

	it('reads no stored webhook secret on managed pricing', async () => {
		const get_webhook_signature = jest.fn();
		await expect(
			builder({ authType: 'managed_pricing' })(
				{ authType: 'managed_pricing', keys: { get_webhook_signature } },
				'webhook',
			),
		).rejects.toThrow(/webhook_signature/);
		expect(get_webhook_signature).not.toHaveBeenCalled();
	});

	it('still uses a configured webhookSecret on managed pricing', async () => {
		await expect(
			builder({ authType: 'managed_pricing', webhookSecret: 'whsec' })(
				{ authType: 'managed_pricing', keys: {} },
				'webhook',
			),
		).resolves.toBe('whsec');
	});
});
