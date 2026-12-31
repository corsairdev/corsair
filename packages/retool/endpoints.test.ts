import { readFileSync } from 'node:fs';
import type { ApiError } from 'corsair/http';
import type { z } from 'zod';
import {
	endpointMeta,
	endpointSchemas,
	endpoints as endpointTree,
} from './endpoints';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import { errorHandlers } from './error-handlers';

// Requests and replies differ by operation. Each one goes through its own schema.
type Value = z.infer<ReturnType<typeof z.json>>;
type Json = Record<string, Value>;
type Case = {
	id: string;
	method: string;
	url: string;
	args: Json;
	response: Value;
	/** Set when the plugin leaves a credential out of the reply. */
	result?: Value;
	status?: number;
	headers?: Record<string, string>;
	body?: Value;
};
const load = (file: string) =>
	JSON.parse(readFileSync(__dirname + '/' + file, 'utf8'));
const cases: Case[] = load('wire.json');
const examples: { requests: [string, Json][]; replies: [string, Value][] } =
	load('examples.json');
const key = 'mock-access';
const credential = (key: string) =>
	JSON.stringify({ key, base_url: 'https://acme.retool.com' });
const reply = (body: Value, init?: ResponseInit) =>
	body === null
		? new Response(null, { status: 204, ...init })
		: Response.json(body, init);

function call(
	id: string,
	args: Json,
	ctx: object = { key: credential(key) },
): Promise<Value> {
	const [group, action] = id.split('.') as [string, string];
	// The fixture names the operation, so its input type is only known at run time.
	const tree = endpointTree as unknown as Record<
		string,
		Record<string, (ctx: object, args: Json) => Promise<Value>>
	>;
	return tree[group]![action]!(ctx, args);
}
const mock = () => jest.spyOn(globalThis, 'fetch');
const byId: Record<string, Route> = routes;
const byRisk = (risk: string) =>
	cases.find((c) => byId[c.id]!.riskLevel === risk)!;
// Resolves with the refusal, so its fields can be checked.
const refusal = (c: Case): Promise<ApiError> =>
	call(c.id, c.args).then(
		() => {
			throw new Error(c.id + ' was not refused');
		},
		(error: ApiError) => error,
	);

it('has a request fixture for every route', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(Object.keys(routes).sort());
	expect(Object.keys(endpointMeta).sort()).toEqual(
		Object.keys(endpointSchemas).sort(),
	);
});

it.each(cases)('$id sends $method and reads the reply', async (c) => {
	const spy = mock().mockResolvedValueOnce(
		reply(c.response, c.status ? { status: c.status } : undefined),
	);
	expect(await call(c.id, c.args)).toEqual(
		byId[c.id]!.empty ? null : (c.result ?? c.response),
	);
	expect(spy).toHaveBeenCalledTimes(1);
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe(c.url);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(headers.get('Accept')).toBe('application/json');
	expect(headers.get('Content-Type')).toBe(
		c.method === 'GET' ? null : 'application/json',
	);
	for (const [name, value] of Object.entries(c.headers ?? {}))
		expect(headers.get(name)).toBe(value);
	expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
		c.body,
	);
});

it('takes the request examples in the reference', () => {
	expect(examples.requests.length).toBeGreaterThan(0);
	for (const [id, args] of examples.requests) {
		const { input } = endpointSchemas[id as keyof typeof endpointSchemas];
		expect([id, input.safeParse(args).error?.issues]).toEqual([id, undefined]);
	}
});
it('takes the reply examples in the reference', () => {
	expect(examples.replies.length).toBeGreaterThan(0);
	for (const [id, body] of examples.replies) {
		const { output } = endpointSchemas[id as keyof typeof endpointSchemas];
		expect([id, output.safeParse(body).error?.issues]).toEqual([id, undefined]);
	}
});

it('refuses a malformed token before a request and never repeats it', async () => {
	const spy = mock();
	const c = byRisk('read');
	for (const bad of ['bad key', 'bad\nkey', 'clé', '']) {
		const error = await call(c.id, c.args, { key: credential(bad) }).catch(
			(e) => e,
		);
		expect(error).toBeInstanceOf(Error);
		if (bad) expect(String(error)).not.toContain(bad);
	}
	expect(spy).not.toHaveBeenCalled();
});
it('keeps path values inside their segment', async () => {
	const spy = mock();
	const bad = [
		...['', '.', '..', '%2e%2e', '%252e%252e', '%2E.', 'a/b', '../a', 'a\\b'],
		...['a%2Fb', 'a%252Fb', 'a%5Cb', 'a?b=1', 'a#b', ' ', 'a\tb', 'a\nb', ' a'],
	];
	const paths: [string, Json, string][] = [
		...cases.map((c): [string, Json, string] => [
			c.id,
			c.args,
			byId[c.id]!.path,
		]),
	];
	let checked = 0;
	for (const [id, args, path] of paths)
		for (const [, field] of path.matchAll(/\{(\w+)\}/g))
			for (const value of bad) {
				checked++;
				await expect(call(id, { ...args, [field!]: value })).rejects.toThrow(
					'input at ' + field,
				);
			}
	expect(checked).toBeGreaterThan(0);
	expect(spy).not.toHaveBeenCalled();
});
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid Retool',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ success: false, code: 'limit_reached', message: 'private' },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('limit_reached');
	expect(error.message).not.toContain('private');
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toMatchObject({
		maxRetries: 3,
		headersRetryAfterMs: 4000,
	});
});
it('keeps the status and the wait of an error whose text breaks off', async () => {
	const broken = new ReadableStream({
		start: (stream) => stream.error(new Error('private')),
	});
	mock().mockResolvedValueOnce(
		new Response(broken, { status: 429, headers: { 'Retry-After': '4' } }),
	);
	const error = await refusal(byRisk('read'));
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).not.toContain('private');
});
it('names the refused fields and keeps their messages out', async () => {
	mock().mockResolvedValueOnce(
		Response.json(
			{ error: { fields: { 'items.4.name': ['private'], 'a b': [] } } },
			{ status: 422 },
		),
	);
	const { message } = await refusal(byRisk('destructive'));
	expect(message).toContain('Fields: items.4.name.');
	expect(message).not.toContain('private');
});
it('does not take an empty answer or a refused token for a working sign-in', async () => {
	const check = cases.find((c) => c.id === 'users.list')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json(
				{
					success: false,
					message: 'Authentication failure. Missing Authorization header.',
				},
				{ status: 401 },
			),
		);
	for (let i = 0; i < 2; i++)
		await expect(call(check.id, check.args)).rejects.toThrow(
			'Invalid or empty',
		);
	expect(await refusal(check)).toMatchObject({ status: 401 });
});
it('never reports a finished change as failed', async () => {
	const change = cases.find(
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty,
	)!;
	// One reply is not what the reference shows, the others can't be read at all.
	const replies: [string, string][] = [
		['"text"', 'but its reply was unexpected'],
		['{"id":', "but its reply couldn't be read"],
		['<html>', "but its reply couldn't be read"],
	];
	for (const [body, text] of replies) {
		mock().mockResolvedValueOnce(new Response(body));
		const { message } = await refusal(change);
		expect(message).toContain('Retool accepted ' + change.id);
		expect(message).toContain(text);
		expect(message).toContain('Check the outcome before retrying');
	}
});
it('does not return a refusal inside a 200 as a record', async () => {
	const some = cases.filter((c) => !byId[c.id]!.accept && !byId[c.id]!.binary);
	const write = some.find(
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty,
	)!;
	const read = some.find((c) => byId[c.id]!.riskLevel === 'read')!;
	for (const c of [write, read])
		for (const [body, status] of [
			[{ status: 422, success: false, message: 'private' }, 422],
			[{ success: false }, 400],
			[{ error: { code: 'no_stock', message: 'private' } }, 400],
		] as const) {
			mock().mockResolvedValueOnce(Response.json(body));
			const error = await refusal(c);
			expect(error).toMatchObject({ status });
			expect(error.message).toContain(c.id + ' failed with ' + status);
			expect(error.message).not.toContain('private');
		}
});
it('takes only the documented answer to a change for done', async () => {
	const changes = cases.filter((c) => byId[c.id]!.riskLevel !== 'read');
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes) {
		const { empty, mayBeEmpty } = byId[c.id]!;
		const words = [
			'{"status":"rejected"}',
			'{"message":"Not saved"}',
			'{"success":"false"}',
			'"Failed"',
			'{"status":"error","message":"private"}',
		];
		if (empty) words.push('false', '0', '["x"]');
		else if (!mayBeEmpty) words.push('{}', '[]');
		for (const body of words) {
			mock().mockResolvedValueOnce(new Response(body));
			const { message } = await refusal(c);
			expect(message).toContain(c.id);
			expect(message).toContain('Check the outcome before retrying');
			expect(message).not.toContain('private');
		}
	}
});
it('keeps a saved record whose own status is a failure', async () => {
	const saved = cases.filter(
		(c) => byId[c.id]!.tells && !Array.isArray(c.response),
	);
	expect(saved.length).toBeGreaterThan(0);
	for (const c of saved) {
		// Every reply here is an object, which the filter above can't tell TypeScript.
		const { status: _, ...record } = c.response as Json;
		mock().mockResolvedValueOnce(Response.json({ ...record, state: 'failed' }));
		await expect(call(c.id, c.args)).resolves.toBeTruthy();
	}
});
// Each of these publishes, shares, or replaces or removes something saved.
it.each([
	'users.create',
	'users.setAccess',
	'groups.addMembers',
	'permissions.grant',
	'roles.grant',
	'accessRequests.decide',
	'userInvites.create',
	'sourceControl.deploy',
	'resources.delete',
	'groups.delete',
	'roles.delete',
	'roles.revokeFromSubject',
	'apps.trash',
	'workflows.delete',
	'organization.logoutEveryone',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	['users.update', { userId: 'a', body: {} }, 'body. Give at least one field'],
	[
		'users.update',
		{ userId: 'a', body: { active: false } },
		'body. It does not take active',
	],
	[
		'groups.update',
		{ groupId: 1, body: { members: [] } },
		'body. It does not take members',
	],
	['groups.create', { body: { name: 'a' } }, 'body.universal_app_access'],
	[
		'groups.create',
		{
			body: {
				name: 'a',
				universal_resource_access: 'none',
				universal_workflow_access: 'none',
				universal_query_library_access: 'none',
			},
		},
		'body.universal_app_access',
	],
	[
		'groups.create',
		{
			body: {
				name: 'a',
				universal_app_access: 'none',
				universal_workflow_access: 'none',
				universal_query_library_access: 'none',
			},
		},
		'body.universal_resource_access',
	],
	[
		'groups.create',
		{
			body: {
				name: 'a',
				universal_app_access: 'none',
				universal_resource_access: 'none',
				universal_query_library_access: 'none',
			},
		},
		'body.universal_workflow_access',
	],
	[
		'groups.create',
		{
			body: {
				name: 'a',
				universal_app_access: 'none',
				universal_resource_access: 'none',
				universal_workflow_access: 'none',
			},
		},
		'body.universal_query_library_access',
	],
	['groups.get', { groupId: 0 }, 'groupId'],
	['groups.delete', { groupId: -1 }, 'groupId'],
	['themes.delete', { id: 'x' }, 'id'],
	[
		'folders.rename',
		{ folderId: 'a', body: { name: 'b', parent_folder_id: 'c' } },
		'body. It does not take parent_folder_id',
	],
	['folders.delete', { folderId: 'a' }, 'recursive'],
	['folders.delete', { folderId: 'a', recursive: null }, 'recursive'],
	['resources.delete', { resourceId: 'a' }, 'deleteUnderlyingDB'],
	['userAttributes.delete', { id: 'a' }, 'update_existing_users'],
	[
		'users.logout',
		{ userId: 'a', body: { sso_logout: true } },
		'body.sso_logout',
	],
	[
		'apps.clone',
		{ body: { app_id: 'a', new_app_name: 'b' } },
		'body.folder_id',
	],
	[
		'roles.grant',
		{
			body: {
				role_id: 'a',
				subject_type: 'group',
				subject_id: 1,
				object_type: 'app',
			},
		},
		'body.object_id. Give object_type and object_id together',
	],
	[
		'roles.revokeFromSubject',
		{ body: { role_id: 'a', subject_type: 'group', subject_id: 1 } },
		'body.allGrants. Give an object, or allGrants true',
	],
	[
		'roles.revokeFromSubject',
		{
			body: {
				role_id: 'a',
				subject_type: 'group',
				subject_id: 1,
				object_type: 'app',
				object_id: 'b',
				allGrants: true,
			},
		},
		'body.allGrants. Give an object, or allGrants true',
	],
	[
		'spaces.copyElements',
		{ body: { destination_space_id: 'a' } },
		'body. Give at least one list',
	],
	[
		'workflows.addTrigger',
		{ workflowId: 'a', body: { type: 'cron' } },
		'body.crontab. For cron only, and needed there',
	],
	[
		'workflows.addTrigger',
		{ workflowId: 'a', body: { type: 'webhook', is_enabled: true } },
		'body. It does not take is_enabled',
	],
	[
		'workflows.update',
		{ workflowId: 'a', body: { code_executor_memory_limit_mbs: 1 } },
		'body.code_executor_memory_limit_mbs',
	],
	[
		'sourceControl.replaceSettings',
		{ body: { settings: { version_control_locked: false } } },
		'body.settings.auto_branch_naming_enabled',
	],
	[
		'sourceControl.replaceSettings',
		{
			body: {
				settings: {
					custom_pull_request_template_enabled: false,
					version_control_locked: false,
					force_uuid_mapping: false,
					auto_cleanup_branches_enabled: false,
					multi_instance_releases_enabled: false,
				},
			},
		},
		'body.settings.auto_branch_naming_enabled',
	],
	[
		'sourceControl.replaceSettings',
		{
			body: {
				settings: {
					auto_branch_naming_enabled: true,
					version_control_locked: false,
					force_uuid_mapping: false,
					auto_cleanup_branches_enabled: false,
					multi_instance_releases_enabled: false,
				},
			},
		},
		'body.settings.custom_pull_request_template_enabled',
	],
	[
		'sourceControl.replaceSettings',
		{
			body: {
				settings: {
					auto_branch_naming_enabled: true,
					custom_pull_request_template_enabled: false,
					force_uuid_mapping: false,
					auto_cleanup_branches_enabled: false,
					multi_instance_releases_enabled: false,
				},
			},
		},
		'body.settings.version_control_locked',
	],
	[
		'sourceControl.replaceSettings',
		{
			body: {
				settings: {
					auto_branch_naming_enabled: true,
					custom_pull_request_template_enabled: false,
					version_control_locked: false,
					auto_cleanup_branches_enabled: false,
					multi_instance_releases_enabled: false,
				},
			},
		},
		'body.settings.force_uuid_mapping',
	],
	[
		'sourceControl.replaceSettings',
		{
			body: {
				settings: {
					auto_branch_naming_enabled: true,
					custom_pull_request_template_enabled: false,
					version_control_locked: false,
					force_uuid_mapping: false,
					multi_instance_releases_enabled: false,
				},
			},
		},
		'body.settings.auto_cleanup_branches_enabled',
	],
	[
		'sourceControl.replaceSettings',
		{
			body: {
				settings: {
					auto_branch_naming_enabled: true,
					custom_pull_request_template_enabled: false,
					version_control_locked: false,
					force_uuid_mapping: false,
					auto_cleanup_branches_enabled: false,
				},
			},
		},
		'body.settings.multi_instance_releases_enabled',
	],
	[
		'sourceControl.replaceSettings',
		{
			body: {
				settings: {
					auto_branch_naming_enabled: true,
					custom_pull_request_template_enabled: true,
					version_control_locked: false,
					force_uuid_mapping: false,
					auto_cleanup_branches_enabled: false,
					multi_instance_releases_enabled: false,
				},
			},
		},
		'body.settings.custom_pull_request_template. Needed when its switch is on',
	],
	[
		'manifests.replace',
		{ manifestName: 'a', body: { manifest: { apps: [] } } },
		'body.manifest.apps',
	],
	[
		'manifests.setRelease',
		{
			manifestName: 'a',
			elementUuid: 'b',
			elementType: 'APP',
			body: { release: 'newest' },
		},
		'body.release',
	],
	[
		'organization.updateSettings',
		{ body: { preloaded_javascript: 'a' } },
		'body. It does not take preloaded_javascript',
	],
	[
		'organization.updateSettings',
		{ body: { workflow_run_retention_period_mins: 1 } },
		'body.workflow_run_retention_period_mins',
	],
	[
		'permissions.getAccessList',
		{ objectType: 'query', objectId: 'a' },
		'objectType',
	],
	['users.list', { next_token: 'a' }, 'limit. Needed with next_token'],
	[
		'accessRequests.decide',
		{ accessRequestId: 1, body: { status: 'PENDING' } },
		'body.status',
	],
	['usage.getSummary', { start_date: '2026-02-30' }, 'start_date'],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
});

it('takes a blank answer where the reply says nothing', async () => {
	const change = cases.find((c) => byId[c.id]!.empty)!;
	for (const body of ['', ' ', '{}', 'true', 'null']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect(await call(change.id, change.args)).toBeNull();
	}
	for (const body of [
		'false',
		'0',
		'"Failed"',
		'{"id":1}',
		'{"status":"rejected"}',
	]) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			'in a way it does not document. Check the outcome before retrying',
		);
	}
	for (const body of ['<html>', '{"id":']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			'accepted ' + change.id + ", but its reply couldn't be read",
		);
	}
	mock().mockResolvedValueOnce(
		Response.json({ error: { message: 'private' } }),
	);
	const { message } = await refusal(change);
	expect(message).toContain(change.id + ' failed with 400');
	expect(message).not.toContain('private');
});

it('never retries a throttled write and warns after an uncertain one', async () => {
	const c = byRisk('destructive');
	mock()
		.mockResolvedValueOnce(Response.json({}, { status: 429 }))
		.mockRejectedValueOnce(new Error('private'))
		.mockResolvedValueOnce(Response.json({}, { status: 502 }));
	const error = await refusal(c);
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toEqual({
		maxRetries: 0,
	});
	for (let i = 0; i < 2; i++)
		await expect(call(c.id, c.args)).rejects.toThrow(
			'Check the outcome before retrying',
		);
});

it('leaves invite links out of every reply but the one that makes them', async () => {
	const invite = {
		id: 17,
		invite_link: 'https://acme.retool.com/auth/signup/private',
	};
	const group = { id: 251, name: 'Support', user_invites: [invite] };
	const some = cases.filter((c) => byId[c.id]!.invites);
	expect(some.length).toBeGreaterThan(5);
	for (const c of some)
		for (const data of [group, [group], invite, [invite]]) {
			mock().mockResolvedValueOnce(Response.json({ success: true, data }));
			const said = await call(c.id, c.args).then(JSON.stringify, String);
			expect(said).not.toContain('private');
		}
});
it('returns only harmless connection settings', async () => {
	const options = {
		base_url: 'https://sam:private@api.example.com/v1?key=private',
		headers: [['X-Key', 'private']],
		url_parameters: [['key', 'private']],
		database_options: {
			host: 'db.example.com',
			port: '5432',
			username: 'private',
			password: 'private',
			connection_string: 'private',
		},
		authentication_options: {
			authentication_type: 'bearer',
			bearer_token: 'private',
		},
		anything_new: 'private',
	};
	const some = cases.filter((c) => byId[c.id]!.options);
	expect(some.length).toBe(4);
	for (const c of some) {
		const data = { id: 'a', options };
		const list = c.id.endsWith('.list');
		mock().mockResolvedValueOnce(
			Response.json({ success: true, data: list ? [data] : data }),
		);
		const said = JSON.stringify(await call(c.id, c.args));
		expect(said).not.toContain('private');
		expect(said).toContain('db.example.com');
		expect(said).toContain('https://api.example.com/***');
	}
});
it('refuses to save the text Retool shows in place of a secret', async () => {
	const spy = mock();
	const values = [{ environment_id: 'a', value: '---encrypted-on-server---' }];
	const body = { name: 'a', secret: true, values };
	await expect(call('variables.replace', { id: 'a', body })).rejects.toThrow(
		'Give the real value',
	);
	const options = {
		authentication_options: { bearer_token: '---encrypted-on-server---' },
	};
	await expect(
		call('resourceConfigurations.replaceOptions', {
			configurationId: 'a',
			body: { options },
		}),
	).rejects.toThrow('Give the real value');
	expect(spy).not.toHaveBeenCalled();
});
it('leaves fields that are undefined out of a change', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json({ success: true, data: {} }),
	);
	// A caller in JavaScript can pass it, although JSON has no such value.
	const body = { first_name: 'Sam', last_name: undefined } as unknown as Json;
	await call('users.update', { userId: 'a', body }).catch(() => 0);
	expect(JSON.parse(String(spy.mock.calls[0]![1]?.body))).toEqual({
		operations: [{ op: 'replace', path: '/first_name', value: 'Sam' }],
	});
});

it('hides a login in the host of a database, and refuses its own mask', async () => {
	const c = cases.find(({ id }) => id === 'resourceConfigurations.get')!;
	const hosts = [
		['db.example.com', 'db.example.com'],
		[
			'mongodb+srv://bob:private@h.example.com',
			'mongodb+srv://h.example.com/***',
		],
		['bob:private@h.example.com', '***'],
	];
	for (const [host, shown] of hosts) {
		const data = { id: 'a', options: { database_options: { host } } };
		mock().mockResolvedValueOnce(Response.json({ success: true, data }));
		expect(await call(c.id, c.args)).toEqual({
			success: true,
			data: { id: 'a', options: { database_options: { host: shown } } },
		});
	}
	const spy = mock();
	spy.mockClear();
	const shown: Json[] = [
		{ base_url: 'https://api.example.com/***' },
		{ database_options: { host: '***' } },
	];
	for (const options of shown)
		for (const [id, args] of [
			[
				'resourceConfigurations.replaceOptions',
				{ configurationId: 'a', body: { options } },
			],
			[
				'resourceConfigurations.create',
				{ body: { resource_id: 'a', environment_id: 'b', options } },
			],
			[
				'resources.create',
				{ body: { type: 'restapi', display_name: 'a', options } },
			],
		] as [string, Json][])
			await expect(call(id, args)).rejects.toThrow('Give the whole address');
	expect(spy).not.toHaveBeenCalled();
});
it('takes the record of a grant for done, and a blank answer', async () => {
	const c = cases.find(({ id }) => id === 'roles.grant')!;
	const grant = { id: 'g1', status: 'failed' };
	mock()
		.mockResolvedValueOnce(Response.json(grant, { status: 201 }))
		.mockResolvedValueOnce(new Response('', { status: 201 }))
		.mockResolvedValueOnce(Response.json({ status: 'rejected' }));
	expect(await call(c.id, c.args)).toEqual(grant);
	expect(await call(c.id, c.args)).toBeNull();
	await expect(call(c.id, c.args)).rejects.toThrow(
		'Check the outcome before retrying',
	);
});
it('sends every switch of a new group, and no question of its own', async () => {
	const levels = {
		...{ universal_app_access: 'none', universal_resource_access: 'none' },
		...{
			universal_workflow_access: 'none',
			universal_query_library_access: 'none',
		},
	};
	const spy = mock().mockImplementation(async () =>
		Response.json({ success: true, data: { id: 1 } }),
	);
	await call('groups.create', { body: { name: 'a', ...levels } }).catch(
		() => 0,
	);
	spy.mockImplementationOnce(async () => new Response(null, { status: 204 }));
	const who = { role_id: 'a', subject_type: 'user', subject_id: 'b' };
	expect(
		await call('roles.revokeFromSubject', {
			body: { ...who, allGrants: true },
		}),
	).toBeNull();
	const [group, role] = spy.mock.calls.map(([, init]) =>
		JSON.parse(String(init?.body)),
	);
	expect(group).toMatchObject({
		...levels,
		user_list_access: false,
		audit_log_access: false,
	});
	expect(role).toEqual(who);
});
