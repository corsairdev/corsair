import { resolveManagedPricingApiKey } from 'corsair/hub';
import { cloro } from './index';

jest.mock('corsair/hub', () => ({
	createManagedPricingCredentialCache: jest.fn(() => ({})),
	resolveManagedPricingApiKey: jest.fn().mockResolvedValue('metered-key'),
}));

// The real keyBuilder takes a full CloroKeyBuilderContext (database, Hub, key
// manager). These tests pass only the fields it reads, so the builder is typed
// loosely here; `unknown` because each test builds its own partial context.
type Builder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function builder(options: Parameters<typeof cloro>[0] = {}): Builder {
	return cloro(options).keyBuilder as unknown as Builder;
}

describe('cloro key builder', () => {
	it('uses the key option first', async () => {
		await expect(
			builder({ key: 'opt-key' })(
				{ authType: 'api_key', keys: { get_api_key: async () => 'stored' } },
				'endpoint',
			),
		).resolves.toBe('opt-key');
	});

	it('reads the stored key', async () => {
		await expect(
			builder()(
				{ authType: 'api_key', keys: { get_api_key: async () => 'stored' } },
				'endpoint',
			),
		).resolves.toBe('stored');
	});

	it('asks Hub for the managed key for the operation', async () => {
		await expect(
			builder({ authType: 'managed_pricing' })(
				{
					authType: 'managed_pricing',
					tenantId: 't1',
					meteredOperationId: 'monitor.chatgpt',
					keys: {},
				},
				'endpoint',
			),
		).resolves.toBe('metered-key');
		expect(resolveManagedPricingApiKey).toHaveBeenCalledWith(
			expect.objectContaining({ tenantId: 't1' }),
			expect.objectContaining({
				plugin: 'cloro',
				operation: 'monitor.chatgpt',
			}),
		);
	});

	it('refuses a pasted key on managed pricing', () => {
		expect(() => cloro({ authType: 'managed_pricing', key: 'secret' })).toThrow(
			/managed_pricing/,
		);
	});

	it('throws when the stored key is missing', async () => {
		await expect(
			builder()(
				{ authType: 'api_key', keys: { get_api_key: async () => undefined } },
				'endpoint',
			),
		).rejects.toThrow();
	});

	it('gives no key for webhooks (cloro sends none)', async () => {
		await expect(
			builder({ authType: 'managed_pricing' })(
				{ authType: 'managed_pricing', keys: {} },
				'webhook',
			),
		).rejects.toThrow();
	});
});
