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

// auth.ts has tests of its own.
jest.mock('./auth', () => ({
	accessToken: async () => 'mock-access',
	base: () => 'https://acme.onelogin.com',
	forget: () => undefined,
}));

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
	/** What the operation looks up before its change. */
	before?: { method: string; url: string; response: Value }[];
};
const load = (file: string) =>
	JSON.parse(readFileSync(__dirname + '/' + file, 'utf8'));
const cases: Case[] = load('wire.json');
const examples: { requests: [string, Json][]; replies: [string, Value][] } =
	load('examples.json');
const key = JSON.stringify({
	subdomain: 'acme',
	clientId: 'client',
	clientSecret: 'secret',
});
const reply = (body: Value, init?: ResponseInit) =>
	body === null
		? new Response(null, { status: 204, ...init })
		: Response.json(body, init);

function call(id: string, args: Json, ctx: object = { key }): Promise<Value> {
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
	cases.find((c) => byId[c.id]!.riskLevel === risk && !c.before)!;
// Lets every look-up before a change succeed, then answers the change itself.
function answer(c: Case, response: Response) {
	const spy = mock();
	for (const look of c.before ?? [])
		spy.mockResolvedValueOnce(reply(look.response));
	return spy.mockResolvedValueOnce(response);
}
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
	const spy = answer(
		c,
		reply(c.response, c.status ? { status: c.status } : undefined),
	);
	expect(await call(c.id, c.args)).toEqual(
		byId[c.id]!.empty ? null : (c.result ?? c.response),
	);
	expect(
		spy.mock.calls
			.slice(0, -1)
			.map(([url, init]) => [init?.method, String(url)]),
	).toEqual((c.before ?? []).map((look) => [look.method, look.url]));
	const [url, init] = spy.mock.calls.at(-1)!;
	expect(String(url)).toBe(c.url);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer mock-access');
	expect(headers.get('Accept')).toBe(
		byId[c.id]!.binary ? '*/*' : 'application/json',
	);
	expect(headers.get('Content-Type')).toBe(
		c.method === 'GET' || byId[c.id]!.form || byId[c.id]!.files
			? null
			: byId[c.id]!.urlencoded
				? 'application/x-www-form-urlencoded'
				: 'application/json',
	);
	for (const [name, value] of Object.entries(c.headers ?? {}))
		expect(headers.get(name)).toBe(value);
	const sent =
		init?.body instanceof FormData
			? Object.fromEntries(init.body)
			: byId[c.id]!.urlencoded
				? Object.fromEntries(new URLSearchParams(String(init?.body)))
				: init?.body && JSON.parse(String(init.body));
	expect(sent ?? undefined).toEqual(c.body);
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
it('refuses an unknown field without repeating its name', async () => {
	const spy = mock();
	const c = byRisk('read');
	const error = await call(c.id, { ...c.args, AliceSmith: 1 }).catch((e) => e);
	expect(error.message).toContain('Invalid OneLogin ' + c.id);
	expect(error.message).toContain('a field that this does not know');
	expect(error.message).not.toContain('AliceSmith');
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ message: 'private', name: 'TooManyRequests', statusCode: 429 },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('TooManyRequests');
	expect(error.message).not.toContain('private');
	// Our own sentence, for callers that show the body.
	const { message } = error.body as { message: string };
	expect(message).toContain('Rate limit reached');
	expect(error.message).toBe(
		'OneLogin ' + c.id + ' failed with 429. ' + message,
	);
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toMatchObject({
		maxRetries: 3,
		headersRetryAfterMs: 4000,
	});
});
it('takes a missing scope for a permission and does not send the change again', async () => {
	const c = byRisk('destructive');
	const spy = mock().mockResolvedValueOnce(
		Response.json({ error: 'insufficient_scope' }, { status: 401 }),
	);
	const refresh = jest.fn(async () => 'fresh');
	const error = await call(c.id, c.args, { key, _refreshAuth: refresh }).catch(
		(e) => e,
	);
	expect(error).toMatchObject({ status: 403 });
	expect(error.message).not.toContain('Reconnect');
	expect(refresh).not.toHaveBeenCalled();
	expect(spy).toHaveBeenCalledTimes(1);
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
		.mockImplementation(async () =>
			Response.json(
				{
					status: 401,
					error: 'UnauthorizedError',
					description: 'Not authorized',
				},
				{ status: 401 },
			),
		);
	for (let i = 0; i < 2; i++)
		await expect(call(check.id, check.args)).rejects.toThrow(
			'Invalid or empty',
		);
	expect(await refusal(check)).toMatchObject({ status: 403 });
});
it('never reports a finished change as failed', async () => {
	const change = cases.find(
		(c) =>
			byId[c.id]!.riskLevel !== 'read' &&
			!byId[c.id]!.empty &&
			!byId[c.id]!.says &&
			!c.before,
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
		expect(message).toContain('OneLogin accepted ' + change.id);
		expect(message).toContain(text);
		expect(message).toContain('Check the outcome before retrying');
	}
});
it('does not return a refusal inside a 200 as a record', async () => {
	const some = cases.filter((c) => !byId[c.id]!.accept && !byId[c.id]!.binary);
	const write = some.find(
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty && !c.before,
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
		words.push('"FAILED"', '{"approved":false}', '{"error_message":"private"}');
		if (empty) words.push('false', '0', '["x"]');
		else if (!mayBeEmpty) words.push('{}', '[]', '{"id":0}');
		// The same inside the frame that the documented reply comes in.
		// What stands under errors is a refusal of its own kind.
		for (const [frame, inside] of Object.entries(c.response ?? {}))
			if (frame !== 'errors' && inside && typeof inside === 'object')
				for (const word of [
					...(mayBeEmpty ? [] : [{}]),
					...['Failed', { message: 'Not saved' }, { status: 'rejected' }],
				])
					words.push(JSON.stringify({ [frame]: word }));
		for (const body of words) {
			answer(c, new Response(body));
			const { message } = await refusal(c);
			expect(message).toContain(c.id);
			// Some refusals have a sentence of their own.
			const { fails } = byId[c.id]!;
			if (!fails || !message.includes(fails.say))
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
		answer(c, Response.json({ ...record, state: 'failed' }));
		await expect(call(c.id, c.args)).resolves.toBeTruthy();
	}
});

// Each of these publishes, shares, or replaces or removes something saved.
it.each([
	'users.create',
	'users.update',
	'users.delete',
	'users.unlock',
	'users.lock',
	'users.logOut',
	'users.logOutMany',
	'users.setState',
	'users.addRoles',
	'users.removeRoles',
	'users.sendInvite',
	'users.updateCustomAttribute',
	'users.deleteCustomAttribute',
	'groups.update',
	'groups.delete',
	'roles.create',
	'roles.rename',
	'roles.delete',
	'roles.setApps',
	'roles.addUsers',
	'roles.removeUsers',
	'roles.addAdmins',
	'roles.removeAdmins',
	'apps.create',
	'apps.update',
	'apps.delete',
	'apps.deleteParameter',
	'appRules.create',
	'appRules.update',
	'appRules.delete',
	'appRules.sort',
	'mappings.create',
	'mappings.update',
	'mappings.delete',
	'mappings.sort',
	'policies.create',
	'policies.update',
	'policies.setDefault',
	'policies.delete',
	'mfa.enroll',
	'mfa.enrollAndShow',
	'mfa.confirmEnrollment',
	'mfa.removeDevice',
	'mfa.sendChallenge',
	'hardwareTokens.delete',
	'reports.emailResult',
	'riskRules.create',
	'riskRules.update',
	'riskRules.delete',
	'privileges.create',
	'privileges.update',
	'privileges.delete',
	'privileges.addRoles',
	'privileges.removeRole',
	'privileges.addUsers',
	'privileges.removeUser',
	'hooks.create',
	'hooks.update',
	'hooks.delete',
	'hooks.setVariable',
	'hooks.deleteVariable',
	'authServers.create',
	'authServers.update',
	'authServers.delete',
	'authServers.updateScope',
	'authServers.deleteScope',
	'authServers.addClaim',
	'authServers.updateClaim',
	'authServers.deleteClaim',
	'authServers.addClient',
	'authServers.updateClient',
	'authServers.removeClient',
	'brands.create',
	'brands.update',
	'brands.delete',
	'messageTemplates.create',
	'messageTemplates.update',
	'messageTemplates.delete',
	'signUpForms.create',
	'signUpForms.update',
	'signUpForms.delete',
	'childAccounts.update',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'mappings.create',
		{
			body: {
				name: 'a',
				match: 'all',
				enabled: false,
				position: null,
				conditions: [],
				actions: [{ action: 'set_status', value: ['2'] }],
			},
		},
		'body.conditions',
	],
	[
		'mappings.update',
		{
			mapping_id: 1,
			body: {
				name: 'a',
				match: 'all',
				enabled: false,
				position: null,
				conditions: [],
				actions: [{ action: 'set_status', value: ['2'] }],
			},
		},
		'body.conditions',
	],
	[
		'appRules.create',
		{
			app_id: 1,
			body: {
				name: 'a',
				match: 'all',
				enabled: false,
				position: null,
				conditions: [],
				actions: [{ action: 'add_role', value: ['1'] }],
			},
		},
		'body.conditions',
	],
	[
		'policies.update',
		{ policy_id: 1, body: { ip_addresses: ['0.0.0.0-255.255.255.255'] } },
		'body.ip_addresses.0',
	],
	[
		'policies.update',
		{ policy_id: 1, body: { ip_addresses: ['0.0.0.0-127.255.255.255'] } },
		'body.ip_addresses.0',
	],
	[
		'policies.update',
		{ policy_id: 1, body: { ip_addresses: ['10.0.0.9-10.0.0.1'] } },
		'body.ip_addresses.0',
	],
	[
		'policies.update',
		{ policy_id: 1, body: { ip_addresses: ['300.1.1.1'] } },
		'body.ip_addresses.0',
	],
	[
		'policies.update',
		{ policy_id: 1, body: { ip_addresses: ['0.0.0.0/0'] } },
		'body.ip_addresses.0',
	],
	[
		'policies.update',
		{ policy_id: 1, body: { ip_addresses: ['*'] } },
		'body.ip_addresses.0',
	],
	[
		'hooks.create',
		{
			body: {
				type: 'user-migration',
				function:
					'ZXhwb3J0cy5oYW5kbGVyID0gYXN5bmMgKGMpID0+ICh7IHVzZXI6IGMudXNlciB9KTs=',
				disabled: true,
				runtime: 'nodejs22.x',
				timeout: 1,
				retries: 0,
				env_vars: ['API_KEY'],
				packages: { axios: '1.7.2' },
			},
		},
		'body.type',
	],
	[
		'hooks.create',
		{
			body: {
				type: 'pre-authentication',
				function:
					'ZXhwb3J0cy5oYW5kbGVyID0gYXN5bmMgKGMpID0+ICh7IHVzZXI6IGMudXNlciB9KTs=',
				disabled: true,
				runtime: 'nodejs18.x',
				timeout: 1,
				retries: 0,
				env_vars: ['API_KEY'],
				packages: { axios: '1.7.2' },
			},
		},
		'body.runtime',
	],
	['users.logOutMany', { body: {} }, 'body'],
	['users.logOutMany', { body: { all: false } }, 'body'],
	['users.logOutMany', { body: { all: true, role_id: 1 } }, 'body'],
	['users.update', { user_id: 1, body: {} }, 'body'],
	['users.update', { user_id: 1, body: { status: 6 } }, 'body.status'],
	[
		'users.addRoles',
		{ user_id: 1, body: { role_id_array: [] } },
		'body.role_id_array',
	],
	['users.create', { body: { username: 'a' } }, 'body.email'],
	['roles.addUsers', { role_id: 1, body: [] }, 'body'],
	['roles.addUsers', { role_id: 1, body: [0] }, 'body.0'],
	['roles.setApps', { role_id: 1 }, 'body'],
	['groups.update', { group_id: 1, body: {} }, 'body'],
	['mappings.update', { mapping_id: 1, body: { name: 'a' } }, 'body.match'],
	[
		'appRules.update',
		{ app_id: 1, rule_id: 1, body: { enabled: true } },
		'body.name',
	],
	['mappings.sort', { body: [] }, 'body'],
	['policies.create', { body: { name: 'a' } }, 'body.kind'],
	['policies.update', { policy_id: 1, body: { kind: 'app' } }, 'body'],
	[
		'policies.update',
		{ policy_id: 1, body: { minimum_password_length: '12' } },
		'body.minimum_password_length',
	],
	[
		'hooks.create',
		{
			body: {
				type: 'pre-authentication',
				function:
					'ZXhwb3J0cy5oYW5kbGVyID0gYXN5bmMgKGMpID0+ICh7IHVzZXI6IGMudXNlciB9KTs=',
				runtime: 'nodejs22.x',
				timeout: 1,
				retries: 0,
				env_vars: ['API_KEY'],
				packages: { axios: '1.7.2' },
			},
		},
		'body.disabled',
	],
	['hooks.update', { hook_id: 'h1', body: { disabled: true } }, 'body.type'],
	[
		'privileges.create',
		{
			body: { name: 'a', privilege: { Version: '2018-05-18', Statement: [] } },
		},
		'body.privilege.Statement',
	],
	[
		'signUpForms.create',
		{ body: { url: 'a', name: 'a', enabled: true } },
		'body.moderated',
	],
	['events.list', { since: '2027-01-01' }, 'since'],
	['events.list', { risk_score_min: 9, risk_score_max: 1 }, 'risk_score_max'],
	['users.sendInvite', { body: { email: 's***@example.org' } }, 'body.email'],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
});

it('takes a blank answer where the reply says nothing', async () => {
	const change = cases.find((c) => byId[c.id]!.empty && !c.before)!;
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

it.each([
	[
		{ error_key: 'trial_email_limit_reached' },
		'A trial account can send 3 emails in total. Nothing was sent',
	],
	[
		{
			status: 422,
			name: 'Insufficient privileges',
			message: 'Only resellers are allowed to use the Accounts API',
		},
		'Only a reseller account can do this',
	],
	[
		{
			message: 'Validation failed: Username must be unique within acme',
			name: 'UnprocessableEntityError',
			statusCode: 422,
		},
		'Another one has this name already',
	],
	[
		{
			message: 'Custom Security Policies feature is not enabled',
			statusCode: 406,
			name: 'NotAcceptableError',
		},
		'This needs the Custom Security Policies feature',
	],
])('explains %j', async (body, text) => {
	mock().mockResolvedValueOnce(Response.json(body, { status: 403 }));
	const { message } = await refusal(byRisk('destructive'));
	expect(message).toContain(text);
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
it('takes an emptied role only when an empty list was sent', async () => {
	const set = (body: number[], reply: Value) => {
		mock().mockResolvedValueOnce(Response.json(reply));
		return call('roles.setApps', { role_id: 1, body });
	};
	expect(await set([], [])).toEqual([]);
	expect(await set([2, 1], [{ id: 1 }, { id: 2 }])).toEqual([
		{ id: 1 },
		{ id: 2 },
	]);
	for (const [body, reply] of [
		[[1], []],
		[[], [{ id: 1 }]],
		[[1, 2], [{ id: 1 }]],
		[[1], {}],
	] as [number[], Value][])
		await expect(set(body, reply)).rejects.toThrow('Check the outcome');
});
it('shows what an authenticator app needs only where it was asked for', async () => {
	const factor = {
		id: 'a1',
		status: 'pending',
		factor_data: {
			verification_token: 'seed',
			totp_url: 'otpauth://totp/seed',
		},
	};
	const input = { user_id: 1, body: { factor_id: 2, display_name: 'App' } };
	mock().mockImplementation(async () => Response.json([factor]));
	expect(await call('mfa.enrollAndShow', input)).toEqual([factor]);
	expect(JSON.stringify(await call('mfa.enroll', input))).not.toContain('seed');
	expect(endpointMeta['mfa.enrollAndShow'].riskLevel).toBe('destructive');
});
it('says which page a list is on and takes its cursor', async () => {
	const headers = {
		'Total-Count': '80',
		'Current-Page': '2',
		'Total-Pages': '16',
		'After-Cursor': 'bGltaXQ9NQ%3D%3D',
		'Before-Cursor': '',
	};
	const spy = mock()
		.mockResolvedValueOnce(
			Response.json([{ id: 1, name: 'Support' }], { headers }),
		)
		.mockResolvedValueOnce(Response.json([]));
	const page = (await call('roles.list', { limit: 5, page: 2 })) as Json;
	expect(page).toEqual({
		items: [{ id: 1, name: 'Support' }],
		total: 80,
		page: 2,
		pages: 16,
		next_cursor: 'bGltaXQ9NQ==',
	});
	expect(await call('roles.list', { cursor: page.next_cursor! })).toEqual({
		items: [],
	});
	expect(String(spy.mock.calls[1]![0])).toMatch(
		/roles\?cursor=bGltaXQ9NQ%3D%3D$/,
	);
	await expect(call('roles.list', { cursor: 'a', limit: 5 })).rejects.toThrow(
		'cursor',
	);
});
it('filters people by their own attributes', async () => {
	const spy = mock().mockResolvedValueOnce(Response.json([]));
	await call('users.list', {
		custom_attribute: { employee_id: '42' },
		fields: ['id', 'email'],
	});
	expect(String(spy.mock.calls[0]![0])).toMatch(
		/users\?fields=id%2Cemail&custom_attributes\.employee_id=42$/,
	);
});
it('shows the client secret of a new app once and leaves it out of every read', async () => {
	const app = {
		id: 1,
		name: 'a',
		sso: { client_id: 'c1', client_secret: 'private' },
	};
	mock()
		.mockResolvedValueOnce(Response.json(app, { status: 201 }))
		.mockResolvedValueOnce(Response.json(app))
		.mockResolvedValueOnce(Response.json(app))
		.mockResolvedValueOnce(Response.json([app]))
		.mockResolvedValueOnce(
			Response.json({ id: 1, name: 'b', remotetoken: 'private' }),
		);
	expect(
		await call('apps.create', { body: { connector_id: 1, name: 'a' } }),
	).toEqual(app);
	const reads = JSON.stringify([
		await call('apps.get', { app_id: 1 }),
		await call('apps.update', { app_id: 1, body: { visible: true } }),
		await call('apps.list', {}),
		await call('childAccounts.get', { account_id: 1 }),
	]);
	expect(reads).toContain('c1');
	expect(reads).not.toContain('private');
});
it('leaves codes and authenticator seeds out of MFA replies', async () => {
	const factor = {
		id: 'a1',
		status: 'pending',
		device_id: '9',
		factor_data: {
			verification_token: 'private',
			totp_url: 'otpauth://totp/private',
		},
	};
	const { factor_data: _, ...rest } = factor;
	const enroll = { user_id: 1, body: { factor_id: 2, display_name: 'Phone' } };
	const challenge = { user_id: 1, body: { device_id: 9 } };
	mock()
		.mockResolvedValueOnce(Response.json([factor]))
		.mockResolvedValueOnce(Response.json(factor))
		.mockResolvedValueOnce(Response.json([factor]))
		.mockResolvedValueOnce(Response.json(factor));
	expect(await call('mfa.enroll', enroll)).toEqual([rest]);
	expect(await call('mfa.enroll', enroll)).toEqual(rest);
	expect(await call('mfa.sendChallenge', challenge)).toEqual([rest]);
	expect(await call('mfa.sendChallenge', challenge)).toEqual(rest);
});
it('leaves seeds and codes out of every read', async () => {
	const token = { id: 1, identifier: 'OATH1', otp_digits: 6, seed: 'private' };
	const factor = {
		id: 'a1',
		status: 'accepted',
		device_id: '9',
		factor_data: {
			verification_token: 'private',
			totp_url: 'otpauth://totp/private',
		},
	};
	const at = { user_id: 1, registration_id: 'r1' };
	const reads: [string, Json, Value][] = [
		['hardwareTokens.list', {}, [token]],
		['hardwareTokens.get', { token_id: 1 }, token],
		['mfa.getEnrollment', at, [factor]],
		['mfa.getEnrollment', at, factor],
		['mfa.confirmEnrollment', { ...at, body: { otp: '123456' } }, factor],
		['mfa.getChallenge', { user_id: 1, challenge_id: 'c1' }, [factor]],
		['mfa.listDevices', { user_id: 1 }, [factor]],
	];
	for (const [id, args, saved] of reads) {
		mock().mockResolvedValueOnce(Response.json(saved));
		const seen = JSON.stringify(await call(id, args));
		expect([id, seen.includes('private')]).toEqual([id, false]);
		expect(seen).toMatch(/OATH1|"9"/);
	}
});
it('reads the settings of a registration form', async () => {
	const form = {
		id: 55,
		name: 'Partners',
		url: 'partners',
		enabled: true,
		moderated: false,
		default_role_id: 7,
	};
	mock().mockResolvedValueOnce(Response.json([form]));
	const { items } = endpointSchemas['signUpForms.list'].output.parse(
		await call('signUpForms.list', {}),
	);
	// Typed: the fields of a form, not of a person.
	expect([
		items[0]!.name,
		items[0]!.url,
		items[0]!.enabled,
		items[0]!.moderated,
	]).toEqual(['Partners', 'partners', true, false]);
});
it('finds a refusal inside a 200', async () => {
	const roles = { user_id: 1, body: { role_id_array: [1] } };
	mock()
		.mockResolvedValueOnce(
			Response.json({
				status: { error: true, code: 404, type: 'private text' },
			}),
		)
		.mockResolvedValueOnce(
			Response.json({ message: 'User cannot be unlocked' }),
		);
	await expect(call('users.addRoles', roles)).rejects.toMatchObject({
		status: 404,
	});
	await expect(call('users.unlock', { user_id: 1 })).rejects.toThrow(
		'Check the outcome',
	);
});
it('takes no password', async () => {
	const spy = mock();
	for (const field of [
		'password',
		'password_confirmation',
		'password_algorithm',
		'salt',
	])
		await expect(
			call('users.update', { user_id: 1, body: { [field]: 'x' } }),
		).rejects.toThrow('input at body. It has a field that this does not know');
	expect(spy).not.toHaveBeenCalled();
});
