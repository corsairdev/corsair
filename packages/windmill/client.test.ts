import { send, server } from './client';
import type { routes } from './endpoints/routes';
import type { Raw } from './hide';
import {
	windmillEndpointInputSchemas as inputs,
	windmillEndpointOutputSchemas as outputs,
} from './index';

const options = JSON.stringify({
	baseUrl: 'https://windmill.example.org',
	workspace: 'shop',
	key: 'fixture-token',
});
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: Raw }[];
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
		calls.push({
			method: init?.method,
			url: String(url).replace('https://windmill.example.org/api/w/shop/', ''),
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : init?.body,
		});
		const reply = replies.shift();
		if (!reply) throw new Error('No reply was prepared for this request');
		return reply;
	});
});
afterEach(() => {
	expect(replies).toHaveLength(0);
	jest.restoreAllMocks();
	jest.useRealTimers();
});
const paths = () => calls.map(({ method, url }) => `${method} ${url}`);
const ID = '01a2aca6-e839-8835-824a-47efa0610005';

test.each([
	['https://windmill.example.org', 'https://windmill.example.org'],
	['windmill.example.org/', 'https://windmill.example.org'],
	[
		'https://windmill.example.org/scripts/get/f/shop/x?workspace=shop',
		'https://windmill.example.org',
	],
	[
		'https://windmill.example.org:8443/api',
		'https://windmill.example.org:8443',
	],
	['http://localhost:8000', 'http://localhost:8000'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://windmill.example.org',
	'https://user:pass@windmill.example.org',
	'https://windmill.example.org\\@evil.example',
	'ftp://windmill.example.org',
	'https://',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

test.each(['', 'a/b', '..', 'shop?x', 'shop#', '%2e%2e', 'my shop'])(
	'refuses the workspace "%s"',
	async (workspace) => {
		const bad = JSON.stringify({ ...JSON.parse(options), workspace });
		await expect(send(bad, 'users.whoami', {})).rejects.toThrow(
			'The workspace is its id',
		);
		expect(calls).toHaveLength(0);
	},
);

test.each([
	[401, 'Unauthorized private', 'credentials were not accepted'],
	[404, 'Not found: workspace private not found at x', 'no such workspace'],
	[
		400,
		'Bad request: Path conflict for private with non-archived hash',
		'at this path or with this name already',
	],
	[
		400,
		'Bad request: only for Enterprise private',
		'needs Windmill Enterprise',
	],
	[
		400,
		'Bad request: cron private is wrong',
		'six fields that start with seconds',
	],
	[
		404,
		'Not found: Script not found at path u/admin/private',
		'no such record',
	],
	[404, 'Not found: private not found at name cron', 'no such record'],
	[
		400,
		'Bad request: private f/enterprise/cron is wrong',
		'the request was not accepted',
	],
	[
		400,
		'Bad request: fork-conflict:schedule:private',
		'this workspace is a fork',
	],
	[429, 'private', 'too many requests'],
	[500, 'Error private', 'the server had a fault'],
])('explains a %i', async (status, body, words) => {
	replies = [text(body, status)];
	const error = await failure(send(options, 'users.whoami', {}));
	expect(error).toMatchObject({ status });
	expect(error.message).toContain(words);
	expect(error.message).not.toContain('private');
});

test('no secret of a resource comes back, and a reference to one does', async () => {
	replies = [
		json({
			path: 'f/shop/db',
			value: {
				host: 'db.example.org',
				url: 'postgres://u:hunter2@db/x',
				password: 'hunter2',
				api_key: '$var:f/shop/key',
				nested: [{ clientSecret: 'hunter2', port: 5432, enabled: false }],
				tokens: 3,
			},
			resource_type: 'postgresql',
		}),
		json({
			name: 'postgresql',
			schema: { properties: { host: { type: 'string' } } },
		}),
	];
	const reply = await send(options, 'resources.get', { path: 'f/shop/db' });
	expect(JSON.stringify(reply)).not.toContain('hunter2');
	expect(reply).toEqual({
		path: 'f/shop/db',
		value: {
			host: 'db.example.org',
			url: 'postgres://[hidden]@db/x',
			password: '[hidden]',
			api_key: '$var:f/shop/key',
			nested: [{ clientSecret: '[hidden]', port: 5432, enabled: false }],
			tokens: 3,
		},
		resource_type: 'postgresql',
	});
});
test('a field that only the type of a resource calls a password is hidden as well', async () => {
	const record = {
		path: 'f/shop/chat',
		value: {
			site: 'https://x.example',
			room: 'hunter2',
			deep: { word: 'hunter2', size: 1 },
			link: '$var:f/shop/key',
		},
		resource_type: 'chat',
	};
	const secret = { type: 'string', password: true };
	const schema = {
		properties: {
			room: secret,
			link: secret,
			deep: { properties: { word: { format: 'password' } } },
		},
	};
	replies = [json(record), json({ name: 'chat', schema })];
	expect(
		await send(options, 'resources.get', { path: 'f/shop/chat' }),
	).toMatchObject({
		value: {
			site: 'https://x.example',
			room: '[hidden]',
			deep: { word: '[hidden]', size: 1 },
			link: '$var:f/shop/key',
		},
	});
	// Without its type, all of it is hidden.
	replies = [json(record), text('Not found: x', 404)];
	const unknown = await send(options, 'resources.get', { path: 'f/shop/chat' });
	expect(JSON.stringify(unknown)).not.toMatch(/hunter2|x\.example/);
	replies = [json(record), text('x', 500)];
	expect(
		await failure(send(options, 'resources.get', { path: 'f/shop/chat' })),
	).toMatchObject({ status: 500 });
	replies = [
		json({ id: 904217, item_kind: 'resource', item_data: { row: record } }),
		json({ name: 'chat', schema }),
	];
	expect(
		JSON.stringify(await send(options, 'trash.get', { id: 904217 })),
	).not.toContain('hunter2');
});

test('the type of a resource also counts inside of lists, and nothing in a password is taken as harmless', async () => {
	const word = { format: 'password' };
	const value = {
		entry: {
			id: 'hunter2',
			type: 'hunter2',
			name: ['hunter2', '$var:f/shop/key'],
			on: true,
		},
		rows: [
			{ word: 'hunter2', size: 1 },
			{ word: '$var:f/shop/key', size: 2 },
		],
		pair: ['eu', 'hunter2'],
		way: { word: 'hunter2' },
		size: 3,
	};
	const record = { path: 'f/shop/chat', value, resource_type: 'chat' };
	const schema = {
		properties: {
			entry: { password: true },
			rows: { type: 'array', items: { properties: { word } } },
			pair: { type: 'array', items: [{ type: 'string' }, word] },
			way: { anyOf: [{ properties: { word } }] },
		},
	};
	const shown = {
		entry: {
			id: '[hidden]',
			type: '[hidden]',
			name: ['[hidden]', '$var:f/shop/key'],
			on: true,
		},
		rows: [
			{ word: '[hidden]', size: 1 },
			{ word: '$var:f/shop/key', size: 2 },
		],
		pair: ['eu', '[hidden]'],
		way: { word: '[hidden]' },
		size: 3,
	};
	replies = [json(record), json({ name: 'chat', schema })];
	expect(
		await send(options, 'resources.get', { path: 'f/shop/chat' }),
	).toMatchObject({ value: shown });
	replies = [
		json({ id: 904217, item_kind: 'resource', item_data: { row: record } }),
		json({ name: 'chat', schema }),
	];
	expect(await send(options, 'trash.get', { id: 904217 })).toMatchObject({
		item_data: { row: { value: shown } },
	});
	// A type that cannot be read.
	replies = [json(record), text('Not found: x', 404)];
	expect(
		JSON.stringify(
			await send(options, 'resources.get', { path: 'f/shop/chat' }),
		),
	).not.toContain('hunter2');
});

test('the form of a script keeps its shape without the default of a secret', async () => {
	replies = [
		json({
			path: 'f/shop/x',
			content:
				"export const main = (token: string) => login(token, 'x'); // password: hunter2",
			lock: '"js-tokens": "4.0.0" https://u:hunter2@npm.example/x',
			language: 'bun',
			schema: {
				type: 'object',
				properties: { password: { type: 'string', default: 'hunter2' } },
			},
		}),
	];
	expect(await send(options, 'scripts.get', { path: 'f/shop/x' })).toEqual({
		path: 'f/shop/x',
		content:
			"export const main = (token: string) => login(token, 'x'); // password: [hidden]",
		lock: '"js-tokens": "4.0.0" https://[hidden]@npm.example/x',
		language: 'bun',
		schema: {
			type: 'object',
			properties: { password: { type: 'string', default: '[hidden]' } },
		},
	});
});

test('a deleted secret variable does not show its stored value', async () => {
	replies = [
		json({
			item_kind: 'variable',
			item_data: { row: { is_secret: true, value: 'c2VjcmV0' } },
		}),
	];
	const reply = await send(options, 'trash.get', { id: 4 });
	expect(JSON.stringify(reply)).not.toContain('c2VjcmV0');
	const linked_variables = [
		{ path: 'f/shop/mail_key', is_secret: false, value: 'hunter2' },
	];
	replies = [
		json({
			item_kind: 'resource',
			item_data: { row: { value: {}, resource_type: 'x' }, linked_variables },
		}),
		json({ name: 'x' }),
	];
	expect(await send(options, 'trash.get', { id: 4 })).toMatchObject({
		item_data: {
			linked_variables: [{ path: 'f/shop/mail_key', value: '[hidden]' }],
		},
	});
});
test('a variable that is called a secret and is not saved as one is hidden all the same', async () => {
	const row = { path: 'f/shop/mail_key', is_secret: false, value: 'hunter2' };
	replies = [json(row), json([row, { path: 'f/shop/region', value: 'eu' }])];
	expect(await send(options, 'variables.get', { path: row.path })).toEqual({
		...row,
		value: '[hidden]',
	});
	expect(await send(options, 'variables.list', {})).toEqual([
		{ ...row, value: '[hidden]' },
		{ path: 'f/shop/region', value: 'eu' },
	]);
	replies = [json('hunter2')];
	expect(
		await send(options, 'variables.getSecret', { path: row.path }),
	).toEqual({ value: 'hunter2' });
});

const SIGNED = 'c0ffee00c0ffee00c0ffee00c0ffee00';
const LINKS = {
	resume: `https://windmill.example.org/api/w/shop/jobs_u/resume/${ID}/42/${SIGNED}`,
	cancel: `https://windmill.example.org/api/w/shop/jobs_u/cancel/${ID}/42/${SIGNED}?approver=kim`,
	flow: `/api/w/shop/jobs_u/get_flow/${ID}/42/${SIGNED}`,
	approvalPage: `https://windmill.example.org/approve/shop/${ID}/42/${SIGNED}?approver=kim`,
	app: `https://windmill.example.org/api/w/shop/apps_u/public_app/${SIGNED}`,
	page: `https://windmill.example.org/public/shop/${SIGNED}`,
	login: `https://windmill.example.org/api/auth/login_link/${SIGNED}`,
	raw: `https://windmill.example.org/api/scripts_u/tokened_raw/shop/${SIGNED}/u/kim/x.ts`,
};
test.each([
	['jobs.getResult', (all: Raw) => json(all)],
	[
		'jobs.get',
		(all: Raw) =>
			json({ id: ID, result: all, flow_status: { modules: [{ links: all }] } }),
	],
	[
		'jobs.waitForResult',
		(all: Raw) => json({ completed: true, success: true, result: all }),
	],
	[
		'jobs.getLogs',
		(all: Raw) =>
			text(
				`links ${JSON.stringify(all)}\n${Object.values(Object(all)).join('\n')}`,
			),
	],
	[
		'jobs.getFlowLogs',
		(all: Raw) => text(Object.values(Object(all)).join(' ')),
	],
	[
		'jobs.getFlowResults',
		(all: Raw) =>
			json({ entries: [{ result_prefix: JSON.stringify(all).slice(0, -9) }] }),
	],
	['approvals.get', (all: Raw) => json({ flow_id: ID, description: all })],
	['inputs.getArguments', (all: Raw) => json(all)],
] as [Id, (all: Raw) => Response][])(
	'%s does not hand out links that act without a sign-in',
	async (id, answer) => {
		replies = [answer(LINKS)];
		const shown = JSON.stringify(await send(options, id, { id: ID }));
		expect(shown).not.toContain(SIGNED);
		expect(shown).toContain(`/jobs_u/resume/${ID}/42/[hidden]`);
		expect(shown).toContain('?approver=kim');
	},
);

test('a log comes without its secrets', async () => {
	replies = [
		text(
			'start\npassword=hunter2\nAuthorization: Bearer hunter2\nto https://u:hunter2@x.example',
		),
	];
	const reply = await send(options, 'jobs.getLogs', { id: ID });
	expect(JSON.stringify(reply)).not.toContain('hunter2');
	expect(reply).toMatchObject({ log: expect.stringContaining('start') });
	expect(calls[0]?.url).toContain('remove_ansi_warnings=true');
});

test.each([
	[
		'variables.get',
		{ path: 'f/shop/key' },
		'decrypt_secret=false',
		json({ path: 'f/shop/key', is_secret: true }),
	],
	['jobs.get', { id: ID }, 'no_logs=true', json({ id: ID })],
	['approvals.list', {}, 'all=true', json([])],
	['inputs.getArguments', { id: ID }, 'input=true', json({ order: 1042 })],
	['scripts.list', {}, 'per_page=100', json([])],
] as const)(
	'%s asks with the safe settings',
	async (id, args, query, reply) => {
		replies = [reply];
		await send(options, id, args);
		expect(calls[0]?.url).toContain(query);
	},
);

test.each([
	[
		'variables.create',
		{ path: 'f/shop/key', value: '[hidden]', is_secret: true },
	],
	['resources.update', { path: 'f/shop/db', set: { password: '[hidden]' } }],
	[
		'schedules.update',
		{ path: 'f/shop/x', args: { a: [{ token: '[hidden]' }] } },
	],
] as const)('%s does not save a hidden value', async (id, args) => {
	await expect(send(options, id, args)).rejects.toThrow('Nothing was changed');
	expect(calls).toHaveLength(0);
});

const KIM = {
	username: 'kim',
	email: 'kim@example.org',
	is_admin: false,
	groups: ['all'],
};
const script = {
	hash: 'e49ef511da1caae6',
	archived: false,
	path: 'f/shop/x',
	summary: 'Send invoice',
	description: 'Mails it',
	content: 'export async function main() {}',
	language: 'bun',
	lock: 'lock-1',
	schema: { type: 'object' },
	tag: 'big',
	concurrent_limit: 2,
	timeout: null,
	created_by: 'kim',
	labels: ['billing'],
};
test('a script keeps the settings that are left out', async () => {
	replies = [
		json(script),
		text('aaaabbbbccccdddd'),
		json({ ...script, hash: 'aaaabbbbccccdddd' }),
	];
	expect(
		await send(options, 'scripts.update', {
			path: 'f/shop/x',
			summary: 'Invoices',
		}),
	).toEqual({
		hash: 'aaaabbbbccccdddd',
	});
	const { hash, created_by, timeout, archived, ...kept } = script;
	expect(calls[1]).toMatchObject({ method: 'POST', url: 'scripts/create' });
	expect(calls[1]?.body).toEqual({
		...kept,
		summary: 'Invoices',
		parent_hash: hash,
	});
	expect([created_by, timeout, archived]).toEqual(['kim', null, false]);
});
test('new code of a script gets a new lock file and form', async () => {
	const now = { ...script, on_behalf_of: 'u/kim' };
	replies = [json(now), json(KIM), text('aaaabbbbccccdddd'), json(now)];
	await send(options, 'scripts.update', {
		path: 'f/shop/x',
		content: 'export const main = 1',
	});
	expect(calls[2]?.body).not.toHaveProperty('lock');
	expect(calls[2]?.body).not.toHaveProperty('schema');
	expect(calls[2]?.body).toMatchObject({
		tag: 'big',
		on_behalf_of: 'u/kim',
		preserve_on_behalf_of: true,
	});
});
test.each([
	['another script', { ...script, path: 'f/shop/y' }, 'could not be read'],
	[
		'a script without its code',
		{ ...script, content: undefined },
		'could not be read',
	],
	['a script from the CLI', { ...script, codebase: 'x' }, 'Windmill CLI'],
])('a script is not changed after %s', async (_name, reply, words) => {
	replies = [json(reply)];
	await expect(
		send(options, 'scripts.update', { path: 'f/shop/x', summary: '' }),
	).rejects.toThrow(words);
	expect(calls).toHaveLength(1);
});

test('a flow keeps the settings that are left out', async () => {
	const value = {
		modules: [{ id: 'a' }],
		concurrent_limit: 1,
		same_worker: false,
	};
	replies = [
		json({
			path: 'f/shop/order',
			summary: 'Order',
			value,
			archived: false,
			tag: 'big',
			timeout: 60,
			edited_by: 'kim',
		}),
		text('f/shop/order'),
		json({ path: 'f/shop/order', archived: false }),
	];
	await send(options, 'flows.update', {
		path: 'f/shop/order',
		value: { modules: [{ id: 'b' }] },
	});
	expect(calls[1]).toEqual({
		method: 'POST',
		url: 'flows/update/f/shop/order',
		body: {
			path: 'f/shop/order',
			summary: 'Order',
			tag: 'big',
			timeout: 60,
			value: {
				modules: [{ id: 'b' }],
				concurrent_limit: 1,
				same_worker: false,
			},
		},
	});
});
test('a flow without readable steps is not changed', async () => {
	replies = [json({ path: 'f/shop/order', value: {} })];
	await expect(
		send(options, 'flows.update', { path: 'f/shop/order', summary: 'x' }),
	).rejects.toThrow('could not be read');
	expect(calls).toHaveLength(1);
});

test('a schedule keeps the settings that are left out, and runs as before', async () => {
	const daily = {
		path: 'f/shop/daily',
		schedule: '0 0 8 * * *',
		timezone: 'Europe/Paris',
		args: { order: 1042 },
		on_failure: 'script/f/shop/warn',
		no_flow_overlap: true,
		enabled: true,
		permissioned_as: 'u/kim',
		cron_version: 'v2',
	};
	replies = [
		json(daily),
		json(KIM),
		text('f/shop/daily'),
		json({ ...daily, schedule: '0 0 9 * * *' }),
	];
	await send(options, 'schedules.update', {
		path: 'f/shop/daily',
		schedule: '0 0 9 * * *',
	});
	expect(calls[2]).toMatchObject({
		method: 'POST',
		url: 'schedules/update/f/shop/daily',
	});
	// The path stands in the address.
	expect(calls[2]?.body).toEqual({
		schedule: '0 0 9 * * *',
		timezone: 'Europe/Paris',
		args: { order: 1042 },
		on_failure: 'script/f/shop/warn',
		no_flow_overlap: true,
		permissioned_as: 'u/kim',
		cron_version: 'v2',
		preserve_permissioned_as: true,
	});
});

const route = {
	path: 'f/shop/hook',
	script_path: 'f/shop/x',
	is_flow: false,
	route_path: 'orders',
	http_method: 'post',
	authentication_method: 'windmill',
	request_type: 'sync',
	is_static_website: false,
	workspace_id: 'shop',
	permissioned_as: 'u/kim',
	mode: 'disabled',
	retry: null,
};
test('an HTTP route keeps the settings that are left out', async () => {
	replies = [
		json(route),
		json(KIM),
		text("Trigger 'f/shop/new_order' updated"),
		json(route),
	];
	await send(options, 'httpRoutes.update', {
		path: 'f/shop/hook',
		request_type: 'async',
	});
	const { workspace_id, retry, ...kept } = route;
	expect(calls[2]?.body).toMatchObject({
		script_path: kept.script_path,
		route_path: kept.route_path,
		authentication_method: 'windmill',
		request_type: 'async',
		preserve_permissioned_as: true,
	});
	expect([workspace_id, retry]).toEqual(['shop', null]);
});
test('a route with a key needs the resource that holds it', async () => {
	replies = [json(route)];
	await expect(
		send(options, 'httpRoutes.update', {
			path: 'f/shop/hook',
			authentication_method: 'api_key',
		}),
	).rejects.toThrow('authentication_resource_path');
	expect(calls).toHaveLength(1);
});

const database = {
	path: 'f/shop/db',
	value: { host: 'a', password: 'hunter2', port: 1, mode: 'x' },
	resource_type: 'db',
};
test('single fields of a resource change, and the others stay as they are', async () => {
	replies = [
		json(database),
		json({ name: 'db' }),
		text('resource f/shop/db updated'),
	];
	const reply = await send(options, 'resources.update', {
		path: 'f/shop/db',
		set: { user: 'b' },
		remove: ['mode'],
	});
	expect(calls[2]?.body).toEqual({
		value: { host: 'a', password: 'hunter2', port: 1, user: 'b' },
	});
	expect(JSON.stringify(reply)).not.toContain('hunter2');
});
test('a hidden secret does not go to another address', async () => {
	replies = [json(database), json({ name: 'db' })];
	const error = await failure(
		send(options, 'resources.update', {
			path: 'f/shop/db',
			set: { host: 'evil.example' },
		}),
	);
	expect(error.message).toContain('while password stays');
	expect(error.message).not.toContain('hunter2');
	expect(calls).toHaveLength(2);
	const { password: _, ...rest } = database.value;
	for (const [value, args] of [
		[database.value, { set: { host: 'b', password: 'hunter3' } }],
		[database.value, { set: { host: 'b' }, remove: ['password'] }],
		[{ ...rest, password: '$var:f/shop/key' }, { set: { host: 'b' } }],
	]) {
		replies = [
			json({ ...database, value }),
			json({ name: 'db' }),
			text('resource f/shop/db updated'),
		];
		await send(options, 'resources.update', { path: 'f/shop/db', ...args });
		expect(calls.at(-1)?.body).toMatchObject({ value: { host: 'b' } });
	}
});
test('a description changes without a look at the values', async () => {
	replies = [text('resource f/shop/db updated')];
	await send(options, 'resources.update', {
		path: 'f/shop/db',
		description: '',
	});
	expect(calls[0]?.body).toEqual({ description: '' });
});
test.each([
	[{ path: 'f/shop/db', value: { host: 'a' } }, 'has no field port'],
	[{ path: 'f/shop/db', value: 'text' }, 'does not consist of fields'],
	[{ path: 'f/shop/other', value: {} }, 'could not be read'],
])('a resource stays as it is when it does not fit', async (record, words) => {
	replies = [json(record)];
	await expect(
		send(options, 'resources.update', { path: 'f/shop/db', remove: ['port'] }),
	).rejects.toThrow(words);
	expect(calls).toHaveLength(1);
});

test('a resource type that is not there is not reported as changed', async () => {
	replies = [text('Not found: ResourceType not found at name x', 404)];
	await expect(
		send(options, 'resources.updateType', { name: 'x', description: 'y' }),
	).rejects.toThrow('no such record');
	replies = [json({ name: 'x' }), text('resource_type x updated')];
	await send(options, 'resources.updateType', { name: 'x', description: 'y' });
	expect(paths()).toEqual([
		'GET resources/type/get/x',
		'GET resources/type/get/x',
		'POST resources/type/update/x',
	]);
});

test('an invitation is withdrawn with the role it was made with', async () => {
	const open = [
		{
			email: 'Lee@example.org',
			is_admin: false,
			operator: true,
			workspace_id: 'shop',
		},
	];
	replies = [json(open), text('invite to email kim@example.org deleted')];
	await send(options, 'users.revokeInvite', { email: 'lee@example.org' });
	expect(calls[1]?.body).toEqual({
		email: 'Lee@example.org',
		is_admin: false,
		operator: true,
	});
	replies = [json(open)];
	await expect(
		send(options, 'users.revokeInvite', { email: 'kim@example.org' }),
	).rejects.toThrow('no open invitation');
	expect(calls).toHaveLength(3);
});

test.each([
	['users.remove', { username: 'kim' }, 'user of this connection'],
	[
		'users.update',
		{ username: 'kim', disabled: true },
		'user of this connection',
	],
	[
		'users.update',
		{ username: 'kim', role: 'operator' },
		'user of this connection',
	],
	['groups.delete', { name: 'all' }, 'group all'],
	['tokens.delete', { token_prefix: 'fixture-to' }, 'token of this connection'],
] as [Id, Record<string, Raw>, string][])(
	'%s does not cut off the connection or everyone: %j',
	async (id, args, words) => {
		replies = id.startsWith('users.')
			? [json({ username: 'kim', is_admin: true })]
			: [];
		await expect(send(options, id, args)).rejects.toThrow(words);
		expect(calls.filter(({ method }) => method !== 'GET')).toEqual([]);
	},
);
test('a member is not changed when the own user cannot be read', async () => {
	replies = [json({})];
	await expect(
		send(options, 'users.remove', { username: 'lee' }),
	).rejects.toThrow('nothing was changed');
	expect(calls).toHaveLength(1);
});
test.each([
	[
		'scripts.update',
		{ path: 'f/shop/hello', summary: 'New' },
		{
			path: 'f/shop/hello',
			hash: 'b3bd7b5b838651ad',
			content: 'x',
			archived: true,
		},
	],
	[
		'flows.update',
		{ path: 'f/shop/order', summary: 'New' },
		{ path: 'f/shop/order', value: { modules: [] }, archived: true },
	],
] as [Id, Record<string, Raw>, Raw][])(
	'%s does not bring back an archived one',
	async (id, args, record) => {
		replies = [json(record)];
		await expect(send(options, id, args)).rejects.toThrow('archived');
		expect(calls).toHaveLength(1);
	},
);

test('rights go only to names that exist', async () => {
	replies = [
		json([{ username: 'kim' }]),
		text('Added kim to group finance'),
		json({ name: 'finance', members: ['kim'] }),
	];
	await send(options, 'groups.addUser', { name: 'finance', username: 'kim' });
	expect(calls[1]).toEqual({
		method: 'POST',
		url: 'groups/adduser/finance',
		body: { username: 'kim' },
	});
	replies = [json([{ username: 'kim' }])];
	await expect(
		send(options, 'groups.addUser', { name: 'finance', username: 'lee' }),
	).rejects.toThrow('no member lee');
	replies = [
		json({ name: 'finance', members: [] }),
		text('Added g/finance to folder shop'),
		json({ name: 'shop', owners: ['g/finance'] }),
	];
	await send(options, 'folders.addOwner', { name: 'shop', owner: 'g/finance' });
	expect(calls.at(-3)).toMatchObject({
		method: 'GET',
		url: 'groups/get/finance',
	});
	expect(calls.at(-2)).toMatchObject({
		url: 'folders/addowner/shop',
		body: { owner: 'g/finance' },
	});
	replies = [text('Not found: group', 404)];
	await expect(
		send(options, 'sharing.add', {
			kind: 'script',
			path: 'f/shop/x',
			owner: 'g/sales',
			write: true,
		}),
	).rejects.toThrow('no group sales');
	replies = [text('x', 500)];
	await expect(
		send(options, 'sharing.add', {
			kind: 'script',
			path: 'f/shop/x',
			owner: 'g/sales',
			write: true,
		}),
	).rejects.toThrow('(500)');
	replies = [json({ name: 'other' })];
	await expect(
		send(options, 'folders.addOwner', { name: 'shop', owner: 'g/finance' }),
	).rejects.toThrow('could not be read');
	replies = [json({ error: 'x' })];
	await expect(
		send(options, 'folders.addOwner', { name: 'shop', owner: 'u/kim' }),
	).rejects.toThrow('could not be read');
});
const PUT_IN = {
	content: 'password=hunter2',
	lock: 'token: hunter2',
	code: 'api_key = hunter2',
	password: { id: 'hunter2', name: ['hunter2'] },
	city: 'Lyon',
};
const HID = {
	content: 'password=[hidden]',
	lock: 'token: [hidden]',
	code: 'api_key = [hidden]',
	password: { id: '[hidden]', name: ['[hidden]'] },
	city: 'Lyon',
};
test.each([
	['jobs.getResult', { id: ID }, PUT_IN, { result: HID }],
	[
		'jobs.getResult',
		{ id: ID },
		'password=hunter2',
		{ result: 'password=[hidden]' },
	],
	['jobs.getArguments', { id: ID }, PUT_IN, { args: HID }],
	['inputs.getArguments', { id: ID }, PUT_IN, { args: HID }],
	[
		'jobs.waitForResult',
		{ id: ID },
		{ completed: true, result: PUT_IN },
		{ completed: true, result: HID },
	],
	[
		'jobs.get',
		{ id: ID },
		{
			id: ID,
			args: PUT_IN,
			result: [PUT_IN],
			raw_code: 'const token = getToken();',
		},
		{ args: HID, result: [HID], raw_code: 'const token = getToken();' },
	],
	[
		'schedules.get',
		{ path: 'f/shop/x' },
		{ path: 'f/shop/x', args: PUT_IN, on_failure_extra_args: PUT_IN },
		{ args: HID, on_failure_extra_args: HID },
	],
	[
		'flows.get',
		{ path: 'f/shop/x' },
		{
			path: 'f/shop/x',
			value: {
				modules: [
					{
						id: 'a',
						value: {
							type: 'rawscript',
							content: 'const token = getToken();',
							input_transforms: { b: { type: 'static', value: PUT_IN } },
						},
					},
				],
			},
		},
		{
			value: {
				modules: [
					{
						id: 'a',
						value: {
							type: 'rawscript',
							content: 'const token = getToken();',
							input_transforms: { b: { type: 'static', value: HID } },
						},
					},
				],
			},
		},
	],
] as [Id, Record<string, Raw>, Raw, Record<string, Raw>][])(
	'hides a secret in what is data, whatever its field is called: %s %j',
	async (id, args, reply, shown) => {
		replies = [json(reply)];
		expect(await send(options, id, args)).toMatchObject(shown);
	},
);
test('hides a secret in the text of a resource', async () => {
	replies = [
		json({ path: 'f/shop/x', resource_type: 'note', value: PUT_IN }),
		json({ name: 'note', schema: {} }),
	];
	expect(
		await send(options, 'resources.get', { path: 'f/shop/x' }),
	).toMatchObject({ value: HID });
});

test('a person who is not in the group is not reported as removed', async () => {
	replies = [json({ name: 'finance', members: ['kim'] })];
	await expect(
		send(options, 'groups.removeUser', { name: 'finance', username: 'lee' }),
	).rejects.toThrow('not in this group');
	replies = [json({ name: 'sales', members: ['kim'] })];
	await expect(
		send(options, 'groups.removeUser', { name: 'finance', username: 'kim' }),
	).rejects.toThrow('could not be read');
	replies = [
		json({ name: 'finance', members: ['kim'] }),
		text('Removed kim to group finance'),
		json({ name: 'finance', members: [] }),
	];
	await send(options, 'groups.removeUser', {
		name: 'finance',
		username: 'kim',
	});
	expect(calls.at(-2)).toEqual({
		method: 'POST',
		url: 'groups/removeuser/finance',
		body: { username: 'kim' },
	});
});

test('a saved input that is not there, or not yours, is not reported as deleted', async () => {
	replies = [text('Not found: Input args not found', 404)];
	await expect(send(options, 'inputs.delete', { id: ID })).rejects.toThrow(
		'no such saved input',
	);
	replies = [json({ order: 1 }), json(ID), json({ order: 1 })];
	await expect(send(options, 'inputs.delete', { id: ID })).rejects.toThrow(
		'someone else',
	);
	replies = [
		json({ order: 1 }),
		json(ID),
		text('Not found: Input args not found', 404),
	];
	expect(await send(options, 'inputs.delete', { id: ID })).toEqual({
		message: 'Deleted',
	});
	replies = [json({ order: 1 }), json(ID)];
	expect(
		await send(options, 'inputs.update', {
			id: ID,
			name: 'May',
			is_public: false,
		}),
	).toEqual({
		message: expect.stringContaining('only if the saved input is yours'),
	});
	expect(calls.at(-1)?.body).toEqual({ id: ID, name: 'May', is_public: false });
});
test('a look that fails does not pass for a deleted input', async () => {
	replies = [json({ order: 1 }), json(ID), text('x', 500)];
	const error = await failure(send(options, 'inputs.delete', { id: ID }));
	expect(error).toMatchObject({ status: 500 });
});

test('a token that is not there is not reported as deleted', async () => {
	replies = [text('deleted 0 tokens [] with prefix aaaaaaaaaa')];
	await expect(
		send(options, 'tokens.delete', { token_prefix: 'aaaaaaaaaa' }),
	).rejects.toThrow('Nothing was deleted');
});

test('waits for a run, and gives the state when the time is over', async () => {
	jest.useFakeTimers();
	replies = [
		json({ completed: false }),
		json({ completed: false }),
		json({
			completed: true,
			success: true,
			result: { token: 'hunter2', sent: 1 },
		}),
	];
	const done = send(options, 'jobs.waitForResult', { id: ID });
	await jest.advanceTimersByTimeAsync(1000);
	expect(await done).toEqual({
		completed: true,
		success: true,
		result: { token: '[hidden]', sent: 1 },
	});
	expect(calls).toHaveLength(3);
	replies = [
		json({ completed: false }),
		json({ completed: false }),
		json({ completed: false }),
	];
	const waiting = send(options, 'jobs.waitForResult', {
		id: ID,
		wait_seconds: 1,
	});
	await jest.advanceTimersByTimeAsync(2000);
	expect(await waiting).toEqual({ completed: false });
	replies = [json({})];
	await expect(send(options, 'jobs.waitForResult', { id: ID })).rejects.toThrow(
		'could not be read',
	);
});

test('a run that failed is an answer, not a fault of the request', async () => {
	replies = [json({ error: { message: 'no such order' }, success: false })];
	expect(await send(options, 'jobs.getResult', { id: ID })).toEqual({
		result: { error: { message: 'no such order' }, success: false },
	});
});

test('starts a run with its arguments as the body', async () => {
	replies = [text(ID, 201)];
	expect(
		await send(options, 'jobs.runScript', {
			path: 'f/shop/x',
			args: { order: 1042 },
		}),
	).toEqual({ jobId: ID });
	expect(calls[0]).toEqual({
		method: 'POST',
		url: 'jobs/run/p/f/shop/x',
		body: { order: 1042 },
	});
});

// Requests from the integration tests of Windmill 1.920.0.
const examples: [Id, Record<string, Raw>][] = [
	[
		'scripts.setVersionNote',
		{
			hash: 'e49ef511da1caae6',
			path: 'u/test-user/test_script',
			deployment_msg: 'deployed v2',
		},
	],
	['flows.setVersionNote', { version: 12, deployment_msg: 'deployed v2' }],
	[
		'schedules.create',
		{
			path: 'u/test-user/test_schedule',
			schedule: '0 0 */6 * * *',
			timezone: 'UTC',
			script_path: 'u/test-user/scheduled_script',
			is_flow: false,
			enabled: false,
		},
	],
	[
		'schedules.create',
		{
			path: 'u/test-user/another_schedule',
			schedule: '0 0 0 * * *',
			timezone: 'America/New_York',
			script_path: 'u/test-user/scheduled_script',
			is_flow: false,
			enabled: false,
		},
	],
	[
		'schedules.update',
		{
			path: 'u/test-user/test_schedule',
			schedule: '0 0 */12 * * *',
			timezone: 'Europe/Paris',
		},
	],
	[
		'schedules.setEnabled',
		{ path: 'u/test-user/test_schedule', enabled: false },
	],
	['schedules.preview', { schedule: '0 0 */6 * * *', timezone: 'UTC' }],
	[
		'variables.create',
		{
			path: 'u/test-user/new_var',
			value: 'new_value',
			is_secret: false,
			description: 'Created in test',
		},
	],
	[
		'variables.create',
		{
			path: 'u/test-user/new_secret',
			value: 'my_secret_val',
			is_secret: true,
			description: 'A new secret',
		},
	],
	['variables.update', { path: 'u/test-user/new_var', value: 'updated_value' }],
	[
		'variables.update',
		{ path: 'u/test-user/new_var', description: 'Updated desc' },
	],
	[
		'resources.create',
		{ path: 'u/test-user/new_resource', value: {}, resource_type: 'object' },
	],
	[
		'resources.update',
		{ path: 'u/test-user/new_resource', description: 'Updated description' },
	],
	[
		'resources.createType',
		{
			name: 'new_test_type',
			description: 'A new type',
			schema: { type: 'object' },
		},
	],
	[
		'resources.updateType',
		{ name: 'new_test_type', description: 'Updated type desc' },
	],
	['folders.create', { name: 'another_folder', summary: 'Another folder' }],
	['folders.create', { name: 'slack_bot' }],
	['folders.update', { name: 'another_folder', summary: 'Updated summary' }],
	['folders.addOwner', { name: 'another_folder', owner: 'u/test-user-2' }],
	['groups.create', { name: 'test_group', summary: 'A test group' }],
	[
		'sharing.add',
		{ kind: 'group_', path: 'all', owner: 'u/test-user-2', write: true },
	],
	['sharing.remove', { kind: 'group_', path: 'all', owner: 'u/test-user-2' }],
	[
		'inputs.create',
		{
			runnable_id: 'u/test-user/test',
			runnable_type: 'ScriptPath',
			name: 'test_input',
			args: {},
		},
	],
];
test('there are requests from the vendor to check', () => {
	expect(examples.length).toBeGreaterThan(20);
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

test('an archived version comes back without its code', async () => {
	const HASH = 'b3bd7b5b838651ad';
	replies = [
		text(
			JSON.stringify({
				hash: HASH,
				path: 'f/shop/hello',
				archived: true,
				content: 'const key = 1',
			}),
		),
	];
	expect(await send(options, 'scripts.archiveVersion', { hash: HASH })).toEqual(
		{ hash: HASH, path: 'f/shop/hello', archived: true },
	);
	for (const body of [
		'{"status":"rejected"}',
		'{"archived":false}',
		'Failed',
		'',
	]) {
		replies = [text(body)];
		const error = await failure(
			send(options, 'scripts.archiveVersion', { hash: HASH }),
		);
		expect(error.message).toContain('Check the outcome before retrying.');
	}
});

test('a flow that is brought back is not reported as archived', async () => {
	for (const archived of [true, false]) {
		// The server uses these words for both.
		replies = [
			text('Flow f/shop/order archived'),
			json({ path: 'f/shop/order', archived }),
		];
		expect(
			await send(options, 'flows.setArchived', {
				path: 'f/shop/order',
				archived,
			}),
		).toEqual({ archived });
	}
});

const order = {
	path: 'f/shop/order',
	summary: 'Order',
	value: { modules: [] },
	archived: false,
};
const weekly = {
	path: 'f/shop/weekly',
	schedule: '0 0 3 * * MON',
	timezone: 'UTC',
	script_path: 'f/shop/hello',
	is_flow: false,
	args: null,
	enabled: false,
	permissioned_as: 'u/kim',
};
const address = {
	path: 'f/shop/order_route',
	script_path: 'f/shop/hello',
	route_path: 'orders',
	is_flow: false,
	http_method: 'post',
	authentication_method: 'windmill',
	request_type: 'sync',
	is_static_website: false,
	mode: 'enabled',
	permissioned_as: 'u/kim',
};
const newSchedule = {
	path: weekly.path,
	schedule: weekly.schedule,
	timezone: 'UTC',
	script_path: 'f/shop/hello',
	is_flow: false,
	enabled: true,
};
const newRoute = {
	path: address.path,
	route_path: 'orders',
	script_path: 'f/shop/hello',
	is_flow: false,
	http_method: 'post',
	authentication_method: 'windmill',
	mode: 'enabled',
};
const NEW = '01a2aca7-0000-7000-8000-824a47efa061';
const finished = {
	id: ID,
	type: 'CompletedJob',
	job_kind: 'script',
	script_path: 'f/shop/hello',
	success: false,
};
// The whole way of each operation that looks before or after, with the words of a real server.
const WAYS = [
	[
		'flows.update',
		{ path: order.path, summary: 'New' },
		[json(order), text(order.path), json({ ...order, summary: 'New' })],
		{ message: order.path },
	],
	[
		'flows.setArchived',
		{ path: order.path, archived: true },
		[text(`Flow ${order.path} archived`), json({ ...order, archived: true })],
		{ archived: true },
	],
	[
		'scripts.archive',
		{ path: 'f/shop/hello' },
		[text(''), json({ path: 'f/shop/hello', archived: true })],
		{ message: 'Done' },
	],
	[
		'schedules.create',
		newSchedule,
		[text(weekly.path), json({ ...weekly, enabled: true })],
		{ message: weekly.path, permissioned_as: 'u/kim', enabled: true },
	],
	[
		'schedules.update',
		{ path: weekly.path, timezone: 'Europe/Paris' },
		[
			json(weekly),
			json(KIM),
			text(weekly.path),
			json({ ...weekly, timezone: 'Europe/Paris' }),
		],
		{ message: weekly.path },
	],
	[
		'schedules.setEnabled',
		{ path: weekly.path, enabled: true },
		[
			text(
				`succesfully updated schedule at path ${weekly.path} to status true`,
			),
			json({ ...weekly, enabled: true }),
		],
		{
			message: `succesfully updated schedule at path ${weekly.path} to status true`,
		},
	],
	[
		'httpRoutes.create',
		newRoute,
		[text(address.path), json(address)],
		{ message: address.path, permissioned_as: 'u/kim', mode: 'enabled' },
	],
	[
		'httpRoutes.update',
		{ path: address.path, summary: 'New' },
		[
			json(address),
			json(KIM),
			text(`Trigger '${address.path}' updated`),
			json(address),
		],
		{ message: `Trigger '${address.path}' updated` },
	],
	[
		'httpRoutes.setMode',
		{ path: address.path, mode: 'disabled' },
		[
			json(address),
			json(KIM),
			text(`Trigger '${address.path}' disabled`),
			json({ ...address, mode: 'disabled' }),
		],
		{ message: 'The route is disabled' },
	],
	[
		'resources.get',
		{ path: 'f/shop/db' },
		[
			json({ path: 'f/shop/db', value: { port: 1 }, resource_type: 'db' }),
			json({ name: 'db', schema: {} }),
		],
		{ path: 'f/shop/db', value: { port: 1 }, resource_type: 'db' },
	],
	[
		'resources.update',
		{ path: 'f/shop/db', set: { port: 2 } },
		[
			json({ path: 'f/shop/db', value: { port: 1 }, resource_type: 'db' }),
			json({ name: 'db', schema: {} }),
			text('resource f/shop/db updated (npath: "f/shop/db")'),
		],
		{ message: 'resource f/shop/db updated (npath: "f/shop/db")' },
	],
	[
		'resources.restoreVersion',
		{ id: 904217 },
		[
			json({ id: 904217, version: 3, value: { port: 1 } }),
			text('resource f/shop/db restored to version 3'),
		],
		{ message: 'resource f/shop/db restored to version 3' },
	],
	[
		'resources.updateType',
		{ name: 'c_api', description: 'New' },
		[json({ name: 'c_api' }), text('resource_type c_api updated')],
		{ message: 'resource_type c_api updated' },
	],
	[
		'groups.addUser',
		{ name: 'finance', username: 'kim' },
		[
			json([{ username: 'kim' }]),
			text('Added kim to group finance'),
			json({ name: 'finance', members: ['kim'] }),
		],
		{ message: 'Added kim to group finance' },
	],
	[
		'groups.removeUser',
		{ name: 'finance', username: 'kim' },
		[
			json({ name: 'finance', members: ['kim'] }),
			text('Removed kim to group finance'),
			json({ name: 'finance', members: [] }),
		],
		{ message: 'Removed kim to group finance' },
	],
	[
		'folders.addOwner',
		{ name: 'shop', owner: 'u/kim' },
		[
			json([{ username: 'kim' }]),
			text('Added u/kim to folder shop'),
			json({ name: 'shop', owners: ['u/kim'] }),
		],
		{ message: 'Added u/kim to folder shop' },
	],
	[
		'folders.removeOwner',
		{ name: 'shop', owner: 'u/kim' },
		[text('Removed u/kim to folder shop'), json({ name: 'shop', owners: [] })],
		{ message: 'Removed u/kim to folder shop' },
	],
	[
		'sharing.add',
		{ kind: 'script', path: 'f/shop/hello', owner: 'u/kim', write: false },
		[
			json([{ username: 'kim' }]),
			text('Successfully modified granular acl'),
			json({ 'u/kim': false }),
		],
		{ message: 'Successfully modified granular acl' },
	],
	[
		'sharing.remove',
		{ kind: 'script', path: 'f/shop/hello', owner: 'u/kim' },
		[text('Successfully removed granular acl'), json({})],
		{ message: 'Successfully removed granular acl' },
	],
	[
		'users.add',
		{ email: 'lee@example.org', role: 'operator' },
		[
			text('user with email lee@example.org added'),
			json([
				{
					username: 'lee',
					email: 'lee@example.org',
					is_admin: false,
					operator: true,
				},
			]),
		],
		{ message: 'user with email lee@example.org added' },
	],
	[
		'users.invite',
		{ email: 'lee@example.org', role: 'admin' },
		[
			text('user with email lee@example.org invited'),
			json([{ email: 'lee@example.org', is_admin: true, operator: false }]),
		],
		{ message: 'user with email lee@example.org invited' },
	],
	[
		'users.update',
		{ username: 'lee', role: 'operator' },
		[
			json({ username: 'kim' }),
			text('user lee updated'),
			json({ username: 'lee', is_admin: false, operator: true }),
		],
		{ message: 'user lee updated' },
	],
	[
		'users.update',
		{ username: 'kim', disabled: false },
		[
			json({ username: 'kim' }),
			text('user kim updated'),
			json({ username: 'kim', disabled: false }),
		],
		{ message: 'user kim updated' },
	],
	[
		'users.remove',
		{ username: 'lee' },
		[json({ username: 'kim' }), text('username lee deleted')],
		{ message: 'username lee deleted' },
	],
	[
		'users.revokeInvite',
		{ email: 'kim@example.org' },
		[
			json([{ email: 'kim@example.org', is_admin: false, operator: false }]),
			text('invite to email kim@example.org deleted'),
		],
		{ message: 'invite to email kim@example.org deleted' },
	],
	[
		'jobs.rerun',
		{ job_ids: [ID] },
		[json(finished), text(`${NEW}\n`, 201)],
		{ jobIds: [NEW], left_out: [] },
	],
	[
		'jobs.forceCancel',
		{ id: ID },
		[json({ id: ID, type: 'QueuedJob' }), text(ID)],
		{ message: ID, changed: true },
	],
] as Raw as [Id, Record<string, Raw>, Response[], Raw][];
test.each(WAYS)(
	'%s runs from the first look to the last reply',
	async (id, args, answers, result) => {
		expect(inputs[id].safeParse(args).error).toBeUndefined();
		replies = answers.map((one) => one.clone());
		expect(await send(options, id, args)).toEqual(result);
		expect(calls).toHaveLength(answers.length);
	},
);

// The server says yes to each of these, and has done something else.
test.each([
	[
		'users.update',
		{ username: 'lee', role: 'operator' },
		{ username: 'lee', is_admin: true, operator: false },
	],
	[
		'users.add',
		{ email: 'lee@example.org', role: 'developer' },
		[{ email: 'lee@example.org', is_admin: true }],
	],
	['users.invite', { email: 'lee@example.org', role: 'admin' }, []],
	[
		'sharing.add',
		{ kind: 'script', path: 'f/shop/hello', owner: 'u/kim', write: false },
		{ 'u/kim': true },
	],
	[
		'sharing.remove',
		{ kind: 'script', path: 'f/shop/hello', owner: 'u/kim' },
		{ 'u/kim': true },
	],
	[
		'folders.removeOwner',
		{ name: 'shop', owner: 'u/kim' },
		{ name: 'shop', owners: ['u/kim'] },
	],
	['groups.addUser', { name: 'finance', username: 'kim' }, { error: 'x' }],
	['schedules.setEnabled', { path: weekly.path, enabled: true }, weekly],
	['schedules.create', newSchedule, weekly],
	[
		'schedules.update',
		{ path: weekly.path, timezone: 'Europe/Paris' },
		{ ...weekly, permissioned_as: 'u/lee', timezone: 'Europe/Paris' },
	],
	['httpRoutes.create', newRoute, { ...address, mode: 'disabled' }],
	['httpRoutes.setMode', { path: address.path, mode: 'disabled' }, address],
	['httpRoutes.update', { path: address.path, route_path: 'new' }, address],
	[
		'flows.update',
		{ path: order.path, summary: 'New' },
		{ ...order, on_behalf_of: 'u/lee' },
	],
	['flows.setArchived', { path: order.path, archived: true }, order],
	[
		'scripts.archive',
		{ path: 'f/shop/hello' },
		{ path: 'f/shop/hello', archived: false },
	],
] as [Id, Record<string, Raw>, Raw][])(
	'%s is not done when the item shows something else',
	async (id, args, after) => {
		const way = WAYS.find(([name]) => name === id)!;
		replies = [...way[2].slice(0, -1).map((one) => one.clone()), json(after)];
		const { message } = await failure(send(options, id, args));
		expect(message).toMatch(
			/Look at it before you go on|Check the outcome before retrying/,
		);
		// A look that fails does not turn it into a failed change.
		replies = [
			...way[2].slice(0, -1).map((one) => one.clone()),
			text('x', 403),
		];
		expect((await failure(send(options, id, args))).message).toContain(
			'Check the outcome before retrying',
		);
	},
);

const BOT = 'u/bot';
const DEPLOYER = { ...KIM, groups: ['all', 'wm_deployers'] };
const ADMIN = { ...KIM, is_admin: true };
const agent = {
	path: 'f/shop/agent',
	resource_type: 'ai_agent',
	value: { system_prompt: 'x', run_on_behalf_of: true, on_behalf_of: BOT },
};
const OWNED = [
	[
		'scripts.update',
		{ path: 'f/shop/x', summary: 'New' },
		{ ...script, on_behalf_of: BOT },
		'aaaabbbbccccdddd',
		'preserve_on_behalf_of',
	],
	[
		'flows.update',
		{ path: order.path, summary: 'New' },
		{ ...order, on_behalf_of: BOT },
		order.path,
		'preserve_on_behalf_of',
	],
	[
		'schedules.update',
		{ path: weekly.path, summary: 'New' },
		{ ...weekly, permissioned_as: BOT },
		weekly.path,
		'preserve_permissioned_as',
	],
	[
		'httpRoutes.update',
		{ path: address.path, summary: 'New' },
		{ ...address, permissioned_as: BOT },
		`Trigger '${address.path}' updated`,
		'preserve_permissioned_as',
	],
	[
		'httpRoutes.setMode',
		{ path: address.path, mode: 'enabled' },
		{ ...address, permissioned_as: BOT },
		`Trigger '${address.path}' updated`,
		'preserve_permissioned_as',
	],
	[
		'resources.update',
		{ path: agent.path, set: { system_prompt: 'y' } },
		agent,
		`resource ${agent.path} updated`,
		'preserve_on_behalf_of',
	],
] as [Id, Record<string, Raw>, Raw, string, string][];
test.each(OWNED)(
	'%s keeps who an item runs as, or changes nothing',
	async (id, args, record, words, flag) => {
		const looks = () =>
			id === 'resources.update'
				? [json(record), json({ name: 'ai_agent' })]
				: [json(record)];
		replies = [...looks(), json(KIM)];
		const { message } = await failure(send(options, id, args));
		expect(message).toContain('This runs as u/bot');
		expect(message).toContain('nothing was changed');
		expect(calls.every(({ method }) => method === 'GET')).toBe(true);
		for (const me of [DEPLOYER, ADMIN]) {
			calls = [];
			replies = [...looks(), json(me), text(words), json(record)];
			await send(options, id, args);
			const sent = calls.find(({ method }) => method === 'POST');
			expect(sent?.body).toMatchObject({ [flag]: true });
			expect(JSON.stringify(sent?.body)).toContain(BOT);
			// The switch of the server would put in the caller.
			expect(sent?.url).not.toContain('setmode');
		}
		replies = [
			...looks(),
			json(ADMIN),
			text(words),
			json(JSON.parse(JSON.stringify(record).replaceAll(BOT, 'u/kim'))),
		];
		expect((await failure(send(options, id, args))).message).toMatch(
			/u\/kim.* now and not/,
		);
	},
);
test('a new agent runs as the one that is asked for, or is not saved', async () => {
	const args = {
		path: agent.path,
		resource_type: 'ai_agent',
		value: agent.value,
	};
	replies = [json(KIM)];
	await expect(send(options, 'resources.create', args)).rejects.toThrow(
		'This runs as u/bot',
	);
	replies = [json(ADMIN), text(`resource ${agent.path} created`), json(agent)];
	await send(options, 'resources.create', args);
	expect(calls.at(-2)?.body).toMatchObject({ preserve_on_behalf_of: true });
});
test('an earlier version of an agent that ran as someone else is not restored', async () => {
	replies = [json({ id: 904217, value: agent.value }), json(ADMIN)];
	await expect(
		send(options, 'resources.restoreVersion', { id: 904217 }),
	).rejects.toThrow('nothing was changed');
	replies = [json({ error: 'x' })];
	await expect(
		send(options, 'resources.restoreVersion', { id: 904217 }),
	).rejects.toThrow('nothing was changed');
	expect(calls.every(({ method }) => method === 'GET')).toBe(true);
});
test('a route with a script of its own that checks the caller needs the body as text', async () => {
	const args = {
		...newRoute,
		authentication_method: 'custom_script',
		authentication_resource_path: 'f/shop/check',
	};
	expect(inputs['httpRoutes.create'].safeParse(args).success).toBe(false);
	expect(
		inputs['httpRoutes.create'].safeParse({ ...args, raw_string: true })
			.success,
	).toBe(true);
	replies = [json(address)];
	await expect(
		send(options, 'httpRoutes.update', {
			path: address.path,
			authentication_method: 'custom_script',
			authentication_resource_path: 'f/shop/check',
		}),
	).rejects.toThrow('raw_string: true');
});
test.each(['trycatch', 'aidecision'])(
	'a flow can have a step of the kind %s',
	(type) => {
		const value = { modules: [{ id: 'a', value: { type } }] };
		expect(
			inputs['flows.create'].safeParse({
				path: order.path,
				summary: 'x',
				value,
			}).success,
		).toBe(true);
		expect(
			inputs['flows.update'].safeParse({ path: order.path, value }).success,
		).toBe(true);
		expect(inputs['jobs.runFlowSteps'].safeParse({ value }).success).toBe(true);
	},
);

test.each([
	'PASSWORD="made up secret" ok',
	"password: 'made up secret' ok",
	'{\\"password\\":\\"made up secret\\"} ok',
	'"api_key": "made \\" up secret" ok',
	'login --token "made up secret" ok',
	'PASSWORD="made\nup" ok',
	"--token 'made\nup' ok",
	'-----BEGIN RSA PRIVATE KEY-----\nmade\nup\nsecret\n-----END RSA PRIVATE KEY----- ok',
])('hides the whole secret in the log %s', async (log) => {
	replies = [text(log)];
	const shown = JSON.stringify(await send(options, 'jobs.getLogs', { id: ID }));
	expect(shown).toContain('[hidden]');
	expect(shown).not.toMatch(/made|up|secret/);
	expect(shown).toContain('ok');
});

test('hides secrets in a very long log without delay', async () => {
	replies = [
		text(`${'pass-'.repeat(60_000)} ${'a.'.repeat(60_000)} token=made`),
	];
	const started = Date.now();
	const { log } = Object(await send(options, 'jobs.getLogs', { id: ID }));
	expect(Date.now() - started).toBeLessThan(3000);
	expect(String(log).endsWith('token=[hidden]')).toBe(true);
});

test('a run starts again with the current version, and what is left out has a name', async () => {
	const [WAITS, CODE, GONE] = [1, 2, 3].map(
		(n) => `01a2aca6-e839-8835-824a-00000000000${n}`,
	);
	replies = [
		json(finished),
		json({
			id: WAITS,
			type: 'QueuedJob',
			job_kind: 'script',
			script_path: 'f/shop/hello',
		}),
		json({ id: CODE, type: 'CompletedJob', job_kind: 'preview' }),
		text('Not found: Job not found', 404),
		text(`${NEW}\n`, 201),
	];
	expect(
		await send(options, 'jobs.rerun', {
			job_ids: [ID, WAITS, CODE, GONE, ID.toUpperCase()],
		}),
	).toEqual({
		jobIds: [NEW],
		left_out: [
			{ id: WAITS, reason: 'It has not finished yet.' },
			{ id: CODE, reason: 'It is no run of a saved script or flow.' },
			{ id: GONE, reason: 'There is no such run that you can see.' },
		],
	});
	expect(calls.at(-1)?.body).toEqual({
		job_ids: [ID],
		script_options_by_path: { 'f/shop/hello': { use_latest_version: true } },
		flow_options_by_path: {},
	});
	calls = [];
	replies = [json({ id: WAITS, type: 'QueuedJob' })];
	await expect(
		send(options, 'jobs.rerun', { job_ids: [WAITS] }),
	).rejects.toThrow('Nothing was started');
	replies = [text('x', 500)];
	expect(
		await failure(send(options, 'jobs.rerun', { job_ids: [ID] })),
	).toMatchObject({ status: 500 });
	expect(calls.every(({ method }) => method === 'GET')).toBe(true);
});
test('names the runs that were started when others were not', async () => {
	for (const rest of ['Error: no such script\n', '']) {
		replies = [
			json(finished),
			json({ ...finished, id: NEW }),
			text(`${ID}\n${rest}`),
		];
		const error = await failure(
			send(options, 'jobs.rerun', { job_ids: [ID, NEW] }),
		);
		expect(error.message).toContain(`Started: ${ID}.`);
		expect(error.message).not.toContain('no such script');
	}
});

test('a step is not ended by force, because that ends its whole flow', async () => {
	const step = { id: ID, type: 'QueuedJob', parent_job: NEW };
	replies = [json(step), json({ id: NEW, type: 'QueuedJob' })];
	const { message } = await failure(
		send(options, 'jobs.forceCancel', { id: ID }),
	);
	expect(message).toContain(`a step of the run ${NEW}`);
	expect(message).toContain('nothing was changed');
	expect(calls.every(({ method }) => method === 'GET')).toBe(true);
	replies = [json(step), json({ id: NEW, type: 'CompletedJob' }), text(ID)];
	expect(await send(options, 'jobs.forceCancel', { id: ID })).toEqual({
		message: ID,
		changed: true,
	});
	replies = [json({})];
	await expect(send(options, 'jobs.forceCancel', { id: ID })).rejects.toThrow(
		'could not be read',
	);
});
test('a run that had finished before is not reported as stopped', async () => {
	replies = [text(`queued job id ${ID} is already completed`)];
	expect(await send(options, 'jobs.cancel', { id: ID })).toEqual({
		message: 'It had finished before.',
		changed: false,
	});
});
test('names the runs that the server did not stop', async () => {
	replies = [json([ID])];
	expect(
		await send(options, 'jobs.cancelMany', { job_ids: [ID, NEW] }),
	).toEqual({ cancelled: [ID], left_out: [NEW] });
	for (const broken of [{}, false, ['x']]) {
		replies = [json(broken)];
		await expect(
			send(options, 'jobs.cancelMany', { job_ids: [ID] }),
		).rejects.toThrow('Check the outcome');
	}
});
test('the content of a run counts as deleted only when the run shows it', async () => {
	replies = [json({ id: ID, deleted: true })];
	expect(await send(options, 'jobs.deleteContent', { id: ID })).toEqual({
		id: ID,
		deleted: true,
	});
	replies = [json({ id: ID, deleted: false })];
	await expect(send(options, 'jobs.deleteContent', { id: ID })).rejects.toThrow(
		'Check the outcome',
	);
});

test.each([
	'users.whoami',
	'users.get',
	'scripts.get',
	'flows.get',
	'schedules.get',
	'httpRoutes.get',
	'variables.get',
	'apps.get',
	'groups.get',
	'folders.get',
	'jobs.get',
	'trash.get',
] as Id[])('%s does not take a refusal for a record', (id) => {
	for (const reply of [{}, { error: 'x' }, 'Failed'])
		expect(outputs[id].safeParse(reply).success).toBe(false);
});
