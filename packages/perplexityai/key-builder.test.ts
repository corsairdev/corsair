import { resolveManagedPricingApiKey } from 'corsair/hub';
import { perplexityai } from './index';

jest.mock('corsair/hub', () => ({
	createManagedPricingCredentialCache: jest.fn(() => ({})),
	resolveManagedPricingApiKey: jest.fn().mockResolvedValue('metered-key'),
}));

// The real keyBuilder takes a full PerplexityAiKeyBuilderContext (database,
// Hub, key manager). These tests pass only the fields it reads, so the builder
// is typed loosely here; `unknown` because each test builds its own partial context.
type Builder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function builder(options: Parameters<typeof perplexityai>[0] = {}): Builder {
	return perplexityai(options).keyBuilder as unknown as Builder;
}

describe('perplexityai key builder', () => {
	beforeEach(() => jest.mocked(resolveManagedPricingApiKey).mockClear());

	it('uses the key option first', async () => {
		await expect(
			builder({ key: 'opt-key' })(
				{ authType: 'api_key', keys: { get_api_key: async () => 'stored' } },
				'endpoint',
			),
		).resolves.toBe('opt-key');
	});

	it('reads the stored key for api_key auth', async () => {
		await expect(
			builder()(
				{ authType: 'api_key', keys: { get_api_key: async () => 'stored' } },
				'endpoint',
			),
		).resolves.toBe('stored');
		expect(resolveManagedPricingApiKey).not.toHaveBeenCalled();
	});

	it('asks Hub for the managed key, per operation', async () => {
		await expect(
			builder({ authType: 'managed_pricing' })(
				{
					authType: 'managed_pricing',
					tenantId: 't1',
					meteredOperationId: 'chat.completions',
					keys: {},
				},
				'endpoint',
			),
		).resolves.toBe('metered-key');
		expect(resolveManagedPricingApiKey).toHaveBeenCalledWith(
			expect.objectContaining({ tenantId: 't1' }),
			expect.objectContaining({
				plugin: 'perplexityai',
				operation: 'chat.completions',
			}),
		);
	});

	it('refuses a pasted key on managed pricing', () => {
		expect(() =>
			perplexityai({ authType: 'managed_pricing', key: 'secret' }),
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

	it('treats an account without a DEK as no stored key', async () => {
		const noDek = async () => {
			throw new Error('No DEK found for account');
		};
		await expect(
			builder()(
				{ authType: 'api_key', keys: { get_api_key: noDek } },
				'endpoint',
			),
		).rejects.toThrow(/api_key/);
	});

	it('keeps the webhook secret on the customer’s own key', async () => {
		await expect(
			builder({ webhookSecret: 'whsec' })(
				{ authType: 'api_key', keys: {} },
				'webhook',
			),
		).resolves.toBe('whsec');
		await expect(
			builder()(
				{
					authType: 'api_key',
					keys: { get_webhook_signature: async () => 'stored-whsec' },
				},
				'webhook',
			),
		).resolves.toBe('stored-whsec');
	});

	it('gives webhooks no key on managed pricing', async () => {
		await expect(
			builder({ authType: 'managed_pricing' })(
				{ authType: 'managed_pricing', keys: {} },
				'webhook',
			),
		).resolves.toBe('');
		expect(resolveManagedPricingApiKey).not.toHaveBeenCalled();
	});
});
