import { send, server } from './client';
import type { routes } from './endpoints/routes';
import { windmillEndpointInputSchemas as inputs } from './index';

const options = JSON.stringify({
	baseUrl: 'https://windmill.example.org',
	workspace: 'shop',
	key: 'fixture-token',
});
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: unknown }[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });
const text = (body: string, status = 200) => new Response(body, { status });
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
	});
});

test('the form of a script keeps its shape without the default of a secret', async () => {
	replies = [
		json({
			path: 'f/shop/x',
			content: 'export const token = 1',
			schema: {
				type: 'object',
				properties: { password: { type: 'string', default: 'hunter2' } },
			},
		}),
	];
	expect(await send(options, 'scripts.get', { path: 'f/shop/x' })).toEqual({
		path: 'f/shop/x',
		content: 'export const token = 1',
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
			item_data: { is_secret: true, value: 'c2VjcmV0' },
		}),
	];
	const reply = await send(options, 'trash.get', { id: 4 });
	expect(JSON.stringify(reply)).not.toContain('c2VjcmV0');
});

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
	await expect(send(options, id, args)).rejects.toThrow('cannot be saved');
	expect(calls).toHaveLength(0);
});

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
	replies = [json(script), text('aaaabbbbccccdddd')];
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
	replies = [
		json({ ...script, on_behalf_of: 'u/kim' }),
		text('aaaabbbbccccdddd'),
	];
	await send(options, 'scripts.update', {
		path: 'f/shop/x',
		content: 'export const main = 1',
	});
	expect(calls[1]?.body).not.toHaveProperty('lock');
	expect(calls[1]?.body).not.toHaveProperty('schema');
	expect(calls[1]?.body).toMatchObject({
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
	replies = [
		json({
			path: 'f/shop/daily',
			schedule: '0 0 8 * * *',
			timezone: 'Europe/Paris',
			args: { order: 1042 },
			on_failure: 'script/f/shop/warn',
			no_flow_overlap: true,
			enabled: true,
			permissioned_as: 'u/kim',
			cron_version: 'v2',
		}),
		text('f/shop/daily'),
	];
	await send(options, 'schedules.update', {
		path: 'f/shop/daily',
		schedule: '0 0 9 * * *',
	});
	expect(calls[1]).toMatchObject({
		method: 'POST',
		url: 'schedules/update/f/shop/daily',
	});
	// The path stands in the address.
	expect(calls[1]?.body).toEqual({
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
	retry: null,
};
test('an HTTP route keeps the settings that are left out', async () => {
	replies = [json(route), text("Trigger 'f/shop/new_order' updated")];
	await send(options, 'httpRoutes.update', {
		path: 'f/shop/hook',
		request_type: 'async',
	});
	const { workspace_id, retry, ...kept } = route;
	expect(calls[1]?.body).toMatchObject({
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

test('single fields of a resource change, and the others stay as they are', async () => {
	replies = [
		json({
			path: 'f/shop/db',
			value: { host: 'a', password: 'hunter2', port: 1 },
		}),
		text('resource f/shop/db updated'),
	];
	const reply = await send(options, 'resources.update', {
		path: 'f/shop/db',
		set: { host: 'b' },
		remove: ['port'],
	});
	expect(calls[1]?.body).toEqual({ value: { host: 'b', password: 'hunter2' } });
	expect(JSON.stringify(reply)).not.toContain('hunter2');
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
] as [Id, Record<string, unknown>, string][])(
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
] as [Id, Record<string, unknown>, unknown][])(
	'%s does not bring back an archived one',
	async (id, args, record) => {
		replies = [json(record)];
		await expect(send(options, id, args)).rejects.toThrow('archived');
		expect(calls).toHaveLength(1);
	},
);

test('rights go only to names that exist', async () => {
	replies = [json([{ username: 'kim' }]), text('Added kim to group finance')];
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
		json([{ name: 'finance' }]),
		text('Added g/finance to folder shop'),
	];
	await send(options, 'folders.addOwner', { name: 'shop', owner: 'g/finance' });
	expect(calls.at(-1)).toMatchObject({
		url: 'folders/addowner/shop',
		body: { owner: 'g/finance' },
	});
	replies = [json([{ name: 'finance' }])];
	await expect(
		send(options, 'sharing.add', {
			kind: 'script',
			path: 'f/shop/x',
			owner: 'g/sales',
			write: true,
		}),
	).rejects.toThrow('no group sales');
	replies = [json({ error: 'x' })];
	await expect(
		send(options, 'folders.addOwner', { name: 'shop', owner: 'u/kim' }),
	).rejects.toThrow('could not be read');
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
	];
	await send(options, 'groups.removeUser', {
		name: 'finance',
		username: 'kim',
	});
	expect(calls.at(-1)).toEqual({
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
const examples: [Id, Record<string, unknown>][] = [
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
		replies = [text('Flow f/shop/order archived')];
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
	is_flow: false,
	args: null,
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
};
// The whole way of each operation that looks first, with the words of a real server.
test.each([
	[
		'flows.update',
		{ path: order.path, summary: 'New' },
		[json(order), text(order.path)],
		{ message: order.path },
	],
	[
		'schedules.update',
		{ path: weekly.path, timezone: 'Europe/Paris' },
		[json(weekly), text(weekly.path)],
		{ message: weekly.path },
	],
	[
		'httpRoutes.update',
		{ path: address.path, summary: 'New' },
		[json(address), text(`Trigger '${address.path}' updated`)],
		{ message: `Trigger '${address.path}' updated` },
	],
	[
		'resources.update',
		{ path: 'f/shop/db', set: { port: 2 } },
		[
			json({ path: 'f/shop/db', value: { port: 1 } }),
			text('resource f/shop/db updated (npath: "f/shop/db")'),
		],
		{ message: 'resource f/shop/db updated (npath: "f/shop/db")' },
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
		[json([{ username: 'kim' }]), text('Added kim to group finance')],
		{ message: 'Added kim to group finance' },
	],
	[
		'folders.addOwner',
		{ name: 'shop', owner: 'u/kim' },
		[json([{ username: 'kim' }]), text('Added u/kim to folder shop')],
		{ message: 'Added u/kim to folder shop' },
	],
	[
		'sharing.add',
		{ kind: 'script', path: 'f/shop/hello', owner: 'u/kim', write: false },
		[json([{ username: 'kim' }]), text('Successfully modified granular acl')],
		{ message: 'Successfully modified granular acl' },
	],
	[
		'users.update',
		{ username: 'lee', role: 'operator' },
		[json({ username: 'kim' }), text('user lee updated')],
		{ message: 'user lee updated' },
	],
	[
		'users.update',
		{ username: 'kim', disabled: false },
		[json({ username: 'kim' }), text('user kim updated')],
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
] as [Id, Record<string, unknown>, Response[], unknown][])(
	'%s runs from the first look to the last reply',
	async (id, args, answers, result) => {
		expect(inputs[id].safeParse(args).error).toBeUndefined();
		replies = [...answers];
		expect(await send(options, id, args)).toEqual(result);
		expect(calls).toHaveLength(answers.length);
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

test('names the runs that were started when others were not', async () => {
	replies = [text(`${ID}\nError: no such script\n`)];
	const error = await failure(
		send(options, 'jobs.rerun', { job_ids: [ID, ID] }),
	);
	expect(error.message).toContain(`Started: ${ID}.`);
	expect(error.message).not.toContain('no such script');
});
