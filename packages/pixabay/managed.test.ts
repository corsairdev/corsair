import { resolveManagedPricingApiKey } from 'corsair/hub';
import { pixabay } from './index';

jest.mock('corsair/hub', () => ({
	createManagedPricingCredentialCache: jest.fn(() => ({})),
	resolveManagedPricingApiKey: jest.fn().mockResolvedValue('corsair-key'),
}));

// The real keyBuilder takes a full context (database, Hub, key manager). These
// tests pass only the fields it reads; `unknown` because each builds its own.
type Builder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function builder(options: Parameters<typeof pixabay>[0] = {}): Builder {
	return pixabay(options).keyBuilder as unknown as Builder;
}

beforeEach(() => jest.mocked(resolveManagedPricingApiKey).mockClear());

describe("Corsair's Pixabay key", () => {
	it('asks Hub for the key, per operation', async () => {
		await expect(
			builder({ authType: 'managed_pricing' })(
				{
					authType: 'managed_pricing',
					tenantId: 't1',
					meteredOperationId: 'photos.search',
				},
				'endpoint',
			),
		).resolves.toBe('corsair-key');
		expect(resolveManagedPricingApiKey).toHaveBeenCalledWith(
			expect.objectContaining({ tenantId: 't1' }),
			expect.objectContaining({
				plugin: 'pixabay',
				operation: 'photos.search',
			}),
		);
	});

	it("refuses a person's own key beside it, without repeating the key", () => {
		const both = () => pixabay({ authType: 'managed_pricing', key: 'mine-1' });
		expect(both).toThrow(/managed_pricing/);
		expect(both).not.toThrow(/mine-1/);
	});
});

describe('your own key', () => {
	const stored = (value: string | null) => ({
		authType: 'api_key',
		keys: { get_api_key: async () => value },
	});

	it('uses the stored key and leaves Hub out of it', async () => {
		await expect(builder()(stored('stored'), 'endpoint')).resolves.toBe(
			'stored',
		);
		expect(resolveManagedPricingApiKey).not.toHaveBeenCalled();
	});

	it('uses the key from the options first', async () => {
		await expect(
			builder({ key: 'option' })(stored('stored'), 'endpoint'),
		).resolves.toBe('option');
	});

	it('says the key is missing when there is none', async () => {
		await expect(builder()(stored(null), 'endpoint')).rejects.toThrow(
			/pixabay/,
		);
	});
});
