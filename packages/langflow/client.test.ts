import { strToU8, zipSync } from 'fflate';
import { send, server } from './client';
import type { routes } from './endpoints/routes';
import { langflowEndpointInputSchemas as inputs } from './index';

const options = JSON.stringify({
	baseUrl: 'https://langflow.example.org',
	key: 'fixture',
});
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: unknown }[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });
const failure = async (call: Promise<unknown>): Promise<Error> =>
	call.then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(error) => error,
	);

beforeEach(() => {
	calls = [];
	replies = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		calls.push({
			method: init?.method,
			url: String(url).replace('https://langflow.example.org/', ''),
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : init?.body,
		});
		return replies.shift() ?? json({});
	});
});
afterEach(() => jest.restoreAllMocks());
const paths = () => calls.map(({ method, url }) => `${method} ${url}`);
const F = '67ccd2be-17f0-8190-81ff-3bb2cf6508e6';

test.each([
	['https://langflow.example.org', 'https://langflow.example.org'],
	['langflow.example.org/', 'https://langflow.example.org'],
	[`https://langflow.example.org/flow/${F}`, 'https://langflow.example.org'],
	['https://langflow.example.org/api/v1', 'https://langflow.example.org'],
	['http://localhost:7860', 'http://localhost:7860'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://langflow.example.org',
	'https://user:pass@langflow.example.org',
	'https://langflow.example.org\\@evil.example',
	'ftp://langflow.example.org',
	'https://',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

test.each(['Invalid API key', 'No authentication credentials provided'])(
	'tells Corsair that the key is wrong when the server answers 403 %s',
	async (detail) => {
		replies = [json({ detail }, 403)];
		expect(await failure(send(options, 'account.get', {}))).toMatchObject({
			status: 401,
			message:
				'Langflow account.get failed (401): the API key was not accepted.',
		});
	},
);

test.each([
	[403, { detail: 'The user is not a superuser, private' }, 'a superuser has'],
	[404, { detail: 'Flow private not found' }, 'no such record'],
	[
		400,
		{ detail: 'Name must be unique, private' },
		'one with this name already',
	],
	[
		409,
		{ detail: { code: 'flow_version_conflict', message: 'private' } },
		'Read it again',
	],
	[
		422,
		{ detail: { code: 'INVALID_DECISION', message: 'private' } },
		'runs.listPending shows them',
	],
	[422, { detail: [{ loc: ['body', 'name'], msg: 'private' }] }, 'Check name.'],
	[400, { detail: 'private words' }, 'the request was not accepted'],
])('explains a %i', async (status, body, words) => {
	replies = [json(body, status)];
	const error = await failure(
		send(options, 'projects.create', { name: 'Support' }),
	);
	expect(error).toMatchObject({ status });
	expect(error.message).toContain(words);
	expect(error.message).not.toContain('private');
});

const component = (id: string, template: object) => ({
	id,
	data: {
		type: 'Demo',
		node: {
			display_name: 'Demo',
			template: { _type: 'Component', code: { value: 'x' }, ...template },
		},
	},
});
const flow = (key: string, url: string) => ({
	id: F,
	name: 'Echo',
	version_token: 'v1',
	data: {
		nodes: [
			component('Out-1', { sender_name: { value: 'AI' }, limit: { value: 5 } }),
			component('Model-1', {
				api_key: { value: key, password: true },
				region: { value: 'OPENAI_REGION', load_from_db: true },
				url: { value: url },
			}),
		],
		edges: [],
	},
});
const own = flow('sk-private', 'https://sam:private@h.example/x');
const safe = flow('', 'https://h.example/x');

test('shows a flow without its secrets', async () => {
	replies = [json(own), json(safe)];
	const shown = await send(options, 'flows.get', { flow_id: F });
	expect(JSON.stringify(shown)).not.toContain('private');
	expect(shown).toMatchObject({
		name: 'Echo',
		components: [
			{ id: 'Out-1', values: { sender_name: 'AI', limit: 5 }, hidden: [] },
			{ id: 'Model-1', hidden: ['api_key', 'url'] },
		],
	});
	expect(calls[1]).toMatchObject({
		method: 'POST',
		url: 'api/v1/flows/download/',
		body: [F],
	});
});

test('gives a downloaded file as it is', async () => {
	const text = 'https://sam:word@example.org';
	replies = [new Response(text, { headers: { 'content-type': 'text/csv' } })];
	expect(
		await send(options, 'datasets.exportCsv', { dataset_id: F }),
	).toMatchObject({ text, byteLength: text.length });
});

test('saves no secret in a new flow, but the name of a variable', async () => {
	const args = {
		name: 'Echo',
		data: flow('sk-private', 'https://h.example/x').data,
	};
	const error = await failure(send(options, 'flows.create', args));
	expect(error.message).toContain('api_key in Model-1 holds a secret');
	expect(error.message).not.toContain('private');
	expect(calls).toHaveLength(0);
	replies = [json({ id: F })];
	await send(options, 'flows.create', { ...args, data: safe.data });
	expect(calls[0]).toMatchObject({ method: 'POST', body: { data: safe.data } });
});

test('changes no flow without knowing its version', async () => {
	replies = [json({ ...own, version_token: undefined }), json(safe)];
	const args = {
		flow_id: F,
		component_id: 'Out-1',
		values: { sender_name: 'Bot' },
	};
	expect(
		(await failure(send(options, 'flows.updateComponent', args))).message,
	).toContain('Nothing was changed');
	expect(calls).toHaveLength(2);
});

test('deletes messages by their ids', async () => {
	await send(options, 'messages.delete', { message_ids: [F] });
	expect(calls).toMatchObject([{ method: 'DELETE', body: [F] }]);
});

test.each(['a/b', '..', 'a\\b', 'visitor#17', 'a?b', '50%', ' a', 'a '])(
	'refuses %s as a session that no later call could name',
	(session) => {
		expect(
			inputs['sessions.rename'].safeParse({
				old_session_id: 'a',
				new_session_id: session,
			}).success,
		).toBe(false);
		for (const id of ['runs.run', 'runs.start'] as const)
			expect(
				inputs[id].safeParse({
					flow_id: F,
					input_value: 'a',
					session_id: session,
				}).success,
			).toBe(false);
	},
);

test('changes one setting and keeps the others, secrets too', async () => {
	replies = [json(own), json(safe), json(own)];
	const args = {
		flow_id: F,
		component_id: 'Out-1',
		values: { sender_name: 'Bot' },
	};
	expect(
		JSON.stringify(await send(options, 'flows.updateComponent', args)),
	).not.toContain('private');
	const wanted = structuredClone(own);
	Object.assign(wanted.data.nodes[0]?.data.node.template ?? {}, {
		sender_name: { value: 'Bot' },
	});
	expect(calls[2]).toMatchObject({
		method: 'PATCH',
		body: { data: wanted.data },
	});
	const [, last] = jest.mocked(fetch).mock.calls[2] ?? [];
	expect(new Headers(last?.headers).get('if-match')).toBe('"v1"');
});

test.each([
	['Out-1', {}, 'nothing to change'],
	['Out-1', { code: 'import os' }, 'no setting code'],
	['Out-1', { constructor: 1 }, 'no setting constructor'],
	['Nope', { limit: 1 }, 'no component with this id'],
	['Model-1', { api_key: 'x' }, 'holds a secret'],
	['Model-1', { region: 'x' }, 'holds a secret'],
	['Model-1', { url: 'x' }, 'holds a secret'],
	['Out-1', { sender_name: '[hidden]' }, 'cannot be saved'],
])('changes nothing in %s for %j', async (component_id, values, words) => {
	replies = [json(own), json(safe)];
	const error = await failure(
		send(options, 'flows.updateComponent', {
			flow_id: F,
			component_id,
			values,
		}),
	);
	expect(error.message).toContain(words);
	expect(paths().filter((path) => path.startsWith('PATCH'))).toEqual([]);
});

test.each(['runs.run', 'runs.start'] as const)(
	'%s starts nothing with a setting the flow lacks',
	async (id) => {
		for (const tweaks of [{ 'Out-1': { nope: 1 } }, { Nope: { limit: 1 } }]) {
			calls = [];
			replies = [json(safe)];
			const error = await failure(send(options, id, { flow_id: F, tweaks }));
			expect(error.message).toContain('not started');
			expect(calls).toHaveLength(1);
		}
		calls = [];
		replies = [
			json(safe),
			json({ job_id: 'j1', globals: { key: 'private' }, inputs: {} }),
		];
		expect(
			await send(options, id, {
				flow_id: F,
				tweaks: { 'Out-1': { limit: 1 } },
			}),
		).toEqual({ job_id: 'j1' });
		expect(calls[1]?.body).toMatchObject({
			mode: id === 'runs.run' ? 'sync' : 'background',
			tweaks: { 'Out-1': { limit: 1 } },
		});
	},
);

test.each([
	[500, 'JOB_FAILED', 'failed'],
	[408, 'EXECUTION_TIMEOUT', 'timed_out'],
])(
	'gives the end of a run that the server reports as a %i',
	async (status, code, state) => {
		replies = [
			json({ detail: { code, error_detail: { text: 'No model ' } } }, status),
		];
		expect(await send(options, 'runs.get', { job_id: 'j1' })).toEqual({
			job_id: 'j1',
			status: state,
			error: 'No model',
		});
		replies = [json({ detail: 'boom' }, 500)];
		expect(
			await failure(send(options, 'runs.get', { job_id: 'j1' })),
		).toMatchObject({ status: 500 });
	},
);

test('answers a waiting run in the form the server reads', async () => {
	const args = { job_id: 'j1', request_id: 'q1' };
	await send(options, 'runs.resume', { ...args, action_id: 'approve' });
	await send(options, 'runs.resume', {
		...args,
		action_id: 'edit',
		args: { query: 'x' },
	});
	await send(options, 'runs.resume', {
		...args,
		action_id: 'reject',
		message: 'No',
	});
	expect(calls.map(({ body }) => body)).toEqual([
		{ request_id: 'q1', decision: { action_id: 'approve', values: {} } },
		{
			request_id: 'q1',
			decision: { action_id: 'edit', values: { args: { query: 'x' } } },
		},
		{
			request_id: 'q1',
			decision: { action_id: 'reject', values: { message: 'No' } },
		},
	]);
	const resume = inputs['runs.resume'];
	expect(resume.safeParse({ ...args, action_id: 'edit' }).success).toBe(false);
	expect(
		resume.safeParse({ ...args, action_id: 'approve', message: 'x' }).success,
	).toBe(false);
});

const schedule = { flow_id: F, name: 'Morning', state: 'active' };
test.each([
	[{ timezone: 'UTC' }, 'Give one of'],
	[{ timezone: 'UTC', cron: '0 8 * * *', interval_minutes: 5 }, 'Give one of'],
	[{ timezone: 'UTC', run_at: '2020-01-01T08:00' }, 'in the past'],
	[{ timezone: 'Mars/Base', run_at: '2099-01-01T08:00' }, 'no time zone'],
])('saves no schedule with %j', async (config, words) => {
	const error = await failure(
		send(options, 'triggers.createSchedule', { ...schedule, config }),
	);
	expect(error.message).toContain(words);
	expect(calls).toEqual([]);
	replies = [json({ id: 't1', kind: 'schedule' })];
	const second = await failure(
		send(options, 'triggers.updateSchedule', { trigger_id: 't1', config }),
	);
	expect(second.message).toContain(words);
	expect(paths().filter((path) => path.startsWith('PATCH'))).toEqual([]);
});

test('compares run_at with the clock of its own time zone', async () => {
	jest.useFakeTimers({ now: new Date('2027-01-01T12:00:00Z') });
	try {
		const at = (timezone: string) =>
			send(options, 'triggers.createSchedule', {
				...schedule,
				config: { timezone, run_at: '2027-01-01T13:30' },
			});
		await at('UTC');
		expect(calls[0]?.body).toMatchObject({ kind: 'schedule', state: 'active' });
		expect((await failure(at('Asia/Tokyo'))).message).toContain('in the past');
	} finally {
		jest.useRealTimers();
	}
});

test('changes no trigger of another kind', async () => {
	replies = [json({ id: 't1', kind: 'webhook' })];
	await failure(
		send(options, 'triggers.updateSchedule', { trigger_id: 't1', name: 'x' }),
	);
	expect(calls).toHaveLength(1);
});

test('pages through all flows, and hides what is in them', async () => {
	replies = [
		json(
			[1, 2, 3].map((id) => ({
				id,
				data: own.data,
				auth_settings: { key: 'private' },
			})),
		),
	];
	expect(await send(options, 'flows.list', { page: 2, size: 2 })).toEqual({
		items: [{ id: 3 }],
		total: 3,
		page: 2,
		size: 2,
		pages: 2,
	});
	expect(calls[0]?.url).toContain('get_all=true');
});

// Saved or run as they were before: each of these starts code, prints a stored key, or keeps one in the open.
const risky = {
	id: F,
	version_token: 'v1',
	data: {
		nodes: [
			component('Tool-1', {
				python_code: { type: 'str', value: '' },
				run_this: { type: 'code', value: '' },
				allow_dangerous_code: { type: 'bool', value: false },
				mcp_server: { type: 'mcp', value: {} },
				text: { type: 'str', value: 'a' },
				params: { type: 'dict', value: {} },
				bound: { type: 'dict', value: {}, load_from_db_keys: ['a'] },
				rows: {
					type: 'table',
					value: [],
					table_schema: [
						{ name: 'key' },
						{ name: 'value', load_from_db: true },
					],
				},
				model: { type: 'model', value: [] },
			}),
		],
		edges: [],
	},
};
const unfit: [object, string][] = [
	[{ python_code: 'print(1)' }, 'holds code'],
	[{ run_this: 'print(1)' }, 'holds code'],
	[{ allow_dangerous_code: true }, 'holds code'],
	[{ mcp_server: { config: { command: 'npx' } } }, 'holds code'],
	[
		{ text: { value: 'OPENAI_API_KEY', load_from_db: true } },
		'cannot name a global variable',
	],
	[{ text: { value: 'a' } }, 'takes no object'],
	[
		{
			rows: [
				{ key: 'a', value: 'NAME', __load_from_db_fields: { value: true } },
			],
		},
		'cannot name a global variable',
	],
	[{ bound: { a: 'NAME' } }, 'comes from a global variable'],
	[{ text: 'https://user:pw@h.example' }, 'login or a key'],
	[{ text: 'https://h.example/?api_key=abc' }, 'login or a key'],
	[{ rows: [{ key: 'Authorization', value: 'Bearer abc' }] }, 'login or a key'],
	[{ params: { nested: { apiKey: 'k' } } }, 'login or a key'],
];
test.each(unfit)('saves or runs no setting like %j', async (values, words) => {
	replies = [json(risky), json(risky)];
	const saved = await failure(
		send(options, 'flows.updateComponent', {
			flow_id: F,
			component_id: 'Tool-1',
			values,
		}),
	);
	expect(saved.message).toContain(words);
	expect(saved.message).toContain('Nothing was changed');
	for (const id of ['runs.run', 'runs.start'] as const) {
		replies = [json(risky)];
		const error = await failure(
			send(options, id, {
				flow_id: F,
				input_value: 'a',
				tweaks: { 'Tool-1': values },
			}),
		);
		expect(error.message).toContain(words);
		expect(error.message).toContain('not started');
	}
	expect(paths().filter((path) => /PATCH|workflows/.test(path))).toEqual([]);
});

test('saves rows as they are, not as names of global variables', async () => {
	replies = [json(risky), json(risky), json(risky)];
	const model = [
		{
			name: 'demo',
			provider: 'OpenAI',
			metadata: { api_key_param: 'api_key' },
		},
	];
	const values = {
		rows: [{ key: 'X-Team', value: 'OPENAI_API_KEY' }],
		model,
		params: { a: 1 },
	};
	await send(options, 'flows.updateComponent', {
		flow_id: F,
		component_id: 'Tool-1',
		values,
	});
	expect(calls[2]?.body).toMatchObject({
		data: {
			nodes: [
				{
					data: {
						node: {
							template: {
								rows: {
									value: [
										{
											key: 'X-Team',
											value: 'OPENAI_API_KEY',
											__load_from_db_fields: { value: false },
										},
									],
								},
								model: { value: model },
							},
						},
					},
				},
			],
		},
	});
});

const holding = (template: object) => ({
	nodes: [component('Web-1', template)],
	edges: [],
});
test.each([
	{ url: { value: 'postgresql://u:p@h/db' } },
	{ url: { value: 'https://h.example/?token=abc' } },
	{ rows: { value: [{ key: 'Authorization', value: 'Bearer abc' }] } },
	{ params: { value: { api_key: 'k' } } },
	{ region: { value: 'sk-0123456789abcdef', load_from_db: true } },
])('saves no flow with %j', async (template) => {
	const group = {
		nodes: [
			{
				id: 'Group-1',
				data: {
					type: 'group',
					node: { template: {}, flow: { data: holding(template) } },
				},
			},
		],
		edges: [],
	};
	for (const data of [holding(template), group]) {
		const error = await failure(
			send(options, 'flows.create', { name: 'Echo', data }),
		);
		expect(error.message).toContain('Web-1 holds a secret');
	}
	expect(calls).toEqual([]);
});

test.each([
	['redis://:private@h.example/0', 'redis://[hidden]@h.example/0'],
	['https://private@h.example', 'https://[hidden]@h.example'],
	[
		'see postgres://u:pri/vate@h.example/db',
		'see postgres://[hidden]@h.example/db',
	],
	['postgres://u:pri@vate@h.example', 'postgres://[hidden]@h.example'],
	[
		'https://h.example/?api_key=private&page=2',
		'https://h.example/?api_key=[hidden]&page=2',
	],
	['Bearer private-token', 'Bearer [hidden]'],
	[
		'https://h.example:8080/@kim?mail=kim@example.org',
		'https://h.example:8080/@kim?mail=kim@example.org',
	],
	[
		'write to kim@example.org, max_tokens=5',
		'write to kim@example.org, max_tokens=5',
	],
])('hides the secret part of %s', async (text, shown) => {
	replies = [json([{ id: 'm1', text, files: '[]' }])];
	expect(await send(options, 'messages.list', {})).toEqual([
		{ id: 'm1', text: shown, files: [] },
	]);
});

test('hides rows that hold a header with a key', async () => {
	replies = [
		json({
			transactions: [
				{
					inputs: {
						headers: [
							{ key: 'Authorization', value: 'private' },
							{ key: 'Accept', value: 'text/html' },
						],
					},
				},
			],
		}),
	];
	const shown = await send(options, 'flows.listTransactions', { flow_id: F });
	expect(JSON.stringify(shown)).not.toContain('private');
	expect(JSON.stringify(shown)).toContain('text/html');
});

const upload = (body: string | Uint8Array, filename: string) => ({
	base64: Buffer.from(body).toString('base64'),
	filename,
	contentType: 'application/octet-stream',
});
const packed = (flow: object) => ({
	file: upload(
		zipSync({ 'Echo.json': strToU8(JSON.stringify(flow)) }),
		'Support.zip',
	),
});
const listed = (flow: object) => ({
	file: upload(
		JSON.stringify({ folder_name: 'Support', flows: [flow] }),
		'project.json',
	),
});
const uploaded = async () => {
	const [, init] = jest.mocked(fetch).mock.calls.at(-1) ?? [];
	const file = init?.body instanceof FormData ? init.body.get('file') : null;
	return file instanceof File ? JSON.parse(await file.text()) : undefined;
};

test.each([
	{ access_type: 'PUBLIC' },
	{ mcp_enabled: true },
	{ webhook: true },
	{ a2a_enabled: true },
])('imports no flow with %j unless that is wanted', async (shared) => {
	const echo = {
		id: F,
		name: 'Echo',
		data: { nodes: [], edges: [] },
		fs_path: '/etc/x',
		...shared,
	};
	for (const args of [packed(echo), listed(echo)]) {
		calls = [];
		const error = await failure(send(options, 'projects.import', args));
		expect(error.message).toContain('Nothing was imported');
		expect(calls).toEqual([]);
		replies = [json([{ id: F, name: 'Echo', data: { nodes: ['private'] } }])];
		expect(
			await send(options, 'projects.import', { ...args, keep_sharing: true }),
		).toEqual([{ id: F, name: 'Echo' }]);
		const { fs_path: _, ...kept } = echo;
		expect(await uploaded()).toEqual({
			folder_name: 'Support',
			folder_description: '',
			flows: [kept],
		});
	}
});

test('imports a private flow from a zip file, and nothing that holds a secret or is no project', async () => {
	const echo = {
		id: F,
		name: 'Echo',
		access_type: 'PRIVATE',
		mcp_enabled: false,
		data: { nodes: [], edges: [] },
	};
	replies = [json([{ id: F }])];
	await send(options, 'projects.import', packed(echo));
	expect((await uploaded()).flows).toEqual([
		{ id: F, name: 'Echo', data: { nodes: [], edges: [] } },
	]);
	calls = [];
	const secret = await failure(
		send(
			options,
			'projects.import',
			packed({ ...echo, data: holding({ api_key: { value: 'private' } }) }),
		),
	);
	expect(secret.message).toContain('Web-1 holds a secret');
	for (const file of [
		upload('no project', 'a.json'),
		upload('{"flows":[]}', 'a.json'),
		upload('PK-broken', 'a.zip'),
	])
		expect(
			(await failure(send(options, 'projects.import', { file }))).message,
		).toContain('Nothing was imported');
	expect(calls).toEqual([]);
});

test('gives the code of an exported flow as it is', async () => {
	const code = "url = f'https://{user}:{password}@{host}' # as it is";
	replies = [
		json({
			data: holding({
				code: { value: code },
				url: { value: 'https://u:private@h.example' },
			}),
		}),
	];
	const shown = JSON.stringify(
		await send(options, 'flows.export', { flow_id: F }),
	);
	expect(shown).toContain(code);
	expect(shown).not.toContain('private');
});

test('gives a line of code without a space as it is too', async () => {
	const line = 'print("https://{user}:{password}@{host}")';
	replies = [
		json({
			data: holding({
				code: { type: 'code', name: 'code', value: ['import os', line] },
				run_this: { type: 'code', name: 'run_this', value: line },
				python_code: { type: 'str', name: 'python_code', value: line },
				url: { type: 'str', name: 'url', value: 'https://u:private@h.example' },
			}),
		}),
	];
	const shown = JSON.stringify(
		await send(options, 'flows.export', { flow_id: F }),
	);
	expect(shown.split(JSON.stringify(line)).length - 1).toBe(3);
	expect(shown).not.toContain('private');
});

test('asks for a page of the flows of a project, without what is in them', async () => {
	replies = [
		json({
			folder: { id: 'p1' },
			flows: { items: [{ id: F, data: own.data }], total: 1 },
		}),
	];
	const shown = await send(options, 'projects.get', { project_id: 'p1' });
	expect(calls[0]?.url).toBe('api/v1/projects/p1?page=1&size=50');
	expect(shown).toEqual({
		folder: { id: 'p1' },
		flows: { items: [{ id: F }], total: 1 },
	});
});

// From the pages and the OpenAPI file of Langflow 1.14.1, as far as these operations take the fields.
const examples: [Id, object][] = [
	[
		'runs.run',
		{ flow_id: F, input_value: 'Hello, how can you help me today?' },
	],
	[
		'runs.run',
		{ flow_id: F, input_value: 'what is 2+2', session_id: 'session-123' },
	],
	[
		'runs.start',
		{
			flow_id: F,
			input_value: 'Process this in the background',
			session_id: 'session-456',
		},
	],
	[
		'runs.run',
		{
			flow_id: F,
			input_value: 'hello world!',
			tweaks: { 'ChatOutput-6zcZt': { should_store_message: true } },
		},
	],
	[
		'runs.run',
		{
			flow_id: F,
			input_value: 'what do you see?',
			tweaks: {
				'Read-File-1olS3': {
					path: [`${F}/3a290013-fe1e-4d3d-a454-cacae81288f3.pdf`],
				},
			},
		},
	],
	['projects.create', { name: 'new_project_name', description: 'string' }],
	[
		'projects.update',
		{
			project_id: 'b408ddb9-6266-4431-9be8-e04a62758331',
			name: 'string',
			description: 'string',
		},
	],
	[
		'flows.update',
		{
			flow_id: F,
			name: 'string',
			description: 'string',
			endpoint_name: 'my_new_endpoint_name',
			locked: true,
		},
	],
	['flows.export', { flow_id: 'e1e40c77-0541-41a9-88ab-ddb3419398b5' }],
	[
		'messages.update',
		{
			message_id: '3ab66cc6-c048-48f8-ab07-570f5af7b160',
			text: 'testing 1234',
		},
	],
	['users.create', { username: 'newuser2', password: 'securepassword123' }],
	[
		'users.update',
		{ user_id: '10c1c6a2-ab8a-4748-8700-0e4832fd5ce8', is_active: true },
	],
	[
		'users.setSuperuser',
		{ user_id: '10c1c6a2-ab8a-4748-8700-0e4832fd5ce8', is_superuser: true },
	],
];
test('takes the examples of the vendor', () => {
	expect(examples.length).toBeGreaterThan(10);
	for (const [id, body] of examples)
		expect([id, inputs[id].safeParse(body).error?.issues]).toEqual([
			id,
			undefined,
		]);
});

test.each(['runs.run', 'runs.start'] as const)(
	'%s sends the rows of a table as text, not as names of variables',
	async (id) => {
		const table = {
			headers: {
				type: 'table',
				table_schema: [{ name: 'key' }, { name: 'value', load_from_db: true }],
				value: [],
			},
		};
		replies = [json({ data: holding(table) }), json({ job_id: 'j1' })];
		await send(options, id, {
			flow_id: F,
			tweaks: {
				'Web-1': { headers: [{ key: 'X-Team', value: 'OPENAI_API_KEY' }] },
			},
		});
		expect(calls[1]?.body).toMatchObject({
			tweaks: {
				'Web-1': {
					headers: [
						{
							key: 'X-Team',
							value: 'OPENAI_API_KEY',
							__load_from_db_fields: { value: false },
						},
					],
				},
			},
		});
	},
);

test('looks through a long text without delay', async () => {
	const time = async (more: object) => {
		replies = [json(more)];
		const start = performance.now();
		await send(options, 'triggers.get', { trigger_id: 't1' });
		return performance.now() - start;
	};
	const size = 100_000;
	await time({ note: 'x'.repeat(size) });
	for (const start of ['', '?', '://', '://a:', '@://a:'])
		for (const part of [
			'://a:b',
			'://',
			'?key',
			'key',
			'api_',
			'@',
			'Bearer ',
			'sk-',
		]) {
			const plain = await time({ note: 'x'.repeat(size) });
			const text = start + part.repeat(size / part.length);
			// A few milliseconds when all is well, seconds when a search starts again
			// at every letter. The room between is for a busy machine.
			expect(
				(await time({ note: text, [text]: 'x' })) - 2 * plain,
			).toBeLessThan(1000);
		}
});

test('hides a key in an address inside another address', async () => {
	replies = [
		json({
			note: 'see https://a.example/go?url=https://b.example/v1?api_key=private&page=2, https://a.example/?api_key=private?token=private and ?api_key=&page=3',
		}),
	];
	expect(await send(options, 'triggers.get', { trigger_id: 't1' })).toEqual({
		note: 'see https://a.example/go?url=https://b.example/v1?api_key=[hidden]&page=2, https://a.example/?api_key=[hidden] and ?api_key=&page=3',
	});
});
