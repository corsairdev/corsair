import { logEventFromContext } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { request } from 'corsair/http';
import {
	Byog,
	Connectors,
	Context,
	Databases,
	Feedback,
	Query,
	Webhooks,
} from './endpoints';
import {
	HYDRADB_MAX_CONTEXT_BYTES,
	HYDRADB_MAX_CONTEXTS,
	HydraDbEndpointInputSchemas as Inputs,
	HydraDbEndpointOutputSchemas as Outputs,
} from './endpoints/types';
import type { HydraDbContext } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;
const mockLog = jest.mocked(logEventFromContext);

const KEY = 'test-key';

// The endpoints only read ctx.key; logging is mocked above.
const ctx = { key: KEY } as unknown as HydraDbContext; // unknown: test-side cast; the stub only carries ctx.key.

// Envelope routes answer { success, data }; every /connectors route and
// PATCH /databases/{database}/metadata-schema answer bare bodies.
// unknown: tests queue raw provider bodies of many shapes.
const envelope = (data: unknown) => ({ success: true, data });

// never parameters: every concrete endpoint is assignable to this because
// parameters are contravariant. Each endpoint returns its own output type,
// so the shared return is unknown.
// unknown: the shared return across endpoints with different output types.
type AnyEndpoint = (ctx: never, input: never) => Promise<unknown>;

// unknown: each test passes a different payload shape; the schema narrows it.
function invoke(endpoint: AnyEndpoint, input: unknown) {
	return endpoint(ctx as never, input as never);
}

/** Rejects the input and proves the transport never saw it. */
// unknown: each test passes a different payload shape.
async function expectRejected(endpoint: AnyEndpoint, input: unknown) {
	const calls = mockRequest.mock.calls.length;
	await expect(invoke(endpoint, input)).rejects.toThrow();
	expect(mockRequest.mock.calls).toHaveLength(calls);
}

function lastOptions(): ApiRequestOptions {
	const call = mockRequest.mock.calls.at(-1);
	if (!call) throw new Error('request() was never called');
	return (call as unknown as [OpenAPIConfig, ApiRequestOptions])[1]; // unknown: test-side cast; mock.calls' tuple is looser than the runtime args.
}

beforeEach(() => {
	mockRequest.mockReset();
	mockLog.mockClear();
});

describe('databases', () => {
	it('parses a list answer with details and failed provisioning entries', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({
				databases: ['acme_corp', 'acme_docs'],
				details: [
					{ database: 'acme_corp', type: 'unified' },
					{ database: 'acme_docs', type: 'split' },
				],
				failed_databases: [
					{ database: 'acme_bad', error: 'provisioning timed out' },
				],
				message: '1 database failed to provision',
			}),
		);

		const result = await invoke(Databases.list, {});

		expect(result).toMatchObject({
			databases: ['acme_corp', 'acme_docs'],
			failed_databases: [
				{ database: 'acme_bad', error: 'provisioning timed out' },
			],
		});
		expect(lastOptions().url).toBe('/databases');
	});

	it('updateMetadataSchema PATCHes and reads a bare body', async () => {
		const bare = { added_fields: ['department'], database: 'acme_corp' };
		mockRequest.mockResolvedValueOnce(bare);

		const result = await invoke(Databases.updateMetadataSchema, {
			database: 'acme_corp',
			add_fields: [{ name: 'department', data_type: 'VARCHAR' }],
		});

		expect(result).toEqual(bare);
	});

	it('parses a bare metadata-schema body through the schema directly', () => {
		expect(
			Outputs.databasesUpdateMetadataSchema.parse({
				added_fields: ['department', 'team'],
				database: 'acme_corp',
				extra_field: 'kept by .loose()',
			}),
		).toEqual({
			added_fields: ['department', 'team'],
			database: 'acme_corp',
			extra_field: 'kept by .loose()',
		});
	});

	it('rejects an answer without the databases array', async () => {
		mockRequest.mockResolvedValueOnce(envelope({ message: 'nothing here' }));

		await expect(invoke(Databases.list, {})).rejects.toMatchObject({
			name: 'ZodError',
		});
		expect(mockRequest).toHaveBeenCalledTimes(1);
		expect(mockLog).not.toHaveBeenCalled();
	});

	it.each([
		['an empty database name', { database: '' }],
		['an unknown layout', { database: 'acme_corp', type: 'sharded' }],
		[
			'a bad metadata data type',
			{
				database: 'acme_corp',
				database_metadata_schema: [{ name: 'dept', data_type: 'SET' }],
			},
		],
	])('rejects %s before calling the transport', async (_label, input) => {
		await expectRejected(Databases.create, input);
	});
});

describe('context', () => {
	it('parses a list answer with sources and pagination', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({
				sources: [
					{
						id: 'att_1',
						database: 'acme_corp',
						collection: 'default',
						title: 'Q3 planning',
						type: 'text',
						metadata: { department: 'finance' },
					},
				],
				total: 1,
				pagination: { page: 1, page_size: 50, total: 1, has_next: false },
			}),
		);

		const result = await invoke(Context.list, {
			database: 'acme_corp',
			page: 1,
			page_size: 50,
		});

		expect(result).toMatchObject({
			total: 1,
			sources: [{ id: 'att_1', title: 'Q3 planning' }],
		});
	});

	it('rejects an answer whose sources are missing', async () => {
		mockRequest.mockResolvedValueOnce(envelope({ total: 0 }));

		await expect(
			invoke(Context.list, { database: 'acme_corp' }),
		).rejects.toMatchObject({ name: 'ZodError' });
		expect(mockRequest).toHaveBeenCalledTimes(1);
		expect(mockLog).not.toHaveBeenCalled();
	});

	it.each([
		['page_size 0', { database: 'acme_corp', page_size: 0 }],
		['page_size 101', { database: 'acme_corp', page_size: 101 }],
		['a negative page', { database: 'acme_corp', page: -1 }],
		[
			'an unknown include_fields value',
			{ database: 'acme_corp', include_fields: ['secrets'] },
		],
		['an empty ids entry', { database: 'acme_corp', ids: [''] }],
	])('rejects context.list with %s', (_label, input) =>
		expectRejected(Context.list, input),
	);

	it('rejects ingest with more contexts than the 100 cap', async () => {
		const context = Array.from(
			{ length: HYDRADB_MAX_CONTEXTS + 1 },
			(_, i) => ({
				text: `context ${i}`,
			}),
		);
		await expectRejected(Context.ingest, { database: 'acme_corp', context });
	});

	it('includes conversation turn bytes in the per-context limit', async () => {
		await expectRejected(Context.ingest, {
			database: 'support_kb',
			context: [
				{ conversation: [{ role: 'user', content: 'x'.repeat(1_048_577) }] },
			],
		});
	});

	it('rejects ingest with content over the 1 MiB per-context cap', async () => {
		await expectRejected(Context.ingest, {
			database: 'acme_corp',
			context: [{ text: 'a'.repeat(HYDRADB_MAX_CONTEXT_BYTES + 1) }],
		});
	});

	it('rejects ingest with neither context nor documents', async () => {
		await expectRejected(Context.ingest, { database: 'acme_corp' });
	});

	it('rejects status without id or ids', async () => {
		await expectRejected(Context.status, { database: 'acme_corp' });
	});

	it('rejects get with an expiry below the 60 second floor', async () => {
		await expectRejected(Context.get, {
			id: 'att_1',
			database: 'acme_corp',
			expiry_seconds: 10,
		});
	});

	it('rejects updateMetadata with both acl and acl_inherit', async () => {
		await expectRejected(Context.updateMetadata, {
			id: 'att_1',
			database: 'acme_corp',
			collection: 'default',
			acl: ['user_email:a@b.co'],
			acl_inherit: true,
		});
	});
});

describe('query', () => {
	it('parses an answer with chunks, graph paths and a table answer', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({
				chunks: [
					{
						chunk_uuid: 'chunk_1',
						chunk_content: 'The roadmap targets Q3.',
						relevancy_score: 0.87,
						source_title: 'roadmap.md',
						collection: 'default',
						metadata: { department: 'product' },
					},
				],
				llm_prompt: 'Answer the question with the context below.',
				graph: {
					paths: [
						{
							chunk_ids: ['chunk_1'],
							relevancy_score: 0.8,
							triplets: [
								{
									source: {
										entity_id: 'e1',
										name: 'Roadmap',
										type: 'Document',
									},
									relation: {
										canonical_predicate: 'targets',
										target_entity_id: 'e2',
									},
									target: { entity_id: 'e2', name: 'Q3', type: 'Time' },
								},
							],
						},
					],
				},
				tabular_data: {
					status: 'success',
					answer_type: 'sql',
					sql: 'SELECT count(*) FROM chunks',
					columns: [{ name: 'count', type: 'INT64' }],
					records: [{ count: 12 }],
					truncated: false,
				},
			}),
		);

		const result = (await invoke(Query.search, {
			query: 'what does the roadmap target',
			database: 'acme_corp',
		})) as {
			result: {
				chunks: { chunk_uuid?: string }[];
				graph?: { paths?: { triplets?: { target?: { name?: string } }[] }[] };
				tabular_data?: { sql?: string };
			};
		};

		expect(result.result.chunks).toHaveLength(1);
		expect(result.result.graph?.paths?.[0]?.triplets?.[0]?.target?.name).toBe(
			'Q3',
		);
		expect(result.result.tabular_data?.sql).toBe('SELECT count(*) FROM chunks');
		expect(mockLog).toHaveBeenCalledWith(
			expect.anything(),
			'hydradb.query.search',
			{ database: 'acme_corp', chunks: 1, hasTable: true },
			'completed',
		);
	});

	it('parses a markdown response_format answer into the result string', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope('# Results\n\n- The roadmap targets Q3.'),
		);

		const result = (await invoke(Query.search, {
			query: 'roadmap',
			database: 'acme_corp',
			response_format: 'markdown',
		})) as { result: string };

		expect(result.result).toBe('# Results\n\n- The roadmap targets Q3.');
		// The log callback must not read chunks off a string result.
		expect(mockLog).toHaveBeenCalledWith(
			expect.anything(),
			'hydradb.query.search',
			{ database: 'acme_corp', chunks: undefined, hasTable: false },
			'completed',
		);
	});

	it('rejects an answer without chunks', async () => {
		mockRequest.mockResolvedValueOnce(envelope({ llm_prompt: 'no chunks' }));

		await expect(
			invoke(Query.search, { query: 'q', database: 'acme_corp' }),
		).rejects.toMatchObject({ name: 'ZodError' });
		expect(mockRequest).toHaveBeenCalledTimes(1);
		expect(mockLog).not.toHaveBeenCalled();
	});

	it.each([
		['an empty query', { query: '', database: 'acme_corp' }],
		['an unknown mode', { query: 'q', database: 'acme_corp', mode: 'deep' }],
		[
			'an unknown query_by',
			{ query: 'q', database: 'acme_corp', query_by: 'vector' },
		],
		[
			'recency_bias above 1',
			{ query: 'q', database: 'acme_corp', recency_bias: 1.5 },
		],
		['alpha above 1', { query: 'q', database: 'acme_corp', alpha: 2 }],
		[
			'max_results outside the positive range',
			{ query: 'q', database: 'acme_corp', max_results: 0 },
		],
		[
			'a zero collection weight',
			{ query: 'q', database: 'acme_corp', collections: { finance: 0 } },
		],
		[
			'a non-boolean graph_context',
			{ query: 'q', database: 'acme_corp', graph_context: 'yes' },
		],
	])('rejects query.search with %s', (_label, input) =>
		expectRejected(Query.search, input),
	);
});

describe('byog', () => {
	it('parses managed graph rows from the envelope', async () => {
		const rows = [
			{ person: 'Ada', founded: 2015 },
			{ person: 'Grace', founded: 2020 },
		];
		mockRequest.mockResolvedValueOnce(envelope(rows));

		const result = await invoke(Byog.queryManaged, {
			database: 'acme_corp',
			query: 'MATCH (n) RETURN n LIMIT 2',
		});

		expect(result).toEqual(rows);
	});

	it('rejects an answer that is not a row array', async () => {
		mockRequest.mockResolvedValueOnce(envelope({ rows: [] }));

		await expect(
			invoke(Byog.queryManaged, {
				database: 'acme_corp',
				query: 'MATCH (n) RETURN n',
			}),
		).rejects.toMatchObject({ name: 'ZodError' });
		expect(mockRequest).toHaveBeenCalledTimes(1);
	});

	it.each([
		['an empty Cypher query', { database: 'acme_corp', query: '' }],
		[
			'an unknown corpus type',
			{
				database: 'acme_corp',
				query: 'MATCH (n) RETURN n',
				type: 'everything',
			},
		],
	])('rejects byog.queryManaged with %s', (_label, input) =>
		expectRejected(Byog.queryManaged, input),
	);
});

describe('connectors', () => {
	const bareList = {
		connectors: [
			{
				connector_id: 'conn_1',
				provider: 'slack',
				database: 'acme_corp',
				sync_status: 'completed',
				paused: false,
			},
		],
		connector_limit: { count: 1, limit: 5, plan: 'growth' },
		health_counts: { slack: { resources_failing: 0, resources_retrying: 1 } },
	};

	it('parses a bare connectors list', async () => {
		mockRequest.mockResolvedValueOnce(bareList);

		const result = await invoke(Connectors.list, { provider: 'slack' });

		expect(result).toEqual(bareList);
		expect(lastOptions().query).toEqual({ provider: 'slack' });
	});

	it('parses a bare connectors body through the schema directly', () => {
		const parsed = Outputs.connectorsList.parse({
			...bareList,
			tenant_id: 'passed through by .loose(), never modeled',
		});
		expect(parsed.connectors).toHaveLength(1);
		expect(parsed.health_counts?.slack?.resources_retrying).toBe(1);
	});

	it('rejects a bare body without the connectors array', async () => {
		mockRequest.mockResolvedValueOnce({ health_counts: {} });

		await expect(invoke(Connectors.list, {})).rejects.toMatchObject({
			name: 'ZodError',
		});
		expect(mockRequest).toHaveBeenCalledTimes(1);
		expect(mockLog).not.toHaveBeenCalled();
	});

	it('rejects an empty connector ID and an unknown list filter', async () => {
		await expectRejected(Connectors.get, { id: '' });
		await expectRejected(Connectors.list, { include: 'stats' });
	});
	it('clamps discovery limits to 100', async () => {
		mockRequest.mockResolvedValueOnce({ resources: [] });
		await Connectors.discover(ctx, { id: 'conn_1', limit: 101 });
		expect(lastOptions().query?.limit).toBe(100);
	});
});

describe('feedback', () => {
	const REQUEST_ID = '0b9e6c1e-6b7d-4a1a-9f6d-2f2f6f4a9b10';

	it('parses a recorded answer from the envelope', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({
				recorded: true,
				feedback_id: 'fb_1',
				request_id: REQUEST_ID,
				created_at: '2026-01-15T10:00:00Z',
			}),
		);

		const result = await invoke(Feedback.create, {
			request_id: REQUEST_ID,
			rating: 'positive',
			feedback: 'The table answer was right',
		});

		expect(result).toMatchObject({ recorded: true, feedback_id: 'fb_1' });
	});

	it.each([
		['a request_id that is not a uuid', { request_id: 'req_1', feedback: 'x' }],
		['no feedback or ground truth', { request_id: REQUEST_ID }],
		[
			'a collection without its database',
			{ request_id: REQUEST_ID, feedback: 'x', collection: 'default' },
		],
		[
			'an unknown rating',
			{ request_id: REQUEST_ID, feedback: 'x', rating: 'great' },
		],
	])('rejects feedback.create with %s', (_label, input) =>
		expectRejected(Feedback.create, input),
	);
});

describe('webhooks', () => {
	it('parses a deliveries page with its next cursor', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({
				deliveries: [
					{
						delivery_id: 'del_1',
						status: 'failed',
						event_type: 'indexing.status_changed',
						attempts: 3,
						error_code: 'TIMEOUT',
						error_message: 'endpoint timed out',
					},
				],
				count: 1,
				next_cursor: 'cur_next_page',
			}),
		);

		const result = await invoke(Webhooks.listDeliveries, { status: 'failed' });

		expect(result).toMatchObject({
			count: 1,
			next_cursor: 'cur_next_page',
			deliveries: [{ delivery_id: 'del_1', attempts: 3 }],
		});
	});

	it('rejects an answer without the deliveries array', async () => {
		mockRequest.mockResolvedValueOnce(envelope({ count: 0 }));

		await expect(invoke(Webhooks.listDeliveries, {})).rejects.toMatchObject({
			name: 'ZodError',
		});
		expect(mockRequest).toHaveBeenCalledTimes(1);
		expect(mockLog).not.toHaveBeenCalled();
	});

	it('rejects a test answer without the delivered flag', async () => {
		mockRequest.mockResolvedValueOnce(envelope({ status_code: 200 }));

		await expect(invoke(Webhooks.test, {})).rejects.toMatchObject({
			name: 'ZodError',
		});
		expect(mockRequest).toHaveBeenCalledTimes(1);
	});

	it.each([
		['an unknown delivery status filter', { status: 'skipped' }],
		['a limit above 100', { limit: 101 }],
		['a limit below 1', { limit: 0 }],
	])('rejects listDeliveries with %s', (_label, input) =>
		expectRejected(Webhooks.listDeliveries, input),
	);

	it('rejects a signing secret shorter than the 16 character minimum', async () => {
		await expectRejected(Webhooks.setSigningSecret, {
			signing_secret: 'short-secret',
		});
	});

	it('rejects a null signing secret; omit the field to have one generated', async () => {
		await expectRejected(Webhooks.setSigningSecret, { signing_secret: null });
	});

	it('rejects register with a secret and generation requested together', async () => {
		await expectRejected(Webhooks.register, {
			url: 'https://example.com/hooks',
			signing_secret: 'a'.repeat(16),
			generate_signing_secret: true,
		});
	});

	it('rejects a non-boolean secret generation flag', async () => {
		await expectRejected(Webhooks.register, {
			url: 'https://example.com/hooks',
			generate_signing_secret: 'yes',
		});
	});
	it('rejects an empty delivery ID', async () => {
		await expectRejected(Webhooks.getDelivery, { delivery_id: '' });
	});
});

// Inputs never model the deprecated v1 aliases; z.object strips them, so
// passing one is ignored, not an error.
describe('deprecated v1 aliases', () => {
	it('strips them when an input schema parses', () => {
		const parsed = Inputs.querySearch.parse({
			query: 'roadmap',
			database: 'acme_corp',
			tenant_id: 't1',
			sub_tenant_id: 'st1',
			additional_context: 'hint',
			follow_forceful_relations: true,
		});
		expect(parsed).toEqual({ query: 'roadmap', database: 'acme_corp' });
	});

	it('drops them from the request body of a real call', async () => {
		mockRequest.mockResolvedValueOnce(envelope({ chunks: [] }));

		await invoke(Query.search, {
			query: 'roadmap',
			database: 'acme_corp',
			tenant_id: 't1',
			sub_tenant_id: 'st1',
			additional_context: 'hint',
			follow_forceful_relations: true,
		});

		expect(lastOptions().body).toEqual({
			query: 'roadmap',
			database: 'acme_corp',
		});
	});
});
