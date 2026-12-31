import { AuthMissingError, logEventFromContext } from 'corsair/core';
import { ApiError, request } from 'corsair/http';
import { get as getJob, search } from './endpoints/jobs';
import { get as getStats } from './endpoints/stats';
import {
	JOB_DETAIL,
	JOB_HOURLY,
	JOB_SALARIED,
	JOB_SPARSE,
	problem,
	STATS_CA,
} from './fixtures';
import type { ThejobsapiContext } from './index';

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return {
		...actual,
		logEventFromContext: jest.fn().mockResolvedValue(undefined),
	};
});

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return {
		...actual,
		request: jest.fn(),
	};
});

const mockRequest = jest.mocked(request);
const mockLog = jest.mocked(logEventFromContext);

const KEY = 'tja_test_offline_key';

const upsert = jest.fn().mockResolvedValue(undefined);

// The endpoints read `key` and `db.jobs` only; the cast stands in for the
// context core builds, as the other plugins' offline suites do. `unknown`
// because a test may replace any part of it.
function ctx(overrides: Record<string, unknown> = {}): ThejobsapiContext {
	return {
		key: KEY,
		db: { jobs: { upsertByEntityId: upsert } },
		...overrides,
	} as unknown as ThejobsapiContext;
}

// `unknown` because each test sends its own provider body.
function respond(body: unknown): void {
	// The mocked transport resolves with whatever JSON the test names.
	mockRequest.mockResolvedValueOnce(body as never);
}

// `unknown` because an error body is whatever the API sent.
function apiError(
	status: number,
	body: unknown,
	retryAfter?: number,
): ApiError {
	return new ApiError(
		{ method: 'GET', url: '/v1/jobs' },
		{
			url: 'https://api.thejobsapi.com/v1/jobs',
			ok: false,
			status,
			statusText: 'error',
			body,
		},
		`HTTP ${status}`,
		retryAfter === undefined ? undefined : { retryAfter },
	);
}

function sent() {
	const [config, options] = mockRequest.mock.calls.at(-1) ?? [];
	return { config, options };
}

beforeEach(() => {
	jest.clearAllMocks();
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('jobs.search', () => {
	it.each(['14d', '90d'] as const)(
		'forwards the %s search window',
		async (window) => {
			respond({ jobs: [], next_cursor: null });
			await search(ctx(), { window });
			expect(sent().options?.query).toMatchObject({ window });
		},
	);

	it('asks for 20 jobs in the default country when nothing is set', async () => {
		respond({ jobs: [], next_cursor: null });
		await expect(search(ctx(), {})).resolves.toEqual({
			jobs: [],
			next_cursor: null,
		});
		const { config, options } = sent();
		expect(config?.BASE).toBe('https://api.thejobsapi.com');
		expect(config?.TOKEN).toBe(KEY);
		expect(options).toMatchObject({ method: 'GET', url: '/v1/jobs' });
		expect(options?.query).toEqual({ limit: 20 });
		expect(mockRequest).toHaveBeenCalledTimes(1);
	});

	it('sends every filter, joining lists with commas', async () => {
		respond({ jobs: [], next_cursor: null });
		await search(ctx(), {
			country: 'CA',
			q: '"software engineer" OR developer -senior',
			title: 'engineer*',
			province: ['ON', 'QC'],
			city: 'Toronto, ON',
			source: ['workday', 'greenhouse'],
			employment_type: ['FULL_TIME', 'CONTRACTOR'],
			remote: false,
			has_salary: true,
			window: '7d',
			description: 'text',
			limit: 1000,
			cursor: '1834',
		});
		expect(sent().options?.query).toEqual({
			country: 'CA',
			q: '"software engineer" OR developer -senior',
			title: 'engineer*',
			province: 'ON,QC',
			city: 'Toronto, ON',
			source: 'workday,greenhouse',
			employment_type: 'FULL_TIME,CONTRACTOR',
			// `false` is a filter of its own and must not be dropped.
			remote: false,
			has_salary: true,
			window: '7d',
			description: 'text',
			limit: 1000,
			cursor: '1834',
		});
	});

	it('keeps the key out of the query, the path and the event', async () => {
		respond({ jobs: [JOB_SALARIED], next_cursor: null });
		await search(ctx(), { q: 'nurse' });
		const { options } = sent();
		expect(JSON.stringify(options)).not.toContain(KEY);
		// The event payload is the third argument; the first is the context itself.
		expect(JSON.stringify(mockLog.mock.calls[0]?.[2])).not.toContain(KEY);
	});

	it('returns a page and its cursor, and saves each job once by id', async () => {
		respond({
			jobs: [JOB_SALARIED, JOB_HOURLY, JOB_SALARIED],
			next_cursor: '1836',
		});
		const result = await search(ctx(), { country: 'CA', limit: 3 });
		expect(result.next_cursor).toBe('1836');
		// The API's page is returned as it came, repeats included.
		expect(result.jobs.map((job) => job.id)).toEqual([1834, 1835, 1834]);
		// A repeated job lands on the same row.
		expect(upsert.mock.calls.map(([id]) => id)).toEqual([
			'1834',
			'1835',
			'1834',
		]);
		expect(new Set(upsert.mock.calls.map(([id]) => id)).size).toBe(2);
	});

	it('returns an empty page with its cursor so paging can go on', async () => {
		respond({ jobs: [], next_cursor: '2200' });
		const result = await search(ctx(), { q: 'rare' });
		expect(result).toEqual({ jobs: [], next_cursor: '2200' });
		expect(mockLog).toHaveBeenCalledWith(
			expect.anything(),
			'thejobsapi.jobs.search',
			{ country: null, returned: 0, has_more: true },
			'completed',
		);
	});

	it('returns the employer-stated salary untouched, whatever the period and currency', async () => {
		respond({ jobs: [JOB_HOURLY, JOB_SPARSE], next_cursor: null });
		const { jobs } = await search(ctx(), { country: 'GB' });
		expect(jobs[0]?.salary).toEqual({
			min: 13.5,
			max: 15,
			currency: 'GBP',
			period: 'HOUR',
			source: 'employer',
		});
		// No salary stated stays null: nothing is estimated.
		expect(jobs[1]?.salary).toBeNull();
	});

	it('keeps a sparse posting and fields the API adds later', async () => {
		respond({
			jobs: [{ ...JOB_SPARSE, organization_id: 77, brand_new_field: 'x' }],
			next_cursor: null,
			request_id: 'r1',
		});
		const result = await search(ctx(), {});
		expect(result.jobs[0]).toMatchObject({
			id: 1836,
			title: 'Warehouse Associate',
			organization_id: 77,
			brand_new_field: 'x',
		});
		expect(result).toMatchObject({ request_id: 'r1' });
	});

	it('fails, instead of inventing a result, when the body is not a page of jobs', async () => {
		for (const body of [
			null,
			'<html>gateway</html>',
			{},
			{ jobs: 'none', next_cursor: null },
			{ jobs: [], next_cursor: 12 },
			{ jobs: [{ title: 'no id' }], next_cursor: null },
			{ jobs: [null], next_cursor: null },
		]) {
			respond(body);
			await expect(search(ctx(), {})).rejects.toThrow();
		}
		expect(upsert).not.toHaveBeenCalled();
		expect(mockLog).not.toHaveBeenCalled();
	});

	it('still returns the page when saving fails or there is no database', async () => {
		upsert.mockRejectedValueOnce(new Error('db down'));
		respond({ jobs: [JOB_SALARIED, JOB_HOURLY], next_cursor: null });
		const withFailure = await search(ctx(), {});
		expect(withFailure.jobs).toHaveLength(2);
		expect(upsert).toHaveBeenCalledTimes(2);

		respond({ jobs: [JOB_SALARIED], next_cursor: null });
		const withoutDb = await search(ctx({ db: undefined }), {});
		expect(withoutDb.jobs).toHaveLength(1);
	});

	it('keeps search terms and places out of the event', async () => {
		respond({ jobs: [], next_cursor: null });
		await search(ctx(), {
			q: 'private search',
			city: 'Perth, WA',
			country: 'AU',
		});
		const logged = JSON.stringify(mockLog.mock.calls[0]?.[2]);
		expect(logged).not.toContain('private search');
		expect(logged).not.toContain('Perth');
		expect(mockLog.mock.calls[0]?.[2]).toEqual({
			country: 'AU',
			returned: 0,
			has_more: false,
		});
	});

	it('refuses a country the API does not cover before sending anything', async () => {
		for (const country of ['FR', 'us', 'Canada', '']) {
			await expect(
				// The cast sends a value the input type forbids.
				search(ctx(), { country } as never),
			).rejects.toThrow();
		}
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('refuses bad input before sending anything', async () => {
		for (const input of [
			{ limit: 0 },
			{ limit: 1001 },
			{ limit: 2.5 },
			{ window: '2d' },
			{ description: 'markdown' },
			{ employment_type: ['FREELANCE'] },
			{ state: [] },
			{ state: ['NY,TX'] },
			{ source: ['a,b'] },
			{ q: '' },
			{ q: 'x'.repeat(501) },
			{ cursor: '' },
			{ pages: 3 },
		]) {
			// The cast sends values the input type forbids.
			await expect(search(ctx(), input as never)).rejects.toThrow();
		}
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('raises AuthMissingError with no key, without sending anything', async () => {
		for (const key of [undefined, '', '  ']) {
			await expect(search(ctx({ key }), {})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
		}
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('passes the API error through unchanged, once, for every documented status', async () => {
		for (const [status, extra, retryAfter] of [
			[400, {}, undefined],
			[401, {}, undefined],
			[
				402,
				{ billing_url: 'https://thejobsapi.com/dashboard/billing' },
				undefined,
			],
			[
				403,
				{ billing_url: 'https://thejobsapi.com/dashboard/billing' },
				undefined,
			],
			[429, {}, 2000],
			[429, { quota_exceeded: 'job' }, undefined],
			[502, {}, undefined],
			[503, {}, 3000],
			[504, {}, undefined],
		] as const) {
			mockRequest.mockClear();
			const error = apiError(
				status,
				problem(status, 'x', 'y', extra),
				retryAfter,
			);
			mockRequest.mockRejectedValueOnce(error);
			// The same object: `status` and `retryAfter` are what the handlers read.
			await expect(search(ctx(), {})).rejects.toBe(error);
			// The endpoint does not loop by itself; the retry belongs to the handlers.
			expect(mockRequest).toHaveBeenCalledTimes(1);
		}
		expect(mockLog).not.toHaveBeenCalled();
		expect(upsert).not.toHaveBeenCalled();
	});

	it('passes a timeout or a network failure through', async () => {
		const timeout = new DOMException('The operation timed out', 'TimeoutError');
		mockRequest.mockRejectedValueOnce(timeout);
		await expect(search(ctx(), {})).rejects.toBe(timeout);
		const network = new TypeError('fetch failed');
		mockRequest.mockRejectedValueOnce(network);
		await expect(search(ctx(), {})).rejects.toBe(network);
	});

	it('pages until the cursor is null when the caller passes it back, within a bound', async () => {
		respond({ jobs: [JOB_SALARIED], next_cursor: 'a' });
		respond({ jobs: [], next_cursor: 'b' });
		respond({ jobs: [JOB_HOURLY], next_cursor: null });
		const ids: number[] = [];
		let cursor: string | undefined;
		let requests = 0;
		const MAX_REQUESTS = 5;
		do {
			const page = await search(ctx(), { country: 'CA', limit: 1, cursor });
			requests += 1;
			ids.push(...page.jobs.map((job) => job.id));
			cursor = page.next_cursor ?? undefined;
		} while (cursor && requests < MAX_REQUESTS);
		expect(ids).toEqual([1834, 1835]);
		expect(requests).toBe(3);
		expect(mockRequest.mock.calls.map(([, o]) => o.query?.cursor)).toEqual([
			undefined,
			'a',
			'b',
		]);
	});
});

describe('jobs.get', () => {
	it('gets one job by id with its text and saves it without the text', async () => {
		respond(JOB_DETAIL);
		const job = await getJob(ctx(), { id: 1834 });
		const { options } = sent();
		expect(options).toMatchObject({ method: 'GET', url: '/v1/jobs/1834' });
		expect(options?.query).toEqual({});
		expect(job.description_text).toContain('Northwind Harbour');
		expect(job.source_fields).toMatchObject({ version: 1 });
		expect(upsert).toHaveBeenCalledTimes(1);
		expect(upsert.mock.calls[0]?.[0]).toBe('1834');
		expect(upsert.mock.calls[0]?.[1]).not.toHaveProperty('description_html');
		expect(upsert.mock.calls[0]?.[1]).not.toHaveProperty('source_fields');
		expect(mockLog).toHaveBeenCalledWith(
			expect.anything(),
			'thejobsapi.jobs.get',
			{ id: 1834 },
			'completed',
		);
	});

	it('returns an expired job and one whose text is unavailable', async () => {
		respond({
			...JOB_SALARIED,
			status: 'expired',
			expired_at: '2026-11-30T00:00:00.000Z',
			source_fields: null,
			text_status: 'temporarily_unavailable',
		});
		const job = await getJob(ctx(), { id: 1834 });
		expect(job.status).toBe('expired');
		expect(job.source_fields).toBeNull();
		expect(job.text_status).toBe('temporarily_unavailable');
	});

	it('refuses an id that is not a positive whole number before sending anything', async () => {
		for (const id of [0, -1, 1.5, '1834', '../stats', undefined]) {
			// The cast sends values the input type forbids.
			await expect(getJob(ctx(), { id } as never)).rejects.toThrow();
		}
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('passes a 404 through unchanged', async () => {
		const error = apiError(404, problem(404, 'Not Found', 'No such job.'));
		mockRequest.mockRejectedValueOnce(error);
		await expect(getJob(ctx(), { id: 9 })).rejects.toBe(error);
		expect(upsert).not.toHaveBeenCalled();
	});

	it('fails when the body is not a job', async () => {
		for (const body of [null, [], { title: 'no id' }]) {
			respond(body);
			await expect(getJob(ctx(), { id: 1 })).rejects.toThrow();
		}
	});
});

describe('stats.get', () => {
	it('counts jobs for one country and saves nothing', async () => {
		respond(STATS_CA);
		const stats = await getStats(ctx(), { country: 'CA' });
		const { options } = sent();
		expect(options).toMatchObject({ method: 'GET', url: '/v1/stats' });
		expect(options?.query).toEqual({ country: 'CA' });
		expect(stats.by_province?.[0]).toEqual({
			province: 'ON',
			active_jobs: 88100,
		});
		expect(stats.boards?.[0]?.failing).toBe(12);
		expect(upsert).not.toHaveBeenCalled();
	});

	it('refuses an unsupported country and needs a key', async () => {
		await expect(
			// The cast sends a value the input type forbids.
			getStats(ctx(), { country: 'JP' } as never),
		).rejects.toThrow();
		await expect(getStats(ctx({ key: '' }), {})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('passes the 503 of a restarting service through with its Retry-After', async () => {
		const error = apiError(
			503,
			problem(503, 'Service Unavailable', 'Soon.'),
			5000,
		);
		mockRequest.mockRejectedValueOnce(error);
		await expect(getStats(ctx(), {})).rejects.toBe(error);
		expect(error.retryAfter).toBe(5000);
	});
});
