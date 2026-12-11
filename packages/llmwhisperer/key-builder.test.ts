import { AuthMissingError } from 'corsair/core';
import { llmwhisperer } from '.';

jest.mock('corsair/hub', () => ({
	createManagedPricingCredentialCache: () => ({}),
	resolveManagedPricingApiKey: jest.fn(async () => 'managed-key'),
}));

const { resolveManagedPricingApiKey } = jest.requireMock('corsair/hub') as {
	resolveManagedPricingApiKey: jest.Mock;
};

function builder(plugin: ReturnType<typeof llmwhisperer>) {
	if (!plugin.keyBuilder) throw new Error('missing keyBuilder');
	return plugin.keyBuilder;
}

beforeEach(() => {
	resolveManagedPricingApiKey.mockClear();
});

describe('llmwhisperer key builder', () => {
	it('does not give the inline key to a named tenant', async () => {
		const plugin = llmwhisperer({ key: 'explicit-key' });
		await expect(
			builder(plugin)(
				{
					authType: 'api_key',
					tenantId: 'customer',
					keys: { get_api_key: async () => 'tenant-key' },
				} as never,
				'endpoint',
			),
		).resolves.toBe('tenant-key');
	});

	it('returns an explicit key', async () => {
		const plugin = llmwhisperer({ key: 'explicit-key' });
		await expect(
			builder(plugin)({ authType: 'api_key' } as never, 'endpoint'),
		).resolves.toBe('explicit-key');
	});

	it('returns a stored key', async () => {
		const plugin = llmwhisperer();
		await expect(
			builder(plugin)(
				{
					authType: 'api_key',
					keys: { get_api_key: async () => 'stored-key' },
				} as never,
				'endpoint',
			),
		).resolves.toBe('stored-key');
	});

	it('treats a missing encryption key as no stored key', async () => {
		const plugin = llmwhisperer();
		await expect(
			builder(plugin)(
				{
					authType: 'api_key',
					keys: {
						get_api_key: async () => {
							throw new Error('No DEK found');
						},
					},
				} as never,
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('asks hub for a managed key', async () => {
		const plugin = llmwhisperer({ authType: 'managed_pricing' });
		await expect(
			builder(plugin)(
				{
					authType: 'managed_pricing',
					meteredOperationId: 'whisper.start',
				} as never,
				'endpoint',
			),
		).resolves.toBe('managed-key');
		expect(resolveManagedPricingApiKey).toHaveBeenCalledWith(
			expect.anything(),
			expect.objectContaining({
				plugin: 'llmwhisperer',
				operation: 'whisper.start',
			}),
		);
	});

	it('refuses a caller key with managed pricing', () => {
		expect(() =>
			llmwhisperer({ authType: 'managed_pricing', key: 'nope' }),
		).toThrow(/managed_pricing/);
	});

	it('returns an empty key outside an endpoint', async () => {
		const plugin = llmwhisperer();
		await expect(
			builder(plugin)({ authType: 'api_key' } as never, 'webhook'),
		).resolves.toBe('');
	});
});
