import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { FraudLabsProAPIError } from './client';
import { fraudlabspro } from './index';
import {
	captureError,
	errorEnvelope,
	ORDER_RESULT_RESPONSE,
	respondJson,
	TEST_API_KEY,
} from './test-fixtures';

const ORDER_ID = ORDER_RESULT_RESPONSE.fraudlabspro_id;

async function createClient() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'fraudlabspro', 'default');
	const corsair = createCorsair({
		plugins: [fraudlabspro()],
		database: testDb.db,
		kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
	});
	await corsair.fraudlabspro.keys.issue_new_dek();
	await corsair.fraudlabspro.keys.set_api_key(TEST_API_KEY);
	return { corsair, testDb };
}

let fetchMock: jest.SpyInstance;

function slowDown(headers: Record<string, string> = {}) {
	respondJson(fetchMock, { message: 'slow down' }, 429, headers);
}

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch').mockImplementation(() => {
		throw new Error('unmocked fetch in a unit test');
	});
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.restoreAllMocks();
	jest.useRealTimers();
});

describe('stored api key', () => {
	it('sends the account key on orders.getResult', async () => {
		const { corsair, testDb } = await createClient();
		try {
			respondJson(fetchMock, ORDER_RESULT_RESPONSE);

			const result = await corsair.fraudlabspro.api.orders.getResult({
				id: ORDER_ID,
			});

			expect(result.fraudlabspro_id).toBe(ORDER_ID);
			const [rawUrl] = fetchMock.mock.calls[0] as [string, RequestInit];
			const url = new URL(rawUrl);
			expect(url.origin + url.pathname).toBe(
				'https://api.fraudlabspro.com/v2/order/result',
			);
			expect(url.searchParams.get('key')).toBe(TEST_API_KEY);
			expect(url.searchParams.get('format')).toBe('json');
			expect(url.searchParams.get('id')).toBe(ORDER_ID);
		} finally {
			testDb.cleanup();
		}
	});
});

describe('429 retries', () => {
	it('retries a 429 and returns the next result', async () => {
		jest.useFakeTimers();
		const { corsair, testDb } = await createClient();
		try {
			slowDown();
			respondJson(fetchMock, ORDER_RESULT_RESPONSE);

			const pending = corsair.fraudlabspro.api.orders.getResult({
				id: ORDER_ID,
			});
			await Promise.resolve();
			await Promise.resolve();
			await jest.advanceTimersByTimeAsync(1_000);
			const result = await pending;

			expect(result.fraudlabspro_id).toBe(ORDER_ID);
			expect(fetchMock).toHaveBeenCalledTimes(2);
		} finally {
			testDb.cleanup();
		}
	});

	it('honours a Retry-After of 3 seconds', async () => {
		jest.useFakeTimers();
		const { corsair, testDb } = await createClient();
		try {
			slowDown({ 'Retry-After': '3' });
			respondJson(fetchMock, ORDER_RESULT_RESPONSE);

			const pending = corsair.fraudlabspro.api.orders.getResult({
				id: ORDER_ID,
			});
			await Promise.resolve();
			await Promise.resolve();
			await jest.advanceTimersByTimeAsync(2_000);
			expect(fetchMock).toHaveBeenCalledTimes(1);

			await jest.advanceTimersByTimeAsync(1_500);
			await pending;
			expect(fetchMock).toHaveBeenCalledTimes(2);
		} finally {
			testDb.cleanup();
		}
	});

	it('waits about 1000ms when Retry-After is absent', async () => {
		jest.useFakeTimers();
		const { corsair, testDb } = await createClient();
		try {
			slowDown();
			respondJson(fetchMock, ORDER_RESULT_RESPONSE);

			const pending = corsair.fraudlabspro.api.orders.getResult({
				id: ORDER_ID,
			});
			await Promise.resolve();
			await Promise.resolve();
			await jest.advanceTimersByTimeAsync(900);
			expect(fetchMock).toHaveBeenCalledTimes(1);

			await jest.advanceTimersByTimeAsync(200);
			await pending;
			expect(fetchMock).toHaveBeenCalledTimes(2);
		} finally {
			testDb.cleanup();
		}
	});

	it('gives up after 3 retries', async () => {
		jest.useFakeTimers();
		const { corsair, testDb } = await createClient();
		try {
			slowDown();
			slowDown();
			slowDown();
			slowDown();

			const pending = captureError(
				corsair.fraudlabspro.api.orders.getResult({ id: ORDER_ID }),
			);
			for (let step = 0; step < 4; step += 1) {
				await Promise.resolve();
				await jest.advanceTimersByTimeAsync(4_000);
			}
			const error = await pending;

			expect(error).toBeInstanceOf(FraudLabsProAPIError);
			if (!(error instanceof FraudLabsProAPIError)) {
				throw new Error('expected FraudLabsProAPIError');
			}
			expect(error.status).toBe(429);
			expect(fetchMock).toHaveBeenCalledTimes(4);
		} finally {
			testDb.cleanup();
		}
	});
});

describe('replay-safe reads', () => {
	it('replays orders.getResult after a 500', async () => {
		jest.useFakeTimers();
		const { corsair, testDb } = await createClient();
		try {
			respondJson(fetchMock, { message: 'down' }, 500);
			respondJson(fetchMock, ORDER_RESULT_RESPONSE);

			const pending = corsair.fraudlabspro.api.orders.getResult({
				id: ORDER_ID,
			});
			await Promise.resolve();
			await Promise.resolve();
			await jest.advanceTimersByTimeAsync(1_000);
			const result = await pending;

			expect(result.fraudlabspro_id).toBe(ORDER_ID);
			expect(fetchMock).toHaveBeenCalledTimes(2);
		} finally {
			testDb.cleanup();
		}
	});

	it('replays orders.getResult after a transport failure', async () => {
		jest.useFakeTimers();
		const { corsair, testDb } = await createClient();
		try {
			fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));
			respondJson(fetchMock, ORDER_RESULT_RESPONSE);

			const pending = corsair.fraudlabspro.api.orders.getResult({
				id: ORDER_ID,
			});
			await Promise.resolve();
			await Promise.resolve();
			await jest.advanceTimersByTimeAsync(1_000);
			const result = await pending;

			expect(result.fraudlabspro_id).toBe(ORDER_ID);
			expect(fetchMock).toHaveBeenCalledTimes(2);
		} finally {
			testDb.cleanup();
		}
	});
});

describe('non-replayable posts', () => {
	it('does not replay orders.screen after a 500', async () => {
		const { corsair, testDb } = await createClient();
		try {
			respondJson(fetchMock, { message: 'down' }, 500);

			await expect(
				corsair.fraudlabspro.api.orders.screen({ ip: '203.0.113.10' }),
			).rejects.toMatchObject({ status: 500 });
			expect(fetchMock).toHaveBeenCalledTimes(1);
		} finally {
			testDb.cleanup();
		}
	});

	it('does not replay orders.screen after a transport failure', async () => {
		const { corsair, testDb } = await createClient();
		try {
			fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));

			await expect(
				corsair.fraudlabspro.api.orders.screen({ ip: '203.0.113.10' }),
			).rejects.toThrow('fetch failed');
			expect(fetchMock).toHaveBeenCalledTimes(1);
		} finally {
			testDb.cleanup();
		}
	});

	it('does not replay verification.send after a 500', async () => {
		const { corsair, testDb } = await createClient();
		try {
			respondJson(fetchMock, { message: 'down' }, 500);

			await expect(
				corsair.fraudlabspro.api.verification.send({
					tel: '+11',
					mesg: 'Code <otp>',
				}),
			).rejects.toMatchObject({ status: 500 });
			expect(fetchMock).toHaveBeenCalledTimes(1);
		} finally {
			testDb.cleanup();
		}
	});

	it('does not replay verification.send after a transport failure', async () => {
		const { corsair, testDb } = await createClient();
		try {
			fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));

			await expect(
				corsair.fraudlabspro.api.verification.send({
					tel: '+11',
					mesg: 'Code <otp>',
				}),
			).rejects.toThrow('fetch failed');
			expect(fetchMock).toHaveBeenCalledTimes(1);
		} finally {
			testDb.cleanup();
		}
	});
});

describe('terminal provider errors', () => {
	it('does not retry HTTP 400 invalid api key', async () => {
		const { corsair, testDb } = await createClient();
		try {
			respondJson(fetchMock, errorEnvelope(10001, 'INVALID API KEY'), 400);

			await expect(
				corsair.fraudlabspro.api.orders.getResult({ id: ORDER_ID }),
			).rejects.toMatchObject({ status: 400, errorCode: 10001 });
			expect(fetchMock).toHaveBeenCalledTimes(1);
		} finally {
			testDb.cleanup();
		}
	});

	it('does not retry HTTP 400 insufficient credit', async () => {
		const { corsair, testDb } = await createClient();
		try {
			respondJson(fetchMock, errorEnvelope(10007, 'INSUFFICIENT CREDIT'), 400);

			await expect(
				corsair.fraudlabspro.api.orders.getResult({ id: ORDER_ID }),
			).rejects.toMatchObject({ status: 400, errorCode: 10007 });
			expect(fetchMock).toHaveBeenCalledTimes(1);
		} finally {
			testDb.cleanup();
		}
	});
});
