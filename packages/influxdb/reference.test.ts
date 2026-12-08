import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { influxdb } from './index';

// InfluxDB OSS v2 Buckets, Authentication, and quick-start request forms.
const instanceUrl = 'http://localhost:8086';
const key = 'mock-only-influx-token';
const bucketID = 'ea58d6b0cbd4a3ad';
const orgID = '1a2b3c4d5e6f7a8b';

function connect() {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	const corsair = createCorsair({ plugins: [influxdb({ instanceUrl, key })] });
	return { fetchMock, api: corsair.influxdb.api };
}

afterEach(() => jest.restoreAllMocks());

it('passes the InfluxDB Token scheme on the documented bucket read', async () => {
	const { fetchMock, api } = connect();
	const bucket = {
		id: bucketID,
		name: 'get-started',
		orgID,
		retentionRules: [],
	};
	fetchMock.mockResolvedValueOnce(Response.json(bucket));
	await expect(api.buckets.get({ bucketID })).resolves.toEqual(bucket);
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('http://localhost:8086/api/v2/buckets/ea58d6b0cbd4a3ad');
	expect(init?.method).toBe('GET');
	expect(new Headers(init?.headers).get('authorization')).toBe(
		'Token mock-only-influx-token',
	);
	expect(init?.body).toBeUndefined();
});

it('uses the provider next-link offset to request another page of buckets', async () => {
	const { fetchMock, api } = connect();
	const first = {
		links: {
			self: '/api/v2/buckets?offset=0&limit=1',
			next: '/api/v2/buckets?offset=1&limit=1',
		},
		buckets: [{ id: bucketID, name: 'get-started', orgID }],
	};
	const second = {
		links: { self: '/api/v2/buckets?offset=1&limit=1' },
		buckets: [{ id: '2421d833f7223bab', name: '_monitoring', orgID }],
	};
	fetchMock
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const page = await api.buckets.list({ offset: 0, limit: 1 });
	expect(page).toEqual(first);
	const next = new URL(String(page.links?.next), instanceUrl);
	await expect(
		api.buckets.list({
			offset: Number(next.searchParams.get('offset')),
			limit: 1,
		}),
	).resolves.toEqual(second);
	expect(
		fetchMock.mock.calls.map(([url, init]) => [url, init?.method]),
	).toEqual([
		['http://localhost:8086/api/v2/buckets?offset=0&limit=1', 'GET'],
		['http://localhost:8086/api/v2/buckets?offset=1&limit=1', 'GET'],
	]);
});

it('writes the quick-start point as plain line protocol', async () => {
	const { fetchMock, api } = connect();
	fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(
		api.points.write({
			org: 'demo-org',
			bucket: 'get-started',
			precision: 's',
			lineProtocol: 'home,room=Kitchen temp=21.0 1641024000',
		}),
	).resolves.toEqual({ success: true });
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe(
		'http://localhost:8086/api/v2/write?org=demo-org&bucket=get-started&precision=s',
	);
	expect(init?.method).toBe('POST');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'text/plain; charset=utf-8',
	);
	expect(init?.body).toBe('home,room=Kitchen temp=21.0 1641024000');
});

it('uses the documented delete route with no request body', async () => {
	const { fetchMock, api } = connect();
	fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(api.buckets.delete({ bucketID })).resolves.toEqual({
		success: true,
	});
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('http://localhost:8086/api/v2/buckets/ea58d6b0cbd4a3ad');
	expect(init?.method).toBe('DELETE');
	expect(init?.body).toBeUndefined();
});

it('retains the provider reason on a documented unauthorized response', async () => {
	const { fetchMock, api } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.json(
			{ code: 'unauthorized', message: 'unauthorized access' },
			{ status: 401 },
		),
	);
	const result = await api.buckets
		.list({ limit: 1 })
		.catch((error: unknown) => error);
	expect(result).toBeInstanceOf(ApiError);
	expect(errorHandlers.AUTH_ERROR.match(result as ApiError)).toBe(true);
	expect(result).toMatchObject({
		status: 401,
		message: 'InfluxDB 401: unauthorized access',
	});
	expect(fetchMock.mock.calls[0]?.[0]).toBe(
		'http://localhost:8086/api/v2/buckets?limit=1',
	);
	expect(fetchMock.mock.calls[0]?.[1]?.method).toBe('GET');
});

it('requests and preserves annotated query CSV', async () => {
	const { fetchMock, api } = connect();
	const query = 'from(bucket: "get-started") |> range(start: -1h)';
	const text =
		'#datatype,string,long,double\n,result,table,_value\n,_result,0,21\n';
	fetchMock.mockResolvedValueOnce(
		new Response(text, { headers: { 'content-type': 'application/csv' } }),
	);
	await expect(api.query.run({ org: 'demo-org', query })).resolves.toEqual({
		text,
		contentType: 'application/csv',
	});
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('http://localhost:8086/api/v2/query?org=demo-org');
	expect(init?.method).toBe('POST');
	expect(new Headers(init?.headers).get('accept')).toBe('application/csv');
	expect(JSON.parse(String(init?.body))).toEqual({
		query: 'from(bucket: "get-started") |> range(start: -1h)',
	});
});

it('surfaces the documented annotated CSV error even after HTTP 200', async () => {
	const { fetchMock, api } = connect();
	fetchMock.mockResolvedValueOnce(
		new Response(
			'#datatype,string,long\n,error,reference\n,Failed to parse query,897\n',
			{ headers: { 'content-type': 'text/csv' } },
		),
	);
	await expect(
		api.query.run({ org: 'demo-org', query: 'from(bucket: "get-started")' }),
	).rejects.toMatchObject({
		status: 200,
		message: 'InfluxDB 200: Failed to parse query',
		body: { reference: '897' },
	});
});
