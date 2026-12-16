import { resolveManagedPricingApiKey } from 'corsair/hub';
import { mrscraper } from './index';

jest.mock('corsair/hub', () => ({
	createManagedPricingCredentialCache: jest.fn(() => ({})),
	resolveManagedPricingApiKey: jest.fn().mockResolvedValue('metered-key'),
}));

// The real keyBuilder takes a full MrscraperKeyBuilderContext (database, Hub,
// key manager). These tests pass only the fields it reads, so the builder is
// typed loosely here; `unknown` because each test builds its own partial context.
type Builder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function builder(options: Parameters<typeof mrscraper>[0] = {}): Builder {
	return mrscraper(options).keyBuilder as unknown as Builder;
}

describe('mrscraper key builder', () => {
	it('uses the key option first', async () => {
		await expect(
			builder({ key: 'opt-key' })(
				{ authType: 'api_key', keys: { get_api_key: async () => 'stored' } },
				'endpoint',
			),
		).resolves.toBe('opt-key');
	});

	it('reads the stored key on api_key auth', async () => {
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
					meteredOperationId: 'scrape.markdown',
					keys: {},
				},
				'endpoint',
			),
		).resolves.toBe('metered-key');
		expect(resolveManagedPricingApiKey).toHaveBeenCalledWith(
			expect.objectContaining({ tenantId: 't1' }),
			expect.objectContaining({
				plugin: 'mrscraper',
				operation: 'scrape.markdown',
			}),
		);
	});

	it('refuses a pasted key on managed pricing', () => {
		expect(() =>
			mrscraper({ authType: 'managed_pricing', key: 'secret' }),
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

	it('has no webhook key', async () => {
		await expect(
			builder()(
				{ authType: 'api_key', keys: { get_api_key: async () => 'stored' } },
				'webhook',
			),
		).resolves.toBe('');
	});
});
