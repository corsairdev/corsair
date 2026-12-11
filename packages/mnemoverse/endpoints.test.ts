import { AuthMissingError, logEventFromContext } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { Memory } from './endpoints';
import {
	ATOM_ID,
	batchWritten,
	dailyQuota,
	feedbackResult,
	invalidKey,
	lastRecentPage,
	OLD_ATOM_ID,
	readResult,
	recentPage,
	refusedDuplicate,
	stats,
	written,
} from './test-fixtures';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const mockLog = jest.mocked(logEventFromContext);
const API_KEY = 'test-key-for-unit-tests';
const BASE = 'https://core.mnemoverse.com/api/v1';

// never parameters: every endpoint is assignable to this because parameters
// are contravariant. Each endpoint returns its own output type.
type AnyEndpoint = (ctx: never, input: never) => Promise<unknown>;

// unknown: negative cases pass values no schema accepts.
function invoke(endpoint: AnyEndpoint, input: unknown, key = API_KEY) {
	// The fake context only carries what the endpoints read (ctx.key).
	return endpoint({ key } as never, input as never);
}

let fetchMock: jest.SpyInstance;

// unknown: response bodies are arbitrary JSON.
function respond(
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	fetchMock.mockResolvedValueOnce(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'Content-Type': 'application/json', ...headers },
		}),
	);
}

// unknown: a rejection can be any value until the test asserts on it.
function rejection(promise: Promise<unknown>): Promise<unknown> {
	return promise.catch((error: unknown) => error);
}

function lastRequest() {
	const [url, init] = fetchMock.mock.calls.at(-1) as [string, RequestInit];
	return {
		url: String(url),
		method: init.method,
		headers: new Headers(init.headers),
		// unknown: the request body is whatever the endpoint serialized.
		body: init.body ? (JSON.parse(String(init.body)) as unknown) : undefined,
	};
}

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch');
	mockLog.mockClear();
});

afterEach(() => {
	fetchMock.mockRestore();
});

describe('memory.write', () => {
	it('posts the memory with the key in X-Api-Key', async () => {
		respond(written);
		const result = await invoke(Memory.write, {
			content: 'Billing deploys go out on Tuesdays.',
			concepts: ['billing'],
			domain: 'project:billing',
			supersedes: [OLD_ATOM_ID],
		});

		const sent = lastRequest();
		expect(sent.url).toBe(`${BASE}/memory/write`);
		expect(sent.method).toBe('POST');
		expect(sent.headers.get('x-api-key')).toBe(API_KEY);
		expect(sent.headers.get('content-type')).toBe('application/json');
		expect(sent.body).toEqual({
			content: 'Billing deploys go out on Tuesdays.',
			concepts: ['billing'],
			domain: 'project:billing',
			supersedes: [OLD_ATOM_ID],
		});
		expect(result).toEqual(written);
	});

	it('returns a refused write as data, not as an error', async () => {
		respond(refusedDuplicate);
		const result = await invoke(Memory.write, { content: 'Same text again.' });
		expect(result).toMatchObject({
			stored: false,
			atom_id: null,
			reason: 'exact_duplicate',
			duplicate_of: OLD_ATOM_ID,
		});
	});

	it('logs counts and flags, never the memory text', async () => {
		respond(written);
		await invoke(Memory.write, { content: 'A private detail about Alice.' });
		expect(mockLog).toHaveBeenCalledWith(
			expect.anything(),
			'mnemoverse.memory.write',
			{ stored: true, superseded: 0 },
			'completed',
		);
		expect(JSON.stringify(mockLog.mock.calls)).not.toContain('Alice');
	});

	it('rejects input the API would refuse before sending anything', async () => {
		const cases: unknown[] = [
			{ content: '' },
			{ content: 'x', external_ref: 'secret:openai' },
			{ content: 'x', supersedes: ['not-a-uuid'] },
			{ content: 'x', contnet_typo: true },
		];
		for (const input of cases) {
			const error = await rejection(invoke(Memory.write, input));
			expect((error as Error).name).toBe('ZodError');
		}
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('counts the content limit in code points, as the API does', async () => {
		const emoji = '\u{1F600}';
		respond(written);
		await expect(
			invoke(Memory.write, { content: emoji.repeat(10_000) }),
		).resolves.toEqual(written);

		const error = await rejection(
			invoke(Memory.write, { content: emoji.repeat(10_001) }),
		);
		expect((error as Error).name).toBe('ZodError');
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('throws AuthMissingError without calling the API when there is no key', async () => {
		const error = await rejection(invoke(Memory.write, { content: 'x' }, ''));
		expect(error).toBeInstanceOf(AuthMissingError);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('lets core ApiError through with status and body, and no key in the message', async () => {
		respond(invalidKey, 401);
		const error = await rejection(invoke(Memory.write, { content: 'x' }));
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(401);
		expect((error as ApiError).body).toMatchObject({
			details: { reason: 'invalid_key' },
		});
		expect((error as ApiError).message).not.toContain(API_KEY);
	});
});

describe('memory.writeBatch', () => {
	it('sends items to the hyphenated route with the Idempotency-Key header', async () => {
		respond(batchWritten);
		const result = await invoke(Memory.writeBatch, {
			items: [
				{ content: 'The staging database is reset every Sunday.' },
				{ content: 'Invoices are issued in EUR.' },
			],
			idempotency_key: 'import-2026-12-10-001',
		});

		const sent = lastRequest();
		expect(sent.url).toBe(`${BASE}/memory/write-batch`);
		expect(sent.headers.get('idempotency-key')).toBe('import-2026-12-10-001');
		expect(sent.body).toEqual({
			items: [
				{ content: 'The staging database is reset every Sunday.' },
				{ content: 'Invoices are issued in EUR.' },
			],
		});
		expect(result).toMatchObject({ total_count: 2, stored_count: 1 });
	});

	it('sends no Idempotency-Key header when no key is given', async () => {
		respond(batchWritten);
		await invoke(Memory.writeBatch, { items: [{ content: 'One item.' }] });
		expect(lastRequest().headers.has('idempotency-key')).toBe(false);
	});

	it('refuses supersedes in a batch item and an empty batch', async () => {
		const withSupersedes = await rejection(
			invoke(Memory.writeBatch, {
				items: [{ content: 'x', supersedes: [OLD_ATOM_ID] }],
			}),
		);
		const empty = await rejection(invoke(Memory.writeBatch, { items: [] }));
		expect((withSupersedes as Error).name).toBe('ZodError');
		expect((empty as Error).name).toBe('ZodError');
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('memory.read', () => {
	it('posts the query and accepts items with and without optional keys', async () => {
		respond(readResult);
		const result = await invoke(Memory.read, {
			query: 'How do we deploy billing?',
			domain: 'project:billing',
			top_k: 5,
			order_by: 'recency',
		});

		const sent = lastRequest();
		expect(sent.url).toBe(`${BASE}/memory/read`);
		expect(sent.body).toEqual({
			query: 'How do we deploy billing?',
			domain: 'project:billing',
			top_k: 5,
			order_by: 'recency',
		});
		expect(result).toEqual(readResult);
	});

	it('accepts null where the API usually leaves a key out', async () => {
		const [bare] = readResult.items;
		respond({
			...readResult,
			items: [
				{
					...bare,
					provenance: null,
					created_at: null,
					occurred_at: null,
					superseded_by: null,
				},
			],
		});
		const result = await invoke(Memory.read, { query: 'x' });
		expect(result).toMatchObject({ items: [{ provenance: null }] });
	});

	it('rejects a top_k outside 1 to 500', async () => {
		const error = await rejection(
			invoke(Memory.read, { query: 'x', top_k: 501 }),
		);
		expect((error as Error).name).toBe('ZodError');
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('fails on a response that does not match the documented shape', async () => {
		respond({ items: [{ atom_id: ATOM_ID }] });
		const error = await rejection(invoke(Memory.read, { query: 'x' }));
		expect((error as Error).name).toBe('ZodError');
	});
});

describe('memory.recent', () => {
	it('passes the cursor back and returns the next one', async () => {
		respond(recentPage);
		const first = await invoke(Memory.recent, { limit: 1 });
		expect(first).toEqual(recentPage);

		respond(lastRecentPage);
		const last = await invoke(Memory.recent, {
			limit: 1,
			cursor: recentPage.next_cursor,
		});
		expect(lastRequest().body).toEqual({
			limit: 1,
			cursor: recentPage.next_cursor,
		});
		expect(last).toEqual({ items: [], next_cursor: null });
	});
});

describe('memory.feedback', () => {
	it('posts the rating', async () => {
		respond(feedbackResult);
		const result = await invoke(Memory.feedback, {
			atom_ids: [ATOM_ID],
			outcome: 1,
			query_concepts: ['billing', 'deploy'],
		});
		expect(lastRequest().url).toBe(`${BASE}/memory/feedback`);
		expect(lastRequest().body).toEqual({
			atom_ids: [ATOM_ID],
			outcome: 1,
			query_concepts: ['billing', 'deploy'],
		});
		expect(result).toEqual(feedbackResult);
	});

	it('rejects an outcome outside -1 to 1', async () => {
		const error = await rejection(
			invoke(Memory.feedback, { atom_ids: [ATOM_ID], outcome: 2 }),
		);
		expect((error as Error).name).toBe('ZodError');
	});
});

describe('memory.stats', () => {
	it('sends a GET with no body', async () => {
		respond(stats);
		const result = await invoke(Memory.stats, {});
		const sent = lastRequest();
		expect(sent.url).toBe(`${BASE}/memory/stats`);
		expect(sent.method).toBe('GET');
		expect(sent.body).toBeUndefined();
		expect(result).toEqual(stats);
	});
});

describe('rate limits', () => {
	it('reads a daily-quota wait from Retry-After, not from the per-minute reset header', async () => {
		const nowSeconds = Math.floor(Date.now() / 1000);
		respond(dailyQuota, 429, {
			'Retry-After': '36000',
			'X-RateLimit-Reset': String(nowSeconds + 30),
		});
		const error = await rejection(invoke(Memory.read, { query: 'x' }));
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).retryAfter).toBe(36_000_000);
		// One attempt: core's own 429 retries are off for this plugin.
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});
});
