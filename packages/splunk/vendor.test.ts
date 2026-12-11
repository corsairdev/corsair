import { ApiError } from 'corsair/http';
import { createSplunkOperation } from './endpoints';
import type { SplunkContext } from './index';
import { splunk } from './index';

const base = 'https://splunk.sandbox.example:8089';
const ctx = {
	key: 'fixture-token',
	options: { instanceUrl: base },
	$getAccountId: async () => 'fixture-account',
} as SplunkContext;
const mockFetch = jest.spyOn(globalThis, 'fetch');
const json = (value: unknown, status = 200) =>
	new Response(JSON.stringify(value), {
		status,
		headers: { 'content-type': 'application/json' },
	});
afterEach(() => mockFetch.mockReset());

it('pages through the offset from the server response', async () => {
	const first = {
		entry: [{ name: 'main', content: { datatype: 'event' } }],
		paging: { total: 2, offset: 0, perPage: 1 },
	};
	const next = {
		entry: [{ name: '_internal', content: { datatype: 'event' } }],
		paging: { total: 2, offset: 1, perPage: 1 },
	};
	mockFetch
		.mockResolvedValueOnce(json(first))
		.mockResolvedValueOnce(json(next));
	const list = createSplunkOperation('indexes.list');
	const response = await list(ctx, { count: 1, offset: 0 });
	expect(response).toEqual(first);
	const offset =
		(response.paging?.offset ?? 0) + (response.paging?.perPage ?? 0);
	expect(await list(ctx, { count: 1, offset })).toEqual(next);
	expect(mockFetch).toHaveBeenNthCalledWith(
		1,
		'https://splunk.sandbox.example:8089/services/data/indexes?count=1&offset=0&output_mode=json',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(mockFetch).toHaveBeenNthCalledWith(
		2,
		'https://splunk.sandbox.example:8089/services/data/indexes?count=1&offset=1&output_mode=json',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('keeps the published output-mode error reason and status', async () => {
	mockFetch.mockResolvedValueOnce(
		json(
			{
				messages: [
					{
						type: 'WARN',
						text: "Output mode 'csv' is not supported for this endpoint.",
					},
				],
			},
			400,
		),
	);
	const error: unknown = await createSplunkOperation('server.getInfo')(
		ctx,
		{},
	).catch((err: unknown) => err);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 400,
		message: expect.stringContaining(
			"Output mode 'csv' is not supported for this endpoint.",
		),
	});
	expect(JSON.stringify(error)).not.toContain('fixture-token');
});

it('starts a search job with the published form parameters', async () => {
	mockFetch.mockResolvedValueOnce(json({ sid: 'mysearch_02151949' }, 201));
	expect(
		await createSplunkOperation('jobs.create')(ctx, {
			search: 'search index=_internal source=*/metrics.log',
			id: 'mysearch_02151949',
			max_count: 50000,
			status_buckets: 300,
		}),
	).toEqual({ sid: 'mysearch_02151949' });
	expect(mockFetch).toHaveBeenCalledWith(
		'https://splunk.sandbox.example:8089/services/search/jobs?output_mode=json',
		expect.objectContaining({
			method: 'POST',
			body: 'search=search+index%3D_internal+source%3D*%2Fmetrics.log&id=mysearch_02151949&max_count=50000&status_buckets=300',
		}),
	);
	const headers = new Headers(mockFetch.mock.calls[0]?.[1]?.headers);
	expect(headers.get('content-type')).toBe('application/x-www-form-urlencoded');
});

it('deletes a job using the documented job path with no request body', async () => {
	mockFetch.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await createSplunkOperation('jobs.delete')(ctx, {
			search_id: 'mysearch_02151949',
		}),
	).toEqual({ success: true });
	expect(mockFetch).toHaveBeenCalledWith(
		'https://splunk.sandbox.example:8089/services/search/jobs/mysearch_02151949?output_mode=json',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('sends the bound token and permits the documented session key scheme', async () => {
	mockFetch
		.mockResolvedValueOnce(json({ entry: [] }))
		.mockResolvedValueOnce(json({ entry: [] }));
	await createSplunkOperation('server.getInfo')(ctx, {});
	expect(mockFetch).toHaveBeenNthCalledWith(
		1,
		'https://splunk.sandbox.example:8089/services/server/info?output_mode=json',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(mockFetch.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Bearer fixture-token');
	await createSplunkOperation('server.getInfo')(
		{ ...ctx, options: { ...ctx.options, authScheme: 'Splunk' } },
		{},
	);
	expect(
		new Headers(mockFetch.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe('Splunk fixture-token');
	expect(splunk().id).toBe('splunk');
});

it('redacts an echoed form value from the response error', async () => {
	const search = 'search index=fixture confidential';
	mockFetch.mockResolvedValueOnce(
		json(
			{ messages: [{ type: 'ERROR', text: `Invalid search: ${search}` }] },
			400,
		),
	);
	const error: unknown = await createSplunkOperation('jobs.create')(ctx, {
		search,
	}).catch((err: unknown) => err);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 400,
		message: 'Splunk 400: Invalid search: [REDACTED]',
	});
	expect(JSON.stringify(error)).not.toContain(search);
});

it('validates job control arguments and supports preview actions', async () => {
	const control = createSplunkOperation('jobs.control');
	await expect(
		control(ctx, { search_id: 'mysearch_02151949', action: 'setttl' }),
	).rejects.toThrow(/ttl/);
	await expect(
		control(ctx, {
			search_id: 'mysearch_02151949',
			action: 'setpriority',
			priority: 11,
		}),
	).rejects.toThrow(/priority/);
	expect(mockFetch).not.toHaveBeenCalled();
	mockFetch.mockResolvedValueOnce(json({ messages: [] }));
	await control(ctx, {
		search_id: 'mysearch_02151949',
		action: 'enablepreview',
	});
	expect(mockFetch).toHaveBeenCalledWith(
		'https://splunk.sandbox.example:8089/services/search/jobs/mysearch_02151949/control?output_mode=json',
		expect.objectContaining({ method: 'POST', body: 'action=enablepreview' }),
	);
});

it('redacts a partial email echo from a search error', async () => {
	mockFetch.mockResolvedValueOnce(
		json(
			{ messages: [{ type: 'ERROR', text: 'Bad filter for ada@example.com' }] },
			400,
		),
	);
	const error: unknown = await createSplunkOperation('jobs.create')(ctx, {
		search: 'search user="ADA@EXAMPLE.COM"',
	}).catch((err: unknown) => err);
	expect(error).toMatchObject({
		status: 400,
		message: 'Splunk 400: Bad filter for [REDACTED]',
	});
	expect(JSON.stringify(error)).not.toContain('ada@example.com');
});
