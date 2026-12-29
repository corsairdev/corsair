import { resolveManagedPricingApiKey } from 'corsair/hub';
import { Collections } from './endpoints';
import { pexels } from './index';
import { collectionsList } from './test-fixtures';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));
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

function builder(options: Parameters<typeof pexels>[0] = {}): Builder {
	return pexels(options).keyBuilder as unknown as Builder;
}

beforeEach(() => jest.mocked(resolveManagedPricingApiKey).mockClear());

describe("Corsair's Pexels key", () => {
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
			expect.objectContaining({ plugin: 'pexels', operation: 'photos.search' }),
		);
	});

	it("refuses a person's own key beside it", () => {
		expect(() => pexels({ authType: 'managed_pricing', key: 'mine' })).toThrow(
			/managed_pricing/,
		);
	});

	it("never lists the key owner's collections, and sends nothing", async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		await expect(
			Collections.list(
				{
					key: 'corsair-key',
					options: { authType: 'managed_pricing' },
				} as never,
				{},
			),
		).rejects.toThrow(/your own Pexels key/);
		expect(fetchMock).not.toHaveBeenCalled();
		fetchMock.mockRestore();
	});
});

describe('your own key', () => {
	it('uses the stored key and leaves Hub out of it', async () => {
		await expect(
			builder()(
				{ authType: 'api_key', keys: { get_api_key: async () => 'stored' } },
				'endpoint',
			),
		).resolves.toBe('stored');
		expect(resolveManagedPricingApiKey).not.toHaveBeenCalled();
	});

	it('says the key is missing when there is none', async () => {
		await expect(
			builder()(
				{ authType: 'api_key', keys: { get_api_key: async () => null } },
				'endpoint',
			),
		).rejects.toThrow(/pexels/);
	});

	it('lists your own collections', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response(JSON.stringify(collectionsList), {
				headers: { 'Content-Type': 'application/json' },
			}),
		);
		const page = await Collections.list(
			{ key: 'mine', options: { authType: 'api_key' } } as never,
			{},
		);
		expect(page.collections[0]?.id).toBe('9nkrlyb');
		fetchMock.mockRestore();
	});
});
