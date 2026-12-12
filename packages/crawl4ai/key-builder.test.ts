import { resolveManagedPricingApiKey } from 'corsair/hub';
import { crawl4ai } from './index';

jest.mock('corsair/hub', () => ({
	createManagedPricingCredentialCache: jest.fn(() => ({})),
	resolveManagedPricingApiKey: jest.fn().mockResolvedValue('metered-key'),
}));

// The real keyBuilder takes a full Crawl4aiKeyBuilderContext (database, Hub,
// key manager). These tests pass only the fields it reads, so the builder is
// typed loosely here; `unknown` because each test builds its own partial context.
type Builder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function builder(options: Parameters<typeof crawl4ai>[0] = {}): Builder {
	return crawl4ai(options).keyBuilder as unknown as Builder;
}

beforeEach(() => {
	jest.mocked(resolveManagedPricingApiKey).mockClear();
});

describe('crawl4ai key builder', () => {
	it('uses the key option first', async () => {
		await expect(
			builder({ key: 'opt-key' })(
				{ authType: 'api_key', keys: { get_api_key: async () => 'stored' } },
				'endpoint',
			),
		).resolves.toBe('opt-key');
	});

	it('asks Hub for the managed key for a cloud operation', async () => {
		await expect(
			builder({ authType: 'managed_pricing' })(
				{
					authType: 'managed_pricing',
					tenantId: 't1',
					meteredOperationId: 'cloud.scrape',
					keys: {},
				},
				'endpoint',
			),
		).resolves.toBe('metered-key');
		expect(resolveManagedPricingApiKey).toHaveBeenCalledWith(
			expect.objectContaining({ tenantId: 't1' }),
			expect.objectContaining({
				plugin: 'crawl4ai',
				operation: 'cloud.scrape',
			}),
		);
	});

	it('refuses a server operation on managed pricing without asking Hub', async () => {
		await expect(
			builder({ authType: 'managed_pricing' })(
				{
					authType: 'managed_pricing',
					tenantId: 't1',
					meteredOperationId: 'server.markdown',
					keys: {},
				},
				'endpoint',
			),
		).rejects.toThrow(/server\.\* operations call your own Crawl4AI server/);
		expect(resolveManagedPricingApiKey).not.toHaveBeenCalled();
	});

	it('refuses a pasted key on managed pricing', () => {
		expect(() =>
			crawl4ai({ authType: 'managed_pricing', key: 'secret' }),
		).toThrow(/managed_pricing/);
	});

	it('refuses a serverUrl on managed pricing', () => {
		expect(() =>
			crawl4ai({
				authType: 'managed_pricing',
				serverUrl: 'https://crawl.example.com',
			}),
		).toThrow(/serverUrl/);
	});

	it('throws when the stored key is missing', async () => {
		await expect(
			builder()(
				{ authType: 'api_key', keys: { get_api_key: async () => undefined } },
				'endpoint',
			),
		).rejects.toThrow(/api_key/);
	});

	it('has no webhook key on managed pricing', async () => {
		await expect(
			builder({ authType: 'managed_pricing', webhookSecret: 'whsec' })(
				{ authType: 'managed_pricing', keys: {} },
				'webhook',
			),
		).resolves.toBe('');
	});
});
