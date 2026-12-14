import { ApiError } from 'corsair/http';
import { LogBrewAPIError } from './client';
import { Issues, Logs, Projects, Releases, Traces } from './endpoints';
import { errorHandlers, mergeErrorHandlers } from './error-handlers';
import type { LogBrewContext } from './index';
import { logbrew } from './index';
import {
	errorBody,
	ISSUE,
	ISSUE_EVENTS,
	ISSUE_ID,
	ISSUE_PAGE,
	LOG_PAGE,
	OTHER_PROJECT_ID,
	PROJECT_ID,
	PROJECTS,
	RELEASE_CURSOR,
	RELEASE_PAGE,
	SPANS,
	TRACE_ID,
	TRACE_PAGE,
	TRACE_SUMMARY,
} from './test-fixtures';

const TOKEN = 'lbw_pat_test_token';

let fetchMock: jest.SpyInstance;
let upserts: { projects: jest.Mock; issues: jest.Mock };

function context({ database = true } = {}): LogBrewContext {
	upserts = {
		projects: jest.fn().mockResolvedValue({}),
		issues: jest.fn().mockResolvedValue({}),
	};
	// unknown: a real context also carries hooks and the key manager; the
	// endpoints read only `key`, `database`, `db` and `$getAccountId`.
	return {
		key: TOKEN,
		database: database ? {} : undefined,
		db: {
			projects: { upsertByEntityId: upserts.projects },
			issues: { upsertByEntityId: upserts.issues },
		},
		$getAccountId: async () => 'account-1',
	} as unknown as LogBrewContext;
}

// unknown: a mocked body is arbitrary JSON until the operation's schema parses it.
function respond(body: unknown, status = 200, headers = {}) {
	fetchMock.mockResolvedValueOnce(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'Content-Type': 'application/json', ...headers },
		}),
	);
}

// unknown: operations resolve to different types, and only the rejection is read.
/** Resolves to the rejection, so a test can assert on it. */
async function captureError(promise: Promise<unknown>): Promise<Error> {
	try {
		await promise;
	} catch (caught) {
		if (caught instanceof Error) return caught;
		throw new Error(`rejected with a non-Error value: ${String(caught)}`);
	}
	throw new Error('resolved; the test expects a rejection');
}

function sent(call = 0) {
	const [url, init] = fetchMock.mock.calls[call] as [string, RequestInit];
	const parsed = new URL(url);
	return {
		origin: parsed.origin,
		path: parsed.pathname,
		query: Object.fromEntries(parsed.searchParams),
		method: init.method,
		authorization: new Headers(init.headers).get('Authorization'),
	};
}

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch');
});

afterEach(() => {
	fetchMock.mockRestore();
});

describe('projects.list', () => {
	it('sends the token as a bearer and returns the projects', async () => {
		respond(PROJECTS);

		const result = await Projects.list(context(), {});

		expect(sent()).toEqual({
			origin: 'https://api.logbrew.co',
			path: '/api/projects',
			query: {},
			method: 'GET',
			authorization: `Bearer ${TOKEN}`,
		});
		expect(result[0]?.name).toBe('checkout-api');
	});

	it('saves each project', async () => {
		respond(PROJECTS);

		await Projects.list(context(), {});

		expect(upserts.projects).toHaveBeenCalledWith(
			PROJECT_ID,
			expect.objectContaining({ id: PROJECT_ID, name: 'checkout-api' }),
		);
	});

	it('skips saving without a database', async () => {
		const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
		respond(PROJECTS);
		await Projects.list(context({ database: false }), {});
		expect(upserts.projects).not.toHaveBeenCalled();

		respond(ISSUE_PAGE);
		await Issues.list(context({ database: false }), {});
		expect(upserts.issues).not.toHaveBeenCalled();

		expect(warn).not.toHaveBeenCalled();
		warn.mockRestore();
	});
});

describe('issues.list', () => {
	it('asks for cursor pages in response version 4 with every filter', async () => {
		respond(ISSUE_PAGE);

		await Issues.list(context(), {
			project_id: PROJECT_ID,
			status: 'unresolved',
			severity: 'error',
			priority: 'high',
			assignee: 'me',
			environment: 'production',
			since: '7d',
			limit: 50,
		});

		expect(sent().path).toBe('/api/telemetry/issues');
		expect(sent().query).toEqual({
			project_id: PROJECT_ID,
			status: 'unresolved',
			severity: 'error',
			priority: 'high',
			assignee: 'me',
			environment: 'production',
			since: '7d',
			limit: '50',
			pagination: 'cursor',
			response_version: '4',
		});
	});

	it('maps next_cursor back to cursor_time and cursor_id', async () => {
		respond(ISSUE_PAGE);
		respond({ issues: [], next_cursor: null });

		const first = await Issues.list(context(), { project_id: PROJECT_ID });
		const second = await Issues.list(context(), {
			project_id: PROJECT_ID,
			cursor: first.next_cursor,
		});

		expect(sent(1).query).toMatchObject({
			cursor_time: '2026-07-13T08:00:00Z',
			cursor_id: ISSUE_ID,
		});
		expect(second.next_cursor).toBeNull();
	});

	it('joins project_ids with commas', async () => {
		respond(ISSUE_PAGE);

		await Issues.list(context(), {
			project_ids: [PROJECT_ID, OTHER_PROJECT_ID],
		});

		expect(sent().query.project_ids).toBe(`${PROJECT_ID},${OTHER_PROJECT_ID}`);
	});

	it('rejects project_id with project_ids before any request', async () => {
		await expect(
			Issues.list(context(), {
				project_id: PROJECT_ID,
				project_ids: [PROJECT_ID, OTHER_PROJECT_ID],
			}),
		).rejects.toThrow('Send project_id or project_ids, not both');
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('rejects a page size above 500', async () => {
		await expect(Issues.list(context(), { limit: 501 })).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('returns a team assignee and saves the triage fields', async () => {
		respond(ISSUE_PAGE);

		const page = await Issues.list(context(), {});

		expect(page.issues[0]?.assignee).toEqual(ISSUE.assignee);
		expect(upserts.issues).toHaveBeenCalledWith(
			ISSUE_ID,
			expect.objectContaining({
				title: 'PaymentError',
				status: 'unresolved',
				priority: 'high',
				severity: 'error',
			}),
		);
	});

	it('rejects a status LogBrew does not document', async () => {
		respond({ issues: [{ ...ISSUE, status: 'muted' }], next_cursor: null });

		await expect(Issues.list(context(), {})).rejects.toThrow();
	});
});

describe('issues.get', () => {
	it('reads one issue by encoded ID in response version 4', async () => {
		respond(ISSUE);

		const issue = await Issues.get(context(), { issue_id: ISSUE_ID });

		expect(sent().path).toBe(`/api/telemetry/issues/${ISSUE_ID}`);
		expect(sent().query).toEqual({ response_version: '4' });
		expect(issue.priority_source).toBe('derived');
		expect(upserts.issues).toHaveBeenCalledTimes(1);
	});

	it('surfaces a 404 as core ApiError with its status', async () => {
		respond(errorBody('not_found', 'issue not found'), 404);

		const error = await captureError(
			Issues.get(context(), { issue_id: 'missing' }),
		);

		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(404);
	});
});

describe('issues.listEvents', () => {
	it('reads occurrences with cursor paging and no project filter', async () => {
		respond(ISSUE_EVENTS);

		const page = await Issues.listEvents(context(), {
			issue_id: ISSUE_ID,
			limit: 1,
		});

		expect(sent().path).toBe(`/api/telemetry/issues/${ISSUE_ID}/events`);
		expect(sent().query).toEqual({ pagination: 'cursor', limit: '1' });
		expect(page.events[0]?.diagnostics).toMatchObject({ schema_version: 1 });
	});

	it('rejects a page size above 100', async () => {
		await expect(
			Issues.listEvents(context(), { issue_id: ISSUE_ID, limit: 101 }),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('logs.list', () => {
	it('sends the log filters', async () => {
		respond(LOG_PAGE);

		const page = await Logs.list(context(), {
			project_id: PROJECT_ID,
			severity: 'warning',
			status: 'all',
			search: 'retry',
			trace_id: '4bf92f3577b34da6a3ce929d0e0e4736',
			since: '2026-06-01T00:00:00Z',
			until: '2026-06-02T00:00:00Z',
		});

		expect(sent().path).toBe('/api/logs');
		expect(sent().query).toEqual({
			project_id: PROJECT_ID,
			severity: 'warning',
			status: 'all',
			search: 'retry',
			trace_id: '4bf92f3577b34da6a3ce929d0e0e4736',
			since: '2026-06-01T00:00:00Z',
			until: '2026-06-02T00:00:00Z',
			pagination: 'cursor',
		});
		expect(page.logs[0]?.attributes).toEqual({ route: '/checkout' });
	});

	it('rejects a severity LogBrew does not define', async () => {
		await expect(
			Logs.list(context(), { severity: 'fatal' as 'error' }),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('traces.list', () => {
	it('sends trace filters and maps the trace cursor', async () => {
		respond(TRACE_PAGE);

		const page = await Traces.list(context(), {
			status: 'error',
			min_duration_ms: 500,
			cursor: { time: '2026-06-02T00:00:00Z', trace_id: 'abc' },
		});

		expect(sent().path).toBe('/api/telemetry/traces');
		expect(sent().query).toEqual({
			status: 'error',
			min_duration_ms: '500',
			pagination: 'cursor',
			cursor_time: '2026-06-02T00:00:00Z',
			cursor_trace_id: 'abc',
		});
		expect(page.naming_quality?.truncated).toBe(true);
	});
});

describe('traces.get', () => {
	it('lists the spans of one trace with its scope', async () => {
		respond(SPANS);

		const spans = await Traces.get(context(), {
			trace_id: TRACE_ID,
			project_id: PROJECT_ID,
			environment: 'production',
		});

		expect(sent().path).toBe(`/api/telemetry/traces/${TRACE_ID}`);
		expect(sent().query).toEqual({
			project_id: PROJECT_ID,
			environment: 'production',
		});
		expect(spans.map((span) => span.parent_span_id)).toEqual([
			null,
			'b37ac82563149fed',
		]);
	});

	it('returns an empty list when no span matches', async () => {
		respond([]);

		await expect(
			Traces.get(context(), { trace_id: TRACE_ID }),
		).resolves.toEqual([]);
	});
});

describe('traces.getSummary', () => {
	it('reads the summary', async () => {
		respond(TRACE_SUMMARY);

		const summary = await Traces.getSummary(context(), { trace_id: TRACE_ID });

		expect(sent().path).toBe(`/api/telemetry/traces/${TRACE_ID}/summary`);
		expect(summary.slowest_path).toHaveLength(2);
		expect(summary.root_span?.name).toBe('POST /checkout');
	});

	it('encodes a trace ID that holds a slash', async () => {
		respond(TRACE_SUMMARY);

		await Traces.getSummary(context(), { trace_id: 'a/b' });

		expect(sent().path).toBe('/api/telemetry/traces/a%2Fb/summary');
	});
});

describe('releases.list', () => {
	it('maps every release cursor field', async () => {
		respond(RELEASE_PAGE);

		const page = await Releases.list(context(), {
			project_id: PROJECT_ID,
			cursor: RELEASE_CURSOR,
		});

		expect(sent().path).toBe('/api/telemetry/releases');
		expect(sent().query).toEqual({
			project_id: PROJECT_ID,
			pagination: 'cursor',
			cursor_time: RELEASE_CURSOR.time,
			cursor_project_id: PROJECT_ID,
			cursor_release: 'api@1.2.3',
			cursor_environment: 'production',
			cursor_service_name: 'checkout-api',
		});
		expect(page.releases[0]?.trace_health.error_rate_basis_points).toBe(714);
	});
});

describe('errors', () => {
	it('keeps the status and the LogBrew reason of a 403', async () => {
		respond(errorBody('forbidden', 'Insufficient permissions'), 403);

		const error = await captureError(Logs.list(context(), {}));

		expect(error).toBeInstanceOf(ApiError);
		expect(error.message).toContain('Forbidden');
		expect(error.message).not.toContain(TOKEN);
	});

	it('wraps a network failure in LogBrewAPIError', async () => {
		fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));

		await expect(Projects.list(context(), {})).rejects.toBeInstanceOf(
			LogBrewAPIError,
		);
	});

	function handlerFor(error: Error) {
		const entry = Object.entries(errorHandlers).find(([, handler]) =>
			handler.match(error),
		);
		return entry?.[0];
	}

	function apiError(status: number) {
		return new ApiError(
			{ method: 'GET', url: '/api/logs' },
			{
				url: 'https://api.logbrew.co/api/logs',
				ok: false,
				status,
				statusText: '',
				body: errorBody('code', 'reason'),
			},
			'reason',
		);
	}

	it.each([
		[429, 'RATE_LIMIT_ERROR'],
		[401, 'AUTH_ERROR'],
		[403, 'AUTH_ERROR'],
		[422, 'VALIDATION_ERROR'],
		[404, 'NOT_FOUND_ERROR'],
		[503, 'SERVER_ERROR'],
	])('routes HTTP %i to %s', (status, name) => {
		expect(handlerFor(apiError(status))).toBe(name);
	});

	it('does not retry a 429 that core already retried', async () => {
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('retries a server error, which is safe because every operation reads', async () => {
		await expect(errorHandlers.SERVER_ERROR.handler()).resolves.toMatchObject({
			maxRetries: 2,
		});
		expect(handlerFor(new LogBrewAPIError('fetch failed'))).toBe(
			'SERVER_ERROR',
		);
	});

	it('puts caller handlers first and keeps DEFAULT last', () => {
		const custom = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const merged = mergeErrorHandlers({ NOT_FOUND_ERROR: custom });
		const names = Object.keys(merged);

		expect(names[0]).toBe('NOT_FOUND_ERROR');
		expect(merged.NOT_FOUND_ERROR).toBe(custom);
		expect(names.at(-1)).toBe('DEFAULT');
	});
});

describe('plugin', () => {
	it('registers every operation as a read', () => {
		const plugin = logbrew({ key: TOKEN });
		const meta = plugin.endpointMeta ?? {};

		expect(plugin.id).toBe('logbrew');
		expect(Object.keys(meta).sort()).toEqual([
			'issues.get',
			'issues.list',
			'issues.listEvents',
			'logs.list',
			'projects.list',
			'releases.list',
			'traces.get',
			'traces.getSummary',
			'traces.list',
		]);
		for (const entry of Object.values(meta)) {
			expect(entry?.riskLevel).toBe('read');
		}
	});
});
