import { send, server } from './client';
import type { routes } from './endpoints/routes';
import type { Raw } from './hide';
import {
	openobserveEndpointInputSchemas as inputs,
	openobserve,
	openobserveEndpointOutputSchemas,
} from './index';

const options = JSON.stringify({
	baseUrl: 'https://openobserve.example.org',
	organization: 'shop',
	email: 'kim@example.org',
	key: 'fixture pass wörd',
});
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
const text = (body: string, status = 200) => new Response(body, { status });
const failure = async (call: Promise<Raw>): Promise<Error> =>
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
		const sent = init?.body;
		calls.push({
			method: init?.method,
			url: decodeURIComponent(
				String(url).replace('https://openobserve.example.org/api/', ''),
			),
			body:
				typeof sent === 'string' && /^[[{"]/.test(sent)
					? JSON.parse(sent)
					: sent,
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
const sent = () => Object(calls.at(-1)?.body);
const ALERT = '3Nxgy7qfQJuMf4my95CMldFUQPb';
const FROM = '2026-12-24T08:00:00Z';
const TO = '2026-12-24T09:00:00Z';
const FROM_US = 1798099200000000;
const TO_US = 1798102800000000;

test.each([
	['https://openobserve.example.org', 'https://openobserve.example.org'],
	['openobserve.example.org/', 'https://openobserve.example.org'],
	[
		'https://openobserve.example.org/web/logs?org_identifier=default',
		'https://openobserve.example.org',
	],
	['https://example.org/logs/web/', 'https://example.org/logs'],
	['https://example.org/logs/', 'https://example.org/logs'],
	[
		'https://openobserve.example.org:5080/api/default/summary',
		'https://openobserve.example.org:5080',
	],
	['http://localhost:5080', 'http://localhost:5080'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://openobserve.example.org',
	'https://user:pass@openobserve.example.org',
	'https://openobserve.example.org\\@evil.example',
	'ftp://openobserve.example.org',
	'',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

test.each(['../x', 'a/b', 'v2', '', 'shop?x'])(
	'refuses the organization %s',
	async (organization) => {
		const bad = JSON.stringify({ ...JSON.parse(options), organization });
		await expect(send(bad, 'organizations.getSummary', {})).rejects.toThrow(
			'identifier',
		);
		expect(calls).toHaveLength(0);
	},
);

test.each([
	['pass wörd', true],
	['pass\nword', false],
])('takes the password %j: %s', async (key, fine) => {
	const plugin = openobserve({
		baseUrl: 'https://openobserve.example.org',
		organization: 'shop',
		email: 'kim@example.org',
		key,
	});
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

test('signs in with a password that has spaces and accents', async () => {
	replies = [json({ total_functions: 1 })];
	await send(options, 'organizations.getSummary', {});
	expect(calls[0]?.headers.authorization).toBe(
		`Basic ${Buffer.from('kim@example.org:fixture pass wörd').toString('base64')}`,
	);
});

test('searches with a limit, and gives the records without the inner workings', async () => {
	const hit = {
		_timestamp: FROM_US,
		error: 'refused',
		success: false,
		message: '{"id": 12345678901234567890}',
	};
	replies = [
		text(
			`{"took":1,"took_detail":{"total":1},"hits":[${JSON.stringify(hit)},{"span":1798195161155000123,"rate":0.12345678901234567}],"total":2,"size":100}`,
		),
	];
	expect(
		await send(options, 'search.run', {
			sql: 'SELECT * FROM shop',
			start_time: FROM,
			end_time: TO,
		}),
	).toEqual({
		took: 1,
		hits: [hit, { span: '1798195161155000123', rate: 0.12345678901234567 }],
		total: 2,
		size: 100,
	});
	expect(calls[0]).toMatchObject({
		method: 'POST',
		url: 'shop/_search?type=logs',
		body: {
			query: {
				sql: 'SELECT * FROM shop',
				from: 0,
				size: 100,
				start_time: FROM_US,
				end_time: TO_US,
			},
		},
	});
});

test('names the fields of a stream when a query names another one', async () => {
	const reply = {
		code: 20004,
		message: "unknown field 'nofield'",
		hint: 'valid fields: level, order',
	};
	replies = [
		json(reply, 400),
		json({ ...reply, hint: 'valid fields: <b>x</b>' }, 400),
	];
	const args = {
		sql: 'SELECT nofield FROM shop',
		start_time: FROM,
		end_time: TO,
	};
	await expect(send(options, 'search.run', args)).rejects.toThrow(
		'the fields are level, order. Check nofield.',
	);
	const odd = await failure(send(options, 'search.run', args));
	expect(odd.message).not.toContain('<b>');
});

test('never repeats what the server says in its own words', async () => {
	replies = [
		json(
			{ code: 400, message: 'template x does not exist for fixture-secret' },
			400,
		),
	];
	const error = await failure(
		send(options, 'alertDestinations.sendTest', {
			destination_name: 'x',
			template_name: 'y',
		}),
	);
	expect(error.message).not.toContain('fixture-secret');
});

test('says how many records were refused', async () => {
	replies = [
		json({
			code: 200,
			status: [
				{ name: 'shop', successful: 2, failed: 1, error: 'Too old data' },
			],
		}),
	];
	await expect(
		send(options, 'logs.add', { stream_name: 'shop', records: [{ a: 1 }] }),
	).rejects.toThrow('took 2 and refused 1');
	replies = [json({ code: 200 })];
	await expect(
		send(options, 'logs.add', { stream_name: 'shop', records: [{ a: 1 }] }),
	).rejects.toThrow('did not say that it is done');
});

test('hides the secrets of a destination', async () => {
	replies = [
		json([
			{
				name: 'web',
				type: 'http',
				url: 'https://hooks.example.org/T0/pathsecret?key=querysecret',
				headers: { Authorization: 'Bearer headsecret' },
				metadata: { token: 'metasecret' },
				emails: [],
			},
			{ name: 'mail', type: 'email', url: '', emails: ['kim@example.org'] },
			{
				name: 'slack',
				type: 'slack_app',
				url: '',
				previous_webhook: {
					url: 'https://hooks.example.org/services/oldsecret',
					headers: { 'X-Id': 'oldhead', render_format: 'oldhead2' },
				},
				metadata: { render_format: 'text', routing_key: 'routesecret' },
			},
		]),
	];
	expect(await send(options, 'alertDestinations.list', {})).toEqual([
		{
			name: 'web',
			type: 'http',
			url: 'https://hooks.example.org/[hidden]',
			headers: { Authorization: '[hidden]' },
			metadata: { token: '[hidden]' },
			emails: [],
		},
		{ name: 'mail', type: 'email', emails: ['kim@example.org'] },
		{
			name: 'slack',
			type: 'slack_app',
			metadata: { render_format: 'text', routing_key: '[hidden]' },
			previous_webhook: {
				url: 'https://hooks.example.org/[hidden]',
				headers: { 'X-Id': '[hidden]', render_format: '[hidden]' },
			},
		},
	]);
});

const SECRET = 'madeUpSecret1';
const base64 = (text: string) => Buffer.from(text).toString('base64');
const shown: [Id, Record<string, Raw>, Raw, Raw?][] = [
	[
		'search.run',
		{ sql: 'SELECT * FROM shop', start_time: FROM, end_time: TO },
		{
			total: 1,
			hits: [
				{
					message: `POST /login password=${SECRET} ok`,
					http_request_header_authorization: SECRET,
					'set-cookie': SECRET,
					body: `{"api_key":"${SECRET}"}`,
					function: `token=${SECRET}`,
					tokens: 12,
					trace_id: 'abc',
				},
			],
		},
		{
			hits: [
				{
					message: 'POST /login password=[hidden] ok',
					tokens: 12,
					trace_id: 'abc',
				},
			],
		},
	],
	[
		'search.around',
		{ stream_name: 'shop', key: 1 },
		{ hits: [{ message: `Authorization: Bearer ${SECRET}` }] },
	],
	[
		'search.listValues',
		{
			stream_name: 'shop',
			fields: ['level', 'session_token'],
			start_time: FROM,
			end_time: TO,
		},
		{
			hits: [
				{ field: 'level', values: [{ zo_sql_key: 'error', zo_sql_num: 2 }] },
				{
					field: 'session_token',
					values: [{ zo_sql_key: SECRET, zo_sql_num: 3 }],
				},
			],
		},
		{
			hits: [
				{ field: 'level', values: [{ zo_sql_key: 'error', zo_sql_num: 2 }] },
				{
					field: 'session_token',
					values: [{ zo_sql_key: '[hidden]', zo_sql_num: 3 }],
				},
			],
		},
	],
	[
		'search.listHistory',
		{},
		[{ sql: `SELECT a FROM shop WHERE password = '${SECRET}'` }],
	],
	[
		'traces.list',
		{ stream_name: 'default', start_time: FROM, end_time: TO },
		{ hits: [{ db_statement: `ALTER USER bob PASSWORD '${SECRET}'` }] },
	],
	[
		'traces.get',
		{ stream_name: 'default', trace_id: 'a', start_time: FROM, end_time: TO },
		{
			hits: [
				{ url_full: `https://bob:${SECRET}@example.org/a?token=${SECRET}` },
			],
		},
	],
	[
		'metrics.query',
		{ query: 'up' },
		{
			data: {
				result: [
					{ metric: { __name__: 'up', api_key: SECRET }, value: [1, '2'] },
				],
			},
		},
		{ data: { result: [{ metric: { __name__: 'up' }, value: [1, '2'] }] } },
	],
	[
		'metrics.listSeries',
		{ match: 'up' },
		{ data: [{ token: SECRET, shop: 'paris' }] },
		{ data: [{ shop: 'paris' }] },
	],
	[
		'metrics.listLabelValues',
		{ label_name: 'api_token', match: 'up' },
		{ data: [SECRET] },
	],
	[
		'metrics.getUsage',
		{},
		{ metrics: { auth_tokens_total: { alerts: 2 } } },
		{ metrics: { auth_tokens_total: { alerts: 2 } } },
	],
	[
		'alerts.get',
		{ alert_id: ALERT },
		{
			id: ALERT,
			context_attributes: { slack_token: SECRET, team: 'pay' },
			row_template: `x https://hooks.slack.com/services/T0/B0/${SECRET}`,
			query_condition: {
				vrl_function: base64(`.a = "Bearer ${SECRET}"`),
				sql: `SELECT a FROM b WHERE token = '${SECRET}'`,
				conditions: {
					conditions: [
						{ column: 'password', operator: '=', value: SECRET },
						{ column: 'level', operator: '=', value: 'error' },
					],
				},
			},
		},
		{
			context_attributes: { team: 'pay' },
			query_condition: {
				vrl_function: '[hidden]',
				conditions: { conditions: [{ value: '[hidden]' }, { value: 'error' }] },
			},
		},
	],
	[
		'alerts.list',
		{},
		{
			list: [
				{
					alert_id: ALERT,
					condition: {
						conditions: [{ column: 'cookie', operator: '=', value: SECRET }],
					},
				},
			],
		},
	],
	[
		'alerts.listHistory',
		{},
		{ hits: [{ error: `POST https://hooks.example.org/${SECRET} failed` }] },
	],
	[
		'alertTemplates.get',
		{ template_name: 'pd' },
		{
			name: 'pd',
			body: `{"routing_key":"${SECRET}","text":"{alert_name} {rows}"}`,
		},
		{
			name: 'pd',
			body: '{"routing_key":"[hidden]","text":"{alert_name} {rows}"}',
		},
	],
	[
		'alertTemplates.list',
		{},
		[{ name: 'pd', body: `Token: {token}, password: ${SECRET}` }],
	],
	[
		'dashboards.get',
		{ dashboard_id: '75' },
		{
			version: 8,
			v8: {
				dashboardId: '75',
				title: 'x',
				tabs: [],
				variables: {
					list: [
						{ name: 'token', type: 'constant', value: SECRET },
						{ name: 'shop', type: 'constant', value: 'paris' },
					],
				},
			},
		},
		{
			variables: {
				list: [
					{ name: 'token', value: '[hidden]' },
					{ name: 'shop', value: 'paris' },
				],
			},
		},
	],
	[
		'pipelines.get',
		{ pipeline_id: '1' },
		{
			pipeline_id: '1',
			nodes: [
				{
					data: {
						node_type: 'condition',
						conditions: [{ column: 'api_key', operator: '=', value: SECRET }],
					},
				},
			],
		},
	],
	[
		'functions.list',
		{},
		{
			list: [
				{
					name: 'f',
					function: `.token = downcase!(.token)\n.password = "${SECRET}"\n.`,
				},
			],
		},
		{
			list: [
				{ function: '.token = downcase!(.token)\n.password = "[hidden]"\n.' },
			],
		},
	],
	['keyValues.get', { key: 'stripe_api_key' }, SECRET, { value: '[hidden]' }],
	[
		'keyValues.get',
		{ key: 'config' },
		`{"function":"token=${SECRET}"}`,
		{ value: '{"function":"token=[hidden]"}' },
	],
	[
		'keyValues.get',
		{ key: 'config' },
		`{"theme":"blue","password":"${SECRET}"}`,
		{ value: '{"theme":"blue","password":"[hidden]"}' },
	],
];
// Without the fourth part, Jest would give the test a callback there.
test.each(
	shown.map(([id, args, reply, wanted]) => [id, args, reply, wanted] as const),
)('%s hides secrets: %j', async (id, args, reply, wanted) => {
	replies = [typeof reply === 'string' ? text(reply) : json(reply)];
	const seen = await send(options, id, args);
	expect(JSON.stringify(seen)).not.toContain(SECRET);
	if (id !== 'metrics.getUsage')
		expect(JSON.stringify(seen)).toContain('[hidden]');
	if (wanted) expect(seen).toMatchObject(Object(wanted));
});

test.each<[Id, Record<string, Raw>, Raw, Raw]>([
	['keyValues.get', { key: 'api_tokens' }, 314159, { value: '[hidden]' }],
	['keyValues.get', { key: 'tokens' }, 314159, { value: '[hidden]' }],
	['keyValues.get', { key: 'shops' }, 314159, { value: '314159' }],
	['keyValues.list', {}, ['password', 'theme'], ['password', 'theme']],
	[
		'metrics.listLabels',
		{ match: 'up' },
		{ status: 'success', data: ['api_key', 'shop'] },
		{ data: ['api_key', 'shop'] },
	],
	[
		'search.listFunctions',
		{},
		{ list: [{ name: 'abs', signature: '(numeric_expression)' }] },
		{ list: [{ name: 'abs', signature: '(numeric_expression)' }] },
	],
])('%s tells names and values apart: %j', async (id, args, reply, wanted) => {
	replies = [json(reply)];
	expect(await send(options, id, args)).toMatchObject(Object(wanted));
});

test('hides the address of an import in its error too', async () => {
	const job = {
		id: '1',
		table_name: 'shops',
		url: 'https://files.example.org/a.csv?key=querysecret',
		status: 'failed',
	};
	replies = [
		json({
			shops: [{ ...job, error_message: `Failed: error for url (${job.url})` }],
		}),
	];
	const shown = await send(options, 'enrichmentTables.listImports', {});
	expect(JSON.stringify(shown)).not.toContain('querysecret');
	expect(shown).toMatchObject({
		shops: [
			{
				error_message:
					'Failed: error for url (https://files.example.org/[hidden])',
			},
		],
	});
});

test('the password is not repeated from a hint of the server', async () => {
	const key = 'madeUpKey42';
	replies = [
		json(
			{
				code: 20004,
				message: "unknown field 'x'",
				hint: `valid fields: level, ${key}`,
			},
			400,
		),
	];
	const args = { sql: 'SELECT x FROM shop', start_time: FROM, end_time: TO };
	const { message } = await failure(
		send(JSON.stringify({ ...JSON.parse(options), key }), 'search.run', args),
	);
	expect(message).toContain('failed (400');
	expect(message).not.toContain(key);
});

test.each<[Id, Record<string, Raw>]>([
	[
		'alertDestinations.update',
		{ destination_name: 'web', headers: { Authorization: '[hidden]' } },
	],
	[
		'alertDestinations.update',
		{ destination_name: 'web', url: 'https://hooks.example.org/%5Bhidden%5D' },
	],
	[
		'alertTemplates.update',
		{ template_name: 'plain', body: '{"token": "[hidden]"}' },
	],
	[
		'logs.add',
		{ stream_name: 'shop', records: [{ message: 'password=[hidden]' }] },
	],
	['functions.update', { name: 'x', function: '.key = "[hidden]"\n.' }],
	['keyValues.set', { key: 'x', value: '[hidden]' }],
	[
		'search.run',
		{
			sql: "SELECT a FROM shop WHERE token = '[hidden]'",
			start_time: FROM,
			end_time: TO,
		},
	],
])('%s does not take a hidden value: %j', async (id, args) => {
	await expect(send(options, id, args)).rejects.toThrow(
		'cannot be used as one',
	);
	expect(calls).toHaveLength(0);
});

const web = {
	name: 'web',
	type: 'http',
	method: 'post',
	url: 'https://hooks.example.org/a',
	headers: { Authorization: 'Bearer headsecret' },
	template: 'plain',
	skip_tls_verify: false,
	emails: [],
};

test('keeps the rest of a destination, and does not send its headers to another server', async () => {
	replies = [json(web), json({ code: 200, message: 'Destination updated' })];
	await send(options, 'alertDestinations.update', {
		destination_name: 'web',
		url: 'https://hooks.example.org/b',
	});
	expect(sent()).toEqual({ ...web, url: 'https://hooks.example.org/b' });
	replies = [json(web)];
	await expect(
		send(options, 'alertDestinations.update', {
			destination_name: 'web',
			url: 'https://evil.example/b',
		}),
	).rejects.toThrow('Give headers as well');
	replies = [json(web), json({ code: 200, message: 'Destination updated' })];
	await send(options, 'alertDestinations.update', {
		destination_name: 'web',
		url: 'https://new.example.org/b',
		headers: {},
	});
	expect(sent()).toMatchObject({
		url: 'https://new.example.org/b',
		headers: {},
	});
	replies = [json(web)];
	await expect(
		send(options, 'alertDestinations.update', {
			destination_name: 'web',
			emails: ['kim@example.org'],
		}),
	).rejects.toThrow('of type http');
});

test.each([
	[
		'a routing key',
		{
			...web,
			headers: {},
			metadata: { routing_key: 'R0', render_format: 'x' },
		},
	],
	[
		'no check of the certificate',
		{ ...web, headers: {}, skip_tls_verify: true },
	],
])('a destination with %s does not move to another server', async (_, now) => {
	replies = [json(now)];
	await expect(
		send(options, 'alertDestinations.update', {
			destination_name: 'web',
			url: 'https://evil.example/b',
			headers: {},
		}),
	).rejects.toThrow('Nothing was changed');
	expect(calls).toHaveLength(1);
	replies = [json(now), json({ code: 200, message: 'Destination updated' })];
	await send(options, 'alertDestinations.update', {
		destination_name: 'web',
		url: 'https://hooks.example.org/b',
	});
	expect(sent()).toEqual({ ...now, url: 'https://hooks.example.org/b' });
});

test('changes only destinations of type http and email', async () => {
	replies = [json({ ...web, type: 'slack_app', url: '' })];
	await expect(
		send(options, 'alertDestinations.update', {
			destination_name: 'web',
			url: 'https://hooks.example.org/b',
		}),
	).rejects.toThrow('Only destinations of type http and email');
	expect(calls).toHaveLength(1);
});

const member = (role: string) =>
	json({ data: [{ email: 'Lee@example.org', role }] });
const roles = (...names: string[]) =>
	json(names.map((value) => ({ label: value, value })));
const person = {
	email: 'lee@example.org',
	first_name: 'Lee',
	last_name: 'Ma',
	password: 'Example-Pass-42',
};
test.each<[Id, Record<string, Raw>, string]>([
	['users.create', person, 'User saved successfully'],
	[
		'users.addExisting',
		{ email: 'lee@example.org' },
		'User added to organization successfully',
	],
	[
		'users.update',
		{ email: 'lee@example.org', first_name: 'Leo' },
		'User updated successfully',
	],
])(
	'%s gives the role that was asked for, or says so',
	async (id, args, message) => {
		const viewer = { ...args, role: 'viewer' };
		replies = [roles('admin')];
		await expect(send(options, id, viewer)).rejects.toThrow(
			'has the role admin only, so nothing was changed',
		);
		expect(calls).toHaveLength(1);
		replies = [
			roles('admin', 'viewer'),
			json({ code: 200, message }),
			member('viewer'),
		];
		expect(await send(options, id, viewer)).toMatchObject({ message });
		replies = [
			roles('admin', 'viewer'),
			json({ code: 200, message }),
			member('admin'),
		];
		await expect(send(options, id, viewer)).rejects.toThrow(
			'the role is admin. Check the outcome',
		);
		replies = [
			roles('admin', 'viewer'),
			json({ code: 200, message }),
			json({}, 500),
		];
		await expect(send(options, id, viewer)).rejects.toThrow(
			'Check the outcome before retrying',
		);
	},
);

test('names the reports that go with a dashboard', async () => {
	const report = (report_id: string) => ({
		report_id,
		name: `report ${report_id}`,
		dashboards: [],
	});
	const gone = json({ code: 200, message: 'Dashboard deleted' });
	replies = [
		json([report('a'), report('b')]),
		gone,
		json([report('b'), report('c')]),
	];
	expect(
		await send(options, 'dashboards.delete', { dashboard_id: '75' }),
	).toEqual({
		code: 200,
		message: 'Dashboard deleted',
		deleted_reports: [{ report_id: 'a', name: 'report a' }],
	});
	expect(paths()).toEqual([
		'GET v2/shop/reports?dashboard_id=75',
		'DELETE shop/dashboards/75',
		'GET v2/shop/reports',
	]);
	calls = [];
	replies = [json({ code: 403 }, 403)];
	await failure(send(options, 'dashboards.delete', { dashboard_id: '75' }));
	expect(calls.map(({ method }) => method)).toEqual(['GET']);
});

test.each([
	['1970-01-01T00:00:00Z', '2100-01-01T00:00:00Z', false],
	['2026-12-24T07:00:00Z', '2026-12-24T10:00:00Z', false],
	['2026-12-24T07:00:00Z', '2026-12-24T09:00:00Z', true],
	['2026-12-24T09:00:00Z', '2026-12-24T10:00:00Z', true],
])('deletes data from %s to %s: %s', async (start, end, fine) => {
	const stats = {
		created_at: FROM_US,
		doc_time_min: FROM_US,
		doc_time_max: TO_US + 60e6,
	};
	replies = [
		json({ name: 'shop', schema: [], stats }),
		...(fine ? [json({ id: 'a' })] : []),
	];
	const asked = send(options, 'streams.deleteData', {
		stream_name: 'shop',
		type: 'logs',
		start,
		end,
	});
	if (fine) expect(await asked).toMatchObject({ id: 'a' });
	else await expect(asked).rejects.toThrow('streams.delete');
	expect(calls).toHaveLength(fine ? 2 : 1);
});

test('a function that is like this already is not saved again', async () => {
	replies = [json({ list: [{ name: 'f', function: '.' }] })];
	expect(
		await send(options, 'functions.update', { name: 'f', function: '.' }),
	).toEqual({ message: 'It is like this already' });
	expect(calls).toHaveLength(1);
});

const alert = {
	id: ALERT,
	name: 'card_errors',
	stream_type: 'logs',
	stream_name: 'shop',
	is_real_time: false,
	version: 1765000000123456,
	query_condition: {
		type: 'sql',
		sql: 'SELECT count(*) AS n FROM shop',
		conditions: null,
		vrl_function: 'x',
	},
	trigger_condition: {
		period: 10,
		frequency: 5,
		frequency_type: 'minutes',
		cron: '',
		operator: '>=',
		threshold: 1,
		silence: 60,
	},
	destinations: ['web'],
	enabled: true,
	owner: 'kim@example.org',
};

test('changes only what is given of an alert, and only the version it read', async () => {
	replies = [json(alert), json({ code: 200, message: 'Alert Updated' })];
	await send(options, 'alerts.update', {
		alert_id: ALERT,
		trigger_condition: { silence: 0 },
		description: '',
	});
	expect(paths()).toEqual([
		`GET v2/shop/alerts/${ALERT}`,
		`PUT v2/shop/alerts/${ALERT}`,
	]);
	expect(sent()).toEqual({
		...alert,
		description: '',
		trigger_condition: { ...alert.trigger_condition, silence: 0 },
	});
	expect(calls[1]?.headers['if-match']).toBe('"1765000000123456"');
});

test('another kind of query leaves nothing of the old one behind', async () => {
	replies = [json(alert), json({ code: 200, message: 'Alert Updated' })];
	await send(options, 'alerts.update', {
		alert_id: ALERT,
		query_condition: {
			type: 'custom',
			conditions: [{ column: 'level', operator: '=', value: 'error' }],
		},
		trigger_condition: { cron: '0 0 9 * * MON', timezone: 'Europe/Paris' },
	});
	expect(sent().query_condition).toMatchObject({
		type: 'custom',
		sql: null,
		vrl_function: null,
		conditions: {
			version: 2,
			conditions: {
				filterType: 'group',
				logicalOperator: 'AND',
				conditions: [
					{
						filterType: 'condition',
						column: 'level',
						operator: '=',
						value: 'error',
						logicalOperator: 'AND',
					},
				],
			},
		},
	});
	expect(sent().trigger_condition).toMatchObject({
		frequency_type: 'cron',
		cron: '0 0 9 * * MON',
		timezone: 'Europe/Paris',
		period: 10,
	});
});

test('refuses a part of a query that would do nothing', async () => {
	replies = [
		json({ ...alert, query_condition: { type: 'promql', promql: 'up' } }),
	];
	await expect(
		send(options, 'alerts.update', {
			alert_id: ALERT,
			query_condition: { sql: 'SELECT a FROM shop' },
		}),
	).rejects.toThrow('sql does nothing in an alert of type promql');
	expect(calls).toHaveLength(1);
	await expect(
		send(options, 'alerts.create', {
			name: 'x',
			stream_name: 'shop',
			stream_type: 'logs',
			is_real_time: false,
			enabled: true,
			destinations: ['web'],
			query_condition: {
				type: 'sql',
				sql: 'SELECT a FROM shop',
				conditions: [{ column: 'a', operator: '=', value: 1 }],
			},
			trigger_condition: {
				period: 5,
				frequency: 1,
				operator: '>=',
				threshold: 1,
				silence: 60,
			},
		}),
	).rejects.toThrow('conditions does nothing');
	expect(calls).toHaveLength(1);
});

test.each<[Id, Record<string, Raw>]>([
	['alerts.update', { alert_id: ALERT, description: 'x' }],
	['alertDestinations.update', { destination_name: 'web', method: 'put' }],
	['alertTemplates.update', { template_name: 'plain', body: 'x' }],
	['dashboards.update', { dashboard_id: '1', title: 'x' }],
	[
		'dashboards.addPanel',
		{ dashboard_id: '1', title: 'x', type: 'markdown', markdown: 'x' },
	],
	['dashboards.updatePanel', { dashboard_id: '1', panel_id: '2', title: 'x' }],
	['dashboards.deletePanel', { dashboard_id: '1', panel_id: '2' }],
	[
		'dashboards.deleteAnnotations',
		{ dashboard_id: '1', annotation_ids: ['2'] },
	],
	['folders.update', { folder_type: 'alerts', folder_id: '1', name: 'x' }],
	['reports.update', { report_id: ALERT, title: 'x' }],
	['pipelines.update', { pipeline_id: '1', name: 'x' }],
	['functions.update', { name: 'x', function: '.' }],
	['functions.listPipelines', { name: 'x' }],
	['streams.deleteFields', { stream_name: 'shop', fields: ['a'] }],
	[
		'streams.deleteData',
		{ stream_name: 'shop', type: 'logs', start: FROM, end: TO },
	],
])(
	'%s changes nothing when the first look gives something else',
	async (id, args) => {
		replies = [json({ name: 'other', id: 'other', message: 'ok' })];
		await failure(send(options, id, args));
		expect(calls.map(({ method }) => method)).toEqual(['GET']);
	},
);

const board = {
	v1: null,
	v8: {
		version: 8,
		dashboardId: '75',
		title: 'Shop',
		description: 'All',
		variables: { list: [] },
		tabs: [
			{ tabId: 'default', name: 'Orders', panels: [] },
			{
				tabId: 'b',
				name: 'More',
				panels: [
					{
						id: '9',
						type: 'bar',
						title: 'Old',
						description: '',
						queryType: 'sql',
						queries: [{ query: 'SELECT 1' }],
						config: { unit: 'eur' },
						layout: { x: 0 },
					},
				],
			},
		],
	},
	version: 8,
	hash: '2081711312328191317',
};
const boards = {
	dashboards: [{ ...board, folder_id: 'sales', folder_name: 'Sales' }],
};

test('changes a dashboard in its folder, and only the version it read', async () => {
	replies = [json(board), json(boards), json(board)];
	expect(
		await send(options, 'dashboards.update', {
			dashboard_id: '75',
			description: '',
		}),
	).toMatchObject({ dashboard_id: '75', title: 'Shop' });
	expect(paths()).toEqual([
		'GET shop/dashboards/75',
		'GET shop/dashboards?title=Shop&pageSize=1000',
		'PUT shop/dashboards/75?hash=2081711312328191317&folder=sales',
	]);
	expect(sent()).toEqual({ ...board.v8, description: '' });
	replies = [json(board), json({ dashboards: [] })];
	await expect(
		send(options, 'dashboards.update', { dashboard_id: '75', title: 'x' }),
	).rejects.toThrow('folder');
});

test('changes a panel on its own tab and keeps its look', async () => {
	replies = [
		json(board),
		json(boards),
		json({ hash: '1', tabId: 'b', panel: { id: '9' } }),
	];
	await send(options, 'dashboards.updatePanel', {
		dashboard_id: '75',
		panel_id: '9',
		title: 'New',
	});
	expect(calls[2]?.url).toBe(
		'shop/dashboards/75/panels/9?hash=2081711312328191317&folder=sales',
	);
	expect(sent()).toEqual({
		tabId: 'b',
		panel: { ...board.v8.tabs[1]?.panels[0], title: 'New' },
	});
	replies = [json(board), json(boards), json({ hash: '1', panelId: '9' })];
	await send(options, 'dashboards.deletePanel', {
		dashboard_id: '75',
		panel_id: '9',
	});
	expect(paths().at(-1)).toBe(
		'DELETE shop/dashboards/75/panels/9?hash=2081711312328191317&folder=sales&tabId=b',
	);
	replies = [json(board)];
	await expect(
		send(options, 'dashboards.deletePanel', {
			dashboard_id: '75',
			panel_id: '8',
		}),
	).rejects.toThrow('no such panel');
});

test('adds a panel that runs the query as it is written', async () => {
	replies = [
		json(board),
		json(boards),
		json({
			panel: { id: '10', title: 'Orders', type: 'bar' },
			tabId: 'b',
			hash: '1',
		}),
	];
	expect(
		await send(options, 'dashboards.addPanel', {
			dashboard_id: '75',
			tab_id: 'b',
			title: 'Orders',
			type: 'bar',
			queries: [{ query: 'SELECT 1', stream: 'shop', x: ['t'], y: ['n'] }],
		}),
	).toEqual({ id: '10', title: 'Orders', type: 'bar', tabId: 'b' });
	expect(sent()).toMatchObject({
		tabId: 'b',
		panel: {
			id: '',
			queryType: 'sql',
			queries: [
				{
					query: 'SELECT 1',
					customQuery: true,
					fields: {
						stream: 'shop',
						stream_type: 'logs',
						x: [{ alias: 't', column: 't', label: 't' }],
						y: [{ alias: 'n' }],
					},
				},
			],
		},
	});
});

test('keeps the attachments of a report when its dashboard stays', async () => {
	const report = {
		name: 'weekly',
		title: 'Weekly',
		orgId: 'shop',
		dashboards: [
			{
				dashboard: '75',
				folder: 'sales',
				tabs: ['default'],
				variables: [{ key: 'a', value: 'b' }],
				timerange: { period: '7d' },
				report_type: 'csv',
			},
		],
		destinations: [{ email: 'kim@example.org' }],
		enabled: true,
	};
	const next = { dashboard: '75', folder: 'sales', tabs: ['b'], period: '1d' };
	replies = [json(report), json({ code: 200, message: 'Report updated' })];
	await send(options, 'reports.update', {
		report_id: ALERT,
		dashboards: [next],
	});
	expect(sent()).toMatchObject({
		...report,
		dashboards: [
			{
				tabs: ['b'],
				variables: [{ key: 'a' }],
				report_type: 'csv',
				timerange: { period: '1d' },
			},
		],
	});
	replies = [json(report), json({ code: 200, message: 'Report updated' })];
	await send(options, 'reports.update', {
		report_id: ALERT,
		dashboards: [{ ...next, dashboard: '76' }],
	});
	expect(sent().dashboards[0]).toMatchObject({
		dashboard: '76',
		variables: [],
	});
});

const panels = [
	{ dashboard: '75', folder: 'sales', tabs: ['default'], period: '7d' },
];
const says = (message: string) => ({ code: 200, message });
test.each<[Id, Record<string, Raw>, Raw[], string, Raw]>([
	[
		'alerts.create',
		{
			folder: 'a',
			name: 'x',
			stream_name: 'up',
			stream_type: 'metrics',
			is_real_time: false,
			enabled: true,
			destinations: ['web'],
			query_condition: {
				type: 'promql',
				promql: 'up',
				promql_condition: { operator: '<', value: 1 },
			},
			trigger_condition: {
				period: 5,
				frequency: 1,
				operator: '>=',
				threshold: 1,
				silence: 60,
			},
		},
		[{ ...says('Alert saved'), id: ALERT }],
		'POST v2/shop/alerts?folder=a',
		{
			name: 'x',
			query_condition: {
				type: 'promql',
				promql: 'up',
				promql_condition: { column: 'value', operator: '<', value: 1 },
			},
			trigger_condition: { period: 5, frequency: 1, frequency_type: 'minutes' },
		},
	],
	[
		'alerts.copy',
		{ alert_id: ALERT, name: 'y' },
		[{ id: 'z', name: 'y' }],
		`POST v2/shop/alerts/${ALERT}/clone`,
		{ name: 'y' },
	],
	[
		'alerts.previewSql',
		{
			stream_name: 'shop',
			stream_type: 'logs',
			conditions: [{ column: 'a', operator: '=', value: 1 }],
		},
		[{ sql: 'SELECT 1' }],
		'POST v2/shop/alerts/generate_sql',
		{
			stream_name: 'shop',
			query_condition: { type: 'custom', conditions: { version: 2 } },
		},
	],
	[
		'alerts.unacknowledge',
		{ alert_id: ALERT },
		[{ changed: true }],
		`POST v2/shop/alerts/${ALERT}/unack`,
		{},
	],
	[
		'alertDestinations.create',
		{
			name: 'x',
			type: 'http',
			url: 'https://hooks.example.org/a',
			template: 'plain',
		},
		[{ ...says('Destination saved'), id: ALERT, name: 'x' }],
		'POST shop/alerts/destinations',
		{ name: 'x', method: 'post', skip_tls_verify: false },
	],
	[
		'alertTemplates.update',
		{ template_name: 'plain', body: 'new' },
		[
			{ name: 'plain', type: 'http', body: 'old', title: '' },
			says('Template updated'),
		],
		'PUT shop/alerts/templates/plain',
		{ name: 'plain', type: 'http', body: 'new', title: '' },
	],
	[
		'dashboards.create',
		{ title: 'x', tabs: ['A', 'B'] },
		[board],
		'POST shop/dashboards?folder=default',
		{
			version: 8,
			title: 'x',
			tabs: [
				{ tabId: 'default', name: 'A' },
				{ tabId: 'tab_2', name: 'B' },
			],
		},
	],
	[
		'folders.update',
		{ folder_type: 'alerts', folder_id: '1', description: '' },
		[
			{ folderId: '1', name: 'Sales', description: 'x' },
			says('Folder updated'),
		],
		'PUT v2/shop/folders/alerts/1',
		{ name: 'Sales', description: '' },
	],
	[
		'reports.create',
		{
			name: 'x',
			title: 'X',
			dashboards: panels,
			emails: ['kim@example.org'],
			frequency: { type: 'days' },
			start: FROM,
			timezone: 'UTC',
			enabled: false,
		},
		[says('Report saved')],
		'POST v2/shop/reports',
		{
			orgId: 'shop',
			start: FROM_US,
			frequency: { type: 'days', interval: 1, cron: '' },
			destinations: [{ email: 'kim@example.org' }],
			dashboards: [{ timerange: { type: 'relative', period: '7d' } }],
		},
	],
	[
		'pipelines.update',
		{ pipeline_id: '1', name: 'new' },
		[
			{ pipeline_id: '1', name: 'old', version: 3, nodes: [], enabled: true },
			says('Pipeline updated successfully'),
		],
		'PUT shop/pipelines',
		{ pipeline_id: '1', name: 'new', version: 3, enabled: true },
	],
	[
		'functions.update',
		{ name: 'f', function: '.' },
		[
			{ list: [{ name: 'f', function: 'x', params: 'row', transType: 0 }] },
			says('Function saved successfully'),
		],
		'PUT shop/functions/f',
		{ name: 'f', function: '.', params: 'row', transType: 0 },
	],
	[
		'functions.listPipelines',
		{ name: 'f' },
		[{ list: [{ name: 'f' }] }, { list: [] }],
		'GET shop/functions/f',
		undefined,
	],
	[
		'streams.deleteFields',
		{ stream_name: 'shop', type: 'logs', fields: ['a'] },
		[{ name: 'shop', schema: [{ name: 'a' }] }, says('fields deleted')],
		'PUT shop/streams/shop/delete_fields?type=logs',
		{ fields: ['a'] },
	],
	[
		'streams.deleteData',
		{ stream_name: 'shop', type: 'logs', start: FROM, end: TO },
		[{ name: 'shop', schema: [] }, { id: 'a' }],
		`DELETE shop/streams/shop/data_by_time_range?type=logs&start=${FROM_US}&end=${TO_US}`,
		undefined,
	],
	[
		'dashboards.deleteAnnotations',
		{ dashboard_id: '75', annotation_ids: ['a'] },
		[[{ annotation_id: 'a' }], ''],
		'DELETE shop/dashboards/75/annotations',
		{ annotation_ids: ['a'] },
	],
	[
		'keyValues.delete',
		{ key: 'a' },
		['x', 'OK'],
		'DELETE shop/kv/a',
		undefined,
	],
])(
	'%s sends what the server wants',
	async (id, args, answers, request, wanted) => {
		replies = answers.map((answer) =>
			typeof answer === 'string' ? text(answer) : json(answer),
		);
		await send(options, id, args);
		expect(paths().at(-1)).toBe(request);
		if (wanted === undefined) expect(calls.at(-1)?.body).toBeUndefined();
		else expect(calls.at(-1)?.body).toMatchObject(Object(wanted));
	},
);

test('a pipeline stays in the organization of the connection', async () => {
	const node = (id: string, io_type: string) => ({
		id,
		io_type,
		position: { x: 0, y: 0 },
		data: {
			node_type: 'stream',
			org_id: 'other',
			stream_name: 'shop',
			stream_type: 'logs',
		},
	});
	replies = [
		json({ ...says('Pipeline created successfully'), id: '1', name: 'x' }),
	];
	await send(options, 'pipelines.create', {
		name: 'x',
		source: {
			source_type: 'realtime',
			org_id: 'other',
			stream_name: 'shop',
			stream_type: 'logs',
		},
		nodes: [node('a', 'input'), node('b', 'output')],
		edges: [{ id: 'e', source: 'a', target: 'b' }],
	});
	expect(JSON.stringify(calls[0]?.body)).not.toContain('other');
	expect(sent().nodes[1].data.org_id).toBe('shop');
});

test('a function in use is not taken out of its pipelines', async () => {
	replies = [json(says('Function deleted'))];
	expect(await send(options, 'functions.delete', { name: 'x' })).toMatchObject({
		message: 'Function deleted',
	});
	calls = [];
	replies = [
		json(
			{
				code: 409,
				message: "Warning: Function 'x' has 1 pipeline dependencies.",
			},
			409,
		),
	];
	await expect(
		send(options, 'functions.delete', { name: 'x' }),
	).rejects.toThrow('something still uses it');
	expect(paths()).toEqual(['DELETE shop/functions/x?force=false']);
});

test('refuses fields, notes and keys that are not there', async () => {
	replies = [json({ name: 'shop', schema: [{ name: 'level' }] })];
	await expect(
		send(options, 'streams.deleteFields', {
			stream_name: 'shop',
			fields: ['level', 'x'],
		}),
	).rejects.toThrow('no field x');
	replies = [json([{ annotation_id: 'a' }])];
	await expect(
		send(options, 'dashboards.deleteAnnotations', {
			dashboard_id: '75',
			annotation_ids: ['a', 'b'],
		}),
	).rejects.toThrow('Nothing was deleted');
	replies = [json({ code: 404 }, 404)];
	expect(
		await failure(send(options, 'keyValues.delete', { key: 'x' })),
	).toMatchObject({ status: 404 });
	expect(calls.every(({ method }) => method === 'GET')).toBe(true);
	await expect(
		send(options, 'streams.deleteData', {
			stream_name: 'shop',
			type: 'logs',
			start: TO,
			end: FROM,
		}),
	).rejects.toThrow('before');
});

test('sends a text as it is', async () => {
	replies = [text('')];
	expect(
		await send(options, 'keyValues.set', { key: 'theme', value: 'blue' }),
	).toEqual({ message: 'Saved' });
	calls = [];
	replies = [text('OK')];
	expect(
		await send(options, 'keyValues.set', { key: 'theme', value: 'blue "x"' }),
	).toEqual({ message: 'Saved' });
	expect(calls[0]).toMatchObject({
		body: 'blue "x"',
		headers: { 'content-type': 'text/plain' },
	});
});

test('gives settings without the tokens among them', async () => {
	replies = [
		json({ version: 'v1.3.0', rum: { client_token: 'rumsecret' } }),
		json({
			data: {
				scrape_interval: 15,
				sso_domain_connectors: [{ secret: 'ssosecret' }],
			},
		}),
	];
	const seen = [
		await send(options, 'organizations.getServerConfig', {}),
		await send(options, 'organizations.getSettings', {}),
	];
	expect(seen).toEqual([
		{ version: 'v1.3.0' },
		{ data: { scrape_interval: 15 } },
	]);
});

test.each<[string, Id, Record<string, Raw>]>([
	[
		'a timezone that does not exist',
		'reports.create',
		{ timezone: 'Europe/Pariss' },
	],
	[
		'a weekday as a number',
		'reports.create',
		{ frequency: { type: 'cron', cron: '0 0 8 * * 1' } },
	],
	[
		'cron next to an interval',
		'reports.create',
		{ frequency: { type: 'cron', cron: '0 0 8 * * MON', interval: 2 } },
	],
	['no people', 'reports.create', { emails: [] }],
	['a name with a space', 'reports.create', { name: 'weekly orders' }],
])('refuses a report with %s', (_, id, change) => {
	const good = {
		name: 'weekly',
		title: 'Weekly',
		dashboards: [
			{ dashboard: '75', folder: 'default', tabs: ['default'], period: '7d' },
		],
		emails: ['kim@example.org'],
		frequency: { type: 'weeks' },
		start: FROM,
		timezone: 'Europe/Paris',
		enabled: true,
	};
	expect(inputs[id].safeParse(good)).toMatchObject({ success: true });
	expect(inputs[id].safeParse({ ...good, ...change })).toMatchObject({
		success: false,
	});
});

const conditions = [{ column: 'log', operator: '=', value: '200' }];
const stream = (id: string, io_type: string, stream_name: string) => ({
	id,
	type: io_type,
	data: {
		node_type: 'stream',
		stream_name,
		stream_type: 'logs',
		org_id: 'default',
	},
	position: { x: 100, y: 100 },
	io_type,
});
// Requests from the OpenAPI file and the API tests of OpenObserve 1.3.0, with the names of fields used here.
const examples: [Id, Record<string, Raw>][] = [
	[
		'search.run',
		{
			sql: 'select * from k8s',
			start_time: '2023-01-31T16:31:00.872Z',
			end_time: '2023-01-31T17:21:00.872Z',
			from: 0,
			size: 10,
		},
	],
	[
		'search.describe',
		{
			sql: 'select k8s_namespace_name as ns, histogram(_timestamp) from k8s group by k8s_namespace_name, histogram(_timestamp)',
			start_time: '2023-01-31T16:31:00.872Z',
			end_time: '2023-01-31T17:21:00.872Z',
		},
	],
	[
		'logs.add',
		{
			stream_name: 'olympics',
			records: [
				{
					Year: 1896,
					City: 'Athens',
					Sport: 'Aquatics',
					Discipline: 'Swimming',
					Athlete: 'Alfred',
					Country: 'HUN',
				},
				{
					Year: 1896,
					City: 'Athens',
					Sport: 'Aquatics',
					Discipline: 'Swimming',
					Athlete: 'HERSCHMANN',
					Country: 'CHN',
				},
			],
		},
	],
	[
		'metrics.add',
		{
			points: [
				{
					name: 'up',
					type: 'counter',
					labels: { label_name1: 'label_value1', label_name2: 'label_value2' },
					time: '2023-06-19T11:45:43Z',
					value: 1.2,
				},
			],
		},
	],
	[
		'dashboards.create',
		{
			title: 'Network Traffic Overview',
			description:
				'Traffic patterns and network performance of the infrastructure',
		},
	],
	[
		'folders.create',
		{
			folder_type: 'dashboards',
			name: 'Infrastructure',
			description:
				'Traffic patterns and network performance of the infrastructure',
		},
	],
	[
		'folders.update',
		{
			folder_type: 'dashboards',
			folder_id: 'default',
			name: 'Infra',
			description:
				'Traffic patterns and network performance of the infrastructure',
		},
	],
	[
		'alerts.create',
		{
			name: 'pytest_alert',
			row_template: '{log}',
			stream_type: 'logs',
			stream_name: 'stream_pytest_data',
			is_real_time: false,
			context_attributes: {},
			query_condition: { type: 'custom', conditions },
			trigger_condition: {
				period: 10,
				operator: '>=',
				frequency: 1,
				threshold: 3,
				silence: 10,
			},
			destinations: ['pytest'],
			enabled: true,
			description: 'rewritten alert test',
		},
	],
	['functions.create', { name: 'pytestfunction', function: '.a=190025552' }],
	['functions.test', { function: '.a=190025552', events: [{ b: 1 }] }],
	[
		'alertTemplates.create',
		{ name: 'pytest', type: 'http', body: '{"text":"{alert_name} v2"}' },
	],
	[
		'pipelines.create',
		{
			name: 'pytest',
			description: '',
			source: { source_type: 'realtime' },
			nodes: [stream('a', 'input', 'in'), stream('b', 'output', 'in_out')],
			edges: [{ id: 'e-a-b', source: 'a', target: 'b' }],
		},
	],
	[
		'alerts.acknowledge',
		{ alert_id: ALERT, all_groups: true, take_over: false },
	],
];
test('there are requests from the vendor to check', () => {
	expect(examples.length).toBeGreaterThan(10);
});
test.each(examples)(
	'accepts the request of the vendor for %s',
	(id, request) => {
		expect(inputs[id].safeParse(request)).toMatchObject({
			success: true,
			data: request,
		});
	},
);

test('keeps all six digits of a time, and refuses more', async () => {
	const ask = (start_time: string) =>
		send(options, 'search.run', {
			sql: 'SELECT * FROM shop',
			start_time,
			end_time: TO,
		});
	replies = [json({ hits: [], total: 0 }), json({ hits: [], total: 0 })];
	await ask('2026-12-24T08:00:00.123456Z');
	expect(sent().query.start_time).toBe(FROM_US + 123456);
	await ask('2026-12-24T09:00:00.1204+01:00');
	expect(sent().query.start_time).toBe(FROM_US + 120400);
	await expect(ask('2026-12-24T08:00:00.1234567Z')).rejects.toThrow(
		'six digits',
	);
	expect(calls).toHaveLength(2);
});

test('gives the outcome of VRL code with any fields', async () => {
	const schema = openobserveEndpointOutputSchemas['functions.test'];
	const reply = {
		results: [{ message: '', event: { a: true, tags: ['x'], b: { c: null } } }],
	};
	expect(schema.parse(reply)).toEqual(reply);
});

test.each([
	['alerts.setEnabled', { alert_id: ALERT, enabled: false }, { enabled: true }],
	[
		'reports.setEnabled',
		{ report_id: ALERT, enabled: true },
		{ enabled: false },
	],
	[
		'pipelines.setEnabled',
		{ pipeline_id: '7542179661380321280', enabled: false },
		{ message: 'Pipeline successfully enabled' },
	],
	[
		'organizations.rename',
		{ new_name: 'Shop' },
		{ identifier: 'shop', name: 'Old' },
	],
	[
		'organizations.updateSettings',
		{ scrape_interval: 15 },
		{ successful: 'false' },
	],
	[
		'alertDestinations.delete',
		{ destination_name: 'hook' },
		{ message: 'Not deleted' },
	],
	[
		'streams.updateSettings',
		{ stream_name: 'shop', type: 'logs', data_retention: 3 },
		{ code: 200, message: 'Not saved' },
	],
] as [Id, Record<string, Raw>, Raw][])(
	'%s is not done when the reply says something else',
	async (id, args, reply) => {
		replies = [json(reply)];
		await expect(send(options, id, args)).rejects.toThrow(
			'did not say that it is done',
		);
	},
);

test.each([
	['users.remove', { email: 'Kim@example.org' }, 'user of this connection'],
	[
		'users.update',
		{ email: 'kim@example.org', role: 'admin' },
		'user of this connection',
	],
	[
		'serviceAccounts.delete',
		{ email: 'kim@example.org' },
		'user of this connection',
	],
	[
		'folders.delete',
		{ folder_type: 'alerts', folder_id: 'default' },
		'folder default',
	],
] as [Id, Record<string, Raw>, string][])(
	'%s does not cut off the connection: %j',
	async (id, args, words) => {
		replies = [];
		await expect(send(options, id, args)).rejects.toThrow(words);
		expect(calls).toHaveLength(0);
	},
);

test.each([
	[{ value: 'a' }, 'cannot be called value'],
	[{ shop: 'x', Value: 'a' }, 'cannot be called Value'],
	[{ __name__: 'a' }, 'cannot be called __name__'],
	[{ _timestamp: 'a' }, 'cannot be called _timestamp'],
	[{ Shop: 'a', shop: 'b' }, 'Two labels would be saved as shop'],
])('does not lose a label of a metric: %j', async (labels, words) => {
	const points = [
		{ name: 'up', type: 'gauge', value: 1 },
		{ name: 'up', type: 'gauge', value: 1, labels },
	];
	await expect(send(options, 'metrics.add', { points })).rejects.toThrow(words);
	expect(calls).toHaveLength(0);
});

test('changes no number in a log line that holds a secret', async () => {
	const line = '{"id":9007199254740993,"price":1.10,"password":"example"}';
	replies = [
		json({
			hits: [
				{
					log: line,
					body: `at 9007199254740993 ${line}`,
					function: 'password=example',
				},
			],
			total: 1,
		}),
	];
	const shown = Object(
		await send(options, 'search.run', {
			sql: 'SELECT * FROM shop',
			start_time: FROM,
			end_time: TO,
		}),
	);
	const safe = line.replace('example', '[hidden]');
	expect(shown.hits).toEqual([
		{
			log: safe,
			body: `at 9007199254740993 ${safe}`,
			function: 'password=[hidden]',
		},
	]);
});
