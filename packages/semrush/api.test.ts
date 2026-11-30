// Optional live smoke read against Semrush Projects API v4.
// Skipped unless LIVE_TEST=1 and SEMRUSH_API_KEY are set.
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { semrush } from './index';

const apiKey = process.env.SEMRUSH_API_KEY;
const shouldRun = process.env.LIVE_TEST === '1' && Boolean(apiKey);
if (!shouldRun) {
	console.warn(
		'Skipping Semrush live test: set LIVE_TEST=1 and SEMRUSH_API_KEY to run.',
	);
}
const live = shouldRun ? describe : describe.skip;

live('Semrush Projects API v4 live smoke read', () => {
	let cleanup: () => void;
	let corsair: ReturnType<typeof createCorsair>;

	beforeAll(async () => {
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'semrush', 'default');
		corsair = createCorsair({
			plugins: [semrush({ key: apiKey })],
			database: testDb.db,
			kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
		});
		cleanup = testDb.cleanup;
	});

	afterAll(() => {
		cleanup?.();
	});

	it('lists projects and fetches the first project when present', async () => {
		const listRes = await corsair.semrush.api.projects.list({
			scope: 'ALL',
			limit: 10,
			offset: 0,
		});
		expect(listRes.meta.success).toBe(true);
		const firstId = listRes.data[0]?.project_id;
		if (firstId !== undefined) {
			const getRes = await corsair.semrush.api.projects.get({
				project_id: firstId,
			});
			expect(getRes.data.project_id).toBe(firstId);
		}
		const countriesRes =
			await corsair.semrush.api.domainAnalytics.supportedCountries({
				device_type: 'DESKTOP',
			});
		expect(countriesRes.meta.success).toBe(true);
		expect(countriesRes.data.length).toBeGreaterThan(0);
	});
});
