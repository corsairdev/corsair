import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { scheduleonce } from './index';

const API_KEY = 'oncehub-retry-test-key';

async function createClient(options: Parameters<typeof scheduleonce>[0]) {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'scheduleonce', 'default');
	const corsair = createCorsair({
		plugins: [scheduleonce(options)],
		database: testDb.db,
		kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
	});
	return { corsair, testDb };
}

let fetchMock: jest.SpyInstance;

function respond(
	body: unknown, // unknown: a response body is arbitrary JSON
	status = 200,
) {
	fetchMock.mockResolvedValueOnce(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'Content-Type': 'application/json' },
		}),
	);
}

beforeEach(() => {
	// A spy with no queued response would fall through to the real fetch and
	// send a live request, so every call a test did not stub fails instead.
	fetchMock = jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
		throw new Error('unmocked fetch: queue a response with respond first');
	});
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.restoreAllMocks();
	jest.useRealTimers();
});

/**
 * Core sleeps between retries with a plain setTimeout, so fake timers can step
 * over the backoff instead of waiting for it.
 */
async function withFakeTimers<T>(run: Promise<T>): Promise<T> {
	let settled = false;
	const tracked = run.finally(() => {
		settled = true;
	});
	for (let step = 0; step < 12 && !settled; step++) {
		await Promise.resolve();
		await jest.advanceTimersByTimeAsync(5_000);
	}
	return tracked;
}

describe('retry behaviour', () => {
	it('retries a 429 through the plugin and returns the next response', async () => {
		jest.useFakeTimers();
		const { corsair, testDb } = await createClient({ key: API_KEY });
		try {
			respond({ type: 'rate_limit_error', message: 'Slow down' }, 429);
			respond({ object: 'list', data: [], nextPageAfter: null });

			const result = await withFakeTimers(
				corsair.scheduleonce.api.bookings.list({}),
			);

			expect(result.object).toBe('list');
			expect(fetchMock).toHaveBeenCalledTimes(2);
		} finally {
			testDb.cleanup();
		}
	});

	it('gives up after the three configured 429 retries', async () => {
		jest.useFakeTimers();
		const { corsair, testDb } = await createClient({ key: API_KEY });
		try {
			respond({ type: 'rate_limit_error', message: 'Slow' }, 429);
			respond({ type: 'rate_limit_error', message: 'Slow' }, 429);
			respond({ type: 'rate_limit_error', message: 'Slow' }, 429);
			respond({ type: 'rate_limit_error', message: 'Slow' }, 429);

			const error = await withFakeTimers(
				corsair.scheduleonce.api.bookings.list({}).catch(
					(caught: unknown) => caught, // unknown: a rejected request can carry any thrown value
				),
			);

			expect(error).toMatchObject({ status: 429 });
			// Core's request() retries a 429 three times: one attempt plus three
			// retries; RATE_LIMIT_ERROR adds none.
			expect(fetchMock).toHaveBeenCalledTimes(4);
		} finally {
			testDb.cleanup();
		}
	});

	it('pins the no-header 429 fallback delay at the first backoff step (1000ms)', async () => {
		jest.useFakeTimers();
		const { corsair, testDb } = await createClient({ key: API_KEY });
		try {
			// No Retry-After header: OnceHub documents none, so the first
			// exponential_backoff step, 1000ms, is the delay.
			respond({ type: 'rate_limit_error', message: 'Slow' }, 429);
			respond({ object: 'list', data: [], nextPageAfter: null });

			const pending = corsair.scheduleonce.api.bookings.list({});
			await Promise.resolve();
			await Promise.resolve();
			await jest.advanceTimersByTimeAsync(999);
			expect(fetchMock).toHaveBeenCalledTimes(1);

			// The retry fires at exactly 1000ms; the count is checked before
			// awaiting, so a later retry fails here instead of hanging.
			await jest.advanceTimersByTimeAsync(1);
			expect(fetchMock).toHaveBeenCalledTimes(2);
			const result = await pending;
			expect(result.object).toBe('list');
		} finally {
			testDb.cleanup();
		}
	});

	it('does not replay a canceled booking after a 5xx', async () => {
		const { corsair, testDb } = await createClient({ key: API_KEY });
		try {
			respond({ type: 'api_error', message: 'Something broke' }, 503);

			await expect(
				corsair.scheduleonce.api.bookings.cancel({ id: 'BKNG-J4FR05BKEWEX' }),
			).rejects.toMatchObject({ status: 503 });
			// The cancel may already have gone through, so API_ERROR allows no
			// replay for a non-GET.
			expect(fetchMock).toHaveBeenCalledTimes(1);
		} finally {
			testDb.cleanup();
		}
	});

	it('replays a read after a transport failure, bounded at two retries', async () => {
		jest.useFakeTimers();
		const { corsair, testDb } = await createClient({ key: API_KEY });
		try {
			fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));
			fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));
			fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));

			const error = await withFakeTimers(
				corsair.scheduleonce.api.bookings.list({}).catch(
					(caught: unknown) => caught, // unknown: a rejected request can carry any thrown value
				),
			);

			expect(error).toMatchObject({ name: 'ScheduleonceTransportError' });
			// TRANSPORT_ERROR sets maxRetries 2 for reads: three attempts total.
			expect(fetchMock).toHaveBeenCalledTimes(3);
		} finally {
			testDb.cleanup();
		}
	});
});
