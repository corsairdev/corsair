import { ApiError } from 'corsair/http';
import { isQuotaExceeded, makeThejobsapiRequest } from './client';
import { JOB_SALARIED, problem } from './fixtures';

// These run core's real `request()` against a stubbed `fetch`, so they show
// what goes on the wire and what comes back. Nothing leaves the machine.

const KEY = 'tja_test_offline_key';

const fetchMock = jest.fn<Promise<Response>, [string, RequestInit]>();

// `unknown` because each test sends its own provider body.
function reply(
	status: number,
	body: unknown,
	headers: Record<string, string> = {},
): void {
	fetchMock.mockResolvedValueOnce(
		new Response(JSON.stringify(body), {
			status,
			headers: {
				'content-type':
					status < 400 ? 'application/json' : 'application/problem+json',
				...headers,
			},
		}),
	);
}

// `unknown` because the answer of a call that succeeds is never looked at.
async function failure(call: Promise<unknown>): Promise<ApiError> {
	try {
		await call;
	} catch (error) {
		if (error instanceof ApiError) return error;
		throw error;
	}
	throw new Error('the call did not fail');
}

const realFetch = globalThis.fetch;

beforeEach(() => {
	fetchMock.mockReset();
	// `unknown` because the mock has only the call signature of fetch.
	globalThis.fetch = fetchMock as unknown as typeof fetch;
});

afterAll(() => {
	globalThis.fetch = realFetch;
});

describe('The Jobs API on the wire', () => {
	it('sends the key in the Authorization header and nowhere else', async () => {
		reply(200, { jobs: [JOB_SALARIED], next_cursor: '1834' });
		const body = await makeThejobsapiRequest('/v1/jobs', KEY, {
			country: 'CA',
			q: '"software engineer" OR developer',
			province: 'ON,QC',
			remote: false,
			limit: 20,
			cursor: undefined,
		});
		expect(body).toEqual({ jobs: [JOB_SALARIED], next_cursor: '1834' });

		expect(fetchMock).toHaveBeenCalledTimes(1);
		const [url, init] = fetchMock.mock.calls[0] ?? ['', {}];
		expect(init.method).toBe('GET');
		expect(init.body).toBeUndefined();
		const headers = new Headers(init.headers);
		expect(headers.get('authorization')).toBe(`Bearer ${KEY}`);
		expect(headers.get('accept')).toBe('application/json');
		expect(url).not.toContain(KEY);

		const parsed = new URL(url);
		expect(parsed.origin + parsed.pathname).toBe(
			'https://api.thejobsapi.com/v1/jobs',
		);
		expect(Object.fromEntries(parsed.searchParams)).toEqual({
			country: 'CA',
			q: '"software engineer" OR developer',
			province: 'ON,QC',
			remote: 'false',
			limit: '20',
		});
	});

	it('makes one request for a used-up allowance and reports it as such', async () => {
		reply(
			429,
			problem(429, 'Too Many Requests', 'Monthly job allowance used up.', {
				quota_exceeded: 'job',
			}),
		);
		const error = await failure(makeThejobsapiRequest('/v1/jobs', KEY));
		expect(fetchMock).toHaveBeenCalledTimes(1);
		expect(error.status).toBe(429);
		expect(isQuotaExceeded(error)).toBe(true);
		expect(error.message).toContain('Monthly job allowance used up.');
	});

	it('makes one request for a rate limit and keeps Retry-After for the handler', async () => {
		reply(429, problem(429, 'Too Many Requests', 'Slow down.'), {
			'retry-after': '7',
		});
		const error = await failure(makeThejobsapiRequest('/v1/jobs', KEY));
		expect(fetchMock).toHaveBeenCalledTimes(1);
		expect(isQuotaExceeded(error)).toBe(false);
		expect(error.retryAfter).toBe(7000);
	});

	it('keeps Retry-After on the 503 of a restarting service', async () => {
		reply(503, problem(503, 'Service Unavailable', 'Still computing.'), {
			'retry-after': '3',
		});
		const error = await failure(makeThejobsapiRequest('/v1/stats', KEY));
		expect(fetchMock).toHaveBeenCalledTimes(1);
		expect(error.status).toBe(503);
		expect(error.retryAfter).toBe(3000);
	});

	it('reports each documented error once, with the reason and without the key', async () => {
		for (const [status, title, detail] of [
			[400, 'Bad Request', 'Unknown region in "Austin, XX".'],
			[401, 'Unauthorized', 'The API key is missing, malformed or revoked.'],
			[402, 'Payment Required', 'The free trial ended and no plan is active.'],
			[403, 'Forbidden', 'This country is not in your plan.'],
			[404, 'Not Found', 'No such job.'],
			[502, 'Bad Gateway', 'The jobs service is temporarily unavailable.'],
			[504, 'Gateway Timeout', 'The query ran past its time limit.'],
		] as const) {
			fetchMock.mockClear();
			reply(status, problem(status, title, detail));
			const error = await failure(makeThejobsapiRequest('/v1/jobs', KEY));
			expect(fetchMock).toHaveBeenCalledTimes(1);
			expect(error.status).toBe(status);
			expect(error.message).toContain(detail);
			expect(error.message).not.toContain(KEY);
			expect(JSON.stringify(error.request)).not.toContain(KEY);
			expect(error.url).not.toContain(KEY);
		}
	});

	it('does not repeat a key the API echoes back in an error', async () => {
		reply(401, problem(401, 'Unauthorized', `Key ${KEY} is revoked.`));
		const error = await failure(makeThejobsapiRequest('/v1/jobs', KEY));
		expect(error.message).not.toContain(KEY);
	});

	it('fails on a network error without retrying', async () => {
		fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));
		await expect(makeThejobsapiRequest('/v1/jobs', KEY)).rejects.toThrow(
			'fetch failed',
		);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});
});
