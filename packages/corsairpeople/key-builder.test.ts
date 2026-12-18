import { resolveManagedPricingApiKey } from 'corsair/hub';
import { corsairpeople } from './index';

jest.mock('corsair/hub', () => ({
	createManagedPricingCredentialCache: jest.fn(() => ({})),
	resolveManagedPricingApiKey: jest.fn().mockResolvedValue('metered-key'),
}));

// The real keyBuilder takes a full key-builder context (database, Hub, key manager). These tests pass only the
// fields it reads; `unknown` because each test builds its own partial context.
type Builder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

const builder = () => corsairpeople().keyBuilder as unknown as Builder;

describe('corsairpeople key builder', () => {
	it("always asks Hub for Corsair's key for the operation", async () => {
		await expect(
			builder()(
				{ tenantId: 't1', meteredOperationId: 'people.enrich', keys: {} },
				'endpoint',
			),
		).resolves.toBe('metered-key');
		expect(resolveManagedPricingApiKey).toHaveBeenCalledWith(
			expect.objectContaining({ tenantId: 't1' }),
			expect.objectContaining({
				plugin: 'corsairpeople',
				operation: 'people.enrich',
			}),
		);
	});

	it('runs on managed pricing whatever it is given', () => {
		expect(corsairpeople().options?.authType).toBe('managed_pricing');
		expect(corsairpeople().authConfig).toEqual({ managed_pricing: {} });
	});

	it('has no webhook key', async () => {
		await expect(builder()({}, 'webhook')).resolves.toBe('');
	});
});
