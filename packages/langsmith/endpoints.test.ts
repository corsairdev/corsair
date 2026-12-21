// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { operations } from './endpoints';
import { langsmith, langsmithEndpointSchemas } from './index';

const key = 'fixture-key';
const plugin = langsmith({
	key,
	workspaceId: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9327',
	region: 'eu',
});
const {
	langsmith: { api },
} = createCorsair({ plugins: [plugin] });
const base = 'https://eu.api.smith.langchain.com/api/';
const wire = () =>
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
		throw new Error('Unexpected request');
	});
afterEach(() => jest.restoreAllMocks());
type Case = {
	id: keyof typeof operations;
	call: () => Promise<unknown>;
	path: string;
	method: string;
	response: unknown;
	expected?: unknown;
	risk: string;
	body?: object;
	status?: number;
	binary?: boolean;
	form?: boolean;
};
// Includes published response examples from the provider reference.
const cases: Case[] = [
	{
		id: 'datasets.list',
		call: () =>
			api.datasets.list({ limit: 10, offset: 0, data_type: ['kv', 'chat'] }),
		response: [
			{
				tenant_id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9327',
				name: 'Support',
				id: '918add90-34db-4ff6-a194-630f41228fa3',
				data_type: 'kv',
				modified_at: '2025-01-01T00:00:00Z',
				session_count: 0,
			},
		],
		path: 'v1/datasets?offset=0&limit=10&data_type=kv&data_type=chat',
		method: 'GET',
		risk: 'read',
	},
	{
		id: 'datasets.get',
		call: () =>
			api.datasets.get({ dataset_id: '918add90-34db-4ff6-a194-630f41228fa3' }),
		response: {
			tenant_id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9327',
			name: 'Support',
			id: '918add90-34db-4ff6-a194-630f41228fa3',
			data_type: 'kv',
			modified_at: '2025-01-01T00:00:00Z',
			session_count: 0,
		},
		path: 'v1/datasets/918add90-34db-4ff6-a194-630f41228fa3',
		method: 'GET',
		risk: 'read',
	},
	{
		id: 'datasets.create',
		call: () => api.datasets.create({ name: 'Support', data_type: 'kv' }),
		response: {
			tenant_id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9327',
			name: 'Support',
			id: '918add90-34db-4ff6-a194-630f41228fa3',
			data_type: 'kv',
			modified_at: '2025-01-01T00:00:00Z',
			session_count: 0,
		},
		path: 'v1/datasets',
		method: 'POST',
		risk: 'write',
		body: { name: 'Support', data_type: 'kv' },
	},
	{
		id: 'datasets.update',
		call: () =>
			api.datasets.update({
				dataset_id: '918add90-34db-4ff6-a194-630f41228fa3',
				name: 'Support',
			}),
		response: {
			tenant_id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9327',
			name: 'Support',
			id: '918add90-34db-4ff6-a194-630f41228fa3',
			data_type: 'kv',
			modified_at: '2025-01-01T00:00:00Z',
			session_count: 0,
		},
		path: 'v1/datasets/918add90-34db-4ff6-a194-630f41228fa3',
		method: 'PATCH',
		risk: 'write',
		body: { name: 'Support' },
	},
	{
		id: 'datasets.versions',
		call: () =>
			api.datasets.versions({
				dataset_id: '918add90-34db-4ff6-a194-630f41228fa3',
				limit: 5,
				search: 'release',
			}),
		response: [{ tags: ['release'], as_of: '2025-01-01T00:00:00Z' }],
		path: 'v1/datasets/918add90-34db-4ff6-a194-630f41228fa3/versions?limit=5&search=release',
		method: 'GET',
		risk: 'read',
	},
	{
		id: 'datasets.getVersion',
		call: () =>
			api.datasets.getVersion({
				dataset_id: '918add90-34db-4ff6-a194-630f41228fa3',
				tag: 'release',
			}),
		response: { tags: ['release'], as_of: '2025-01-01T00:00:00Z' },
		path: 'v1/datasets/918add90-34db-4ff6-a194-630f41228fa3/version?tag=release',
		method: 'GET',
		risk: 'read',
	},
	{
		id: 'datasets.diff',
		call: () =>
			api.datasets.diff({
				dataset_id: '918add90-34db-4ff6-a194-630f41228fa3',
				from_version: 'baseline',
				to_version: 'release',
			}),
		response: {
			examples_added: ['018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9328'],
			examples_removed: [],
			examples_modified: [],
		},
		path: 'v1/datasets/918add90-34db-4ff6-a194-630f41228fa3/versions/diff?from_version=baseline&to_version=release',
		method: 'GET',
		risk: 'read',
	},
	{
		id: 'datasets.splits',
		call: () =>
			api.datasets.splits({
				dataset_id: '918add90-34db-4ff6-a194-630f41228fa3',
			}),
		response: ['train', 'test'],
		path: 'v1/datasets/918add90-34db-4ff6-a194-630f41228fa3/splits',
		method: 'GET',
		risk: 'read',
	},
	{
		id: 'examples.list',
		call: () =>
			api.examples.list({
				dataset: '918add90-34db-4ff6-a194-630f41228fa3',
				splits: ['train', 'test'],
				limit: 5,
			}),
		response: [
			{
				id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9328',
				dataset_id: '918add90-34db-4ff6-a194-630f41228fa3',
				name: 'Example',
				inputs: { question: 'Hours?' },
				outputs: { answer: 'Weekdays' },
			},
		],
		path: 'v1/examples?dataset=918add90-34db-4ff6-a194-630f41228fa3&splits=train&splits=test&limit=5',
		method: 'GET',
		risk: 'read',
	},
	{
		id: 'examples.count',
		call: () =>
			api.examples.count({ dataset: '918add90-34db-4ff6-a194-630f41228fa3' }),
		response: 1,
		path: 'v1/examples/count?dataset=918add90-34db-4ff6-a194-630f41228fa3',
		method: 'GET',
		risk: 'read',
	},
	{
		id: 'examples.get',
		call: () =>
			api.examples.get({ example_id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9328' }),
		response: {
			id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9328',
			dataset_id: '918add90-34db-4ff6-a194-630f41228fa3',
			name: 'Example',
			inputs: { question: 'Hours?' },
			outputs: { answer: 'Weekdays' },
		},
		path: 'v1/examples/018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9328',
		method: 'GET',
		risk: 'read',
	},
	{
		id: 'examples.create',
		call: () =>
			api.examples.create({
				dataset_id: '918add90-34db-4ff6-a194-630f41228fa3',
				inputs: { question: 'Hours?' },
				outputs: { answer: 'Weekdays' },
			}),
		response: {
			id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9328',
			dataset_id: '918add90-34db-4ff6-a194-630f41228fa3',
			name: 'Example',
			inputs: { question: 'Hours?' },
			outputs: { answer: 'Weekdays' },
		},
		path: 'v1/examples',
		method: 'POST',
		risk: 'write',
		body: {
			dataset_id: '918add90-34db-4ff6-a194-630f41228fa3',
			inputs: { question: 'Hours?' },
			outputs: { answer: 'Weekdays' },
		},
	},
	{
		id: 'projects.list',
		call: () =>
			api.projects.list({
				name_contains: 'Support +',
				type: ['PROJECT'],
				page_size: 10,
			}),
		response: {
			items: [
				{
					tenant_id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9327',
					name: 'Support',
					id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
					type: 'PROJECT',
					start_time: '2025-01-01T00:00:00Z',
					total_cost: '0.03',
				},
			],
			next_cursor: null,
		},
		path: 'v2/sessions?name_contains=Support+%2B&type=PROJECT&page_size=10',
		method: 'GET',
		risk: 'read',
	},
	{
		id: 'projects.get',
		call: () =>
			api.projects.get({
				session_id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
				include_stats: true,
			}),
		response: {
			tenant_id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9327',
			name: 'Support',
			id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
			type: 'PROJECT',
			start_time: '2025-01-01T00:00:00Z',
			total_cost: '0.03',
		},
		path: 'v2/sessions/f47ac10b-58cc-4372-a567-0e02b2c3d479?include_stats=true',
		method: 'GET',
		risk: 'read',
	},
	{
		id: 'projects.create',
		call: () => api.projects.create({ name: 'Support' }),
		response: {
			tenant_id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9327',
			name: 'Support',
			id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
			type: 'PROJECT',
			start_time: '2025-01-01T00:00:00Z',
			total_cost: '0.03',
		},
		path: 'v2/sessions',
		method: 'POST',
		risk: 'write',
		body: { name: 'Support', type: 'PROJECT' },
	},
	{
		id: 'projects.update',
		call: () =>
			api.projects.update({
				session_id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
				name: 'Support',
			}),
		response: {
			tenant_id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9327',
			name: 'Support',
			id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
			type: 'PROJECT',
			start_time: '2025-01-01T00:00:00Z',
			total_cost: '0.03',
		},
		path: 'v2/sessions/f47ac10b-58cc-4372-a567-0e02b2c3d479',
		method: 'PATCH',
		risk: 'write',
		body: { name: 'Support' },
	},
	{
		id: 'projects.delete',
		call: () =>
			api.projects.delete({
				session_id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
			}),
		response: { status: 204 },
		path: 'v2/sessions/f47ac10b-58cc-4372-a567-0e02b2c3d479',
		method: 'DELETE',
		risk: 'destructive',
	},
	{
		id: 'runs.query',
		call: () =>
			api.runs.query({
				project_ids: ['f47ac10b-58cc-4372-a567-0e02b2c3d479'],
				selects: ['NAME', 'STATUS'],
				page_size: 5,
			}),
		response: {
			items: [
				{
					id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9329',
					name: 'ChatOpenAI',
					status: 'SUCCESS',
				},
			],
			next_cursor: null,
		},
		path: 'v2/runs/query',
		method: 'POST',
		risk: 'read',
		body: {
			project_ids: ['f47ac10b-58cc-4372-a567-0e02b2c3d479'],
			selects: ['ID', 'NAME', 'STATUS'],
			page_size: 5,
		},
	},
	{
		id: 'runs.get',
		call: () =>
			api.runs.get({
				run_id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9329',
				project_id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
				selects: ['NAME', 'STATUS'],
			}),
		response: {
			id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9329',
			name: 'ChatOpenAI',
			status: 'SUCCESS',
		},
		path: 'v2/runs/018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9329?project_id=f47ac10b-58cc-4372-a567-0e02b2c3d479&selects=ID&selects=NAME&selects=STATUS',
		method: 'GET',
		risk: 'read',
	},
	{
		id: 'feedback.list',
		call: () =>
			api.feedback.list({
				session: ['f47ac10b-58cc-4372-a567-0e02b2c3d479'],
				key: ['correct'],
				limit: 10,
			}),
		response: [
			{
				id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9328',
				session_id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
				run_id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9329',
				key: 'correct',
				score: 1,
			},
		],
		path: 'v1/feedback?limit=10&session=f47ac10b-58cc-4372-a567-0e02b2c3d479&key=correct',
		method: 'GET',
		risk: 'read',
	},
	{
		id: 'feedback.get',
		call: () =>
			api.feedback.get({ feedback_id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9328' }),
		response: {
			id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9328',
			session_id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
			run_id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9329',
			key: 'correct',
			score: 1,
		},
		path: 'v1/feedback/018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9328',
		method: 'GET',
		risk: 'read',
	},
	{
		id: 'feedback.create',
		call: () =>
			api.feedback.create({
				session_id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
				run_id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9329',
				key: 'correct',
				score: 1,
			}),
		response: {
			id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9328',
			session_id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
			run_id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9329',
			key: 'correct',
			score: 1,
		},
		path: 'v1/feedback',
		method: 'POST',
		risk: 'write',
		body: {
			session_id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
			run_id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9329',
			key: 'correct',
			score: 1,
			extend_trace_retention: false,
		},
	},
	{
		id: 'feedback.update',
		call: () =>
			api.feedback.update({
				feedback_id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9328',
				score: 1,
			}),
		response: {
			id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9328',
			session_id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
			run_id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9329',
			key: 'correct',
			score: 1,
		},
		path: 'v1/feedback/018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9328',
		method: 'PATCH',
		risk: 'write',
		body: { score: 1 },
	},
	{
		id: 'annotationQueues.list',
		call: () => api.annotationQueues.list({ limit: 10, assigned_to_me: true }),
		response: [
			{
				tenant_id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9327',
				name: 'Support',
				id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9328',
				queue_type: 'single',
				total_runs: 10,
			},
		],
		path: 'v1/annotation-queues?limit=10&assigned_to_me=true',
		method: 'GET',
		risk: 'read',
	},
	{
		id: 'annotationQueues.get',
		call: () =>
			api.annotationQueues.get({
				queue_id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9328',
			}),
		response: {
			tenant_id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9327',
			name: 'Support',
			id: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9328',
			queue_type: 'single',
		},
		path: 'v1/annotation-queues/018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9328',
		method: 'GET',
		risk: 'read',
	},
];
it.each(cases)(
	'$id sends authenticated requests and validates results',
	async (c) => {
		const mock = wire().mockResolvedValueOnce(
			c.method === 'DELETE'
				? new Response(null, { status: 204 })
				: Response.json(c.response),
		);
		const value = await c.call();
		expect(value).toEqual(c.expected ?? c.response);
		expect(mock).toHaveBeenCalledTimes(1);
		const [address, init] = mock.mock.calls[0]!;
		expect(String(address)).toBe(base + c.path);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const headers = new Headers(init?.headers);
		expect(headers.get('X-API-Key')).toBe(key);
		expect(headers.get('X-Tenant-Id')).toBe(
			'018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9327',
		);
		if (c.body) expect(JSON.parse(String(init?.body))).toEqual(c.body);
		else expect(init?.body).toBeUndefined();
		expect(operations[c.id].riskLevel).toBe(c.risk);
	},
);
it('covers the complete endpoint map', () => {
	expect([...cases.map((c) => c.id), ...[]].sort()).toEqual(
		Object.keys(langsmithEndpointSchemas).sort(),
	);
});
it.each([307, 401, 403, 404, 429, 500])(
	'preserves HTTP %i and retry delay without leaks or replay',
	async (status) => {
		const mock = wire().mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const failure: unknown = await cases[16]!.call().catch((e: unknown) => e);
		expect(failure).toBeInstanceOf(ApiError);
		expect(failure).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(failure)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('rejects malformed successes without echoing the payload', async () => {
	wire()
		.mockResolvedValueOnce(Response.json({ error: key }))
		.mockResolvedValueOnce(new Response(key));
	await expect(api.datasets.list({})).rejects.toThrow('Unexpected');
	await expect(api.datasets.list({})).rejects.toThrow('Expected JSON');
});
it('rejects invalid arguments before sending', async () => {
	const mock = wire();
	await expect(api.feedback.list({})).rejects.toThrow();
	await expect(api.runs.query({})).rejects.toThrow();
	await expect(api.projects.get({ session_id: '../bad' })).rejects.toThrow();
	await expect(api.datasets.list({ limit: 101 })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
const build = plugin.keyBuilder!;
function resolveKey(
	tenantId: string,
	hasExplicitAccount?: boolean,
	saved?: string,
) {
	// The builder only reads these getters. Other key-manager methods require
	// a configured database and would make this isolation test depend on storage.
	return build(
		{
			authType: 'api_key',
			options: plugin.options,
			tenantId,
			hasExplicitAccount,
			keys: {
				get_api_key: async () => saved,
				get_workspace_id: async () => null,
				get_region: async () => null,
			},
		} as Parameters<typeof build>[0],
		'endpoint',
	);
}
it('keeps stored account fields separate from the factory defaults', async () => {
	expect(JSON.parse(await resolveKey('default', false, 'stored'))).toEqual({
		key: 'stored',
	});
	expect(JSON.parse(await resolveKey('default', false))).toMatchObject({
		workspaceId: '018e4c7e-a9fb-7ef0-a5b6-6ea3a82e9327',
		region: 'eu',
	});
	await expect(resolveKey('other', false)).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(resolveKey('default', true)).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(resolveKey('default')).rejects.toBeInstanceOf(AuthMissingError);
});
it('uses the US host for a default workspace and omits unset optional headers', async () => {
	const mock = wire().mockResolvedValueOnce(Response.json([]));
	await createCorsair({
		plugins: [langsmith({ key })],
	}).langsmith.api.datasets.list({});
	const [url, init] = mock.mock.calls[0]!;
	expect(String(url)).toBe('https://api.smith.langchain.com/api/v1/datasets');
	expect(new Headers(init?.headers).has('X-Tenant-Id')).toBe(false);
});
