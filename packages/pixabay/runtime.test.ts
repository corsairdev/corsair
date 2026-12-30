import { inspect } from 'node:util';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { pixabay } from './index';
import { errors, imagePage } from './test-fixtures';

const API_KEY = '12345678-abcdef0123456789abcdef012';

/** The plugin the way an app runs it: through createCorsair, with a database. */
async function createClient() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'pixabay', 'default');
	const corsair = createCorsair({
		plugins: [pixabay({ key: API_KEY })],
		database: testDb.db,
		kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
	});
	return { corsair, testDb };
}

let fetchMock: jest.SpyInstance;
let printed: jest.SpyInstance[];

function respond(body: string, status = 200, headers = {}) {
	fetchMock.mockResolvedValueOnce(
		new Response(body, {
			status,
			headers: { 'Content-Type': 'application/json', ...headers },
		}),
	);
}

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch').mockImplementation(() => {
		throw new Error('unmocked fetch in a unit test');
	});
	printed = (['log', 'info', 'warn', 'error'] as const).map((level) =>
		jest.spyOn(console, level).mockImplementation(() => undefined),
	);
});
afterEach(() => jest.restoreAllMocks());

describe('through createCorsair', () => {
	it('replays a search after a 503, and not after a 429 or a wrong key', async () => {
		const { corsair, testDb } = await createClient();
		try {
			respond('down', 503, { 'Content-Type': 'text/plain' });
			respond(JSON.stringify(imagePage));
			await expect(
				corsair.pixabay.api.photos.search({ query: 'flower' }),
			).resolves.toMatchObject({ total_results: 4692 });
			expect(fetchMock).toHaveBeenCalledTimes(2);

			const text = { 'Content-Type': 'text/plain' };
			respond(errors.rateLimit, 429, { ...text, 'X-RateLimit-Reset': '1' });
			await expect(
				corsair.pixabay.api.photos.search({ query: 'flower' }),
			).rejects.toMatchObject({ status: 429, retryAfter: 1000 });
			respond(errors.badKey, 400, text);
			await expect(
				corsair.pixabay.api.photos.search({ query: 'flower' }),
			).rejects.toMatchObject({ status: 400 });
			expect(fetchMock).toHaveBeenCalledTimes(4);
		} finally {
			testDb.cleanup();
		}
	});

	it('stores and prints nothing that holds the key', async () => {
		const { corsair, testDb } = await createClient();
		try {
			respond(JSON.stringify(imagePage));
			const page = await corsair.pixabay.api.photos.search({ query: 'flower' });
			expect(JSON.stringify(page)).not.toContain(API_KEY);
			respond(errors.badKey, 400, { 'Content-Type': 'text/plain' });
			await corsair.pixabay.api.photos
				.search({ query: 'flower' })
				.catch(() => undefined);

			const events = await testDb.db
				.selectFrom('corsair_events')
				.selectAll()
				.execute();
			const entities = await testDb.db
				.selectFrom('corsair_entities')
				.selectAll()
				.execute();
			expect(events.length).toBeGreaterThan(0);
			expect(inspect([events, entities], { depth: 20 })).not.toContain(API_KEY);
			expect(
				inspect(
					printed.map((spy) => spy.mock.calls),
					{ depth: 20 },
				),
			).not.toContain(API_KEY);
		} finally {
			testDb.cleanup();
		}
	});
});
