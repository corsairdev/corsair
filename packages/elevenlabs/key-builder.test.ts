import { resolveManagedPricingApiKey } from 'corsair/hub';
import { elevenlabs } from './index';

jest.mock('corsair/hub', () => ({
	createManagedPricingCredentialCache: jest.fn(() => ({})),
	resolveManagedPricingApiKey: jest.fn().mockResolvedValue('metered-key'),
}));

// The real keyBuilder takes a full ElevenLabsKeyBuilderContext (database, Hub,
// key manager). These tests pass only the fields it reads, so the builder is
// typed loosely here; `unknown` because each test builds its own partial context.
type Builder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function builder(options: Parameters<typeof elevenlabs>[0] = {}): Builder {
	return elevenlabs(options).keyBuilder as unknown as Builder;
}

const storedKeys = {
	get_api_key: async () => 'stored',
	get_webhook_signature: async () => 'stored-secret',
};

describe('elevenlabs key builder', () => {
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
					meteredOperationId: 'textToSpeech.convert',
					keys: {},
				},
				'endpoint',
			),
		).resolves.toBe('metered-key');
		expect(resolveManagedPricingApiKey).toHaveBeenCalledWith(
			expect.objectContaining({ tenantId: 't1' }),
			expect.objectContaining({
				plugin: 'elevenlabs',
				operation: 'textToSpeech.convert',
			}),
		);
	});

	it('refuses a pasted key on managed pricing', () => {
		expect(() =>
			elevenlabs({ authType: 'managed_pricing', key: 'secret' }),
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

	it('verifies webhooks with the webhook secret, not the API key', async () => {
		await expect(
			builder()({ authType: 'api_key', keys: storedKeys }, 'webhook'),
		).resolves.toBe('stored-secret');
	});

	it('refuses webhooks on managed pricing, whose workspace is Corsair’s', async () => {
		await expect(
			builder({ authType: 'managed_pricing', webhookSecret: 'x' })(
				{ authType: 'managed_pricing', keys: {} },
				'webhook',
			),
		).rejects.toThrow(/managed_pricing/);
		expect(resolveManagedPricingApiKey).not.toHaveBeenCalled();
	});
});
