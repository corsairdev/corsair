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

const KEY = 'test-key';

// The endpoints only read ctx.key; logging is mocked above.
const ctx = { key: KEY } as unknown as HydraDbContext; // unknown: test-side cast; the stub only carries ctx.key.

// Envelope routes answer { success, data }; every /connectors route and
// PATCH /databases/{database}/metadata-schema answer bare bodies.
// unknown: tests queue raw provider bodies of many shapes.
const envelope = (data: unknown) => ({ success: true, data });

function lastCall(): [OpenAPIConfig, ApiRequestOptions] {
	const call = mockRequest.mock.calls.at(-1);
	if (!call) throw new Error('request() was never called');
	return call as unknown as [OpenAPIConfig, ApiRequestOptions]; // unknown: test-side cast; mock.calls' tuple is looser than the runtime args.
}

function expectAuth(config: OpenAPIConfig) {
	// TOKEN is rendered as the Authorization: Bearer header by corsair/http.
	expect(config.TOKEN).toBe(KEY);
	expect(config.HEADERS).toMatchObject({ 'API-Version': '2' });
}

beforeEach(() => {
	mockRequest.mockReset();
});

describe('databases', () => {
	it('list GETs /databases', async () => {
		mockRequest.mockResolvedValueOnce(envelope({ databases: ['acme_corp'] }));

		const result = await Databases.list(ctx, {});

		expect(result).toEqual({ databases: ['acme_corp'] });
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('GET');
		expect(options.url).toBe('/databases');
		expect(options.query).toBeUndefined();
	});

	it('create POSTs the database settings', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({ database: 'acme_corp', status: 'ready' }),
		);

		const result = await Databases.create(ctx, {
			database: 'acme_corp',
			type: 'unified',
			embeddings_dimension: 1536,
		});

		expect(result).toEqual({ database: 'acme_corp', status: 'ready' });
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/databases');
		expect(options.body).toEqual({
			database: 'acme_corp',
			type: 'unified',
			embeddings_dimension: 1536,
		});
	});

	it('delete sends the database as a query parameter on DELETE', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({ database: 'acme_corp', status: 'deleted' }),
		);

		const result = await Databases.delete(ctx, { database: 'acme_corp' });

		expect(result).toEqual({ database: 'acme_corp', status: 'deleted' });
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('DELETE');
		expect(options.url).toBe('/databases');
		expect(options.query).toEqual({ database: 'acme_corp' });
	});

	it('listCollections GETs the collections of one database', async () => {
		mockRequest.mockResolvedValueOnce(envelope({ collections: ['default'] }));

		const result = await Databases.listCollections(ctx, {
			database: 'acme_corp',
		});

		expect(result).toEqual({ collections: ['default'] });
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('GET');
		expect(options.url).toBe('/databases/collections');
		expect(options.query).toEqual({ database: 'acme_corp' });
	});

	it('deleteCollection sends database and collection as query parameters', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({
				database: 'acme_corp',
				collection: 'docs',
				status: 'deleted',
			}),
		);

		const result = await Databases.deleteCollection(ctx, {
			database: 'acme_corp',
			collection: 'docs',
		});

		expect(result).toEqual({
			database: 'acme_corp',
			collection: 'docs',
			status: 'deleted',
		});
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('DELETE');
		expect(options.url).toBe('/databases/collections');
		expect(options.query).toEqual({
			database: 'acme_corp',
			collection: 'docs',
		});
	});

	it('stats GETs row counts for one database', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({
				database: 'acme_corp',
				knowledge_collection: { row_count: 42 },
			}),
		);

		const result = await Databases.stats(ctx, { database: 'acme_corp' });

		expect(result).toEqual({
			database: 'acme_corp',
			knowledge_collection: { row_count: 42 },
		});
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('GET');
		expect(options.url).toBe('/databases/stats');
		expect(options.query).toEqual({ database: 'acme_corp' });
	});

	it('status GETs the readiness of one database', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({
				database: 'acme_corp',
				infra: { ready_for_ingestion: true },
			}),
		);

		const result = await Databases.status(ctx, { database: 'acme_corp' });

		expect(result).toEqual({
			database: 'acme_corp',
			infra: { ready_for_ingestion: true },
		});
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('GET');
		expect(options.url).toBe('/databases/status');
		expect(options.query).toEqual({ database: 'acme_corp' });
	});

	it('getMetadataSchema GETs the schema of an encoded database segment', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({
				database: 'acme_corp',
				fields: [{ name: 'department', data_type: 'VARCHAR' }],
			}),
		);

		const result = await Databases.getMetadataSchema(ctx, {
			database: 'acme_corp',
		});

		expect(result).toEqual({
			database: 'acme_corp',
			fields: [{ name: 'department', data_type: 'VARCHAR' }],
		});
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('GET');
		expect(options.url).toBe('/databases/acme_corp/metadata-schema');
	});

	it('updateMetadataSchema PATCHes bare, skipping the envelope', async () => {
		const bare = { added_fields: ['department'], database: 'acme_corp' };
		mockRequest.mockResolvedValueOnce(bare);

		const result = await Databases.updateMetadataSchema(ctx, {
			database: 'acme_corp',
			add_fields: [{ name: 'department', data_type: 'VARCHAR' }],
		});

		expect(result).toEqual(bare);
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('PATCH');
		expect(options.url).toBe('/databases/acme_corp/metadata-schema');
		expect(options.body).toEqual({
			add_fields: [{ name: 'department', data_type: 'VARCHAR' }],
		});
	});
});

describe('context', () => {
	it('ingest sends documents as a multipart form', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({
				success_count: 1,
				failed_count: 0,
				results: [{ id: 'att_1', status: 'completed' }],
			}),
		);

		const result = await Context.ingest(ctx, {
			database: 'acme_corp',
			enrich: true,
			upsert: true,
			documents: [
				{
					filename: 'policy.pdf',
					contentBase64: 'JVBERi0=',
					contentType: 'application/pdf',
				},
			],
		});

		expect(result).toEqual({
			success_count: 1,
			failed_count: 0,
			results: [{ id: 'att_1', status: 'completed' }],
		});
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/context/ingest');
		expect(options.mediaType).toBeUndefined();
		expect(options.formData).toMatchObject({
			database: 'acme_corp',
			enrich: 'true',
			upsert: 'true',
		});
		const documents = options.formData?.documents as File[];
		expect(documents).toHaveLength(1);
		const file = documents[0];
		expect(file).toBeInstanceOf(Blob);
		// The part carries its name, so HydraDB stores the original filename.
		expect(file).toBeInstanceOf(File);
		expect(file?.name).toBe('policy.pdf');
		expect(file?.type).toBe('application/pdf');
		// No graph_payload was sent, so the form omits it.
		expect(options.formData?.graph_payload).toBeUndefined();
	});

	it('ingest serializes graph_payload into the multipart form when provided', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({ success_count: 1, failed_count: 0, results: [] }),
		);
		const graph_payload = {
			ctx_1: {
				entities: { acme: { name: 'Acme', type: 'ORG' } },
				relations: [
					{ source: 'acme', predicate: 'partner_of', target: 'acme' },
				],
			},
		};

		await Context.ingest(ctx, {
			database: 'acme_corp',
			documents: [
				{
					filename: 'notes.txt',
					contentBase64: Buffer.from('hello').toString('base64'),
				},
			],
			graph_payload,
		});

		const [, options] = lastCall();
		expect(options.formData?.graph_payload).toBe(JSON.stringify(graph_payload));
	});

	it('list POSTs the page request and marks the read replay-safe', async () => {
		const sources = [
			{ id: 'att_1', database: 'acme_corp', collection: 'default' },
		];
		mockRequest.mockResolvedValueOnce(envelope({ sources, total: 1 }));

		const result = await Context.list(ctx, {
			database: 'acme_corp',
			page: 1,
			page_size: 10,
		});

		expect(result).toEqual({ sources, total: 1 });
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/context/list');
		expect(options.body).toEqual({
			database: 'acme_corp',
			page: 1,
			page_size: 10,
		});
		// Idempotent POST read: provable only through the envelope-failure
		// path, the one place shape() attaches the flag.
		mockRequest.mockResolvedValueOnce({
			success: false,
			error: { code: 'INTERNAL', message: 'boom' },
		});
		await expect(
			Context.list(ctx, { database: 'acme_corp', page: 1, page_size: 10 }),
		).rejects.toMatchObject({ replaySafe: true, code: 'INTERNAL' });
	});

	it('get inspects by query parameters and joins acl principals', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({ id: 'att_1', content: 'hello' }),
		);

		const result = await Context.get(ctx, {
			id: 'att_1',
			database: 'acme_corp',
			mode: 'content',
			acl: ['user_email:a@b.c'],
		});

		expect(result).toEqual({ id: 'att_1', content: 'hello' });
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('GET');
		expect(options.url).toBe('/context/inspect');
		expect(options.query).toEqual({
			id: 'att_1',
			database: 'acme_corp',
			mode: 'content',
			acl: 'user_email:a@b.c',
		});
	});

	it('delete POSTs ids in the body with the delete-status header on DELETE', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({ deleted_count: 1, results: [{ id: 'att_1', deleted: true }] }),
		);

		const result = await Context.delete(ctx, {
			database: 'acme_corp',
			ids: ['att_1'],
			delete_status: 'strict',
		});

		expect(result).toEqual({
			deleted_count: 1,
			results: [{ id: 'att_1', deleted: true }],
		});
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('DELETE');
		expect(options.url).toBe('/context');
		expect(options.body).toEqual({ database: 'acme_corp', ids: ['att_1'] });
		expect(options.headers).toEqual({
			'X-HydraDB-Delete-Status': 'strict',
		});
	});

	it('relations GETs relation groups by query parameters', async () => {
		mockRequest.mockResolvedValueOnce(envelope({ relations: [] }));

		const result = await Context.relations(ctx, {
			database: 'acme_corp',
			id: 'att_1',
			limit: 10,
		});

		expect(result).toEqual({ relations: [] });
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('GET');
		expect(options.url).toBe('/context/relations');
		expect(options.query).toEqual({
			database: 'acme_corp',
			id: 'att_1',
			limit: 10,
		});
	});

	it('status joins the requested ids into one query value', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({ statuses: [{ id: 'att_1', indexing_status: 'completed' }] }),
		);

		const result = await Context.status(ctx, {
			database: 'acme_corp',
			ids: ['att_1', 'att_2'],
		});

		expect(result).toEqual({
			statuses: [{ id: 'att_1', indexing_status: 'completed' }],
		});
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('GET');
		expect(options.url).toBe('/context/status');
		expect(options.query).toEqual({
			ids: 'att_1,att_2',
			database: 'acme_corp',
		});
	});

	it('subgraph sends the seed id as a required query parameter', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({ sources: [{ source_id: 'att_x/1' }] }),
		);

		const result = await Context.subgraph(ctx, {
			id: 'att_x/1',
			database: 'acme_corp',
			depth: 2,
		});

		expect(result).toEqual({ sources: [{ source_id: 'att_x/1' }] });
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('GET');
		expect(options.url).toBe('/context/subgraph');
		expect(options.query).toEqual({
			id: 'att_x/1',
			database: 'acme_corp',
			depth: 2,
		});
	});

	it('getSubgraph encodes the id segment and sends the options as query', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({ sources: [{ source_id: 'att_x/1' }] }),
		);

		const result = await Context.getSubgraph(ctx, {
			id: 'att_x/1',
			database: 'acme_corp',
			max_sources: 5,
		});

		expect(result).toEqual({ sources: [{ source_id: 'att_x/1' }] });
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('GET');
		expect(options.url).toBe('/context/att_x%2F1/subgraph');
		expect(options.query).toEqual({
			database: 'acme_corp',
			max_sources: 5,
		});
	});

	it('updateMetadata PATCHes the metadata of an encoded context segment', async () => {
		mockRequest.mockResolvedValueOnce(envelope({ updated: true }));

		const result = await Context.updateMetadata(ctx, {
			id: 'att_1',
			database: 'acme_corp',
			collection: 'default',
			database_metadata: { department: 'finance' },
		});

		expect(result).toEqual({ updated: true });
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('PATCH');
		expect(options.url).toBe('/context/att_1/metadata');
		expect(options.body).toEqual({
			database: 'acme_corp',
			collection: 'default',
			database_metadata: { department: 'finance' },
		});
	});
});

describe('query', () => {
	it('search POSTs the query body, marks the read replay-safe and surfaces meta.request_id', async () => {
		const chunks = [{ chunk_uuid: 'c1', chunk_content: 'text' }];
		mockRequest.mockResolvedValueOnce({
			success: true,
			data: { chunks },
			meta: {
				request_id: 'req_1',
				latency_ms: 42,
				warnings: [
					{
						code: 'graph_read_failed',
						message: 'Unavailable',
						collections: ['notes'],
					},
				],
			},
		});

		const result = await Query.search(ctx, {
			query: 'roadmap',
			database: 'acme_corp',
			max_results: 5,
		});

		expect(result).toEqual({
			result: { chunks },
			requestId: 'req_1',
			latencyMs: 42,
			warnings: [
				{
					code: 'graph_read_failed',
					message: 'Unavailable',
					collections: ['notes'],
				},
			],
		});
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/query');
		expect(options.body).toEqual({
			query: 'roadmap',
			database: 'acme_corp',
			max_results: 5,
		});
		mockRequest.mockResolvedValueOnce({
			success: false,
			error: { code: 'INTERNAL', message: 'boom' },
		});
		await expect(
			Query.search(ctx, { query: 'roadmap', database: 'acme_corp' }),
		).rejects.toMatchObject({ replaySafe: true, code: 'INTERNAL' });
	});
});

describe('byog', () => {
	it('queryManaged runs Cypher over the managed graph, replay-safe', async () => {
		const rows = [{ n: 1 }];
		mockRequest.mockResolvedValueOnce(envelope(rows));

		const result = await Byog.queryManaged(ctx, {
			database: 'acme_corp',
			query: 'MATCH (n) RETURN n LIMIT 1',
			type: 'knowledge',
		});

		expect(result).toEqual(rows);
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/byog');
		expect(options.body).toEqual({
			database: 'acme_corp',
			query: 'MATCH (n) RETURN n LIMIT 1',
			type: 'knowledge',
		});
		mockRequest.mockResolvedValueOnce({
			success: false,
			error: { code: 'INTERNAL', message: 'boom' },
		});
		await expect(
			Byog.queryManaged(ctx, {
				database: 'acme_corp',
				query: 'MATCH (n) RETURN n LIMIT 1',
			}),
		).rejects.toMatchObject({ replaySafe: true, code: 'INTERNAL' });
	});

	it('listCollections GETs the graph collections', async () => {
		mockRequest.mockResolvedValueOnce(envelope({ collections: ['default'] }));

		const result = await Byog.listCollections(ctx, { database: 'acme_corp' });

		expect(result).toEqual({ collections: ['default'] });
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('GET');
		expect(options.url).toBe('/byog/collections');
		expect(options.query).toEqual({ database: 'acme_corp' });
	});

	it('deleteCollection sends the collection in the DELETE body', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({ collection: 'default', deleted: true }),
		);

		const result = await Byog.deleteCollection(ctx, {
			database: 'acme_corp',
			collection: 'default',
		});

		expect(result).toEqual({ collection: 'default', deleted: true });
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('DELETE');
		expect(options.url).toBe('/byog/collections');
		expect(options.body).toEqual({
			database: 'acme_corp',
			collection: 'default',
		});
	});

	it('createDatabase POSTs the BYOG database name', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({ database: 'graphs', status: 'provisioning' }),
		);

		const result = await Byog.createDatabase(ctx, { database: 'graphs' });

		expect(result).toEqual({ database: 'graphs', status: 'provisioning' });
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/byog/databases');
		expect(options.body).toEqual({ database: 'graphs' });
	});

	it('deleteDatabase DELETEs with the name in the body', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({ deleted: true, deleted_collections: ['default'] }),
		);

		const result = await Byog.deleteDatabase(ctx, { database: 'graphs' });

		expect(result).toEqual({ deleted: true, deleted_collections: ['default'] });
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('DELETE');
		expect(options.url).toBe('/byog/databases');
		expect(options.body).toEqual({ database: 'graphs' });
	});

	it('query runs Cypher on a BYOG database, replay-safe', async () => {
		const rows = [{ n: 2 }];
		mockRequest.mockResolvedValueOnce(envelope(rows));

		const result = await Byog.query(ctx, {
			database: 'graphs',
			query: 'MATCH (n) RETURN n LIMIT 1',
		});

		expect(result).toEqual(rows);
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/byog/query');
		expect(options.body).toEqual({
			database: 'graphs',
			query: 'MATCH (n) RETURN n LIMIT 1',
		});
		mockRequest.mockResolvedValueOnce({
			success: false,
			error: { code: 'INTERNAL', message: 'boom' },
		});
		await expect(
			Byog.query(ctx, {
				database: 'graphs',
				query: 'MATCH (n) RETURN n LIMIT 1',
			}),
		).rejects.toMatchObject({ replaySafe: false, code: 'INTERNAL' });
	});
});

describe('connectors', () => {
	it('list GETs connectors with provider filters, bare', async () => {
		const bare = {
			connectors: [{ connector_id: 'conn_1', provider: 'slack' }],
		};
		mockRequest.mockResolvedValueOnce(bare);

		const result = await Connectors.list(ctx, {
			provider: 'slack',
			include: 'health',
		});

		expect(result).toEqual(bare);
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('GET');
		expect(options.url).toBe('/connectors');
		expect(options.query).toEqual({ provider: 'slack', include: 'health' });
	});

	it('create POSTs the connector settings, bare', async () => {
		const bare = { connector_id: 'conn_1', provider: 'slack' };
		mockRequest.mockResolvedValueOnce(bare);

		const result = await Connectors.create(ctx, {
			provider: 'slack',
			database: 'acme_corp',
			credentials: { bot_token: 'xoxb-test' },
		});

		expect(result).toEqual(bare);
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/connectors');
		expect(options.body).toEqual({
			provider: 'slack',
			database: 'acme_corp',
			credentials: { bot_token: 'xoxb-test' },
		});
	});

	it('providers GETs one provider schema, bare', async () => {
		const bare = { provider: 'slack', connector_type: 'slack' };
		mockRequest.mockResolvedValueOnce(bare);

		const result = await Connectors.providers(ctx, { id: 'slack' });

		expect(result).toEqual(bare);
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('GET');
		expect(options.url).toBe('/connectors/providers');
		expect(options.query).toEqual({ id: 'slack' });
	});

	it('get encodes the connector id segment, bare', async () => {
		const bare = { connector_id: 'conn/1', provider: 'slack' };
		mockRequest.mockResolvedValueOnce(bare);

		const result = await Connectors.get(ctx, { id: 'conn/1' });

		expect(result).toEqual(bare);
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('GET');
		expect(options.url).toBe('/connectors/conn%2F1');
	});

	it('update PATCHes the connector, bare', async () => {
		const bare = { connector_id: 'conn_1', custom_instructions_updated: true };
		mockRequest.mockResolvedValueOnce(bare);

		const result = await Connectors.update(ctx, {
			id: 'conn_1',
			custom_instructions: 'Skip memes.',
			sync_interval_seconds: 3600,
		});

		expect(result).toEqual(bare);
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('PATCH');
		expect(options.url).toBe('/connectors/conn_1');
		expect(options.body).toEqual({
			custom_instructions: 'Skip memes.',
			sync_interval_seconds: 3600,
		});
	});

	it('delete encodes the connector id segment, bare', async () => {
		const bare = { connector_id: 'conn_1', deleted: true };
		mockRequest.mockResolvedValueOnce(bare);

		const result = await Connectors.delete(ctx, { id: 'conn_1' });

		expect(result).toEqual(bare);
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('DELETE');
		expect(options.url).toBe('/connectors/conn_1');
		expect(options.body).toBeUndefined();
	});

	it('configure POSTs the resource selection, bare', async () => {
		const bare = { connector_id: 'conn_1', configured: 1 };
		mockRequest.mockResolvedValueOnce(bare);

		const result = await Connectors.configure(ctx, {
			id: 'conn_1',
			resources: [{ resource_id: 'C123' }],
			lookback_days: 30,
		});

		expect(result).toEqual(bare);
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/connectors/conn_1/configure');
		expect(options.body).toEqual({
			resources: [{ resource_id: 'C123' }],
			lookback_days: 30,
		});
	});

	it('discover GETs resources with pagination, bare', async () => {
		const bare = {
			resources: [{ id: 'C123', name: 'general', resource_type: 'channel' }],
			has_more: false,
		};
		mockRequest.mockResolvedValueOnce(bare);

		const result = await Connectors.discover(ctx, {
			id: 'conn_1',
			cursor: 'next',
			limit: 50,
		});

		expect(result).toEqual(bare);
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('GET');
		expect(options.url).toBe('/connectors/conn_1/discover');
		expect(options.query).toEqual({ cursor: 'next', limit: 50 });
	});

	it('pause POSTs without a body, bare', async () => {
		const bare = { connector_id: 'conn_1', paused: true };
		mockRequest.mockResolvedValueOnce(bare);

		const result = await Connectors.pause(ctx, { id: 'conn_1' });

		expect(result).toEqual(bare);
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/connectors/conn_1/pause');
		expect(options.body).toBeUndefined();
	});

	it('resume POSTs without a body, bare', async () => {
		const bare = { connector_id: 'conn_1', paused: false };
		mockRequest.mockResolvedValueOnce(bare);

		const result = await Connectors.resume(ctx, { id: 'conn_1' });

		expect(result).toEqual(bare);
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/connectors/conn_1/resume');
		expect(options.body).toBeUndefined();
	});

	it('status GETs the connector status, bare', async () => {
		const bare = { connector_id: 'conn_1', status: 'healthy' };
		mockRequest.mockResolvedValueOnce(bare);

		const result = await Connectors.status(ctx, { id: 'conn_1' });

		expect(result).toEqual(bare);
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('GET');
		expect(options.url).toBe('/connectors/conn_1/status');
	});

	it('sync POSTs and returns the run id, bare', async () => {
		const bare = { run_id: 'run_1' };
		mockRequest.mockResolvedValueOnce(bare);

		const result = await Connectors.sync(ctx, { id: 'conn_1' });

		expect(result).toEqual(bare);
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/connectors/conn_1/sync');
		expect(options.body).toBeUndefined();
	});

	it('listResources GETs the indexed resources, bare', async () => {
		const bare = {
			resources: [{ resource_id: 'C123', connector_id: 'conn_1' }],
		};
		mockRequest.mockResolvedValueOnce(bare);

		const result = await Connectors.listResources(ctx, { id: 'conn_1' });

		expect(result).toEqual(bare);
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('GET');
		expect(options.url).toBe('/connectors/conn_1/resources');
	});

	it('createResource POSTs the resource settings, bare', async () => {
		const bare = { resource_id: 'C123' };
		mockRequest.mockResolvedValueOnce(bare);

		const result = await Connectors.createResource(ctx, {
			id: 'conn_1',
			resource_id: 'C123',
			resource_type: 'channel',
			acl: ['group:eng'],
		});

		expect(result).toEqual(bare);
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/connectors/conn_1/resources');
		expect(options.body).toEqual({
			resource_id: 'C123',
			resource_type: 'channel',
			acl: ['group:eng'],
		});
	});

	it('deleteResource encodes connector and resource segments, bare', async () => {
		const bare = { connector_id: 'conn_1', resource_id: 'C1/2', deleted: true };
		mockRequest.mockResolvedValueOnce(bare);

		const result = await Connectors.deleteResource(ctx, {
			id: 'conn_1',
			resource_id: 'C1/2',
		});

		expect(result).toEqual(bare);
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('DELETE');
		expect(options.url).toBe('/connectors/conn_1/resources/C1%2F2');
	});

	it('updateResource PATCHes the resource acl, bare', async () => {
		const bare = { connector_id: 'conn_1', resource_id: 'C123' };
		mockRequest.mockResolvedValueOnce(bare);

		const result = await Connectors.updateResource(ctx, {
			id: 'conn_1',
			resource_id: 'C123',
			acl: ['group:eng'],
		});

		expect(result).toEqual(bare);
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('PATCH');
		expect(options.url).toBe('/connectors/conn_1/resources/C123');
		expect(options.body).toEqual({ acl: ['group:eng'] });
	});
});

describe('feedback', () => {
	it('create POSTs the feedback with the envelope', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({ recorded: true, feedback_id: 'fb_1' }),
		);

		const result = await Feedback.create(ctx, {
			request_id: '3f2504e0-4f89-11d3-9a0c-0305e82c3301',
			rating: 'positive',
			feedback: 'Great answer',
			database: 'acme_corp',
		});

		expect(result).toEqual({ recorded: true, feedback_id: 'fb_1' });
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/feedback');
		expect(options.body).toEqual({
			request_id: '3f2504e0-4f89-11d3-9a0c-0305e82c3301',
			rating: 'positive',
			feedback: 'Great answer',
			database: 'acme_corp',
		});
	});
});

describe('webhooks', () => {
	it('register POSTs the endpoint URL and asks for a generated secret', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({
				registered: true,
				url: 'https://example.com/hooks',
				signing_secret_configured: true,
				signing_secret: 'test-generated-secret',
			}),
		);

		const result = await Webhooks.register(ctx, {
			url: 'https://example.com/hooks',
			generate_signing_secret: true,
		});

		expect(result).toEqual({
			registered: true,
			url: 'https://example.com/hooks',
			signing_secret_configured: true,
			signing_secret: 'test-generated-secret',
		});
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/webhooks/indexing');
		expect(options.body).toEqual({
			url: 'https://example.com/hooks',
			generate_signing_secret: true,
		});
	});

	it('get GETs the single registration', async () => {
		mockRequest.mockResolvedValueOnce(envelope({ registered: true }));

		const result = await Webhooks.get(ctx, {});

		expect(result).toEqual({ registered: true });
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('GET');
		expect(options.url).toBe('/webhooks/indexing');
	});

	it('delete DELETEs the single registration', async () => {
		mockRequest.mockResolvedValueOnce(envelope({ deleted: true }));

		const result = await Webhooks.delete(ctx, {});

		expect(result).toEqual({ deleted: true });
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('DELETE');
		expect(options.url).toBe('/webhooks/indexing');
	});

	it('listDeliveries GETs deliveries with filters', async () => {
		const deliveries = [{ delivery_id: 'del_1', status: 'failed' }];
		mockRequest.mockResolvedValueOnce(envelope({ deliveries }));

		const result = await Webhooks.listDeliveries(ctx, {
			limit: 20,
			status: 'failed',
		});

		expect(result).toEqual({ deliveries });
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('GET');
		expect(options.url).toBe('/webhooks/indexing/deliveries');
		expect(options.query).toEqual({ limit: 20, status: 'failed' });
	});

	it('getDelivery encodes the delivery id segment', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({ delivery_id: 'del/7', status: 'delivered' }),
		);

		const result = await Webhooks.getDelivery(ctx, { delivery_id: 'del/7' });

		expect(result).toEqual({ delivery_id: 'del/7', status: 'delivered' });
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('GET');
		expect(options.url).toBe('/webhooks/indexing/deliveries/del%2F7');
	});

	it('retryDelivery POSTs the retry route of an encoded delivery id', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({ delivery_id: 'del/7', queued: true }),
		);

		const result = await Webhooks.retryDelivery(ctx, { delivery_id: 'del/7' });

		expect(result).toEqual({ delivery_id: 'del/7', queued: true });
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/webhooks/indexing/deliveries/del%2F7/retry');
		expect(options.body).toBeUndefined();
	});

	it('setSigningSecret POSTs the secret in the body only', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({ signing_secret: 'whsec_generated', generated: true }),
		);

		const result = await Webhooks.setSigningSecret(ctx, {
			signing_secret: 'whsec_0123456789abcdef',
		});

		expect(result).toEqual({
			signing_secret: 'whsec_generated',
			generated: true,
		});
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/webhooks/indexing/signing-secret');
		expect(options.body).toEqual({
			signing_secret: 'whsec_0123456789abcdef',
		});
	});

	it('disableSigningSecret DELETEs the secret', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({ registered: true, signing_secret_configured: false }),
		);

		const result = await Webhooks.disableSigningSecret(ctx, {});

		expect(result).toEqual({
			registered: true,
			signing_secret_configured: false,
		});
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('DELETE');
		expect(options.url).toBe('/webhooks/indexing/signing-secret');
	});

	it('test POSTs a test delivery', async () => {
		mockRequest.mockResolvedValueOnce(
			envelope({ delivered: true, status_code: 200 }),
		);

		const result = await Webhooks.test(ctx, {});

		expect(result).toEqual({ delivered: true, status_code: 200 });
		const [config, options] = lastCall();
		expectAuth(config);
		expect(options.method).toBe('POST');
		expect(options.url).toBe('/webhooks/indexing/test');
		expect(options.body).toBeUndefined();
	});
});
