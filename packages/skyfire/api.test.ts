// Optional live smoke read against Skyfire Directory API v1.
// Skipped unless LIVE_TEST=1 and SKYFIRE_API_KEY are set.
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { skyfire } from './index';

const apiKey = process.env.SKYFIRE_API_KEY;
const shouldRun = process.env.LIVE_TEST === '1' && Boolean(apiKey);
if (!shouldRun) {
	console.warn(
		'Skipping Skyfire live test: set LIVE_TEST=1 and SKYFIRE_API_KEY to run.',
	);
}
const live = shouldRun ? describe : describe.skip;

live('Skyfire Directory & Agent API v1 live smoke read', () => {
	let cleanup: () => void;
	let corsair: ReturnType<typeof createCorsair>;

	beforeAll(async () => {
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'skyfire', 'default');
		corsair = createCorsair({
			plugins: [
				skyfire({
					key: apiKey,
					sandbox: process.env.SKYFIRE_SANDBOX === '1',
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

	it('lists directory tags and services and fetches the first service when present', async () => {
		const tagsRes = await corsair.skyfire.api.directory.listTags({});
		expect(Array.isArray(tagsRes.data)).toBe(true);

		const servicesRes = await corsair.skyfire.api.directory.listServices({});
		expect(Array.isArray(servicesRes.data)).toBe(true);
		const firstId = servicesRes.data[0]?.id;
		if (firstId !== undefined) {
			const serviceRes = await corsair.skyfire.api.directory.getService({
				serviceId: firstId,
			});
			expect(serviceRes.id).toBe(firstId);
		}
	});
});
