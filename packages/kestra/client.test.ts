import { send, server } from './client';
import type { routes } from './endpoints/routes';
import { kestraEndpointOutputSchemas as outputs } from './endpoints/types';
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
	body: unknown;
	headers: Record<string, string>;
}[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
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
const failure = async (call: Promise<unknown>): Promise<Error> =>
	call.then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(error) => error,
	);
const plain = async (body: unknown) => {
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
	).rejects.toThrow('cannot be saved');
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
		source: shown.source.replace('jdbc:x', 'jdbc:y'),
	});
	expect(calls.at(-1)).toMatchObject({
		method: 'PUT',
		url: 'main/flows/shop.orders/release?draft=false',
		body: secretFlow.source.replace('jdbc:x', 'jdbc:y'),
		headers: { 'content-type': 'application/x-yaml' },
	});
	expect(JSON.stringify(saved)).not.toContain('secret1');
});

test('leaves the source out when a secret in it cannot be hidden', async () => {
	replies = [json({ ...secretFlow, source: 'password: "db\\u0073ecret1"' })];
	const shown = Object(await send(options, 'flows.get', FL));
	expect(shown.source).toBeUndefined();
	expect(shown.source_left_out).toContain('cannot be hidden');
});

test.each([
	[
		'folded over two lines',
		'id: x\npassword: "db\\\n  secret1"\nother: dbsecret1',
	],
	['written with an escape as well', 'a: dbsecret1\nb: "dbsecret\\x31"'],
	['written twice and found once', 'password: dbsecret1'],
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
	expect(JSON.stringify(shown)).not.toContain('dbsecret');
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

test('takes the lines it found from the source without its secrets', async () => {
	const found = (id: string, line: number) => ({
		namespace: 'shop.orders',
		id,
		matches: [
			{ line, column: 4, snippet: '    [mark]password[/mark]: "dbsecret1"' },
		],
	});
	const line =
		secretFlow.source
			.split('\n')
			.findIndex((one) => one.includes('dbsecret1')) + 1;
	replies = [
		json({ results: [found('release', line), found('odd', 1)], total: 2 }),
		json(secretFlow),
		json({ ...secretFlow, id: 'odd', source: 'password: "db\\u0073ecret1"' }),
	];
	const args = { q: 'password' };
	const reply = Object(await send(options, 'flows.searchSource', args));
	expect(reply).toMatchObject({
		total: 2,
		results: [
			{ id: 'release', matches: [{ line }] },
			{
				id: 'odd',
				matches: [{ line: 1 }],
				source_left_out: expect.any(String),
			},
		],
	});
	expect(reply.results[0].matches[0].text).toMatch(
		/^    password: "__hidden_3_\d__"$/,
	);
	expect(JSON.stringify(reply)).not.toContain('secret1');
	expect(paths().slice(1)).toEqual([
		'GET main/flows/shop.orders/release?source=true',
		'GET main/flows/shop.orders/odd?source=true',
	]);
});

test.each<[Id, Record<string, unknown>, unknown]>([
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
		'POST main/executions/shop.orders/release/validate',
		'POST main/executions/shop.orders/release?labels=team:a:b',
	]);
	expect(calls[1]?.body).toEqual([]);
	expect(calls[2]?.body).toEqual([
		['city', 'Lyon'],
		['n', '7'],
		['orders', 'orders.csv', 'a,b'],
	]);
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
const wants: [Id, Record<string, unknown>, unknown[], string, unknown?][] = [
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
		'GET main/flows/source?q=kv(&namespace=shop&wholeWord=false&page=1&size=10',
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
		'flows.setEnabled',
		{ ...FL, enabled: true },
		[{ count: 1 }],
		'POST main/flows/enable/by-ids',
		[{ id: 'release', namespace: 'shop.orders' }],
	],
	[
		'flows.setEnabled',
		{ ...FL, enabled: false },
		[{ count: 0 }],
		'POST main/flows/disable/by-ids',
		[{ id: 'release', namespace: 'shop.orders' }],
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
		[{ ...trigger, backfill: { paused: false } }],
		'PUT main/triggers/backfill/create',
		{
			namespace: 'shop.orders',
			flowId: 'release',
			triggerId: 'nightly',
			backfill: { start: '2026-12-01T00:00:00Z', end: '2026-12-02T00:00:00Z' },
		},
	],
	...(['pause', 'resume', 'delete'] as const).map(
		(how): [Id, Record<string, unknown>, unknown[], string, unknown] => [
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

test.each<[Id, Record<string, unknown>]>([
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

test.each<[string, Id, Record<string, unknown>, unknown[], string]>([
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
	replies = [json(false), json({ count: 0 }), json({})];
	await expect(
		send(options, 'keyValues.delete', { namespace: 'shop', key: 'x' }),
	).rejects.toThrow('nothing was deleted');
	expect(
		await send(options, 'flows.setEnabled', { ...FL, enabled: true }),
	).toEqual({ enabled: true, changed: false });
	await expect(
		send(options, 'flows.setEnabled', { ...FL, enabled: true }),
	).rejects.toThrow('Check the flow');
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

test.each<[string, Id, Record<string, unknown>]>([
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
const examples: [Id, Record<string, unknown>, unknown[], string, unknown?][] = [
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
