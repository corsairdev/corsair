// Hand-written wire tests: literal URLs, headers and JSON-RPC bodies, with
// answers from the examples in Serpstat's API reference
// (api-docs.serpstat.com, 2026-12-08). No live account: the API needs a paid
// plan.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	makeSerpstatRequest,
	serpstatTiming,
	withoutRequestData,
} from './client';
import { serpstatOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { serpstat } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const KEY = '3f9c1a7e5b2d4c8e9a6f0b1d2e3c4a5b';
const api = createCorsair({ plugins: [serpstat({ key: KEY })] }).serpstat.api;
const URL_V4 = 'https://api.serpstat.com/v4/';

afterEach(() => jest.restoreAllMocks());

type Seen = {
	url: string;
	method?: string;
	headers: Headers;
	// `unknown` because each request's JSON body is checked field by field.
	body: unknown;
};

/** Answers each request with the next body (the last one repeats). */
// `unknown` because each case answers its own JSON body.
function respond(...answers: unknown[]): Seen[] {
	const seen: Seen[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		seen.push({
			url: String(input),
			method: init?.method,
			headers: new Headers(init?.headers),
			body: JSON.parse(String(init?.body)),
		});
		const answer = answers[Math.min(seen.length, answers.length) - 1];
		return new Response(JSON.stringify(answer), {
			status: 200,
			headers: { 'Content-Type': 'application/json' },
		});
	});
	return seen;
}

/** The one request a test made. */
function only(seen: Seen[]): Seen {
	expect(seen).toHaveLength(1);
	const [call] = seen;
	if (!call) throw new Error('no request was sent');
	return call;
}

/** The error a call rejected with. */
async function rejection(promise: Promise<unknown>): Promise<ApiError> {
	try {
		await promise;
	} catch (error) {
		expect(error).toBeInstanceOf(ApiError);
		return error as ApiError;
	}
	throw new Error('expected the call to fail');
}

// `unknown` because the nested API is indexed by operation id here.
function endpointFor(id: string): (input: unknown) => Promise<unknown> {
	// `unknown` because each level of the nested API is a different object type.
	let current: unknown = api;
	for (const part of id.split('.')) {
		current = (current as Record<string, unknown>)[part];
	}
	return current as (input: unknown) => Promise<unknown>;
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

describe('every operation', () => {
	it.each(serpstatOperations.map((o) => [o.id, o] as const))(
		'%s posts its JSON-RPC method and params to /v4/ and returns the result',
		async (id, operation) => {
			const args = docs.apiExamples[id]?.args ?? {};
			const seen = respond({ id: '1', result: {} });
			await expect(endpointFor(id)(args)).resolves.toEqual({});
			const call = only(seen);
			expect(call.url).toBe(URL_V4);
			expect(call.method).toBe('POST');
			expect(call.headers.get('token')).toBe(KEY);
			expect(call.headers.get('content-type')).toBe('application/json');
			expect(call.body).toEqual({
				id: '1',
				method: operation.rpcMethod,
				params: args,
			});
		},
	);
});

describe('requests', () => {
	it("sends the docs' getDomainsInfo call and returns its result", async () => {
		const result = {
			data: [
				{
					domain: 'nike.com',
					keywords: 2910594,
					traff: 163283954,
					prev_date: '2025-01-17',
					aio_keywords: 7348,
				},
			],
			summary_info: { page: 1, left_lines: 973402 },
		};
		const seen = respond({ id: '1', result });
		await expect(
			api.domains.getInfo({ domains: ['nike.com', 'adidas.com'], se: 'g_us' }),
		).resolves.toEqual(result);
		expect(only(seen).body).toEqual({
			id: '1',
			method: 'SerpstatDomainProcedure.getDomainsInfo',
			params: { domains: ['nike.com', 'adidas.com'], se: 'g_us' },
		});
	});

	it('sends params: {} for a method without params', async () => {
		const result = {
			data: { max_lines: 100000, used_lines: 5, left_lines: 99995 },
			summary_info: { left_lines: 99995 },
		};
		const seen = respond({ id: '1', result });
		await expect(api.credits.getStats({})).resolves.toEqual(result);
		expect(only(seen).body).toEqual({
			id: '1',
			method: 'SerpstatLimitsProcedure.getStats',
			params: {},
		});
	});

	it('refuses an unknown or a missing field with no call', async () => {
		const seen = respond({ id: '1', result: {} });
		await expect(
			api.domains.getInfo({
				domains: ['nike.com'],
				se: 'g_us',
				sizee: 5,
			} as never),
		).rejects.toThrow(/Invalid input for serpstat domains\.getInfo/);
		await expect(
			api.keywords.getInfo({ keywords: ['iphone'] } as never),
		).rejects.toThrow(/Invalid input/);
		expect(seen).toHaveLength(0);
	});

	it('queues a volume check with the documented body (destructive: it spends bought credits)', async () => {
		const result = {
			taskId: 'aa28e2a5-a81c-43c9-b441-50d82e8e182e',
			accepted: 2,
			duplicates_cleaned: 0,
			blocked: [],
		};
		const seen = respond({ id: '1', result });
		await expect(
			api.volumeChecker.addTask({
				keywords: ['iphone', 'iphone 13'],
				typeId: 1,
				seId: 1,
				regionId: 2840,
			}),
		).resolves.toEqual(result);
		expect(only(seen).body).toEqual({
			id: '1',
			method: 'SerpstatTaskProcedure.addKeywordListFreq',
			params: {
				keywords: ['iphone', 'iphone 13'],
				typeId: 1,
				seId: 1,
				regionId: 2840,
			},
		});
	});
});

describe('exports', () => {
	it('returns the CSV body the export methods document (text/plain) as it came', async () => {
		const csv = 'keyword;position;url\nnike shoes;1;https://www.nike.com/\n';
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(csv, {
				status: 200,
				headers: { 'Content-Type': 'text/plain' },
			}),
		);
		await expect(
			api.domains.exportPositions({ domain: 'nike.com', se: 'g_us' }),
		).resolves.toBe(csv);
	});
});

describe('errors in a 200 answer', () => {
	it('raises an error object as an ApiError with its status and message, without the key or params', async () => {
		respond({ id: '1', error: { code: 403, message: 'Invalid token' } });
		const error = await rejection(
			api.domains.getInfo({ domains: ['nike.com'], se: 'g_us' }),
		);
		expect(error.status).toBe(403);
		expect(error.message).toBe('Serpstat 403: Invalid token');
		expect(error.url).toBe(URL_V4);
		expect(error.request.headers).toBeUndefined();
		// The method stays for the error handlers; the params go.
		expect(error.request.body).toEqual({
			method: 'SerpstatDomainProcedure.getDomainsInfo',
			params: '[REDACTED]',
		});
		expect(JSON.stringify(error)).not.toContain(KEY);
		expect(JSON.stringify(error.request)).not.toContain('nike.com');
	});

	it('maps codes that are not HTTP statuses by the documented reason, then the code', async () => {
		const cases: [unknown, number][] = [
			[{ code: 32012, message: 'Credits exceeded' }, 402],
			[{ code: 32001, message: 'Not enough credits' }, 403],
			[{ code: 32004, message: 'Empty result' }, 404],
			[{ code: 32017, message: 'Data not found', data: null }, 404],
			[{ code: 32018, message: 'Wrong search engine provided' }, 400],
			[{ code: -32601, message: 'Method not found' }, 404],
			[{ code: -32603, message: 'Internal error' }, 500],
		];
		for (const [rpcError, status] of cases) {
			jest.restoreAllMocks();
			respond({ id: '1', error: rpcError });
			// The client directly: through the endpoint, core would retry a 5xx read.
			const error = await rejection(
				makeSerpstatRequest(
					{ key: KEY },
					{ rpcMethod: 'SerpstatLimitsProcedure.getStats', params: {} },
				),
			);
			expect([rpcError, error.status]).toEqual([rpcError, status]);
		}
	});

	it('scrubs the values sent from the error message', async () => {
		respond({
			id: '1',
			error: {
				code: -32205,
				message:
					'Specified domains (bigsite-one.com, bigsite-two.com) are too large',
			},
		});
		const error = await rejection(
			api.domains.listUniqueKeywords({
				se: 'g_us',
				domains: ['bigsite-one.com'],
				minusDomain: 'bigsite-two.com',
			}),
		);
		expect(error.status).toBe(400);
		expect(error.message).toBe(
			'Serpstat 400: Specified domains ([REDACTED], [REDACTED]) are too large',
		);
	});

	it('retries a rate-limited answer after 1 s, then returns the result', async () => {
		const sleep = jest.spyOn(serpstatTiming, 'sleep').mockResolvedValue();
		const result = { data: [] };
		const seen = respond(
			{ id: '1', error: { code: 429, message: 'Query frequency exceeded' } },
			{ id: '1', result },
		);
		await expect(
			api.keywords.getInfo({ keywords: ['iphone'], se: 'g_us' }),
		).resolves.toEqual(result);
		expect(seen).toHaveLength(2);
		expect(sleep.mock.calls).toEqual([[1000]]);
	});

	it('gives up after three retries (1, 2 and 4 s) with a 429 the handlers do not retry again', async () => {
		const sleep = jest.spyOn(serpstatTiming, 'sleep').mockResolvedValue();
		const seen = respond({
			id: '1',
			error: { code: 429, message: 'Query frequency exceeded' },
		});
		const error = await rejection(
			api.keywords.getInfo({ keywords: ['iphone'], se: 'g_us' }),
		);
		expect(seen).toHaveLength(4);
		expect(sleep.mock.calls).toEqual([[1000], [2000], [4000]]);
		expect(error.status).toBe(429);
		expect(error.message).toBe('Serpstat 429: Query frequency exceeded');
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('retries a 5xx for a read but not for the $0.03-a-domain classification task', async () => {
		respond({
			id: '1',
			error: { code: 500, message: 'Undefined server error' },
		});
		// The client directly: through the endpoint, core would already retry the read.
		const read = await rejection(
			makeSerpstatRequest(
				{ key: KEY },
				{ rpcMethod: 'SerpstatLimitsProcedure.getStats', params: {} },
			),
		);
		expect(read.status).toBe(500);
		await expect(errorHandlers.SERVER_ERROR.handler(read)).resolves.toEqual({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff',
		});
		const spend = await rejection(
			api.classification.addTask({ domains: ['serpstat.com'] }),
		);
		expect(spend.status).toBe(500);
		await expect(errorHandlers.SERVER_ERROR.handler(spend)).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('refuses a JSON answer with neither result nor error', async () => {
		respond({ id: '1' });
		await expect(api.credits.getStats({})).rejects.toThrow(
			/answered without a valid JSON body/,
		);
	});

	it('refuses a bare JSON null, number or boolean (no envelope) instead of returning it', async () => {
		// The CSV export's empty output schema would accept any of these as a result.
		for (const answer of [null, 0, false]) {
			respond(answer);
			await expect(
				api.domains.exportPositions({ domain: 'serpstat.com', se: 'g_us' }),
			).rejects.toThrow(/answered without a valid JSON body/);
			jest.restoreAllMocks();
		}
	});

	it('scrubs the key both as configured and as the header sends it (trimmed)', () => {
		const padded = ` ${KEY}\t`;
		const error = withoutRequestData(
			new ApiError(
				{ method: 'POST', url: '/' },
				{
					url: URL_V4,
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: `Token ${KEY} is invalid` },
				},
				'Unauthorized',
			),
			padded,
		);
		expect(error.message).toBe('Serpstat 401: Token [REDACTED] is invalid');
		expect(JSON.stringify(error.body)).not.toContain(KEY);
	});
});

describe('complexFilter items', () => {
	const base = { query: 'serpstat.com', searchType: 'domain' };

	it('takes a comparison and a quick filter, each in its own item', async () => {
		const seen = respond({ id: '1', result: { data: [] } });
		const complexFilter = [
			[
				{ field: 'nofollow', compareType: 'gte', value: [1] },
				{ additional_filters: 'no_subdomains' },
			],
		];
		await endpointFor('backlinks.listAnchors')({ ...base, complexFilter });
		expect(only(seen).body).toMatchObject({ params: { complexFilter } });
	});

	it('refuses an item that mixes or half-fills the two shapes, with no call', async () => {
		const seen = respond({ id: '1', result: { data: [] } });
		for (const item of [
			// A comparison without its value.
			{ field: 'nofollow', compareType: 'gte' },
			// A quick filter with a comparison field riding along.
			{ additional_filters: 'no_subdomains', field: 'total' },
			// An unknown quick filter.
			{ additional_filters: 'only_main_page' },
			// The undocumented camelCase field name.
			{ field: 'noFollow', compareType: 'gte', value: [1] },
		]) {
			await expect(
				endpointFor('backlinks.listAnchors')({
					...base,
					complexFilter: [[item]],
				}),
			).rejects.toThrow();
		}
		expect(seen).toHaveLength(0);
	});
});
