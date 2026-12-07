import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { hydradb } from './index';

/**
 * Retry decisions live in error-handlers.ts: the core HTTP layer retries 429s
 * on its own (three times, honouring Retry-After), the binder replays a 5xx
 * or a transport failure only on reads, and 404 never retries. No plugin
 * `key` is configured, so every call below also proves the keyBuilder
 * resolves the key stored in the encrypted account config.
 */
async function createClient() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'hydradb', 'default');
	const corsair = createCorsair({
		plugins: [hydradb()],
		database: testDb.db,
		kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
	});
	await corsair.hydradb.keys.issue_new_dek();
	await corsair.hydradb.keys.set_api_key('hydradb-stored-key');
	return { corsair, testDb };
}

let fetchMock: jest.SpyInstance;

// unknown: each test queues a raw provider body of a different shape.
// Fresh Response per call: a Response body can be read once only.
function respond(body: unknown, status = 200) {
	fetchMock.mockResolvedValueOnce(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'Content-Type': 'application/json' },
		}),
	);
}

// unknown: the raw provider body until the schema narrows it.
const envelope = (data: unknown) => ({ success: true, data });
const rateLimited = () => ({
	success: false,
	error: { code: 'RATE_LIMITED', message: 'slow down' },
});

beforeEach(() => {
	// Any call a test did not queue a response for throws, so no test can reach
	// the real API.
	fetchMock = jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
		throw new Error('unmocked fetch in a unit test');
	});
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	jest.spyOn(console, 'error').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.restoreAllMocks();
	jest.useRealTimers();
});

describe('hydradb retries through createCorsair', () => {
	it('exhausts the core 429 retries, then surfaces RATE_LIMITED', async () => {
		jest.useFakeTimers();
		const { corsair, testDb } = await createClient();
		try {
			fetchMock.mockImplementation(
				async () =>
					new Response(JSON.stringify(rateLimited()), {
						status: 429,
						headers: { 'Content-Type': 'application/json' },
					}),
			);

			const pending = corsair.hydradb.api.databases.list({});
			const settled = pending.catch((error: unknown) => error); // unknown: the rejection type is untyped at runtime.
			for (let i = 0; i < 10; i += 1) {
				await jest.advanceTimersByTimeAsync(2_000);
			}

			expect(fetchMock).toHaveBeenCalledTimes(4);
			await expect(settled).resolves.toMatchObject({
				status: 429,
				code: 'RATE_LIMITED',
			});
		} finally {
			testDb.cleanup();
		}
	}, 30_000);

	it('never replays a 5xx on databases.create', async () => {
		const { corsair, testDb } = await createClient();
		try {
			respond(
				{
					success: false,
					error: { code: 'INTERNAL', message: 'provisioning failed' },
				},
				500,
			);

			await expect(
				corsair.hydradb.api.databases.create({ database: 'acme_corp' }),
			).rejects.toMatchObject({ status: 500 });
			expect(fetchMock).toHaveBeenCalledTimes(1);
		} finally {
			testDb.cleanup();
		}
	}, 30_000);

	it('replays a 5xx on query.search, the idempotent POST read', async () => {
		jest.useFakeTimers();
		const { corsair, testDb } = await createClient();
		try {
			respond(
				{ success: false, error: { code: 'INTERNAL', message: 'boom' } },
				500,
			);
			respond(envelope({ chunks: [{ chunk_uuid: 'chunk_1' }] }));

			const pending = corsair.hydradb.api.query.search({
				query: 'roadmap',
				database: 'acme_corp',
			});
			const settled = pending.catch((error: unknown) => error); // unknown: the rejection type is untyped at runtime.
			// The handler backs off exponentially: the first retry waits 1s.
			await jest.advanceTimersByTimeAsync(1_500);

			await expect(settled).resolves.toMatchObject({
				result: { chunks: [{ chunk_uuid: 'chunk_1' }] },
			});
			expect(fetchMock).toHaveBeenCalledTimes(2);
		} finally {
			testDb.cleanup();
		}
	}, 30_000);

	it('does not retry a 404 and sends the stored key', async () => {
		const { corsair, testDb } = await createClient();
		try {
			respond(
				{
					success: false,
					error: { code: 'DATABASE_NOT_FOUND', message: 'no such database' },
				},
				404,
			);

			await expect(
				corsair.hydradb.api.databases.stats({ database: 'ghost' }),
			).rejects.toMatchObject({ status: 404, code: 'DATABASE_NOT_FOUND' });
			expect(fetchMock).toHaveBeenCalledTimes(1);

			const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
			expect(new Headers(init.headers).get('authorization')).toBe(
				'Bearer hydradb-stored-key',
			);
		} finally {
			testDb.cleanup();
		}
	}, 30_000);
});
