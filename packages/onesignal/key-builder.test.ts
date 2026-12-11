import { resolveManagedPricingApiKey } from 'corsair/hub';
import { onesignal } from './index';

jest.mock('corsair/hub', () => ({
	createManagedPricingCredentialCache: jest.fn(() => ({})),
	resolveManagedPricingApiKey: jest.fn().mockResolvedValue('metered-key'),
}));

type Builder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function builder(options: Parameters<typeof onesignal>[0] = {}): Builder {
	return onesignal(options).keyBuilder as unknown as Builder;
}

describe('onesignal key builder', () => {
	it('does not give the inline key to a named tenant', async () => {
		await expect(
			builder({ key: 'opt-key' })(
				{
					authType: 'api_key',
					tenantId: 'customer',
					keys: { get_api_key: async () => 'tenant-key' },
				},
				'endpoint',
			),
		).resolves.toBe('tenant-key');
	});

	it('uses the key option first', async () => {
		await expect(
			builder({ key: 'opt-key' })(
				{ authType: 'api_key', keys: { get_api_key: async () => 'stored' } },
				'endpoint',
			),
		).resolves.toBe('opt-key');
	});

	it('asks Hub for the managed key', async () => {
		await expect(
			builder({ authType: 'managed_pricing' })(
				{
					authType: 'managed_pricing',
					tenantId: 't1',
					meteredOperationId: 'notifications.create',
					keys: {},
				},
				'endpoint',
			),
		).resolves.toBe('metered-key');
		expect(resolveManagedPricingApiKey).toHaveBeenCalledWith(
			expect.objectContaining({ tenantId: 't1' }),
			expect.objectContaining({
				plugin: 'onesignal',
				operation: 'notifications.create',
			}),
		);
	});

	it('refuses a pasted key on managed pricing', () => {
		expect(() =>
			onesignal({ authType: 'managed_pricing', key: 'secret' }),
		).toThrow(/managed_pricing/);
	});

	it('throws when the stored key is missing', async () => {
		await expect(
			builder()(
				{ authType: 'api_key', keys: { get_api_key: async () => undefined } },
				'endpoint',
			),
		).rejects.toThrow(/api_key/);
	});

	it('has no webhook key', async () => {
		await expect(
			builder()(
				{ authType: 'api_key', keys: { get_api_key: async () => 'stored' } },
				'webhook',
			),
		).resolves.toBe('');
	});
});
