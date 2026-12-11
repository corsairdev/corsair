import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mnemoverse } from './index';

// Live checks against the hosted API, through createCorsair. They only read:
// stats does not use the daily quota, and the listing asks for one memory.
const key = process.env.MNEMOVERSE_API_KEY;
const live = key ? it : it.skip;
if (!key)
	process.stderr.write(
		'Skipping Mnemoverse live tests: MNEMOVERSE_API_KEY is unset\n',
	);

async function createClient(apiKey: string) {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'mnemoverse', 'default');
	const corsair = createCorsair({
		plugins: [mnemoverse({ key: apiKey })],
		database: testDb.db,
		kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
	});
	return { corsair, testDb };
}

describe('Mnemoverse live API', () => {
	live('reads memory stats with a real key', async () => {
		const { corsair, testDb } = await createClient(key ?? '');
		try {
			const stats = await corsair.mnemoverse.api.memory.stats({});
			expect(stats.total_atoms).toBeGreaterThanOrEqual(0);
			expect(Array.isArray(stats.domains)).toBe(true);
		} finally {
			testDb.cleanup();
		}
	});

	live('lists the newest memory', async () => {
		const { corsair, testDb } = await createClient(key ?? '');
		try {
			const page = await corsair.mnemoverse.api.memory.recent({ limit: 1 });
			expect(page.items.length).toBeLessThanOrEqual(1);
			expect(
				page.next_cursor === null || typeof page.next_cursor === 'string',
			).toBe(true);
		} finally {
			testDb.cleanup();
		}
	});
});
