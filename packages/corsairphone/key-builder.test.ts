import { resolveManagedPricingApiKey } from 'corsair/hub';
import { corsairphone } from './index';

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

const builder = () => corsairphone().keyBuilder as unknown as Builder;

describe('corsairphone key builder', () => {
	it("always asks Hub for Corsair's key for the operation", async () => {
		await expect(
			builder()(
				{ tenantId: 't1', meteredOperationId: 'phones.find', keys: {} },
				'endpoint',
			),
		).resolves.toBe('metered-key');
		expect(resolveManagedPricingApiKey).toHaveBeenCalledWith(
			expect.objectContaining({ tenantId: 't1' }),
			expect.objectContaining({
				plugin: 'corsairphone',
				operation: 'phones.find',
			}),
		);
	});

	it('runs on managed pricing whatever it is given', () => {
		expect(corsairphone().options?.authType).toBe('managed_pricing');
		expect(corsairphone().authConfig).toEqual({ managed_pricing: {} });
	});

	it('has no webhook key', async () => {
		await expect(builder()({}, 'webhook')).resolves.toBe('');
	});
});
