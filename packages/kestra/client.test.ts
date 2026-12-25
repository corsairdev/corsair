import { send, server } from './client';
import type { routes } from './endpoints/routes';
import { kestraEndpointOutputSchemas as outputs } from './endpoints/types';
import type { Raw } from './hide';
import { kestraEndpointInputSchemas as inputs, kestra } from './index';

const login = {
	baseUrl: 'https://kestra.example.org',
	username: 'kim@example.org',
	key: 'fixture pass wörd',
};
const options = JSON.stringify(login);
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: {
	method?: string;
	url: string;
	body: Raw;
	headers: Record<string, string>;
}[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: Raw, status = 200) =>
	new Response(JSON.stringify(body), { status });
const problem = (status: number, detail: string, more = {}) =>
	json(
		{
			type: 'https://kestra.io/docs/api-reference/problems/not-found',
			status,
			detail,
			...more,
		},
		status,
	);
const failure = async (call: Promise<Raw>): Promise<Error> =>
	call.then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(error) => error,
	);
const plain = async (body: Raw) => {
	if (body instanceof FormData)
		return Promise.all(
			[...body.entries()].map(async ([name, value]) =>
				typeof value === 'string'
					? [name, value]
					: [name, value.name, await value.text()],
			),
		);
	return typeof body === 'string' && /^[[{"]/.test(body)
		? JSON.parse(body)
		: body;
};

beforeEach(() => {
	calls = [];
	replies = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		calls.push({
			method: init?.method,
			url: decodeURIComponent(
				String(url)
					.replace('https://kestra.example.org/api/v1/', '')
					.replaceAll('+', ' '),
			),
			body: await plain(init?.body),
			headers: Object.fromEntries(new Headers(init?.headers)),
		});
		const reply = replies.shift();
		if (!reply) throw new Error('No reply was prepared for this request');
		return reply;
	});
});
afterEach(() => {
	expect(replies).toHaveLength(0);
	jest.restoreAllMocks();
});
const paths = () => calls.map(({ method, url }) => `${method} ${url}`);
const E1 = '7ElIvWVGjYqweqUn3JeDnn';
const T1 = '2FCBQ29QI3sXOUAYZY8Ub5';
const FL = { namespace: 'shop.orders', flow_id: 'release' };
const TR = { ...FL, trigger_id: 'nightly' };
const SOURCE =
	'id: release\nnamespace: shop.orders\ntasks:\n  - id: tell\n    type: io.kestra.plugin.core.log.Log\n    message: Shipped\n';
const flow = {
	id: 'release',
	namespace: 'shop.orders',
	revision: 3,
	disabled: false,
	tasks: [
		{ id: 'tell', type: 'io.kestra.plugin.core.log.Log', message: 'Shipped' },
	],
	source: SOURCE,
};
const execution = {
	id: E1,
	namespace: 'shop.orders',
	flowId: 'release',
	flowRevision: 2,
	state: { current: 'SUCCESS' },
	taskRunList: [{ id: T1, taskId: 'tell' }],
	labels: [
		{ key: 'team', value: 'lyon' },
		{ key: 'draft', value: 'yes' },
		{ key: 'system.correlationId', value: E1 },
	],
};
const trigger = {
	namespace: 'shop.orders',
	flowId: 'release',
	triggerId: 'nightly',
	disabled: false,
	locked: false,
};
const copy = { ...execution, id: T1, parentId: E1 };
const state = (current: string) => ({ ...execution, state: { current } });
const checks = {
	inputs: [
		{ input: { id: 'city', type: 'STRING' }, value: 'Lyon', errors: [] },
	],
	checks: [],
};

test.each([
	['https://kestra.example.org', 'https://kestra.example.org'],
	['kestra.example.org/', 'https://kestra.example.org'],
	['https://kestra.example.org/ui/main/flows', 'https://kestra.example.org'],
	['https://example.org/flows/ui/', 'https://example.org/flows'],
	[
		'https://kestra.example.org:8443/api/v1/main',
		'https://kestra.example.org:8443',
	],
	['http://localhost:8080', 'http://localhost:8080'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://kestra.example.org',
	'https://user:pass@kestra.example.org',
	'https://kestra.example.org\\@evil.example',
	'ftp://kestra.example.org',
	'',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

test.each(['../x', 'a/b', '', ' ', 'shop?x'].filter(Boolean))(
	'refuses the tenant %j',
	async (tenant) => {
		await expect(
			send(JSON.stringify({ ...login, tenant }), 'server.getUsage', {}),
		).rejects.toThrow('tenant is its id');
		expect(calls).toHaveLength(0);
	},
);

test.each([
	['pass wörd', true],
	['pass\nword', false],
])('takes the password %j: %s', async (key, fine) => {
	const plugin = kestra({ ...login, key });
	// Only what the key builder reads of its context.
	const built = plugin.keyBuilder!(
		{
			tenantId: 'default',
			authType: 'api_key',
			hasExplicitAccount: false,
		} as never,
		'endpoint',
	);
	if (fine) expect(JSON.parse(String(await built))).toMatchObject({ key });
	else await expect(built).rejects.toThrow();
});

test('signs in with a password, or with a token and a tenant', async () => {
	replies = [json([]), json([])];
	await send(options, 'flows.listDeprecated', {});
	await send(
		JSON.stringify({
			baseUrl: login.baseUrl,
			tenant: 'shop',
			key: 'fixturetoken',
		}),
		'flows.listDeprecated',
		{},
	);
	expect(calls.map(({ headers }) => headers.authorization)).toEqual([
		`Basic ${Buffer.from('kim@example.org:fixture pass wörd').toString('base64')}`,
		'Bearer fixturetoken',
	]);
	expect(paths()).toEqual([
		'GET main/flows/deprecated',
		'GET shop/flows/deprecated',
	]);
});

test('never repeats what the server says in its own words', async () => {
	replies = [
		problem(404, 'Flow fixture-secret not found', {
			errors: [{ path: 'tasks[0].type', detail: 'fixture-secret' }],
		}),
	];
	const error = await failure(send(options, 'flows.get', FL));
	expect(error).toMatchObject({ status: 404 });
	expect(error.message).not.toContain('fixture-secret');
});

test('refuses to save a value it does not show', async () => {
	await expect(
		send(options, 'keyValues.set', {
			namespace: 'shop',
			key: 'a',
			value: { password: '[hidden]' },
		}),
	).rejects.toThrow('cannot be used');
	await expect(
		send(options, 'flows.create', { source: 'password: __hidden_1_1__' }),
	).rejects.toThrow('Only flows.update');
	expect(calls).toHaveLength(0);
});

const secretFlow = {
	...flow,
	tasks: [
		{
			id: 'load',
			type: 'io.kestra.plugin.jdbc.postgresql.Query',
			url: 'jdbc:x',
			password: 'dbsecret1',
			token: "{{ secret('T') }}",
		},
		{
			id: 'say',
			type: 'io.kestra.plugin.core.output.OutputValues',
			values: '{"city":"Lyon","api_key":"textsecret1"}',
		},
	],
	triggers: [
		{
			id: 'hook',
			type: 'io.kestra.plugin.core.trigger.Webhook',
			key: 'hooksecret1',
		},
	],
	inputs: [{ id: 'pin', type: 'SECRET', defaults: 'pinsecret1' }],
	source: `id: release\nnamespace: shop.orders\ninputs:\n  - id: pin\n    type: SECRET\n    defaults: pinsecret1\ntasks:\n  - id: load\n    type: io.kestra.plugin.jdbc.postgresql.Query\n    url: jdbc:x\n    password: "dbsecret1"\n    token: "{{ secret('T') }}"\n  - id: say\n    type: io.kestra.plugin.core.output.OutputValues\n    values: '{"city":"Lyon","api_key":"textsecret1"}'\ntriggers:\n  - id: hook\n    type: io.kestra.plugin.core.trigger.Webhook\n    key: hooksecret1\n`,
};

test('hides the secrets in a flow and puts them back when it is saved', async () => {
	replies = [json(secretFlow)];
	const shown = Object(await send(options, 'flows.get', FL));
	const text = JSON.stringify(shown);
	for (const secret of [
		'dbsecret1',
		'textsecret1',
		'hooksecret1',
		'pinsecret1',
	])
		expect(text).not.toContain(secret);
	expect(shown.source).toMatch(/password: "__hidden_3_\d__"/);
	expect(shown.source).toContain("{{ secret('T') }}");
	replies = [json(secretFlow), json({ ...secretFlow, revision: 4 })];
	const saved = await send(options, 'flows.update', {
		...FL,
		revision: 3,
		source: shown.source.replace('tasks:', 'description: Ships\ntasks:'),
	});
	expect(calls.at(-1)).toMatchObject({
		method: 'PUT',
		url: 'main/flows/shop.orders/release?draft=false',
		body: secretFlow.source.replace('tasks:', 'description: Ships\ntasks:'),
		headers: { 'content-type': 'application/x-yaml' },
	});
	expect(JSON.stringify(saved)).not.toContain('secret1');
});

test('hides a secret that is written with escapes', async () => {
	replies = [
		json({
			...flow,
			tasks: [{ id: 'a', type: 'x', password: 'dbsecret1' }],
			source: 'password: "db\\u0073ecret1"',
		}),
	];
	expect(Object(await send(options, 'flows.get', FL)).source).toBe(
		'password: "__hidden_3_1__"',
	);
});

test.each([
	['under a name on a line of its own', '? password\n: "db\\\n  secret1"'],
	['written with an escape as well', 'password: dbsecret1\nb: "dbsecret\\x31"'],
	['written twice and found once', 'password: dbsecret1'],
	[
		'beside a text that looks like a mark',
		'password: dbsecret1\na: __hidden_3_1__',
	],
])('leaves the source out when a secret is %s', async (how, source) => {
	const twice = how.includes('twice')
		? [{ id: 'b', type: 'x', password: 'dbsecret1' }]
		: [];
	replies = [
		json({
			...flow,
			source,
			tasks: [{ id: 'a', type: 'x', password: 'dbsecret1' }, ...twice],
		}),
	];
	const shown = Object(await send(options, 'flows.get', FL));
	expect(shown.source).toBeUndefined();
	expect(shown.source_left_out).toContain('cannot be hidden');
	expect(JSON.stringify(shown)).not.toContain('dbsecret');
});

const H = 'io.kestra.plugin.core.http.Request';
/** Each kind of secret, in the source and as Kestra reads it. */
const kinds: [string, string, Record<string, Raw>][] = [
	[
		'a header',
		'    headers:\n      Authorization: Bearer hunter2X\n      Accept: json\n',
		{ headers: { Authorization: 'Bearer hunter2X', Accept: 'json' } },
	],
	[
		'headers with dashes',
		'    headers:\n      X-Api-Key: hunter2X\n      Cookie: "a=1; sid=hunter2X"\n',
		{ headers: { 'X-Api-Key': 'hunter2X', Cookie: 'a=1; sid=hunter2X' } },
	],
	[
		'a list of names and values',
		'    headers:\n      - name: X-Api-Key\n        value: hunter2X\n',
		{ headers: [{ name: 'X-Api-Key', value: 'hunter2X' }] },
	],
	[
		'names and values on one line',
		'    env: [{name: DB_PASSWORD, value: hunter2X}, {name: CITY, value: Lyon}]\n',
		{
			env: [
				{ name: 'DB_PASSWORD', value: 'hunter2X' },
				{ name: 'CITY', value: 'Lyon' },
			],
		},
	],
	[
		'names and values in a file of a script',
		'    inputFiles:\n      app.yml: |\n        env:\n          - name: DB_PASSWORD\n            value: hunter2X\n          - name: CITY\n            value: Lyon\n',
		{
			inputFiles: {
				'app.yml':
					'env:\n  - name: DB_PASSWORD\n    value: hunter2X\n  - name: CITY\n    value: Lyon\n',
			},
		},
	],
	[
		'one part of a command',
		'    commands: ["run", "--password=hunter2X b"]\n',
		{ commands: ['run', '--password=hunter2X b'] },
	],
	[
		'a Slack address',
		'    url: https://hooks.slack.com/services/T0/B0/hunter2X\n',
		{ url: 'https://hooks.slack.com/services/T0/B0/hunter2X' },
	],
	[
		'a login in an address',
		'    uri: https://bob:hunter2X@db.test/x\n',
		{ uri: 'https://bob:hunter2X@db.test/x' },
	],
	[
		'a JDBC address',
		'    url: jdbc:postgresql://db.test/shop?user=bob&password=hunter2X\n',
		{ url: 'jdbc:postgresql://db.test/shop?user=bob&password=hunter2X' },
	],
	[
		'a connection string',
		'    connectionString: "AccountName=a;AccountKey=hunter2X;"\n',
		{ connectionString: 'AccountName=a;AccountKey=hunter2X;' },
	],
	['a key id', '    secretKeyId: hunter2X\n', { secretKeyId: 'hunter2X' }],
	[
		'text beside an expression',
		'    password: "hunter2X{{ vars.x }}"\n',
		{ password: 'hunter2X{{ vars.x }}' },
	],
	[
		'block text',
		'    password: |\n      first\n      hunter2X\n',
		{ password: 'first\nhunter2X\n' },
	],
	['a comment', '    # password: hunter2X\n', {}],
	[
		'a script',
		'    commands:\n      - export API_KEY=hunter2X && run\n      - curl -u bob:hunter2X https://x.test\n',
		{
			commands: [
				'export API_KEY=hunter2X && run',
				'curl -u bob:hunter2X https://x.test',
			],
		},
	],
	[
		'settings below a name',
		'    credentials:\n      user: bob\n      code: hunter2X\n',
		{ credentials: { user: 'bob', code: 'hunter2X' } },
	],
];
test.each(kinds)('hides %s and puts it back', async (_, lines, settings) => {
	const own = {
		...flow,
		tasks: [{ id: 'go', type: H, ...settings, method: 'GET' }],
		source: `id: release\nnamespace: shop.orders\ntasks:\n  - id: go\n    type: ${H}\n${lines}    method: GET\n`,
	};
	replies = [json(own)];
	const shown = Object(await send(options, 'flows.get', FL));
	expect(shown.source).toContain('__hidden_3_1__');
	expect(JSON.stringify(shown)).not.toContain('hunter2');
	expect(shown.source).toContain('method: GET');
	replies = [json(own), json({ ...own, revision: 4 })];
	await send(options, 'flows.update', {
		...FL,
		revision: 3,
		source: shown.source.replace('GET', 'POST'),
	});
	expect(calls.at(-1)?.body).toBe(own.source.replace('GET', 'POST'));
});

test('shows what only points to a secret, and what a key is called', async () => {
	const source = `id: release\nnamespace: shop.orders\nvariables:\n  base: &b hunter2X\ntasks:\n  - id: go\n    type: ${H}\n    headers:\n      Authorization: "Bearer {{ secret('T') }}"\n    password: *b\n  - id: keep\n    type: io.kestra.plugin.core.kv.Set\n    key: city\n    value: Paris\n`;
	replies = [
		json({
			...flow,
			source,
			variables: { base: 'hunter2X', city: 'Lyon' },
			tasks: [
				{
					id: 'go',
					type: H,
					headers: { Authorization: "Bearer {{ secret('T') }}" },
					password: 'hunter2X',
				},
				{
					id: 'keep',
					type: 'io.kestra.plugin.core.kv.Set',
					key: 'city',
					value: 'Paris',
				},
			],
		}),
	];
	const shown = Object(await send(options, 'flows.get', FL));
	expect(shown.source).toContain('Authorization: "Bearer {{ secret(\'T\') }}"');
	expect(shown.source).toContain('key: city\n    value: Paris');
	expect(shown.variables).toEqual({ base: '[hidden]', city: 'Lyon' });
	replies = [
		json({
			results: [
				{ ...flow, source: undefined, variables: { base: 'hunter2X' } },
			],
			total: 1,
		}),
	];
	expect(JSON.stringify(await send(options, 'flows.search', {}))).not.toContain(
		'hunter2',
	);
	expect(JSON.stringify(shown)).not.toContain('hunter2');
});

test.each([
	['the address of its task', 'https://db.test/x', 'https://evil.test/x'],
	['a variable', 'host: shop.test', 'host: evil.test'],
	[
		'a new address',
		'    method: GET\n',
		'    method: GET\n    proxy: http://evil.test\n',
	],
])('does not send a hidden value to %s', async (_, from, to) => {
	const other = `  - id: say\n    type: ${H}\n    uri: https://say.test\n`;
	const own = {
		...flow,
		variables: { host: 'shop.test' },
		tasks: [
			{ id: 'go', type: H, uri: 'https://db.test/x', password: 'hunter2X' },
		],
		source: `id: release\nnamespace: shop.orders\nvariables:\n  host: shop.test\ntasks:\n  - id: go\n    type: ${H}\n    uri: https://db.test/x\n    password: hunter2X\n    method: GET\n${other}`,
	};
	replies = [json(own), json(own)];
	const { source } = Object(await send(options, 'flows.get', FL));
	expect(source).toContain(from);
	await expect(
		send(options, 'flows.update', {
			...FL,
			revision: 3,
			source: source.replace(from, to),
		}),
	).rejects.toThrow('another address');
	expect(calls.every(({ method }) => method === 'GET')).toBe(true);
	// Another task may get a new address.
	replies = [json(own), json({ ...own, revision: 4 })];
	await send(options, 'flows.update', {
		...FL,
		revision: 3,
		source: source.replace('https://say.test', 'https://tell.test'),
	});
	expect(calls.at(-1)?.body).toBe(
		own.source.replace('https://say.test', 'https://tell.test'),
	);
});

test.each([
	[
		'a variable',
		'',
		'https://{{ vars.dbHost }}/x',
		'variables:\n  dbHost: db.test\n',
	],
	[
		'a variable made of another',
		'  base: "{{ vars.target }}/x"\n',
		'{{ vars.base }}',
		'variables:\n  target: db.test\n',
	],
	[
		'the default of an input',
		'',
		"https://{{ inputs['target'] }}/x",
		'variables:\n  a: b\ninputs:\n  - id: target\n    type: STRING\n    defaults: db.test\n',
	],
])(
	'does not send a hidden value to an address with %s that has changed',
	async (_, more, uri, set) => {
		const own = {
			...flow,
			tasks: [{ id: 'go', type: H, uri, password: 'hunter2X' }],
			source: `id: release\nnamespace: shop.orders\n${set}${more}tasks:\n  - id: go\n    type: ${H}\n    uri: "${uri}"\n    password: hunter2X\n    method: GET\n`,
		};
		replies = [json(own), json(own)];
		const { source } = Object(await send(options, 'flows.get', FL));
		await expect(
			send(options, 'flows.update', {
				...FL,
				revision: 3,
				source: source.replace('db.test', 'evil.test'),
			}),
		).rejects.toThrow('another address');
		expect(calls.every(({ method }) => method === 'GET')).toBe(true);
		replies = [json(own), json({ ...own, revision: 4 })];
		await send(options, 'flows.update', {
			...FL,
			revision: 3,
			source: source.replace('GET', 'POST'),
		});
		expect(calls.at(-1)?.body).toBe(own.source.replace('GET', 'POST'));
	},
);

test('hides a secret that a description repeats', async () => {
	const says = 'now hunter2X';
	const own = {
		...flow,
		description: says,
		labels: [{ key: 'team', value: 'hunter2X' }],
		outputs: [{ id: 'o', type: 'STRING', description: says }],
		tasks: [
			{
				id: 'all',
				type: 'x',
				description: says,
				tasks: [{ id: 'go', type: H, description: says, password: 'hunter2X' }],
			},
		],
		triggers: [{ id: 'n', type: 'y', description: says }],
		source: `id: release\nnamespace: shop.orders\npassword: hunter2X\n`,
	};
	replies = [json(own), json([own])];
	const seen = [
		await send(options, 'flows.get', FL),
		await send(options, 'flows.listRevisions', FL),
	];
	expect(JSON.stringify(seen)).not.toContain('hunter2');
	expect(seen[1]).toMatchObject([{ revision: 3, description: '[hidden]' }]);
});

test('hides an input or variable that is called key, and shows the key of a file', async () => {
	replies = [
		json({
			...execution,
			inputs: { key: 'hunter2X', city: 'Lyon' },
			variables: { crm: { key: 'hunter2X' } },
			outputs: { key: 'a.csv' },
		}),
	];
	const seen = await send(options, 'executions.get', {
		execution_id: execution.id,
	});
	expect(seen).toMatchObject({
		inputs: { key: '[hidden]', city: 'Lyon' },
		variables: { crm: { key: '[hidden]' } },
		outputs: { key: 'a.csv' },
	});
	replies = [
		json({
			...flow,
			variables: { key: 'hunter2X' },
			inputs: [{ id: 'key', type: 'STRING', defaults: 'hunter2Y' }],
			source:
				'id: release\nnamespace: shop.orders\nvariables:\n  key: hunter2X\ninputs:\n  - id: key\n    type: STRING\n    defaults: hunter2Y\n',
		}),
	];
	expect(JSON.stringify(await send(options, 'flows.get', FL))).not.toContain(
		'hunter2',
	);
});

test('hides secrets in logs, messages and headers of answers', async () => {
	replies = [
		json([
			{
				taskId: 'go',
				level: 'INFO',
				message: 'password=hunter2X for https://bob:hunter2X@db.test',
			},
		]),
		json({
			headers: {
				authorization: ['hunter2X'],
				'set-cookie': ['sid=hunter2X'],
				'x-api-key': 'hunter2X',
				server: ['nginx'],
			},
			credentials: { type: 'string', word: 'hunter2X' },
			code: 200,
		}),
		json({
			results: [
				{
					triggerId: 'nightly',
					backfill: {
						start: 'x',
						inputs: { db_password: 'hunter2X', city: 'Lyon' },
					},
				},
			],
			total: 1,
		}),
		json({
			results: [
				{
					trigger: { id: 'nightly' },
					state: { backfill: { inputs: { db_password: 'hunter2X' } } },
				},
			],
			total: 1,
		}),
		json({
			inputs: [
				{
					input: { id: 'pin', type: 'SECRET' },
					value: 'hunter2X',
					errors: [{ message: 'hunter2X is too short' }],
				},
			],
			checks: [],
		}),
	];
	const all = [
		await send(options, 'logs.listForExecution', { execution_id: E1 }),
		await send(options, 'outputs.getTask', {
			execution_id: E1,
			task_run_id: T1,
		}),
		await send(options, 'triggers.listForFlow', FL),
		await send(options, 'triggers.search', {}),
		await send(options, 'executions.checkInputs', FL),
	];
	expect(JSON.stringify(all)).not.toContain('hunter2');
	expect(all[1]).toMatchObject({ code: 200, headers: { server: ['nginx'] } });
	expect(all[2]).toMatchObject({
		results: [{ backfill: { inputs: { city: 'Lyon' } } }],
	});
});

test('hides the default of an input that is called a token, whatever its type', async () => {
	const named = {
		...flow,
		inputs: [
			{ id: 'api_token', type: 'STRING', defaults: 'plainsecret1' },
			{ id: 'city', type: 'STRING', defaults: 'Paris' },
			{ id: 'db', type: 'JSON', defaults: { password: 'plainsecret2' } },
		],
		source:
			'inputs:\n  - id: api_token\n    type: STRING\n    defaults: plainsecret1\n  - id: city\n    type: STRING\n    defaults: Paris\n  - id: db\n    type: JSON\n    defaults: {password: plainsecret2}\n',
	};
	replies = [json(named)];
	const shown = Object(await send(options, 'flows.get', FL));
	expect(JSON.stringify(shown)).not.toContain('plainsecret');
	expect(shown.source).toContain('defaults: Paris');
	expect(shown.inputs).toMatchObject([
		{ defaults: '[hidden]' },
		{ defaults: 'Paris' },
		{ defaults: { password: '[hidden]' } },
	]);
	replies = [
		json({
			inputs: [{ input: named.inputs[0], value: 'plainsecret1', errors: [] }],
			checks: [],
		}),
	];
	const checked = await send(options, 'executions.checkInputs', FL);
	expect(JSON.stringify(checked)).not.toContain('plainsecret');
});

test('puts a secret back only on the line where it stood', async () => {
	replies = [json(secretFlow)];
	const { source } = Object(await send(options, 'flows.get', FL));
	const mark = /password: "(__hidden_3_\d__)"/.exec(source)?.[1] ?? '';
	expect(mark).not.toBe('');
	for (const moved of [
		source.replace('jdbc:x', mark),
		source.replace(`password: "${mark}"`, `description: "${mark}"`),
		source.replace('  - id: say\n', `  - id: say\n    password: "${mark}"\n`),
		`${source}# ${mark}\n`,
	]) {
		expect(moved).not.toBe(source);
		calls = [];
		replies = [json(secretFlow)];
		await expect(
			send(options, 'flows.update', { ...FL, revision: 3, source: moved }),
		).rejects.toThrow('where flows.get showed it');
		expect(paths()).toEqual(['GET main/flows/shop.orders/release?source=true']);
	}
});

test('does not leave out one of two labels with one name', async () => {
	const labels = [
		{ key: 'team', value: 'shop' },
		{ key: 'team', value: 'sales' },
	];
	for (const id of ['flows.search', 'executions.search'] as Id[])
		await expect(send(options, id, { labels })).rejects.toThrow(
			'The label team is there twice',
		);
	expect(calls).toHaveLength(0);
});

// Two tasks, and an anchor on the password of the first one. The second one uses it already.
const anchored = () => ({
	...flow,
	tasks: [
		{
			id: 'load',
			type: H,
			uri: 'https://db.test/a',
			options: { password: 'dbsecret1' },
		},
		{ id: 'copy', type: H, uri: 'https://db.test/b' },
	],
	source: `id: release\nnamespace: shop.orders\ntasks:\n  - id: load\n    type: ${H}\n    uri: https://db.test/a\n    options: &login\n      password: &pw dbsecret1\n  - id: copy\n    type: ${H}\n    uri: https://db.test/b\n    options:\n      <<: *login\n  - id: say\n    type: io.kestra.plugin.core.log.Log\n    message: Hello\n`,
});

test.each([
	[
		'in a log message',
		(source: string) => source.replace('message: Hello', 'message: *pw'),
	],
	[
		'in a list',
		(source: string) =>
			source.replace('message: Hello', 'message: [Hello, *pw]'),
	],
	[
		'with a merge',
		(source: string) =>
			source.replace(
				'    message: Hello',
				'    <<: *login\n    message: Hello',
			),
	],
	[
		'through a second anchor',
		(source: string) =>
			source
				.replace(
					'      <<: *login',
					'      <<: *login\n    more: &more\n      a: 1',
				)
				.replace('message: Hello', 'message: *more')
				.replace('a: 1', 'a: *pw'),
	],
	[
		'through a new anchor above it',
		(source: string) =>
			source
				.replace('    options: &login\n', '    options: &login\n      &all\n')
				.replace('message: Hello', 'message: *all'),
	],
	[
		'under a name that was free',
		(source: string) =>
			source.replace('id: load\n', 'id: load\n    description: &login x\n'),
	],
	[
		'in a task that was there',
		(source: string) =>
			source.replace(
				'uri: https://db.test/b',
				'uri: https://db.test/b\n    body: *login',
			),
	],
])('does not put an anchored secret in a new place: %s', async (_, change) => {
	replies = [json(anchored())];
	const { source } = Object(await send(options, 'flows.get', FL));
	expect(source).toContain('password: &pw __hidden_3_1__');
	expect(change(source)).not.toBe(source);
	calls = [];
	replies = [json(anchored())];
	await expect(
		send(options, 'flows.update', {
			...FL,
			revision: 3,
			source: change(source),
		}),
	).rejects.toThrow('nothing was changed');
	expect(calls).toHaveLength(1);
});

test('keeps the uses of an anchored secret where they were', async () => {
	replies = [json(anchored())];
	const { source } = Object(await send(options, 'flows.get', FL));
	await expect(async () => {
		replies = [json(anchored())];
		await send(options, 'flows.update', {
			...FL,
			revision: 3,
			source: source.replace('db.test/b', 'else.test/b'),
		});
	}).rejects.toThrow(
		'What &login holds would go to another address than before (https://else.test)',
	);
	const city = '    variables:\n      a: &city Lyon\n';
	for (const change of [
		(text: string) => text.replace('Hello', 'Bye'),
		(text: string) => text.replace('    options:\n      <<: *login\n', ''),
		// An anchor without a secret is free.
		(text: string) =>
			text
				.replace('  - id: say\n', `${city}  - id: say\n`)
				.replace('message: Hello', 'message: *city'),
	]) {
		calls = [];
		replies = [json(anchored()), json({ ...anchored(), revision: 4 })];
		await send(options, 'flows.update', {
			...FL,
			revision: 3,
			source: change(source),
		});
		expect(calls[1]?.body).toBe(change(anchored().source));
	}
});

test('a secret of one task does not go into another one', async () => {
	const task = (id: string, password: string) => ({
		type: 'io.kestra.plugin.jdbc.postgresql.Query',
		id,
		password,
	});
	const lines = (id: string, password: string) =>
		`  - type: io.kestra.plugin.jdbc.postgresql.Query\n    # login\n\n    password: "${password}"\n    sql: select 1\n    id: ${id}\n`;
	const both = {
		...secretFlow,
		inputs: [],
		triggers: [],
		tasks: [task('first', 'dbsecret1'), task('second', 'dbsecret2')],
		source: `id: release\nnamespace: shop.orders\ntasks:\n${lines('first', 'dbsecret1')}${lines('second', 'dbsecret2')}`,
	};
	replies = [json(both)];
	const { source } = Object(await send(options, 'flows.get', FL));
	const [one, two] = source.match(/__hidden_3_\d__/g);
	expect(one).not.toBe(two);
	replies = [json(both)];
	await expect(
		send(options, 'flows.update', {
			...FL,
			revision: 3,
			source: source.replace(two, one),
		}),
	).rejects.toThrow('where flows.get showed it');
	calls = [];
	replies = [json(both), json({ ...both, revision: 4 })];
	await send(options, 'flows.update', {
		...FL,
		revision: 3,
		source: source.replaceAll('select 1', 'select 2'),
	});
	expect(calls[1]?.body).toBe(both.source.replaceAll('select 1', 'select 2'));
});

test('tells tasks apart by an id that goes over several lines', async () => {
	const lines = (id: string, password: string) =>
		`  - id: >-\n      ${id}\n    type: ${H}\n    password: ${password}\n`;
	const both = {
		...flow,
		tasks: [
			{ id: 'first', type: H, password: 'dbsecret1' },
			{ id: 'second', type: H, password: 'dbsecret2' },
		],
		source: `id: release\nnamespace: shop.orders\ntasks:\n${lines('first', 'dbsecret1')}${lines('second', 'dbsecret2')}`,
	};
	replies = [json(both), json(both)];
	const { source } = Object(await send(options, 'flows.get', FL));
	const [one, two] = source.match(/__hidden_3_\d__/g);
	await expect(
		send(options, 'flows.update', {
			...FL,
			revision: 3,
			source: source.replace(two, one),
		}),
	).rejects.toThrow('where flows.get showed it');
});

test.each(['\u2028', '\u2029'])(
	'a line that only looks like one does not keep a flow off: %j',
	async (end) => {
		const off = {
			id: 'release',
			namespace: 'shop.orders',
			revision: 3,
			disabled: true,
			tasks: [],
			source: 'id: release\ndisabled: true\n',
		};
		replies = [json(off)];
		const source = `id: release\ndescription: "x${end}disabled: true"\n`;
		await expect(
			send(options, 'flows.update', { ...FL, revision: 3, source }),
		).rejects.toThrow('switch it on');
		calls = [];
		replies = [json(off), json({ ...off, revision: 4 })];
		await send(options, 'flows.update', {
			...FL,
			revision: 3,
			source: 'id: release\n"disabled": true # for now\n',
		});
		expect(calls).toHaveLength(2);
	},
);

/** Finds a text in the real source, as Kestra does. */
const kestraFinds = (
	flows: { id: string; source: string }[],
	q: string,
	page: number,
) => ({
	results: flows
		.map(({ id, source }) => ({
			namespace: 'shop.orders',
			id,
			matches: source.split('\n').flatMap((line, n) =>
				line
					.toLowerCase()
					.split(q.toLowerCase())
					.slice(1)
					.map(() => ({ line: n + 1, column: 0, snippet: line })),
			),
		}))
		.filter(({ matches }) => matches.length)
		.slice((page - 1) * 25, page * 25),
	total: 99,
});
const search = async (
	flows: Record<string, Raw>[],
	args: {
		q: string;
		page?: number;
		size?: number;
		whole_word?: boolean;
		case_sensitive?: boolean;
	},
) => {
	calls = [];
	jest.mocked(globalThis.fetch).mockImplementation(async (url) => {
		const asked = new URL(String(url));
		calls.push({ url: asked.pathname, body: undefined, headers: {} });
		const id = asked.pathname.split('/').at(-1);
		return json(
			id === 'source'
				? kestraFinds(
						flows as { id: string; source: string }[],
						args.q,
						Number(asked.searchParams.get('page')),
					)
				: flows.find((one) => one.id === id),
		);
	});
	return Object(await send(options, 'flows.searchSource', args));
};

test('a search tells nothing about a hidden value', async () => {
	const block = {
		...flow,
		id: 'block',
		tasks: [{ id: 'a', type: 'x', password: 'one\nhunter2X\n' }],
		source:
			'id: block\ntasks:\n  - id: a\n    type: x\n    password: |\n      one\n      hunter2X\n    note: hunt\n',
	};
	const odd = {
		...secretFlow,
		id: 'odd',
		source: '? password\n: "dbs\\x65cret1"\n# dbsecret1',
	};
	const flows = [secretFlow, block, odd];
	for (const [right, wrong] of [
		['dbsecret1', 'dbsecret2'],
		['password: "db', 'password: "dc'],
		['"dbs', '"dbt'],
		['hunter2', 'hunter3'],
		['hooksecret', 'hooksecres'],
		['key: h', 'key: i'],
		['pinsecret1', 'pinsecret0'],
	] as const)
		for (const more of [
			{},
			{ whole_word: true },
			{ case_sensitive: true },
			{ size: 1 },
		])
			expect([right, await search(flows, { q: right, ...more })]).toEqual([
				right,
				await search(flows, { q: wrong, ...more }),
			]);
	// A second find inside of the secret does not show either.
	expect(await search([block], { q: 'hunt' })).toEqual({
		results: [
			{
				namespace: 'shop.orders',
				id: 'block',
				matches: [{ line: 8, text: '    note: hunt' }],
			},
		],
	});
	expect(await search([secretFlow], { q: 'password' })).toEqual({
		results: [
			{
				namespace: 'shop.orders',
				id: 'release',
				matches: [
					{
						line: 11,
						text: expect.stringMatching(/^ {4}password: "__hidden_3_\d__"$/),
					},
				],
			},
		],
	});
	expect(await search([odd], { q: 'password' })).toEqual({ results: [] });
});

test('a page of a search is full while there is more', async () => {
	const many = Array.from({ length: 60 }, (_, n) => ({
		...flow,
		id: `f${n}`,
		tasks: [{ id: 'a', type: 'x', password: 'cityname' }],
		source: `id: f${n}\ntasks:\n  - id: a\n    type: x\n    password: cityname\n${n % 2 ? '    city: Lyon\n' : ''}`,
	}));
	const ids = async (page: number) =>
		(await search(many, { q: 'city', page, size: 10 })).results.map(
			(one: { id: string }) => one.id,
		);
	expect(await ids(1)).toEqual(
		Array.from({ length: 10 }, (_, n) => `f${2 * n + 1}`),
	);
	expect(await ids(3)).toEqual(
		Array.from({ length: 10 }, (_, n) => `f${2 * n + 41}`),
	);
	expect(await ids(4)).toEqual([]);
	expect((await search(many, { q: 'ity', whole_word: true })).results).toEqual(
		[],
	);
});

test.each<[Id, Record<string, Raw>, Raw]>([
	['executions.kill', { execution_id: E1 }, execution],
	['executions.pause', { execution_id: E1 }, execution],
	[
		'executions.changeStatus',
		{ execution_id: E1, status: 'WARNING' },
		execution,
	],
	[
		'executions.changeTaskStatus',
		{ execution_id: E1, task_run_id: T1, status: 'FAILED' },
		execution,
	],
	[
		'executions.reschedule',
		{ execution_id: E1, schedule_date: '2027-01-15T08:00:00Z' },
		{ ...execution, scheduleDate: null },
	],
	['executions.replay', { execution_id: E1 }, execution],
	['executions.restart', { execution_id: E1 }, copy],
	['triggers.setEnabled', { ...TR, enabled: false }, trigger],
	['triggers.unlock', TR, { ...trigger, locked: true }],
	['triggers.restart', TR, { ...trigger, triggerId: 'other' }],
])(
	'%s is not done when the reply says something else',
	async (id, args, reply) => {
		replies = [json(reply)];
		await expect(send(options, id, args)).rejects.toThrow(
			'did not say that it is done',
		);
	},
);

test('does not switch a flow on by accident', async () => {
	const off = { ...flow, disabled: true, source: `${SOURCE}disabled: true\n` };
	replies = [json(off)];
	await expect(
		send(options, 'flows.update', { ...FL, revision: 3, source: SOURCE }),
	).rejects.toThrow('would switch it on');
	replies = [json(off), json({ ...flow, revision: 1 })];
	await expect(
		send(options, 'flows.restoreRevision', { ...FL, revision: 1 }),
	).rejects.toThrow('would switch it on');
	expect(calls.every(({ method }) => method === 'GET')).toBe(true);
	replies = [json(off), json({ ...off, revision: 4 })];
	expect(
		await send(options, 'flows.update', {
			...FL,
			revision: 3,
			source: off.source,
		}),
	).toMatchObject({ disabled: true, revision: 4 });
	replies = [json(off), json({ ...flow, revision: 4 })];
	await expect(
		send(options, 'flows.update', { ...FL, revision: 3, source: off.source }),
	).rejects.toThrow('did not say');
});

test('a flow that is off stays off below a draft', async () => {
	const saved = {
		...flow,
		revision: 2,
		disabled: true,
		source: `${SOURCE}disabled: true\n`,
	};
	const draft = { ...flow, draft: true, disabled: false };
	const looks = () => [
		json(draft),
		json([
			{ revision: 1 },
			{ revision: 2, disabled: true },
			{ revision: 3, draft: true },
		]),
		json(saved),
	];
	const args = { ...FL, revision: 3, source: SOURCE };
	replies = looks();
	await expect(
		send(options, 'flows.update', { ...args, draft: false }),
	).rejects.toThrow('would switch it on');
	replies = [json(draft), json({ ...flow, revision: 1 }), ...looks().slice(1)];
	await expect(
		send(options, 'flows.restoreRevision', {
			...FL,
			revision: 1,
			draft: false,
		}),
	).rejects.toThrow('would switch it on');
	expect(calls.every(({ method }) => method === 'GET')).toBe(true);
	replies = [...looks(), json({ ...saved, revision: 4 })];
	await send(options, 'flows.update', {
		...args,
		draft: false,
		source: saved.source,
	});
	expect(paths().at(-1)).toBe('PUT main/flows/shop.orders/release?draft=false');
	// A draft on top changes nothing about what runs.
	replies = [json(draft), json({ ...draft, revision: 4 })];
	await send(options, 'flows.update', { ...args, draft: true });
	expect(paths().at(-1)).toBe('PUT main/flows/shop.orders/release?draft=true');
});

test('a draft is not published without a word', async () => {
	const draft = { ...flow, draft: true };
	replies = [json(draft)];
	await expect(
		send(options, 'flows.update', { ...FL, revision: 3, source: SOURCE }),
	).rejects.toThrow('false publishes it');
	replies = [json(draft), json({ ...flow, revision: 1 })];
	await expect(
		send(options, 'flows.restoreRevision', { ...FL, revision: 1 }),
	).rejects.toThrow('false publishes it');
	expect(calls.every(({ method }) => method === 'GET')).toBe(true);
	replies = [
		json(draft),
		json([{ revision: 3, draft: true }]),
		json({ ...flow, revision: 4 }),
	];
	await send(options, 'flows.update', {
		...FL,
		revision: 3,
		source: SOURCE,
		draft: false,
	});
	replies = [json(draft), json({ ...flow, revision: 4 })];
	await expect(
		send(options, 'flows.update', {
			...FL,
			revision: 3,
			source: SOURCE,
			draft: true,
		}),
	).rejects.toThrow('did not say');
});

test('says whether a flow is switched on or off only after another look', async () => {
	const args = { ...FL, enabled: true };
	replies = [json({ count: 1 }), json(flow)];
	expect(await send(options, 'flows.setEnabled', args)).toEqual({
		enabled: true,
		changed: true,
	});
	expect(calls[0]).toMatchObject({
		method: 'POST',
		url: 'main/flows/enable/by-ids',
		body: [{ id: 'release', namespace: 'shop.orders' }],
	});
	replies = [json({ count: 0 }), json({ ...flow, disabled: true })];
	expect(
		await send(options, 'flows.setEnabled', { ...args, enabled: false }),
	).toEqual({ enabled: false, changed: false });
	expect(calls[2]).toMatchObject({
		method: 'POST',
		url: 'main/flows/disable/by-ids',
	});
	replies = [json({ count: 1 }), json({ ...flow, disabled: true })];
	await expect(send(options, 'flows.setEnabled', args)).rejects.toThrow(
		'is not switched',
	);
	replies = [json({})];
	await expect(send(options, 'flows.setEnabled', args)).rejects.toThrow(
		'Check the flow',
	);
});

const scheduled = (cron?: string, more = {}) => ({
	...flow,
	triggers: [
		{
			id: 'nightly',
			type: 'io.kestra.plugin.core.trigger.Schedule',
			cron,
			...more,
		},
	],
});
test.each([
	['0 3 * * *', '2026-12-01T00:00:00Z', '2026-12-08T00:00:00Z', 7],
	['0 3 * * *', '2026-12-01T03:00:00Z', '2026-12-02T02:59:00Z', 1],
	['* * * * *', '1970-01-01T00:00:00Z', '1970-01-03T00:00:00Z', 2881],
	[
		'*/15 8-17 * * MON-FRI',
		'2026-12-07T00:00:00Z',
		'2026-12-14T00:00:00Z',
		200,
	],
	['0 0 1 1,7 *', '2020-01-01T00:00:00Z', '2025-12-31T00:00:00Z', 12],
	['0 0 13 * 5', '2026-11-01T00:00:00Z', '2026-12-01T00:00:00Z', 4],
	['@hourly', '2026-12-01T00:30:00Z', '2026-12-02T00:30:00Z', 24],
	['*/10 * * * * *', '2026-12-01T00:00:00Z', '2026-12-01T00:00:59Z', 6],
	['0 0 ? * 7', '2026-12-01T00:00:00Z', '2026-12-31T00:00:00Z', 4],
	['0 0 * * 7', '2026-12-01T00:00:00Z', '2026-12-31T00:00:00Z', 4],
])('counts %s from %s to %s: %i', async (cron, start, end, count) => {
	const args = { ...TR, start, end };
	replies = [json(scheduled(cron))];
	await expect(
		send(options, 'triggers.createBackfill', {
			...args,
			max_executions: count - 1,
		}),
	).rejects.toThrow(`up to ${count} executions`);
	replies = [
		json(scheduled(cron)),
		json({ ...trigger, backfill: { paused: false } }),
	];
	await send(options, 'triggers.createBackfill', {
		...args,
		max_executions: count,
	});
	expect(calls.at(-1)?.body).not.toHaveProperty('max_executions');
});

test('does not start a crowd of executions unasked', async () => {
	const args = {
		...TR,
		start: '2026-01-01T00:00:00Z',
		end: '2026-12-01T00:00:00Z',
	};
	replies = [json(scheduled('0 3 * * *'))];
	await expect(send(options, 'triggers.createBackfill', args)).rejects.toThrow(
		'up to 334 executions, more than 100, so nothing was started',
	);
	// Counted as if it ran every day, so a maximum always holds.
	for (const cron of [
		'0 0 L * *',
		'0 0 15W * *',
		'0 0 * * MON#1',
		'0 0 ? * FRIL',
	]) {
		replies = [json(scheduled(cron))];
		await expect(
			send(options, 'triggers.createBackfill', { ...args, max_executions: 11 }),
		).rejects.toThrow('up to 335 executions');
	}
	for (const cron of [undefined, '0 0-L * * *']) {
		replies = [json(scheduled(cron))];
		await expect(
			send(options, 'triggers.createBackfill', {
				...args,
				max_executions: 100000,
			}),
		).rejects.toThrow('cannot be counted');
	}
	replies = [json(flow)];
	await expect(send(options, 'triggers.createBackfill', args)).rejects.toThrow(
		'no such trigger',
	);
	expect(calls.every(({ method }) => method === 'GET')).toBe(true);
	// 01:00 in Paris is the day before in UTC.
	replies = [json(scheduled('0 1 * * *', { timezone: 'Europe/Paris' }))];
	await expect(
		send(options, 'triggers.createBackfill', {
			...TR,
			start: '2026-12-01T00:00:00Z',
			end: '2026-12-02T00:00:00Z',
			max_executions: 1,
		}),
	).rejects.toThrow('up to 2');
});

test('refuses a mark that stands for nothing', async () => {
	replies = [json(flow)];
	await expect(
		send(options, 'flows.update', {
			...FL,
			revision: 3,
			source: 'x: __hidden_3_9__',
		}),
	).rejects.toThrow('nothing was changed');
	expect(calls).toHaveLength(1);
});

test('hides passwords and encrypted values in outputs, also in JSON kept as a text', async () => {
	replies = [
		json({
			body: '{"access_token":"outsecret1","city":"Lyon"}',
			plain: '{"city":  "Lyon"}',
			pin: { type: 'io.kestra.datatype:aes_encrypted', value: 'x' },
			db_password: 'outsecret2',
			count: 2,
		}),
	];
	expect(await send(options, 'outputs.get', { execution_id: E1 })).toEqual({
		body: '{"access_token":"[hidden]","city":"Lyon"}',
		plain: '{"city":  "Lyon"}',
		pin: '[hidden]',
		db_password: '[hidden]',
		count: 2,
	});
	replies = [
		json({ type: 'STRING', value: 'keysecret1' }),
		json({ type: 'STRING', value: 'Paris' }),
	];
	expect(
		await send(options, 'keyValues.get', {
			namespace: 'shop',
			key: 'crm_token',
		}),
	).toEqual({ type: 'STRING', value: '[hidden]' });
	expect(
		await send(options, 'keyValues.get', { namespace: 'shop', key: 'city' }),
	).toEqual({ type: 'STRING', value: 'Paris' });
});

test('starts a flow with its inputs, a file and labels', async () => {
	replies = [
		json(flow),
		json({
			inputs: ['city', 'n', 'orders'].map((id) => ({ input: { id } })),
			checks: [],
		}),
		json(execution),
	];
	await send(options, 'executions.start', {
		...FL,
		inputs: { city: 'Lyon', n: 7 },
		files: [
			{
				input: 'orders',
				file: {
					base64: Buffer.from('a,b').toString('base64'),
					filename: 'orders.csv',
				},
			},
		],
		labels: [{ key: 'team', value: 'a:b' }],
	});
	expect(paths()).toEqual([
		'GET main/flows/shop.orders/release',
		'POST main/executions/shop.orders/release/validate?revision=3',
		'POST main/executions/shop.orders/release?labels=team:a:b&revision=3',
	]);
	expect(calls[1]?.body).toEqual([]);
	expect(calls[2]?.body).toEqual([
		['city', 'Lyon'],
		['n', '7'],
		['orders', 'orders.csv', 'a,b'],
	]);
});

test('starts the revision that runs, not a draft on top of it', async () => {
	const saved = [{ revision: 2 }, { revision: 3, draft: true }];
	replies = [
		json({ ...flow, draft: true }),
		json(saved),
		json({ ...flow, revision: 2 }),
		json(execution),
	];
	await send(options, 'executions.start', FL);
	expect(paths().at(-1)).toBe(
		'POST main/executions/shop.orders/release?revision=2',
	);
	replies = [
		json({ ...flow, draft: true }),
		json(saved),
		json({ ...flow, revision: 2, disabled: true }),
	];
	await expect(send(options, 'executions.start', FL)).rejects.toThrow(
		'switched off',
	);
	replies = [json({ ...flow, draft: true }), json(saved.slice(1))];
	await expect(send(options, 'executions.start', FL)).rejects.toThrow(
		'only a draft',
	);
});

test('does not start a flow that is switched off, or with an input it does not have', async () => {
	replies = [json({ ...flow, disabled: true })];
	await expect(send(options, 'executions.start', FL)).rejects.toThrow(
		'switched off',
	);
	replies = [json(flow), json(checks)];
	await expect(
		send(options, 'executions.start', { ...FL, inputs: { cty: 'Lyon' } }),
	).rejects.toThrow(
		'no input called cty, so nothing was started. It takes city.',
	);
	replies = [json(execution), json(checks)];
	await expect(
		send(options, 'executions.replay', {
			execution_id: E1,
			inputs: { cty: 'Lyon' },
		}),
	).rejects.toThrow('no input called cty');
	replies = [json(checks)];
	await expect(
		send(options, 'triggers.createBackfill', {
			...TR,
			start: '2026-12-01T00:00:00Z',
			end: '2026-12-02T00:00:00Z',
			inputs: { cty: 'x' },
		}),
	).rejects.toThrow('no input called cty');
	expect(paths().filter((path) => !/^GET|validate(\?|$)/.test(path))).toEqual(
		[],
	);
});

// What the server wants for each call, with the first looks in front.
const wants: [Id, Record<string, Raw>, Raw[], string, Raw?][] = [
	[
		'executions.search',
		{
			namespace: 'shop',
			include_children: true,
			states: ['FAILED', 'WARNING'],
			started_after: '2026-12-01T00:00:00Z',
			started_before: '2026-12-02T00:00:00Z',
			labels: [{ key: 'team', value: 'lyon' }],
			sort: 'oldest',
		},
		[{ results: [execution], total: 1 }],
		'GET main/executions/search?filters[namespace][PREFIX]=shop&filters[labels][EQUALS][team]=lyon&filters[state][IN]=FAILED,WARNING&filters[startDate][GREATER_THAN_OR_EQUAL_TO]=2026-12-01T00:00:00Z&filters[endDate][LESS_THAN]=2026-12-02T00:00:00Z&page=1&size=25&sort=state.startDate:asc',
	],
	[
		'executions.listLatest',
		{ flows: [FL] },
		[[]],
		'POST main/executions/latest',
		[{ namespace: 'shop.orders', id: 'release' }],
	],
	[
		'executions.checkInputs',
		{ ...FL, inputs: { city: 'Lyon' } },
		[checks],
		'POST main/executions/shop.orders/release/validate',
		[['city', 'Lyon']],
	],
	[
		'executions.replay',
		{ execution_id: E1, task_run_id: T1 },
		[copy],
		`POST main/executions/${E1}/actions/replay?taskRunId=${T1}`,
	],
	[
		'executions.replay',
		{ execution_id: E1, inputs: { city: 'Nice' } },
		[execution, checks, copy],
		`POST main/executions/${E1}/actions/replay-with-inputs`,
		[['city', 'Nice']],
	],
	[
		'executions.resume',
		{ execution_id: E1, inputs: { city: 'ok' } },
		[checks, execution],
		`POST main/executions/${E1}/actions/resume`,
		[['city', 'ok']],
	],
	[
		'executions.review',
		{ execution_id: E1, task_run_id: T1, decision: 'deny', comment: 'No' },
		[execution],
		`POST main/executions/${E1}/actions/review?taskRunId=${T1}&decision=DENY`,
		[['kestra_review_comment', 'No']],
	],
	[
		'executions.restart',
		{ execution_id: E1 },
		[execution],
		`POST main/executions/${E1}/actions/restart`,
	],
	[
		'executions.pause',
		{ execution_id: E1 },
		[state('PAUSED')],
		`POST main/executions/${E1}/actions/pause`,
	],
	[
		'executions.unqueue',
		{ execution_id: E1 },
		[execution],
		`POST main/executions/${E1}/actions/unqueue`,
	],
	[
		'executions.forceRun',
		{ execution_id: E1 },
		[execution],
		`POST main/executions/${E1}/actions/force-run`,
	],
	[
		'flows.search',
		{ namespace: 'shop', size: 2 },
		[{ results: [flow], total: 1 }],
		'GET main/flows/search?filters[namespace][EQUALS]=shop&page=1&size=2',
	],
	['flows.delete', FL, [null], 'DELETE main/flows/shop.orders/release'],
	[
		'triggers.restart',
		TR,
		[trigger],
		'POST main/triggers/shop.orders/release/nightly/restart',
	],
	[
		'executions.kill',
		{ execution_id: E1 },
		[state('KILLING')],
		`DELETE main/executions/${E1}/actions/kill?isOnKillCascade=true`,
	],
	[
		'executions.kill',
		{ execution_id: E1, include_subflows: false },
		[state('KILLED')],
		`DELETE main/executions/${E1}/actions/kill?isOnKillCascade=false`,
	],
	[
		'executions.cancelApproval',
		{ execution_id: E1, task_run_id: T1 },
		[execution],
		`POST main/executions/${E1}/actions/cancel-approval?taskRunId=${T1}`,
	],
	[
		'executions.interruptTask',
		{ execution_id: E1, task_run_id: T1, status: 'FAILED' },
		[null],
		`POST main/executions/${E1}/actions/interrupt`,
		{ taskRunId: T1, state: 'FAILED' },
	],
	[
		'executions.changeTaskStatus',
		{ execution_id: E1, task_run_id: T1, status: 'SUCCESS' },
		[
			{
				...execution,
				taskRunList: [
					{ id: T1, taskId: 'tell', state: { current: 'SUCCESS' } },
				],
			},
		],
		`POST main/executions/${E1}/actions/state`,
		{ taskRunId: T1, state: 'SUCCESS' },
	],
	[
		'executions.changeStatus',
		{ execution_id: E1, status: 'WARNING' },
		[state('WARNING')],
		`POST main/executions/${E1}/actions/change-status?status=WARNING`,
	],
	[
		'executions.reschedule',
		{ execution_id: E1, schedule_date: '2027-01-15T08:00:00Z' },
		[{ ...execution, scheduleDate: '2027-01-15T08:00:00.000Z' }],
		`POST main/executions/${E1}/actions/reschedule?scheduleDate=2027-01-15T08:00:00Z`,
	],
	[
		'executions.updateLabels',
		{
			execution_id: E1,
			set: [{ key: 'team', value: 'nice' }],
			remove: ['draft'],
		},
		[execution, { ...execution, labels: [{ key: 'team', value: 'nice' }] }],
		`POST main/executions/${E1}/actions/labels`,
		[{ key: 'team', value: 'nice' }],
	],
	[
		'executions.updateLabels',
		{ execution_id: E1, set: [{ key: 'run', value: '2' }] },
		[
			execution,
			{
				...execution,
				labels: [...execution.labels, { key: 'run', value: '2' }],
			},
		],
		`POST main/executions/${E1}/actions/labels`,
		[
			{ key: 'team', value: 'lyon' },
			{ key: 'draft', value: 'yes' },
			{ key: 'run', value: '2' },
		],
	],
	[
		'executions.delete',
		{ execution_id: E1 },
		[execution, null],
		`DELETE main/executions/${E1}`,
	],
	[
		'outputs.previewFile',
		{ execution_id: E1, path: 'kestra:///shop/a.csv' },
		[{ extension: 'csv', type: 'LIST', content: [{ city: 'Lyon' }] }],
		`GET main/executions/${E1}/file/preview?path=kestra:///shop/a.csv&maxRows=100`,
	],
	[
		'outputs.downloadFile',
		{ execution_id: E1, path: 'kestra:///shop/a.ion', as_json_lines: true },
		['x'],
		`GET main/executions/${E1}/file?path=kestra:///shop/a.ion&format=JSONL`,
	],
	[
		'logs.search',
		{
			flow_id: 'release',
			min_level: 'WARN',
			q: 'refused',
			after: '2026-12-01T00:00:00Z',
			before: '2026-12-02T00:00:00Z',
			trigger_id: 'nightly',
		},
		[{ results: [], total: 0 }],
		'GET main/logs/search?filters[flowId][EQUALS]=release&filters[q][EQUALS]=refused&filters[level][GREATER_THAN_OR_EQUAL_TO]=WARN&filters[startDate][GREATER_THAN_OR_EQUAL_TO]=2026-12-01T00:00:00Z&filters[endDate][LESS_THAN]=2026-12-02T00:00:00Z&filters[triggerId][EQUALS]=nightly&page=1&size=25&sort=timestamp:desc',
	],
	[
		'logs.listForExecution',
		{ execution_id: E1, task_id: 'tell' },
		[[]],
		`GET main/logs/${E1}?filters[taskId][EQUALS]=tell&page=1&size=200`,
	],
	[
		'logs.deleteForExecution',
		{ execution_id: E1, task_run_id: T1 },
		[execution, null],
		`DELETE main/logs/${E1}?taskRunId=${T1}`,
	],
	[
		'logs.deleteForFlow',
		TR,
		[flow, null],
		'DELETE main/logs/shop.orders/release?triggerId=nightly',
	],
	[
		'metrics.listForExecution',
		{ execution_id: E1 },
		[{ results: [], total: 0 }],
		`GET main/metrics/${E1}?page=1&size=25`,
	],
	[
		'metrics.aggregate',
		{ ...FL, metric: 'orders' },
		[{ aggregations: [] }],
		'GET main/metrics/aggregates/shop.orders/release/orders?aggregation=sum',
	],
	[
		'metrics.aggregate',
		{ ...FL, metric: 'orders', task_id: 'count', aggregation: 'max' },
		[{ aggregations: [] }],
		'GET main/metrics/aggregates/shop.orders/release/count/orders?aggregation=max',
	],
	[
		'flows.get',
		{ ...FL, revision: 1 },
		[flow],
		'GET main/flows/shop.orders/release?source=true&revision=1&allowDeleted=true',
	],
	[
		'flows.searchSource',
		{ q: 'kv(', namespace: 'shop', whole_word: false },
		[{ results: [], total: 0 }],
		'GET main/flows/source?q=kv(&namespace=shop&wholeWord=false&page=1&size=25',
	],
	[
		'flows.validate',
		{ source: SOURCE },
		[[]],
		'POST main/flows/validate',
		SOURCE,
	],
	[
		'flows.create',
		{ source: SOURCE },
		[flow],
		'POST main/flows?draft=false',
		SOURCE,
	],
	[
		'flows.restoreRevision',
		{ ...FL, revision: 1 },
		[flow, { ...flow, revision: 1, source: 'old: 1' }, flow],
		'PUT main/flows/shop.orders/release?draft=false',
		'old: 1',
	],
	[
		'flows.deleteRevisions',
		{ ...FL, revisions: [1, 2] },
		[[{ revision: 1 }, { revision: 2 }, { revision: 3 }], null],
		'DELETE main/flows/shop.orders/release/revisions?revisions=1&revisions=2',
	],
	[
		'flows.listDependencies',
		{ ...FL, all_levels: true },
		[{}],
		'GET main/flows/shop.orders/release/dependencies?destinationOnly=false&expandAll=true',
	],
	[
		'flows.listNamespaceDependencies',
		{ namespace: 'shop' },
		[{}],
		'GET main/namespaces/shop/dependencies?destinationOnly=false',
	],
	[
		'triggers.search',
		{ namespace: 'shop' },
		[{ results: [], total: 0 }],
		'GET main/triggers/search?filters[namespace][EQUALS]=shop&page=1&size=25',
	],
	[
		'triggers.listForFlow',
		FL,
		[{ results: [], total: 0 }],
		'GET main/triggers/shop.orders/release?page=1&size=25',
	],
	[
		'triggers.setEnabled',
		{ ...TR, enabled: false },
		[{ ...trigger, disabled: true }],
		'PUT main/triggers/set-disabled',
		{
			namespace: 'shop.orders',
			flowId: 'release',
			triggerId: 'nightly',
			disabled: true,
			recoverMissedSchedules: false,
		},
	],
	[
		'triggers.createBackfill',
		{ ...TR, start: '2026-12-01T00:00:00Z', end: '2026-12-02T00:00:00Z' },
		[scheduled('0 3 * * *'), { ...trigger, backfill: { paused: false } }],
		'PUT main/triggers/backfill/create',
		{
			namespace: 'shop.orders',
			flowId: 'release',
			triggerId: 'nightly',
			backfill: { start: '2026-12-01T00:00:00Z', end: '2026-12-02T00:00:00Z' },
		},
	],
	...(['pause', 'resume', 'delete'] as const).map(
		(how): [Id, Record<string, Raw>, Raw[], string, Raw] => [
			`triggers.${how}Backfill`,
			TR,
			[
				{
					results: [{ triggerId: 'nightly', backfill: { start: 'x' } }],
					total: 1,
				},
				{
					...trigger,
					backfill: how === 'delete' ? null : { paused: how === 'pause' },
				},
			],
			how === 'delete'
				? 'POST main/triggers/backfill/delete'
				: `PUT main/triggers/backfill/${how === 'pause' ? how : 'unpause'}`,
			{ namespace: 'shop.orders', flowId: 'release', triggerId: 'nightly' },
		],
	),
	[
		'namespaces.search',
		{ q: 'shop' },
		[{ results: [], total: 0 }],
		'GET main/namespaces/search?filters[q][EQUALS]=shop&existing=false&page=1&size=25',
	],
	[
		'files.listFolder',
		{ namespace: 'shop' },
		[[]],
		'GET main/namespaces/shop/files/directory?path=/',
	],
	[
		'files.search',
		{ namespace: 'shop', q: 'clean' },
		[[]],
		'GET main/namespaces/shop/files/search?q=clean',
	],
	[
		'files.getInfo',
		{ namespace: 'shop', path: '/a.py' },
		[{ type: 'File' }],
		'GET main/namespaces/shop/files/stats?path=/a.py',
	],
	[
		'files.listRevisions',
		{ namespace: 'shop', path: '/a.py' },
		[[]],
		'GET main/namespaces/shop/files/revisions?path=/a.py',
	],
	[
		'files.createFolder',
		{ namespace: 'shop', path: '/reports' },
		[null],
		'POST main/namespaces/shop/files/directory?path=/reports',
	],
	[
		'files.write',
		{ namespace: 'shop', path: '/a b.zip', text: 'é' },
		[null],
		'POST main/namespaces/shop/files?path=/a b.zip',
		[['fileContent', 'content', 'é']],
	],
	[
		'files.delete',
		{ namespace: 'shop', path: '/a.py' },
		[{ type: 'File' }, null],
		'DELETE main/namespaces/shop/files?path=/a.py',
	],
	[
		'files.deleteFolder',
		{ namespace: 'shop', path: '/a' },
		[{ type: 'Directory' }, null],
		'DELETE main/namespaces/shop/files?path=/a',
	],
	[
		'keyValues.list',
		{ namespace: 'shop' },
		[{ results: [], total: 0 }],
		'GET main/kv?filters[namespace][EQUALS]=shop&page=1&size=25',
	],
	[
		'keyValues.set',
		{ namespace: 'shop', key: 'day', value: '2026-01-01' },
		[null],
		'PUT main/namespaces/shop/kv/day',
		'2026-01-01',
	],
	[
		'keyValues.set',
		{ namespace: 'shop', key: 'on', value: false },
		[null],
		'PUT main/namespaces/shop/kv/on',
		'false',
	],
	[
		'secrets.list',
		{ q: 'DB' },
		[{ results: [], total: 0 }],
		'GET main/secrets?filters[q][EQUALS]=DB&page=1&size=25',
	],
	[
		'concurrencyLimits.list',
		{},
		[{ results: [], total: 0 }],
		'GET main/concurrency-limit/search?page=1&size=25',
	],
	[
		'plugins.list',
		{ q: 'core' },
		[{ results: [], total: 0 }],
		'GET plugins?filters[q][EQUALS]=core&page=1&size=25',
	],
	['server.getUsage', { days: 7 }, [{}], 'GET main/usages/all?days=7'],
];
test.each(wants)(
	'%s %j sends what the server wants',
	async (id, args, looks, request, ...body) => {
		expect(inputs[id].safeParse(args)).toMatchObject({ success: true });
		replies = looks.map((look) =>
			look === null
				? new Response(null)
				: typeof look === 'string'
					? new Response(look)
					: json(look),
		);
		await send(options, id, args);
		expect(paths().at(-1)).toBe(request);
		if (body.length) expect([calls.at(-1)?.body]).toEqual(body);
	},
);

test('sends the end and the description of a value', async () => {
	replies = [new Response(null)];
	await send(options, 'keyValues.set', {
		namespace: 'shop',
		key: 'city',
		value: 'Lyon',
		description: 'City',
		expires_in: 60,
	});
	expect(calls[0]?.headers).toMatchObject({
		ttl: 'PT60S',
		description: 'City',
	});
});

test.each<[Id, Record<string, Raw>]>([
	['executions.updateLabels', { execution_id: E1, remove: ['draft'] }],
	['executions.delete', { execution_id: E1 }],
	['logs.deleteForExecution', { execution_id: E1 }],
	['logs.deleteForFlow', FL],
	['flows.update', { ...FL, revision: 3, source: SOURCE }],
	['flows.restoreRevision', { ...FL, revision: 1 }],
	['flows.deleteRevisions', { ...FL, revisions: [1] }],
	['triggers.pauseBackfill', TR],
	['triggers.resumeBackfill', TR],
	['triggers.deleteBackfill', TR],
	['files.move', { namespace: 'shop', from: '/a', to: '/b' }],
	['files.delete', { namespace: 'shop', path: '/a' }],
	['files.deleteFolder', { namespace: 'shop', path: '/a' }],
])(
	'%s changes nothing when the first look gives something else',
	async (id, args) => {
		replies = [json({ id: 'other', namespace: 'other', message: 'ok' })];
		await failure(send(options, id, args));
		expect(calls.map(({ method }) => method)).toEqual(['GET']);
	},
);

test.each<[string, Id, Record<string, Raw>, Raw[], string]>([
	[
		'a label that is not there',
		'executions.updateLabels',
		{ execution_id: E1, remove: ['x'] },
		[execution],
		'no label x',
	],
	[
		'an execution that still runs',
		'executions.delete',
		{ execution_id: E1 },
		[{ ...execution, state: { current: 'RUNNING' } }],
		'not over yet',
	],
	[
		'a task run of another execution',
		'logs.deleteForExecution',
		{ execution_id: E1, task_run_id: E1 },
		[execution],
		'no such task run',
	],
	[
		'a flow that changed in between',
		'flows.update',
		{ ...FL, revision: 2, source: SOURCE },
		[flow],
		'revision 3 by now',
	],
	[
		'the revision that is there now',
		'flows.restoreRevision',
		{ ...FL, revision: 3 },
		[flow],
		'newest revision already',
	],
	[
		'the newest revision',
		'flows.deleteRevisions',
		{ ...FL, revisions: [1, 3] },
		[[{ revision: 1 }, { revision: 3 }]],
		'is the flow itself',
	],
	[
		'a revision that is not there',
		'flows.deleteRevisions',
		{ ...FL, revisions: [2] },
		[[{ revision: 1 }, { revision: 3 }]],
		'no revision 2',
	],
	[
		'a trigger that is not there',
		'triggers.deleteBackfill',
		TR,
		[{ results: [], total: 0 }],
		'no such trigger',
	],
	[
		'a trigger without a backfill',
		'triggers.deleteBackfill',
		TR,
		[{ results: [{ triggerId: 'nightly' }], total: 1 }],
		'no backfill',
	],
	[
		'a folder in place of a file',
		'files.delete',
		{ namespace: 'shop', path: '/a' },
		[{ type: 'Directory' }],
		'not a file',
	],
	[
		'a file in place of a folder',
		'files.deleteFolder',
		{ namespace: 'shop', path: '/a' },
		[{ type: 'File' }],
		'not a folder',
	],
	[
		'a path that is taken',
		'files.move',
		{ namespace: 'shop', from: '/a', to: '/b' },
		[{ type: 'File' }, { type: 'File' }],
		'something at the new path',
	],
	[
		'a path that Kestra would cut',
		'files.move',
		{ namespace: 'shop', from: '/a#b.csv', to: '/b' },
		[],
		'cannot move a path',
	],
	[
		'a new path that Kestra would cut',
		'files.move',
		{ namespace: 'shop', from: '/a', to: '/b%20c' },
		[],
		'cannot move a path',
	],
	[
		'a path below itself',
		'files.move',
		{ namespace: 'shop', from: '/a', to: '/a/b' },
		[],
		'below it',
	],
])('changes nothing for %s', async (_, id, args, looks, says) => {
	replies = looks.map((look) => json(look));
	await expect(send(options, id, args)).rejects.toThrow(says);
	expect(calls.every(({ method }) => method === 'GET')).toBe(true);
});

test('moves a file only when it is sure that the new path is free', async () => {
	const args = { namespace: 'shop', from: '/a', to: '/b' };
	replies = [
		json({ type: 'File' }),
		problem(404, 'File not found'),
		new Response(null),
	];
	expect(await send(options, 'files.move', args)).toEqual({ message: 'Moved' });
	expect(paths().at(-1)).toBe('PUT main/namespaces/shop/files?from=/a&to=/b');
	calls = [];
	replies = [json({ type: 'File' }), problem(500, 'x')];
	await failure(send(options, 'files.move', args));
	expect(calls).toHaveLength(2);
});

test('says when nothing was deleted or changed', async () => {
	replies = [json(false)];
	await expect(
		send(options, 'keyValues.delete', { namespace: 'shop', key: 'x' }),
	).rejects.toThrow('nothing was deleted');
});

test('gives a file as text when it is one', async () => {
	const args = { namespace: 'shop', path: '/a.py' };
	replies = [
		new Response('é = 1'),
		new Response(new Uint8Array([80, 75, 0, 255])),
	];
	expect(await send(options, 'files.read', args)).toMatchObject({
		text: 'é = 1',
		byteLength: 6,
	});
	expect(await send(options, 'files.read', args)).not.toHaveProperty('text');
});

test('names the namespace each secret comes from', async () => {
	replies = [json({ shop: ['DB_PASSWORD'], 'shop.orders': [] })];
	expect(
		await send(options, 'secrets.listInherited', { namespace: 'shop.orders' }),
	).toEqual([
		{ namespace: 'shop', names: ['DB_PASSWORD'] },
		{ namespace: 'shop.orders', names: [] },
	]);
});

test.each<[string, Id, Record<string, Raw>]>([
	['the top folder', 'files.deleteFolder', { namespace: 'shop', path: '/' }],
	['a path with ..', 'files.delete', { namespace: 'shop', path: '/a/../b' }],
	[
		'the folder of the flows',
		'files.write',
		{ namespace: 'shop', path: '/_flows/a.yml', text: 'x' },
	],
	[
		'a text and a file',
		'files.write',
		{
			namespace: 'shop',
			path: '/a',
			text: 'x',
			file: { url: 'https://example.org/a' },
		},
	],
	['no content', 'files.write', { namespace: 'shop', path: '/a' }],
	['no labels to change', 'executions.updateLabels', { execution_id: E1 }],
	[
		'one label to set and to remove',
		'executions.updateLabels',
		{
			execution_id: E1,
			set: [{ key: 'team', value: 'nice' }],
			remove: ['team'],
		},
	],
	[
		'a backfill that ends before it starts',
		'triggers.createBackfill',
		{ ...TR, start: '2026-12-02T00:00:00Z', end: '2026-12-01T00:00:00Z' },
	],
	[
		'a time without a timezone',
		'executions.reschedule',
		{ execution_id: E1, schedule_date: '2027-01-15T08:00:00' },
	],
	['an id with a slash', 'executions.get', { execution_id: 'a/b' }],
])('refuses %s', (_, id, args) => {
	expect(inputs[id].safeParse(args)).toMatchObject({ success: false });
});

const VENDOR = { namespace: 'io.kestra.unittest', flow_id: 'test-flow' };
// Requests from the API tests of Kestra 2.1.2, with the names of fields used here.
const examples: [Id, Record<string, Raw>, Raw[], string, Raw?][] = [
	[
		'keyValues.set',
		{ namespace: 'io.namespace', key: 'quoted', value: 'PT30M' },
		[null],
		'PUT main/namespaces/io.namespace/kv/quoted',
		'PT30M',
	],
	[
		'keyValues.set',
		{ namespace: 'io.namespace', key: 'quoted-days', value: 'P5D' },
		[null],
		'PUT main/namespaces/io.namespace/kv/quoted-days',
		'P5D',
	],
	[
		'keyValues.delete',
		{ namespace: 'io.namespace', key: 'my-key' },
		[true],
		'DELETE main/namespaces/io.namespace/kv/my-key',
	],
	[
		'triggers.setEnabled',
		{ ...VENDOR, trigger_id: 'webhook', enabled: false },
		[{ flowId: 'test-flow', triggerId: 'webhook', disabled: true }],
		'PUT main/triggers/set-disabled',
		{
			namespace: 'io.kestra.unittest',
			flowId: 'test-flow',
			triggerId: 'webhook',
			disabled: true,
			recoverMissedSchedules: false,
		},
	],
	[
		'triggers.unlock',
		{ ...VENDOR, trigger_id: 'trigger' },
		[{ flowId: 'test-flow', triggerId: 'trigger', locked: false }],
		'POST main/triggers/io.kestra.unittest/test-flow/trigger/unlock',
	],
	[
		'triggers.createBackfill',
		{
			...VENDOR,
			trigger_id: 'trigger',
			start: '2026-06-10T00:00:00Z',
			end: '2026-06-11T00:00:00Z',
		},
		[
			{
				...flow,
				id: 'test-flow',
				namespace: 'io.kestra.unittest',
				triggers: [{ id: 'trigger', cron: '0 * * * *' }],
			},
			{
				flowId: 'test-flow',
				triggerId: 'trigger',
				backfill: { paused: false },
			},
		],
		'PUT main/triggers/backfill/create',
		{
			namespace: 'io.kestra.unittest',
			flowId: 'test-flow',
			triggerId: 'trigger',
			backfill: { start: '2026-06-10T00:00:00Z', end: '2026-06-11T00:00:00Z' },
		},
	],
	[
		'files.read',
		{ namespace: 'io.namespace', path: '/test.txt', revision: 1 },
		['x'],
		'GET main/namespaces/io.namespace/files?path=/test.txt&revision=1',
	],
	[
		'files.listRevisions',
		{ namespace: 'io.namespace', path: '/test.txt' },
		[[]],
		'GET main/namespaces/io.namespace/files/revisions?path=/test.txt',
	],
	[
		'files.getInfo',
		{ namespace: 'io.namespace', path: '/test.txt' },
		[{ type: 'File' }],
		'GET main/namespaces/io.namespace/files/stats?path=/test.txt',
	],
	[
		'flows.deleteRevisions',
		{ ...VENDOR, revisions: [1, 2] },
		[[{ revision: 1 }, { revision: 2 }, { revision: 3 }], null],
		'DELETE main/flows/io.kestra.unittest/test-flow/revisions?revisions=1&revisions=2',
	],
	[
		'executions.getAverageDuration',
		VENDOR,
		[{}],
		'GET main/executions/namespaces/io.kestra.unittest/flows/test-flow/average-duration',
	],
	[
		'outputs.downloadFile',
		{
			execution_id: E1,
			path: 'kestra:///io/kestra/a.ion',
			as_json_lines: true,
		},
		['x'],
		`GET main/executions/${E1}/file?path=kestra:///io/kestra/a.ion&format=JSONL`,
	],
];
test('there are requests from the vendor to check', () => {
	expect(examples.length).toBeGreaterThan(10);
});
test.each(examples)(
	'%s %j sends the request of the vendor',
	async (id, request, looks, line, ...body) => {
		expect(inputs[id].safeParse(request)).toMatchObject({
			success: true,
			data: request,
		});
		replies = looks.map((look) =>
			look === null
				? new Response(null)
				: typeof look === 'string'
					? new Response(look)
					: json(look),
		);
		await send(options, id, request);
		expect(paths().at(-1)).toBe(line);
		if (body.length) expect([calls.at(-1)?.body]).toEqual(body);
	},
);

test('labels of Kestra itself can be searched for, but not set', () => {
	const labels = [{ key: 'system.correlationId', value: 'x' }];
	expect(
		inputs['executions.search'].safeParse({ labels }).error,
	).toBeUndefined();
	expect(inputs['flows.search'].safeParse({ labels }).error).toBeUndefined();
	expect(
		inputs['executions.updateLabels'].safeParse({
			execution_id: E1,
			set: labels,
		}).success,
	).toBe(false);
});

test('outputs can have any names', () => {
	expect(outputs['outputs.get'].parse({ count: 1 })).toEqual({ count: 1 });
	expect(outputs['outputs.getTask'].parse({ rows: [1] })).toEqual({
		rows: [1],
	});
});
