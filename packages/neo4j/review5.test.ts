import { ApiError } from 'corsair/http';
import { clearNeo4jTokens } from './auth';
import { neo4jRetryWaitMs } from './client';
import { neo4jEndpointMeta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import type { Neo4jContext } from './index';
import { createNeo4jOperation } from './index';

// Review 5 (12-10): spend levels, the agent invocation and import answers read
// with fetch, the IP filter body, Aura's own error bodies, retries and the
// error scrub. Literal URLs and bodies; Neo4j's words where it gives them.

const TOKEN = 'aura-token-direct-61b0';
const QUERY = JSON.stringify({
	api: 'query',
	url: 'https://3f1c9a2b.databases.neo4j.io',
	username: 'neo4j',
	password: 'graph-pass-5e8a',
});
const ORG = 'c4ea09e5-44b2-418e-9aae-0c98c37d1f38';
const PROJECT = '9aa289f6-1ccf-57c8-bc90-a0c3cecc82ac';
const AGENT = 'f47ac10b-58cc-4372-a567-0e02b2c3d479';
const BASE = `https://api.neo4j.io/v2beta1/organizations/${ORG}/projects/${PROJECT}`;

const ctx = (key: string) =>
	({
		key,
		options: {},
		$getAccountId: async () => 'test-account',
	}) as unknown as Neo4jContext;

function answer(
	status: number,
	body?: unknown,
	headers: Record<string, string> = {},
) {
	return new Response(
		body === undefined
			? null
			: typeof body === 'string'
				? body
				: JSON.stringify(body),
		{
			status,
			headers:
				body === undefined || typeof body === 'string'
					? headers
					: { 'content-type': 'application/json', ...headers },
		},
	);
}

const urlOf = (call: unknown[] | undefined) => String(call?.[0]);
const initOf = (call: unknown[] | undefined) =>
	call?.[1] as RequestInit | undefined;
const bodyOf = (call: unknown[] | undefined) =>
	JSON.parse(String(initOf(call)?.body));

afterEach(() => {
	jest.restoreAllMocks();
	clearNeo4jTokens();
});

const meta = (id: string) =>
	neo4jEndpointMeta[id as keyof typeof neo4jEndpointMeta];

describe('spend and resize levels (R8, X46, Y88)', () => {
	it.each([
		'graphAnalytics.sessions.create',
		'projects.graphAnalytics.sessions.createOrGet',
		'instances.update',
		'projects.instances.update',
		'projects.virtualGraphs.update',
		'projects.restore',
		'projects.instances.resume',
		'instances.create',
	])('%s needs approval', (id) => {
		expect(meta(id).riskLevel).toBe('destructive');
	});

	it('says what a Graph Analytics session costs', () => {
		const text = meta('graphAnalytics.sessions.create').description;
		expect(text).toContain('per session minute');
		expect(text).toContain('10-minute minimum');
		expect(meta('instances.update').description).not.toContain(
			'secondary count',
		);
	});
});

describe('projects.agents.invoke', () => {
	const input = {
		organization_id: ORG,
		project_id: PROJECT,
		agent_id: AGENT,
		input: [{ role: 'user', content: 'Which suppliers ship to Berlin?' }],
	};

	it('returns the X-Agent-Invocation-Id header with the answer, waiting past a minute', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				answer(
					200,
					{ output: [{ role: 'assistant', content: 'Acme Metals.' }] },
					{ 'x-agent-invocation-id': 'inv_7f3e9a2b' },
				),
			);
		const timeout = jest.spyOn(AbortSignal, 'timeout');
		const result = await createNeo4jOperation('projects.agents.invoke')(
			ctx(TOKEN),
			input,
		);
		expect(result).toMatchObject({ invocationId: 'inv_7f3e9a2b' });
		expect(urlOf(fetch.mock.calls[0])).toBe(`${BASE}/agents/${AGENT}/invoke`);
		expect(initOf(fetch.mock.calls[0])?.method).toBe('POST');
		expect(bodyOf(fetch.mock.calls[0])).toEqual({ input: input.input });
		// Neo4j allows 3 minutes; the plugin waits longer than that.
		expect(timeout).toHaveBeenCalledWith(200_000);
	});

	it('takes no stream flag (an event stream cannot come back as one answer)', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			createNeo4jOperation('projects.agents.invoke')(ctx(TOKEN), {
				...input,
				stream: true,
			} as never),
		).rejects.toThrow('Invalid input');
		expect(fetch).not.toHaveBeenCalled();
	});

	it("does not retry a 429: it is the organization's spent token quota", async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				answer(
					429,
					{ error: 'Token quota for the organization has been exceeded' },
					{ 'retry-after': '1', 'x-request-id': 'req-41c2' },
				),
			);
		await expect(
			createNeo4jOperation('projects.agents.invoke')(ctx(TOKEN), input),
		).rejects.toThrow(
			'Neo4j 429: Token quota for the organization has been exceeded (X-Request-Id req-41c2)',
		);
		expect(fetch).toHaveBeenCalledTimes(1);
	});
});

describe('projects.unstructuredImportJobs.create (Y58, Y90)', () => {
	const input = {
		organization_id: ORG,
		project_id: PROJECT,
		data_source_id: '7f3e9a2b-d73f-4e91-856a-8d2c1f6e4a9c',
		instance_id: '2f49c2b3',
		schema: { node_labels: ['Supplier', 'Part'] },
	};

	it('returns the job and operation the 202 Location names', async () => {
		const location = `/v2beta1/organizations/${ORG}/projects/${PROJECT}/unstructured-import-jobs/uij-41/operations/op-7`;
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(202, undefined, { location }));
		await expect(
			createNeo4jOperation('projects.unstructuredImportJobs.create')(
				ctx(TOKEN),
				input,
			),
		).resolves.toEqual({
			status: 202,
			location,
			unstructured_import_job_id: 'uij-41',
			operation_id: 'op-7',
			body: null,
		});
	});

	it('returns a JSON body instead of throwing once the job has started', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(202, { id: 'uij-42', status: 'queued' }));
		await expect(
			createNeo4jOperation('projects.unstructuredImportJobs.create')(
				ctx(TOKEN),
				input,
			),
		).resolves.toEqual({
			status: 202,
			location: null,
			unstructured_import_job_id: 'uij-42',
			operation_id: null,
			body: { id: 'uij-42', status: 'queued' },
		});
		expect(fetch).toHaveBeenCalledTimes(1);
		expect(initOf(fetch.mock.calls[0])?.redirect).toBe('manual');
	});
});

describe('organizations.ipFilters (spec fix: the documented writable fields)', () => {
	it('create sends the allow list', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(200, { id: '12345678', name: 'Office' }));
		await createNeo4jOperation('organizations.ipFilters.create')(ctx(TOKEN), {
			organization_id: ORG,
			name: 'Office',
			allow_list: [
				{ address: '192.168.1.0', prefix_len: 24, description: 'Office' },
			],
		});
		expect(urlOf(fetch.mock.calls[0])).toBe(
			`https://api.neo4j.io/v2beta1/organizations/${ORG}/ip-filters`,
		);
		expect(bodyOf(fetch.mock.calls[0])).toEqual({
			name: 'Office',
			allow_list: [
				{ address: '192.168.1.0', prefix_len: 24, description: 'Office' },
			],
		});
	});
});

describe("Aura's own error bodies (no-key probes, 12-10)", () => {
	it.each([
		[
			400,
			{ error: 'Authorization field missing' },
			'Neo4j 400: Authorization field missing',
		],
		[403, { error: 'Key not authorized' }, 'Neo4j 403: Key not authorized'],
	])('%s %j', async (status, body, message) => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(answer(status, body));
		const error = await createNeo4jOperation('instances.list')(
			ctx(TOKEN),
			{},
		).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(message);
	});
});

describe('retries (Y61, Y64)', () => {
	const failure = (status: number, method: string, url: string) =>
		new ApiError(
			{ method: method as 'GET', url },
			{ url, ok: false, status, statusText: 'x', body: {} },
			`Neo4j ${status}`,
		);

	it.each([
		[503, 'POST', '/db/{database}/query/v2'],
		[502, 'POST', '/db/{database}/query/v2'],
		[503, 'POST', '/db/{database}/query/v2/tx/{transactionId}/commit'],
	])(
		'%s on %s %s is not retried (query.read and query.run share the route)',
		async (status, method, url) => {
			await expect(
				errorHandlers.SERVER_ERROR.handler(failure(status, method, url)),
			).resolves.toEqual({ maxRetries: 0 });
		},
	);

	it('a GET is retried twice', async () => {
		await expect(
			errorHandlers.SERVER_ERROR.handler(failure(502, 'GET', '/v1/instances')),
		).resolves.toEqual({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff',
		});
	});

	it('keeps all the waits of one call within a minute', () => {
		const limited = new ApiError(
			{ method: 'GET', url: '/v1/instances' },
			{
				url: '/v1/instances',
				ok: false,
				status: 429,
				statusText: 'x',
				body: {},
			},
			'Neo4j 429',
			{ retryAfter: 40_000 },
		);
		expect(neo4jRetryWaitMs(limited, 1, 0)).toBe(40_000);
		expect(neo4jRetryWaitMs(limited, 2, 40_000)).toBeUndefined();
	});
});

describe('error scrub (Y49, Y81, Y91)', () => {
	it('keeps configuration values the call sent and scrubs the name', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(400, {
				errors: [
					{
						message:
							'Memory 8GB is not available for version 5 in region europe-west9 for Production',
						reason: 'invalid-memory',
						field: 'memory',
					},
				],
			}),
		);
		const error = await createNeo4jOperation('instances.create')(ctx(TOKEN), {
			version: '5',
			region: 'europe-west9',
			memory: '8GB',
			name: 'Production',
			type: 'professional-db',
			tenant_id: PROJECT,
			cloud_provider: 'gcp',
		}).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			'Neo4j 400: memory: Memory 8GB is not available for version 5 in region europe-west9 for [REDACTED] (invalid-memory)',
		);
	});

	it('keeps counts and sizes the call sent (Y98)', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(400, {
				errors: [
					{
						message:
							'node_count 2500000 and relationship_count 40000 are above the largest session size',
						reason: 'invalid-sizing-request',
					},
				],
			}),
		);
		const error = await createNeo4jOperation(
			'graphAnalytics.sessions.estimateSize',
		)(ctx(TOKEN), {
			node_count: 2_500_000,
			relationship_count: 40_000,
		}).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			'Neo4j 400: node_count 2500000 and relationship_count 40000 are above the largest session size (invalid-sizing-request)',
		);
	});

	it("keeps Neo4j's own support address when the call sent its name (Y97)", async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(409, {
				errors: [
					{
						message:
							'IP filter neo4j already exists; contact support@neo4j.com or see https://support.neo4j.com',
						reason: 'ip-filter-exists',
					},
				],
			}),
		);
		const error = await createNeo4jOperation('organizations.ipFilters.create')(
			ctx(TOKEN),
			{
				organization_id: ORG,
				name: 'neo4j',
				allow_list: [{ address: '10.0.0.0', prefix_len: 8 }],
			},
		).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			'Neo4j 409: IP filter [REDACTED] already exists; contact support@neo4j.com or see https://support.neo4j.com (ip-filter-exists)',
		);
	});

	it('keeps the database name in the documented read-mode error', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(202, {
				errors: [
					{
						code: 'Neo.ClientError.Statement.AccessMode',
						message:
							'Writing in read access mode not allowed. Attempted write to internal graph 0 (neo4j)',
					},
				],
			}),
		);
		const error = await createNeo4jOperation('query.read')(ctx(QUERY), {
			database: 'neo4j',
			statement: 'MATCH (n) RETURN n',
		}).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			'Neo4j 400: Writing in read access mode not allowed. Attempted write to internal graph 0 (neo4j) (Neo.ClientError.Statement.AccessMode)',
		);
	});

	it('scrubs a number sent under a secret name and keeps a count (Y98)', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(202, {
				errors: [
					{
						code: 'Neo.ClientError.Statement.ArgumentError',
						message: 'Code 918273 expired after 25 attempts',
					},
				],
			}),
		);
		const error = await createNeo4jOperation('query.run')(ctx(QUERY), {
			database: 'neo4j',
			statement: 'MATCH (n) RETURN n LIMIT $rows',
			parameters: { otp_code: 918273, rows: 25 },
		}).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			'Neo4j 400: Code [REDACTED] expired after 25 attempts (Neo.ClientError.Statement.ArgumentError)',
		);
	});

	// Y91: indexOf('') never moves on; an empty value must not reach the scrub.
	it('returns with an empty value under a secret-named field', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(202, {
				errors: [
					{
						code: 'Neo.ClientError.Statement.SyntaxError',
						message: "Invalid input 'RETURN'",
					},
				],
			}),
		);
		const error = await createNeo4jOperation('query.run')(ctx(QUERY), {
			database: 'neo4j',
			statement: 'MATCH (n) RETURN RETURN n',
			parameters: { password: '', api_key: '' },
		}).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			"Neo4j 400: Invalid input 'RETURN' (Neo.ClientError.Statement.SyntaxError)",
		);
	});

	it('returns with an empty value under a normal field', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(400, {
				errors: [
					{
						message: 'allow_list must not be empty',
						reason: 'invalid-ip-filter',
						field: 'allow_list',
					},
				],
			}),
		);
		const error = await createNeo4jOperation('organizations.ipFilters.create')(
			ctx(TOKEN),
			{ organization_id: ORG, name: 'Office', description: '', allow_list: [] },
		).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			'Neo4j 400: allow_list: allow_list must not be empty (invalid-ip-filter)',
		);
	});
});

// Review 6 rules: a sent value with no letter or digit (Y106), Neo4j's exact
// addresses (Y117) and the spec's string formats on inputs (Y103).
describe('review 6 (Y103, Y106, Y117)', () => {
	it('keeps the reason whole when an instance name is a dash (Y106)', async () => {
		// Before Y106 the quoted ` - ` was scrubbed: "Instance name '[REDACTED]' ...".
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(400, {
				errors: [
					{
						message: "Instance name ' - ' must contain a letter or digit",
						reason: 'invalid-name',
						field: 'name',
					},
				],
			}),
		);
		const error = await createNeo4jOperation('instances.update')(ctx(TOKEN), {
			instanceId: '2f49c2b3',
			name: ' - ',
		}).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			"Neo4j 400: name: Instance name ' - ' must contain a letter or digit (invalid-name)",
		);
	});

	it('keeps the reason whole with a space under a secret-named parameter and a dash under an id (Y106)', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(202, {
				errors: [
					{
						code: 'Neo.ClientError.Statement.ArgumentError',
						message: "Invalid input ' - ': expected a node id",
					},
				],
			}),
		);
		const error = await createNeo4jOperation('query.run')(ctx(QUERY), {
			database: 'neo4j',
			statement: 'MATCH (n) WHERE elementId(n) = $user_id RETURN n',
			parameters: { password: ' ', user_id: ' - ' },
		}).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			"Neo4j 400: Invalid input ' - ': expected a node id (Neo.ClientError.Statement.ArgumentError)",
		);
	});

	it("keeps only Neo4j's exact address and hosts (Y117)", async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(202, {
				errors: [
					{
						code: 'Neo.ClientError.Statement.ArgumentError',
						message:
							'Invite for bob@notneo4j.io failed; group Private Client support@neo4j.com exists; https://neo4j.io.evil.net/hook is not https://api.neo4j.io; write to support@neo4j.com',
					},
				],
			}),
		);
		const error = await createNeo4jOperation('query.run')(ctx(QUERY), {
			database: 'neo4j',
			statement: 'CREATE (:Invite {owner: $owner, team: $team, hook: $hook})',
			parameters: {
				owner: 'bob',
				team: 'Private Client support@neo4j.com',
				hook: 'https://neo4j.io.evil.net/hook',
			},
		}).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			'Neo4j 400: Invite for [email] failed; group [REDACTED]support@neo4j.com exists; [REDACTED] is not https://api.neo4j.io; write to support@neo4j.com (Neo.ClientError.Statement.ArgumentError)',
		);
	});

	it.each([
		[{ project_id: 'my-project' }, 'project_id: Invalid UUID'],
		[
			{ project_id: PROJECT, stored_at_from: 'yesterday' },
			'stored_at_from: Invalid date-time',
		],
	])(
		'refuses user activities for %j before any call (Y103)',
		async (extra, reason) => {
			const fetch = jest.spyOn(globalThis, 'fetch');
			await expect(
				createNeo4jOperation('projects.listUserActivities')(ctx(TOKEN), {
					organization_id: ORG,
					...extra,
				} as never),
			).rejects.toThrow(reason);
			expect(fetch).not.toHaveBeenCalled();
		},
	);

	it('sends a date-time with an offset', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(404, {
				errors: [{ message: 'Not found', reason: 'not-found' }],
			}),
		);
		await createNeo4jOperation('projects.listUserActivities')(ctx(TOKEN), {
			organization_id: ORG,
			project_id: PROJECT,
			stored_at_from: '2026-12-01T09:30:00+05:30',
		}).catch((e: unknown) => e);
		expect(urlOf(fetch.mock.calls[0])).toContain(
			'stored_at_from=2026-12-01T09%3A30%3A00%2B05%3A30',
		);
	});
});

// Review 7: requests that could not work before.
describe('review 7 (import job polling, first pages)', () => {
	it.each([
		[
			'projects.unstructuredImportJobs.get',
			{ unstructured_import_job_id: 'uij-41' },
			`${BASE}/unstructured-import-jobs/uij-41`,
		],
		[
			'projects.unstructuredImportJobs.getOperation',
			{ unstructured_import_job_id: 'uij-41', operation_id: 'op-7' },
			`${BASE}/unstructured-import-jobs/uij-41/operations/op-7`,
		],
	])(
		'%s returns the status it polls, failed included',
		async (id, ids, url) => {
			const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
				answer(200, {
					id: 'uij-41',
					status: 'failed',
					error: 'The document could not be parsed',
				}),
			);
			const result = await createNeo4jOperation(id as never)(ctx(TOKEN), {
				organization_id: ORG,
				project_id: PROJECT,
				...ids,
			} as never);
			expect(result).toMatchObject({ status: 'failed' });
			expect(urlOf(fetch.mock.calls[0])).toBe(url);
		},
	);

	it.each([
		[
			'organizations.listActivity',
			`https://api.neo4j.io/v2beta1/organizations/${ORG}/activity-feed?start=2026-11-01&end=2026-11-30`,
			{ start: '2026-11-01', end: '2026-11-30' },
		],
		[
			'projects.listActivity',
			`${BASE}/activity-feed?start=2026-11-01&end=2026-11-30`,
			{ project_id: PROJECT, start: '2026-11-01', end: '2026-11-30' },
		],
		[
			'projects.virtualGraphs.list',
			`${BASE}/virtual-graphs`,
			{ project_id: PROJECT },
		],
	])(
		'%s asks for the first page with no page token',
		async (id, url, extra) => {
			const fetch = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(answer(200, { data: [] }));
			await createNeo4jOperation(id as never)(ctx(TOKEN), {
				organization_id: ORG,
				...extra,
			} as never).catch((e: unknown) => e);
			expect(urlOf(fetch.mock.calls[0])).toBe(url);
		},
	);
});
