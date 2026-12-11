import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { AxiomContext } from './index';
import { createAxiomOperation } from './index';

// Hand-written wire cases with literal URLs and bodies from Axiom's API docs
// (https://axiom.co/docs/restapi/introduction, /restapi/pagination, /restapi/endpoints/*).

const API_TOKEN = 'xaat-0f3c2b1a-9d8e-4f7a-b6c5-d4e3f2a1b0c9';
const ctx = (options: AxiomContext['options'] = {}, key = API_TOKEN) =>
	({ key, options, $getAccountId: async () => 'test-account' }) as AxiomContext;

afterEach(() => jest.restoreAllMocks());

function headersOf(fetch: jest.SpyInstance, call = 0) {
	return new Headers(fetch.mock.calls[call]?.[1]?.headers);
}

it('follows the APL cursor from status.minCursor to the next page', async () => {
	const page = (cursor: string, rows: number) => ({
		format: 'tabular',
		status: {
			elapsedTime: 1342,
			minCursor: cursor,
			maxCursor: '0d8q6stc5iwgs-073c3e2b14000000-00000a8f',
			rowsExamined: 2048,
			rowsMatched: rows,
		},
		tables: [
			{
				name: '0',
				sources: [{ name: 'http-logs' }],
				fields: [
					{ name: '_time', type: 'datetime' },
					{ name: 'status', type: 'integer' },
				],
				order: [{ field: '_time', desc: true }],
				groups: [],
				columns: [
					['2026-11-01T23:59:58Z', '2026-11-01T23:59:57Z'],
					[200, 502],
				],
			},
		],
		datasetNames: ['http-logs'],
	});
	const first = page('0d8q6stc5iwgs-073c3e2b14000000-000009a1', 2);
	const second = page('0d8q6stc5iwgs-073c3e2b14000000-00000801', 1);
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const run = createAxiomOperation('query.runApl');
	const query = {
		apl: "['http-logs'] | sort by _time desc | limit 2",
		startTime: '2026-11-01T00:00:00.000Z',
		endTime: '2026-11-01T23:59:59.999Z',
	};
	const result = await run(ctx(), query);
	const cursor = (result as typeof first).status.minCursor;
	await expect(run(ctx(), { ...query, cursor })).resolves.toEqual(second);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://us-east-1.aws.edge.axiom.co/v1/query/_apl?format=tabular',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(fetch.mock.calls[1]?.[1]?.body))).toEqual({
		apl: "['http-logs'] | sort by _time desc | limit 2",
		startTime: '2026-11-01T00:00:00.000Z',
		endTime: '2026-11-01T23:59:59.999Z',
		cursor: '0d8q6stc5iwgs-073c3e2b14000000-000009a1',
	});
});

it('keeps the documented 403 message and maps it to the auth handler', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ code: 403, message: 'Forbidden' }, { status: 403 }),
		);
	const outcome = await createAxiomOperation('monitors.list')(ctx(), {}).catch(
		(error: unknown) => error,
	);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.axiom.co/v2/monitors',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(outcome).toBeInstanceOf(ApiError);
	expect(outcome).toMatchObject({ status: 403 });
	expect((outcome as Error).message).toContain('Forbidden');
	expect((outcome as Error).message).not.toContain(API_TOKEN);
	expect(errorHandlers.AUTH_ERROR.match(outcome as Error)).toBe(true);
});

it('creates an annotation with the documented body', async () => {
	const created = {
		id: 'ann_123',
		datasets: ['http-logs'],
		time: '2024-03-18T08:39:28.382Z',
		type: 'deploy',
		title: 'Production deployment',
		description: 'Deploy new feature to the sales form',
		url: 'https://github.com/acme-corp/checkout/releases/tag/v2.4.0',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(created));
	await expect(
		createAxiomOperation('annotations.create')(ctx(), {
			time: '2024-03-18T08:39:28.382Z',
			type: 'deploy',
			datasets: ['http-logs'],
			title: 'Production deployment',
			description: 'Deploy new feature to the sales form',
			url: 'https://github.com/acme-corp/checkout/releases/tag/v2.4.0',
		}),
	).resolves.toEqual(created);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.axiom.co/v2/annotations',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		time: '2024-03-18T08:39:28.382Z',
		type: 'deploy',
		datasets: ['http-logs'],
		title: 'Production deployment',
		description: 'Deploy new feature to the sales form',
		url: 'https://github.com/acme-corp/checkout/releases/tag/v2.4.0',
	});
	expect(headersOf(fetch).get('content-type')).toBe('application/json');
});

it('deletes a dataset by name and returns the deletion job', async () => {
	const job = { jobId: 'job_01JDQ8Y6E3V9KX2M' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(job));
	await expect(
		createAxiomOperation('datasets.delete')(ctx(), { dataset_id: 'http-logs' }),
	).resolves.toEqual(job);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.axiom.co/v2/datasets/http-logs',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('sends an API token as Bearer without an org header', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json([]));
	await createAxiomOperation('datasets.list')(ctx(), {});
	expect(fetch).toHaveBeenCalledWith(
		'https://api.axiom.co/v2/datasets',
		expect.anything(),
	);
	expect(headersOf(fetch).get('authorization')).toBe(`Bearer ${API_TOKEN}`);
	expect(headersOf(fetch).has('x-axiom-org-id')).toBe(false);
});

it('sends X-Axiom-Org-Id with a personal access token and refuses a PAT without one', async () => {
	const pat = 'xapt-6b5a4f3e-2d1c-4b0a-9f8e-7d6c5b4a3f2e';
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json([]));
	await createAxiomOperation('orgs.list')(
		ctx({ orgId: 'corsair-plugin-test-a1b2' }, pat),
		{},
	);
	expect(headersOf(fetch).get('authorization')).toBe(`Bearer ${pat}`);
	expect(headersOf(fetch).get('x-axiom-org-id')).toBe(
		'corsair-plugin-test-a1b2',
	);
	await expect(
		createAxiomOperation('orgs.list')(ctx({}, pat), {}),
	).rejects.toThrow(/needs orgId/);
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('ingests events on the EU Central 1 edge deployment', async () => {
	const status = {
		ingested: 2,
		failed: 0,
		failures: [],
		processedBytes: 630,
		blocksCreated: 0,
		walLength: 2,
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(status));
	await expect(
		createAxiomOperation('datasets.ingest')(
			ctx({ edgeRegion: 'eu-central-1' }),
			{
				dataset_id: 'http-logs',
				events: [
					{
						_time: '2026-12-08T10:00:00Z',
						message: 'hello from Axiom',
						status: 200,
					},
					{
						_time: '2026-12-08T10:00:01Z',
						message: 'upstream timeout',
						status: 502,
					},
				],
			},
		),
	).resolves.toEqual(status);
	expect(fetch).toHaveBeenCalledWith(
		'https://eu-central-1.aws.edge.axiom.co/v1/ingest/http-logs',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual([
		{ _time: '2026-12-08T10:00:00Z', message: 'hello from Axiom', status: 200 },
		{ _time: '2026-12-08T10:00:01Z', message: 'upstream timeout', status: 502 },
	]);
});

it("uses a named tenant's stored region and org over the factory options", async () => {
	const status = {
		ingested: 1,
		failed: 0,
		failures: [],
		processedBytes: 120,
		blocksCreated: 0,
		walLength: 1,
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(status));
	const tenant = {
		key: API_TOKEN,
		// The factory options belong to the default tenant only.
		options: { edgeRegion: 'us-east-1', orgId: 'factory-org-1a2b' },
		tenantId: 'acme',
		keys: {
			get_edge_region: async () => 'eu-central-1',
			get_org_id: async () => 'acme-prod-9f8e',
		},
		$getAccountId: async () => 'acme-account',
	} as unknown as AxiomContext;
	await createAxiomOperation('datasets.ingest')(tenant, {
		dataset_id: 'http-logs',
		events: [{ _time: '2026-12-08T10:00:00Z', status: 200 }],
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://eu-central-1.aws.edge.axiom.co/v1/ingest/http-logs',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(headersOf(fetch).get('x-axiom-org-id')).toBe('acme-prod-9f8e');
});

it('rejects an edge region Axiom does not document', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		createAxiomOperation('query.runApl')(
			ctx({ edgeRegion: 'ap-south-1' as 'us-east-1' }),
			{ apl: "['http-logs'] | count" },
		),
	).rejects.toThrow(/edgeRegion/);
	expect(fetch).not.toHaveBeenCalled();
});

it('sends a core route to api.axiom.co even when the stored edge region is wrong', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json([]));
	await createAxiomOperation('datasets.list')(
		{
			...ctx(),
			keys: { get_edge_region: async () => 'ap-south-1' },
		} as AxiomContext,
		{},
	);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.axiom.co/v2/datasets',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('does not retry an exhausted query budget (documented 429 body)', async () => {
	const body = {
		code: 429,
		message: 'query limit exceeded: token-hourly',
		scope: 'token-hourly',
		unit: 'credits',
		limit: 100,
		used: 120,
		reset: '2026-11-01T12:00:00Z',
	};
	// Query limits answer in X-QueryLimit-* headers (https://axiom.co/docs/restapi/api-limits#query-limits).
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(body, {
			status: 429,
			headers: {
				'X-QueryLimit-Scope': 'token-hourly',
				'X-QueryLimit-Limit': '100',
				'X-QueryLimit-Remaining': '0',
				'X-QueryLimit-Retry-After': '1800',
			},
		}),
	);
	const outcome = await createAxiomOperation('query.runApl')(ctx(), {
		apl: "['http-logs'] | count",
	}).catch((error: unknown) => error);
	expect(fetch).toHaveBeenCalledTimes(1);
	expect(outcome).toBeInstanceOf(ApiError);
	expect(outcome).toMatchObject({
		status: 429,
		retryAfter: 1_800_000,
		rateLimitRemaining: 0,
		rateLimitLimit: 100,
	});
	expect((outcome as Error).message).toContain(
		'query limit exceeded: token-hourly',
	);
});

it('reads managed dashboards whose save version is a 19-digit integer (live 2026-12-08)', async () => {
	// Trimmed from a live GET /v2/dashboards on the test organization.
	const body = `[{"createdAt":"2026-12-08T15:37:04.031Z","createdBy":"","dashboard":{"charts":[],"layout":[],"name":"corsair-plugin-test","owner":"X-AXIOM-EVERYONE","refreshTime":60,"schemaVersion":2,"timeWindowEnd":"qr-now","timeWindowStart":"qr-now-1h","uid":"ef821f68-ad8b-4116-88fb-038a0b26e18a","version":1796744224031645674},"id":"P61MHa6zHFPJ0ACSy7","labelIds":[],"labelNames":[],"type":"managed","uid":"ef821f68-ad8b-4116-88fb-038a0b26e18a","updatedAt":"2026-12-08T15:37:04.031Z","updatedBy":"","version":1796744224031645674}]`;
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			new Response(body, { headers: { 'content-type': 'application/json' } }),
		);
	const result = await createAxiomOperation('dashboards.list')(ctx(), {});
	expect(result[0]?.uid).toBe('ef821f68-ad8b-4116-88fb-038a0b26e18a');
	// Exact: JSON.parse alone would read 1796744224031645700.
	expect(result[0]?.version).toBe('1796744224031645674');
	expect(result[0]?.dashboard).toMatchObject({
		version: '1796744224031645674',
		refreshTime: 60,
	});
});

it('sends a 19-digit dashboard version back with every digit', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			new Response(
				'{"status":"updated","dashboard":{"uid":"ef821f68-ad8b-4116-88fb-038a0b26e18a","id":"P61MHa6zHFPJ0ACSy7","type":"managed","labelIds":[],"dashboard":{"name":"corsair-plugin-test"},"version":1796744224031645675}}',
				{ headers: { 'content-type': 'application/json' } },
			),
		);
	const result = await createAxiomOperation('dashboards.update')(ctx(), {
		uid: 'ef821f68-ad8b-4116-88fb-038a0b26e18a',
		version: '1796744224031645674',
		dashboard: {
			name: 'corsair-plugin-test',
			owner: 'X-AXIOM-EVERYONE',
			charts: [],
			layout: [],
			refreshTime: 60,
			schemaVersion: 2,
			timeWindowStart: 'qr-now-1h',
			timeWindowEnd: 'qr-now',
		},
	});
	const sent = String(fetch.mock.calls[0]?.[1]?.body);
	expect(sent).toContain('"version":1796744224031645674');
	expect(sent).not.toContain('"version":"1796744224031645674"');
	expect(result.dashboard?.version).toBe('1796744224031645675');
});

it('parses the MPL answer Axiom sends as application/vnd.metrics.v2+json (live 2026-12-08)', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response('{"metadata":{},"series":[]}', {
			headers: { 'content-type': 'application/vnd.metrics.v2+json' },
		}),
	);
	await expect(
		createAxiomOperation('query.runMpl')(ctx(), {
			mpl: '`otel-metrics`:http_request_duration_seconds',
			startTime: 'now-1h',
			endTime: 'now',
		}),
	).resolves.toEqual({ metadata: {}, series: [] });
	expect(fetch).toHaveBeenCalledWith(
		'https://us-east-1.aws.edge.axiom.co/v1/query/_mpl',
		expect.objectContaining({ method: 'POST' }),
	);
});
