import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { ElasticsearchContext } from './index';
import { createElasticsearchOperation } from './index';

const ctx = {
	key: 'encoded-api-key-fixture',
	options: { instanceUrl: 'https://search.example.com' },
	$getAccountId: async () => 'test-account',
} as ElasticsearchContext;
afterEach(() => jest.restoreAllMocks());

it('uses the last search hit sort values as search_after for the next page', async () => {
	const document = {
		_index: 'checkout-events',
		_id: 'checkout-17',
		sort: [1710000000000, 'checkout-17'],
	};
	const first = {
		took: 5,
		timed_out: false,
		_shards: { total: 1, successful: 1, skipped: 0, failed: 0 },
		hits: { total: { value: 2, relation: 'eq' }, hits: [document] },
	};
	const last = { ...first, hits: { ...first.hits, hits: [] } };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(last));
	const search = createElasticsearchOperation('search.queryIndex');
	const result = await search(ctx, {
		index: 'checkout-events',
		size: 1,
		sort: ['timestamp', 'eventId'],
	});
	expect(result).toEqual(first);
	const searchAfter = result?.hits?.hits?.[0]?.sort;
	if (!searchAfter) throw new Error('Expected the last search hit sort values');
	await expect(
		search(ctx, {
			index: 'checkout-events',
			size: 1,
			sort: ['timestamp', 'eventId'],
			search_after: searchAfter,
		}),
	).resolves.toEqual(last);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://search.example.com/checkout-events/_search',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://search.example.com/checkout-events/_search',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(fetch.mock.calls[1]?.[1]?.body))).toEqual({
		size: 1,
		sort: ['timestamp', 'eventId'],
		search_after: [1710000000000, 'checkout-17'],
	});
});

it('keeps the Elasticsearch error reason and classifies missing indices', async () => {
	const error = {
		error: {
			type: 'index_not_found_exception',
			reason: 'no such index [checkout-events]',
		},
		status: 404,
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(error, { status: 404 }));
	const result = await createElasticsearchOperation('indices.get')(ctx, {
		index: 'checkout-events',
	}).catch((failure: unknown) => failure);
	expect(fetch).toHaveBeenCalledWith(
		'https://search.example.com/checkout-events',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(result).toBeInstanceOf(ApiError);
	expect(result).toMatchObject({
		status: 404,
		message: 'Elasticsearch 404: no such index [[REDACTED]]',
	});
	expect(errorHandlers.NOT_FOUND_ERROR.match(result as Error)).toBe(true);
});

it('puts the Elasticsearch document directly in the JSON body', async () => {
	const body = { service: 'checkout', status: 'queued' };
	const response = {
		_index: 'checkout-events',
		_id: 'checkout-17',
		result: 'created',
		_version: 1,
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(response, { status: 201 }));
	await expect(
		createElasticsearchOperation('documents.index')(ctx, {
			index: 'checkout-events',
			id: 'checkout-17',
			body,
		}),
	).resolves.toEqual(response);
	expect(fetch).toHaveBeenCalledWith(
		'https://search.example.com/checkout-events/_doc/checkout-17',
		expect.objectContaining({
			method: 'PUT',
			body: '{"service":"checkout","status":"queued"}',
		}),
	);
});

it('deletes one document and preserves the documented result', async () => {
	const response = {
		_index: 'checkout-events',
		_id: 'checkout-17',
		result: 'deleted',
		_version: 2,
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(response));
	await expect(
		createElasticsearchOperation('documents.delete')(ctx, {
			index: 'checkout-events',
			id: 'checkout-17',
		}),
	).resolves.toEqual(response);
	expect(fetch).toHaveBeenCalledWith(
		'https://search.example.com/checkout-events/_doc/checkout-17',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('uses the documented ApiKey scheme on the cluster info endpoint', async () => {
	const response = {
		name: 'node-1',
		cluster_name: 'checkout-search',
		version: { number: '9.5.0' },
		tagline: 'You Know, for Search',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(response));
	await expect(
		createElasticsearchOperation('cluster.info')(ctx, {}),
	).resolves.toEqual(response);
	expect(fetch).toHaveBeenCalledWith(
		'https://search.example.com/',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('Authorization'),
	).toBe('ApiKey encoded-api-key-fixture');
});

it('sends bulk lines as NDJSON without JSON-encoding the stream', async () => {
	const body =
		'{"index":{"_index":"checkout-events","_id":"checkout-17"}}\n{"status":"queued"}\n';
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ took: 1, errors: false, items: [] }));
	await createElasticsearchOperation('documents.bulk')(ctx, { body });
	expect(fetch).toHaveBeenCalledWith(
		'https://search.example.com/_bulk',
		expect.objectContaining({ method: 'POST', body }),
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('Content-Type'),
	).toBe('application/x-ndjson');
});
