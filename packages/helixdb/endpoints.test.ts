import { ApiError, request } from 'corsair/http';
import { helixdbEndpointsNested as api } from './endpoints';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = jest.mocked(request);
const ctx = {
	key: 'test-key',
	options: {
		baseUrl: 'https://gateway.example.com/ignored',
		databaseId: 'db1',
	},
};

const calls: {
	name: string;
	run: () => Promise<unknown>;
	method: string;
	url: string;
	query?: Record<string, unknown>;
	body?: Record<string, unknown>;
	headers?: Record<string, string>;
	response: unknown;
	expect: unknown;
}[] = [
	{
		name: 'runs a native query',
		run: () =>
			api.query.run(ctx as never, {
				request_type: 'read',
				query: { read: { entries: [], returns: ['node_count'] } },
				query_name: 'node_count',
				require_writer: true,
			}),
		method: 'POST',
		url: '/v2/query',
		body: {
			request_type: 'read',
			query: { read: { entries: [], returns: ['node_count'] } },
			query_name: 'node_count',
		},
		headers: { 'X-Helix-Require-Writer': 'true' },
		response: { node_count: 2 },
		expect: { node_count: 2 },
	},
	{
		name: 'runs cypher',
		run: () =>
			api.cypher.run(ctx as never, {
				query: 'MATCH (n:Person) RETURN n.name AS name',
				parameters: { age: 30 },
			}),
		method: 'POST',
		url: '/v2/cypher',
		body: {
			query: 'MATCH (n:Person) RETURN n.name AS name',
			parameters: { age: 30 },
		},
		response: { columns: ['name'], rows: [['Ada']] },
		expect: { columns: ['name'], rows: [['Ada']] },
	},
	{
		name: 'explains cypher',
		run: () =>
			api.cypher.explain(ctx as never, {
				query: 'MATCH (n:Person) RETURN n.name AS name',
			}),
		method: 'POST',
		url: '/v2/cypher/explain',
		body: { query: 'MATCH (n:Person) RETURN n.name AS name' },
		response: { plan: 'scan' },
		expect: { plan: 'scan' },
	},
	{
		name: 'runs sql',
		run: () =>
			api.sql.run(ctx as never, {
				query: 'SELECT p.name FROM people p WHERE p.born > ?',
				parameters: [1900],
				mappings: { tables: { people: 'Person' } },
			}),
		method: 'POST',
		url: '/v2/sql',
		body: {
			query: 'SELECT p.name FROM people p WHERE p.born > ?',
			parameters: [1900],
			mappings: { tables: { people: 'Person' } },
		},
		response: { columns: ['name'], rows: [['Ada']] },
		expect: { columns: ['name'], rows: [['Ada']] },
	},
	{
		name: 'explains sql',
		run: () =>
			api.sql.explain(ctx as never, { query: 'SELECT p.name FROM people p' }),
		method: 'POST',
		url: '/v2/sql/explain',
		body: { query: 'SELECT p.name FROM people p' },
		response: { plan: 'scan' },
		expect: { plan: 'scan' },
	},
	{
		name: 'reads diagnostics',
		run: () => api.diagnostics.get(ctx as never, { audit: 'labels' }),
		method: 'GET',
		url: '/v2/diagnostics',
		query: { audit: 'labels' },
		response: { storage: 'open' },
		expect: { storage: 'open' },
	},
	{
		name: 'checks local liveness',
		run: () => api.health.live(ctx as never, {}),
		method: 'GET',
		url: '/healthz',
		response: { status: 'ok' },
		expect: { ok: true },
	},
	{
		name: 'checks readiness',
		run: () => api.health.ready(ctx as never, {}),
		method: 'GET',
		url: '/readyz',
		response: { status: 'ok' },
		expect: { ok: true },
	},
	{
		name: 'checks the cloud gateway',
		run: () => api.health.gateway(ctx as never, {}),
		method: 'GET',
		url: '/health',
		response: { status: 'ok' },
		expect: { ok: true },
	},
];

describe('helixdb endpoints', () => {
	beforeEach(() => mockRequest.mockReset());

	it.each(calls)('$name', async (call) => {
		mockRequest.mockResolvedValue(call.response);
		await expect(call.run()).resolves.toEqual(call.expect);
		const sent = mockRequest.mock.calls[0];
		expect(sent?.[0]?.BASE).toBe('https://gateway.example.com');
		expect(sent?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer test-key',
			'X-Helix-Database-Id': 'db1',
			...call.headers,
		});
		expect(sent?.[0]?.TOKEN).toBeUndefined();
		expect(sent?.[1]).toMatchObject({
			method: call.method,
			url: call.url,
			...(call.query ? { query: call.query } : {}),
			...(call.body ? { body: call.body } : {}),
		});
	});

	it('allows a loopback server and omits an empty database id', async () => {
		mockRequest.mockResolvedValue({});
		await api.health.ready(
			{
				key: 'test-key',
				options: { baseUrl: 'http://127.0.0.1:6969', databaseId: '  ' },
			} as never,
			{},
		);
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe('http://127.0.0.1:6969');
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer test-key',
		});
	});

	it('rejects a public http origin before calling', async () => {
		await expect(
			api.health.ready(
				{
					key: 'test-key',
					options: { baseUrl: 'http://example.com' },
				} as never,
				{},
			),
		).rejects.toThrow(/https/);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('rejects a database id with a slash', async () => {
		await expect(
			api.health.ready(
				{
					key: 'test-key',
					options: {
						baseUrl: 'https://gateway.example.com',
						databaseId: 'db/other',
					},
				} as never,
				{},
			),
		).rejects.toThrow(/databaseId/);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('strips the provider body from a failed call', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'POST',
					url: 'https://gateway.example.com/v2/cypher?key=secret',
				},
				{
					url: 'https://gateway.example.com/v2/cypher?key=secret',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { error: 'unauthorized', msg: 'bad key' },
				},
				'bad',
			),
		);
		await expect(
			api.cypher.run(ctx as never, { query: 'MATCH (n) RETURN n' }),
		).rejects.toMatchObject({ status: 401, body: undefined, url: '' });
	});
});

describe('helixdb risk levels', () => {
	it('asks before running any statement', async () => {
		const { helixdbEndpointMeta } = await import('./index');
		expect(helixdbEndpointMeta['query.run'].riskLevel).toBe('destructive');
		expect(helixdbEndpointMeta['cypher.run'].riskLevel).toBe('destructive');
		expect(helixdbEndpointMeta['sql.run'].riskLevel).toBe('destructive');
		expect(helixdbEndpointMeta['cypher.explain'].riskLevel).toBe('read');
	});
});
