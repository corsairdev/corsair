import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { IpinfoAPIError } from './client';
import { ipinfo } from './index';
import {
	batchResponse,
	errorPlanForbidden,
	errorPlanUnauthorized,
	errorQuotaExceeded,
	errorUnknownTokenStandard,
	liteResponse,
	standardIpv4Response,
} from './test-fixtures';

async function createClient(options: Parameters<typeof ipinfo>[0] = {}) {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'ipinfo', 'default');
	const corsair = createCorsair({
		plugins: [ipinfo(options)],
		database: testDb.db,
		kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
	});
	return { corsair, testDb };
}

let fetchMock: jest.SpyInstance;

function respond(
	// unknown: each test answers with its own fixture shape or plain text.
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	fetchMock.mockResolvedValueOnce(
		new Response(typeof body === 'string' ? body : JSON.stringify(body), {
			status,
			headers: {
				'Content-Type':
					typeof body === 'string' ? 'text/plain' : 'application/json',
				...headers,
			},
		}),
	);
}

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch');
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.useRealTimers();
	jest.restoreAllMocks();
});

describe('IPinfo plugin end-to-end through createCorsair', () => {
	it('fails fast with AuthMissingError when no key is configured', async () => {
		const { corsair, testDb } = await createClient({});
		try {
			await corsair.ipinfo.keys.issue_new_dek();
			await expect(
				corsair.ipinfo.api.ip.lookup({ ip: '8.8.8.8' }),
			).rejects.toThrow(/auth-missing/);
			expect(fetchMock).not.toHaveBeenCalled();
		} finally {
			testDb.cleanup();
		}
	});

	it('resolves the stored API key without inline key option', async () => {
		const { corsair, testDb } = await createClient({});
		try {
			await corsair.ipinfo.keys.issue_new_dek();
			await corsair.ipinfo.keys.set_api_key('stored-ipinfo-token');
			respond(liteResponse);

			const result = await corsair.ipinfo.api.ip.lookupLite({ ip: '8.8.8.8' });

			expect(result.asn).toBe('AS15169');
			const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
			expect(url).toBe('https://api.ipinfo.io/lite/8.8.8.8');
			expect(new Headers(init.headers).get('authorization')).toBe(
				'Bearer stored-ipinfo-token',
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('retries transient 429 with Retry-After and succeeds', async () => {
		const { corsair, testDb } = await createClient({ key: 'ipinfo-key' });
		try {
			respond({ title: 'Too Many Requests', message: 'Slow down' }, 429, {
				'Retry-After': '1',
			});
			respond(standardIpv4Response);

			const result = await corsair.ipinfo.api.ip.lookup({ ip: '8.8.8.8' });

			expect(result.ip).toBe('8.8.8.8');
			expect(fetchMock).toHaveBeenCalledTimes(2);
		} finally {
			testDb.cleanup();
		}
	});

	it('exhausts retries on persistent transient 429 using exponential backoff', async () => {
		jest.useFakeTimers();
		const { corsair, testDb } = await createClient({ key: 'ipinfo-key' });
		try {
			for (let i = 0; i < 4; i++) {
				respond({ title: 'Too Many Requests', message: 'Slow down' }, 429);
			}

			const promise = corsair.ipinfo.api.ip
				.lookup({ ip: '8.8.8.8' })
				// unknown: a rejection can be any value until the test checks it.
				.catch((e: unknown) => e);

			await jest.advanceTimersByTimeAsync(10_000);
			const error = await promise;

			expect(error).toBeInstanceOf(IpinfoAPIError);
			expect(error).toMatchObject({ status: 429, isRateLimit: true });
			expect(fetchMock).toHaveBeenCalledTimes(4);
		} finally {
			testDb.cleanup();
		}
	});

	it('does not retry exhausted monthly quota 429', async () => {
		const { corsair, testDb } = await createClient({ key: 'ipinfo-key' });
		try {
			respond(errorQuotaExceeded, 429);

			const error = await corsair.ipinfo.api.ip
				.lookup({ ip: '8.8.8.8' })
				// unknown: a rejection can be any value until the test checks it.
				.catch((e: unknown) => e);

			expect(error).toBeInstanceOf(IpinfoAPIError);
			expect(error).toMatchObject({ status: 429, isQuotaExceeded: true });
			expect(fetchMock).toHaveBeenCalledTimes(1);
		} finally {
			testDb.cleanup();
		}
	});

	it('does not retry 403 Unknown token or 403/401 plan restrictions', async () => {
		const { corsair, testDb } = await createClient({ key: 'ipinfo-bad-key' });
		try {
			respond(errorUnknownTokenStandard, 403);
			const authErr = await corsair.ipinfo.api.ip
				.lookup({ ip: '8.8.8.8' })
				// unknown: a rejection can be any value until the test checks it.
				.catch((e: unknown) => e);
			expect(authErr).toBeInstanceOf(IpinfoAPIError);
			expect(authErr).toMatchObject({ status: 403, isAuthError: true });
			expect(fetchMock).toHaveBeenCalledTimes(1);

			respond(errorPlanForbidden, 403);
			const planErr403 = await corsair.ipinfo.api.ip
				.lookupCore({ ip: '8.8.8.8' })
				// unknown: a rejection can be any value until the test checks it.
				.catch((e: unknown) => e);
			expect(planErr403).toBeInstanceOf(IpinfoAPIError);
			expect(planErr403).toMatchObject({ status: 403, isPlanError: true });
			expect(fetchMock).toHaveBeenCalledTimes(2);

			respond(errorPlanUnauthorized, 401);
			const planErr401 = await corsair.ipinfo.api.asn
				.get({ asn: 'AS15169' })
				// unknown: a rejection can be any value until the test checks it.
				.catch((e: unknown) => e);
			expect(planErr401).toBeInstanceOf(IpinfoAPIError);
			expect(planErr401).toMatchObject({
				status: 401,
				isPlanError: true,
				isAuthError: false,
			});
			expect(fetchMock).toHaveBeenCalledTimes(3);
		} finally {
			testDb.cleanup();
		}
	});

	it('retries 503 on read-only GET and POST /batch calls', async () => {
		jest.useFakeTimers();
		const { corsair, testDb } = await createClient({ key: 'ipinfo-key' });
		try {
			respond('Service Unavailable', 503);
			respond(batchResponse);

			const promise = corsair.ipinfo.api.ip.batch({
				queries: ['8.8.8.8', 'lite/8.8.4.4/country'],
			});

			await jest.advanceTimersByTimeAsync(2_000);
			const result = await promise;

			expect(result.count).toBe(2);
			expect(fetchMock).toHaveBeenCalledTimes(2);
		} finally {
			testDb.cleanup();
		}
	});

	it('lets caller errorHandlers preempt built-in handlers', async () => {
		const { corsair, testDb } = await createClient({
			key: 'ipinfo-key',
			errorHandlers: {
				RETRY_503_ONCE: {
					match: (error) =>
						error instanceof IpinfoAPIError && error.status === 503,
					handler: async () => ({ maxRetries: 0 }),
				},
			},
		});
		try {
			respond('Service Unavailable', 503);

			const error = await corsair.ipinfo.api.ip
				.lookup({ ip: '8.8.8.8' })
				// unknown: a rejection can be any value until the test checks it.
				.catch((e: unknown) => e);

			expect(error).toBeInstanceOf(IpinfoAPIError);
			expect(error).toMatchObject({ status: 503 });
			expect(fetchMock).toHaveBeenCalledTimes(1);
		} finally {
			testDb.cleanup();
		}
	});
});
