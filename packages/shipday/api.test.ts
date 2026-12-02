// Optional live smoke read against Shipday API.
// Skipped unless LIVE_TEST=1 and SHIPDAY_API_KEY are set.
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { shipday } from './index';

const apiKey = process.env.SHIPDAY_API_KEY;
const shouldRun = process.env.LIVE_TEST === '1' && Boolean(apiKey);
if (!shouldRun) {
	console.warn(
		'Skipping Shipday live test: set LIVE_TEST=1 and SHIPDAY_API_KEY to run.',
	);
}
const live = shouldRun ? describe : describe.skip;

live('Shipday API live smoke read', () => {
	let cleanup: () => void;
	let corsair: ReturnType<typeof createCorsair>;

	beforeAll(async () => {
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'shipday', 'default');
		corsair = createCorsair({
			plugins: [shipday({ key: apiKey })],
			database: testDb.db,
			kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
		});
		cleanup = testDb.cleanup;
	});

	afterAll(() => {
		cleanup?.();
	});

	it('lists active orders and carriers', async () => {
		const orders = await corsair.shipday.api.orders.list({});
		expect(Array.isArray(orders)).toBe(true);

		const carriers = await corsair.shipday.api.carriers.list({});
		expect(Array.isArray(carriers)).toBe(true);
	});
});
