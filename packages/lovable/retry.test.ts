import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { LovableAPIError } from './client';
import { lovable } from './index';
import { errorBody, projectId, workspacePage } from './test-fixtures';

const KEY = 'lov_retry_key_0123456789';

async function createClient(
	options: Parameters<typeof lovable>[0] = { key: KEY },
) {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'lovable', 'default');
	const corsair = createCorsair({
		plugins: [lovable(options)],
		database: testDb.db,
		kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
	});
	return { corsair, testDb };
}

function respond(
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	fetchMock.mockResolvedValueOnce(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json', ...headers },
		}),
	);
}

let fetchMock: jest.SpyInstance;

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch');
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.useRealTimers();
	jest.restoreAllMocks();
});

describe('Lovable retries through createCorsair', () => {
	it('fails before fetch when no key is configured', async () => {
		const { corsair, testDb } = await createClient({});
		try {
			await corsair.lovable.keys.issue_new_dek();
			await expect(corsair.lovable.api.workspaces.list({})).rejects.toThrow(
				/auth-missing/,
			);
			expect(fetchMock).not.toHaveBeenCalled();
		} finally {
			testDb.cleanup();
		}
	});

	it('uses the stored API key', async () => {
		const { corsair, testDb } = await createClient({});
		try {
			await corsair.lovable.keys.issue_new_dek();
			await corsair.lovable.keys.set_api_key('lov_stored_key_0123456789');
			respond(workspacePage);
			const result = await corsair.lovable.api.workspaces.list({});
			expect(result.data).toHaveLength(1);
			const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
			expect(new Headers(init.headers).get('lovable-api-key')).toBe(
				'lov_stored_key_0123456789',
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('retries a 429 from Retry-After and ignores a far rate-limit reset', async () => {
		jest.useFakeTimers();
		const { corsair, testDb } = await createClient();
		try {
			respond(errorBody(429, 'rate_limited'), 429, {
				'retry-after': '1',
				'x-ratelimit-reset': '1796914219',
			});
			respond(workspacePage);
			const promise = corsair.lovable.api.workspaces.list({});
			await jest.advanceTimersByTimeAsync(1_500);
			await expect(promise).resolves.toMatchObject({
				pagination: { has_more: false },
			});
			expect(fetchMock).toHaveBeenCalledTimes(2);
		} finally {
			testDb.cleanup();
		}
	});

	it('stops after three 429 retries', async () => {
		const { corsair, testDb } = await createClient();
		try {
			for (let i = 0; i < 4; i++) {
				respond(errorBody(429, 'rate_limited'), 429, { 'retry-after': '0' });
			}
			const error = await corsair.lovable.api.workspaces
				.list({})
				.catch((caught: unknown) => caught);
			expect(error).toBeInstanceOf(LovableAPIError);
			expect(error).toMatchObject({ status: 429, code: 'rate_limited' });
			expect(fetchMock).toHaveBeenCalledTimes(4);
		} finally {
			testDb.cleanup();
		}
	});

	it('retries a GET 503 and does not retry a publish 503', async () => {
		jest.useFakeTimers();
		const { corsair, testDb } = await createClient();
		try {
			respond(errorBody(503, 'request_timeout'), 503);
			respond(errorBody(503, 'request_timeout'), 503);
			respond(workspacePage);
			const read = corsair.lovable.api.workspaces.list({});
			await jest.advanceTimersByTimeAsync(10_000);
			await expect(read).resolves.toBeDefined();
			expect(fetchMock).toHaveBeenCalledTimes(3);

			respond(errorBody(503, 'request_timeout'), 503);
			const write = corsair.lovable.api.deployments
				.publish({ project_id: projectId })
				.catch((caught: unknown) => caught);
			await jest.advanceTimersByTimeAsync(10_000);
			const error = await write;
			expect(error).toBeInstanceOf(LovableAPIError);
			expect(error).toMatchObject({ status: 503, method: 'POST' });
			expect(fetchMock).toHaveBeenCalledTimes(4);
		} finally {
			testDb.cleanup();
		}
	});

	it('does not retry 401 or 402', async () => {
		const { corsair, testDb } = await createClient();
		try {
			respond(errorBody(401, 'unauthorized'), 401);
			const auth = await corsair.lovable.api.identity
				.get({})
				.catch((caught: unknown) => caught);
			expect(auth).toMatchObject({ status: 401, isAuthError: true });

			respond(
				errorBody(402, 'payment_required', {
					props: { required_plan: 'business' },
				}),
				402,
			);
			const plan = await corsair.lovable.api.workspaces
				.list({})
				.catch((caught: unknown) => caught);
			expect(plan).toMatchObject({
				status: 402,
				isPlanError: true,
				isAuthError: false,
			});
			expect(fetchMock).toHaveBeenCalledTimes(2);
		} finally {
			testDb.cleanup();
		}
	});
});
