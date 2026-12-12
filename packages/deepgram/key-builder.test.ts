import { resolveManagedPricingApiKey } from 'corsair/hub';
import { deepgram } from './index';

jest.mock('corsair/hub', () => ({
	createManagedPricingCredentialCache: jest.fn(() => ({})),
	resolveManagedPricingApiKey: jest.fn().mockResolvedValue('metered-key'),
}));

// The real keyBuilder takes a full DeepgramKeyBuilderContext (database, Hub,
// key manager). These tests pass only the fields it reads, so the builder is
// typed loosely here; `unknown` because each test builds its own partial context.
type Builder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function builder(options: Parameters<typeof deepgram>[0] = {}): Builder {
	return deepgram(options).keyBuilder as unknown as Builder;
}

const storedKeys = {
	get_api_key: async () => 'stored',
	get_webhook_signature: async () => 'user:pass',
};

describe('deepgram key builder', () => {
	beforeEach(() => jest.mocked(resolveManagedPricingApiKey).mockClear());

	it('uses the key option first', async () => {
		await expect(
			builder({ key: 'opt-key' })(
				{ authType: 'api_key', keys: storedKeys },
				'endpoint',
			),
		).resolves.toBe('opt-key');
	});

	it('uses the stored key on api_key', async () => {
		await expect(
			builder()({ authType: 'api_key', keys: storedKeys }, 'endpoint'),
		).resolves.toBe('stored');
		expect(resolveManagedPricingApiKey).not.toHaveBeenCalled();
	});

	it('asks Hub for the managed key, for the operation being called', async () => {
		await expect(
			builder({ authType: 'managed_pricing' })(
				{
					authType: 'managed_pricing',
					tenantId: 't1',
					meteredOperationId: 'media.transcribe',
					keys: {},
				},
				'endpoint',
			),
		).resolves.toBe('metered-key');
		expect(resolveManagedPricingApiKey).toHaveBeenCalledWith(
			expect.objectContaining({ tenantId: 't1' }),
			expect.objectContaining({
				plugin: 'deepgram',
				operation: 'media.transcribe',
			}),
		);
	});

	it('refuses a pasted key on managed pricing', () => {
		expect(() =>
			deepgram({ authType: 'managed_pricing', key: 'secret' }),
		).toThrow(/managed_pricing/);
	});

	it('refuses a baseUrl on managed pricing, which would send Corsair’s key elsewhere', () => {
		expect(() =>
			deepgram({
				authType: 'managed_pricing',
				baseUrl: 'https://proxy.example.com',
			}),
		).toThrow(/baseUrl.*managed_pricing/);
	});

	it('throws when the stored key is missing', async () => {
		await expect(
			builder()(
				{ authType: 'api_key', keys: { get_api_key: async () => undefined } },
				'endpoint',
			),
		).rejects.toThrow(/api_key/);
	});

	it('verifies callbacks with the stored callback credentials on api_key', async () => {
		await expect(
			builder()({ authType: 'api_key', keys: storedKeys }, 'webhook'),
		).resolves.toBe('user:pass');
	});

	it('refuses callbacks on managed pricing', async () => {
		await expect(
			builder({ authType: 'managed_pricing' })(
				{ authType: 'managed_pricing', keys: {} },
				'webhook',
			),
		).rejects.toThrow(/managed_pricing/);
	});
});
