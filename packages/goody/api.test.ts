// Optional live smoke read against Goody API v1.
// Skipped unless LIVE_TEST=1 and GOODY_API_KEY are set.
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { goody } from './index';

const apiKey = process.env.GOODY_API_KEY;
const shouldRun = process.env.LIVE_TEST === '1' && Boolean(apiKey);
if (!shouldRun) {
	console.warn(
		'Skipping Goody live test: set LIVE_TEST=1 and GOODY_API_KEY to run.',
	);
}
const live = shouldRun ? describe : describe.skip;

live('Goody API v1 live smoke read', () => {
	let cleanup: () => void;
	let corsair: ReturnType<typeof createCorsair>;

	beforeAll(async () => {
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'goody', 'default');
		corsair = createCorsair({
			plugins: [
				goody({
					key: apiKey,
					sandbox: process.env.GOODY_SANDBOX === '1',
				}),
			],
			database: testDb.db,
			kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
		});
		cleanup = testDb.cleanup;
	});

	afterAll(() => {
		cleanup?.();
	});

	it('fetches current user and lists active products', async () => {
		const me = await corsair.goody.api.currentUser.get({});
		expect(me.email || me.public_app_id).toBeTruthy();

		const products = await corsair.goody.api.products.list({
			page: 1,
			per_page: 5,
		});
		expect(Array.isArray(products.data)).toBe(true);
	});
});
