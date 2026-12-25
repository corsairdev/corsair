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
	/** What the operation looks up before its change. */
	before?: { method: string; url: string; response: Value }[];
};
const load = (file: string) =>
	JSON.parse(readFileSync(__dirname + '/' + file, 'utf8'));
const cases: Case[] = load('wire.json');
const examples: { requests: [string, Json][]; replies: [string, Value][] } =
	load('examples.json');
const key = 'mock-access';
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
		byId[c.id]!.stream
			? new Response(
					[c.response, c.response].map((r) => JSON.stringify(r)).join('\n'),
				)
			: reply(c.response, c.status ? { status: c.status } : undefined),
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
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(headers.get('Accept')).toBe(
		byId[c.id]!.binary ? '*/*' : 'application/json',
	);
	expect(headers.get('Content-Type')).toBe(
		c.method === 'GET' || byId[c.id]!.form ? null : 'application/json',
	);
	for (const [name, value] of Object.entries(c.headers ?? {}))
		expect(headers.get(name)).toBe(value);
	const sent =
		init?.body instanceof FormData
			? Object.fromEntries(init.body)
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

it('refuses a malformed token before a request and never repeats it', async () => {
	const spy = mock();
	const c = byRisk('read');
	for (const bad of ['bad key', 'bad\nkey', 'clé', '']) {
		const error = await call(c.id, c.args, { key: bad }).catch((e) => e);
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
describe('answers that come as a stream', () => {
	const read = async (text: string, status = 200) => {
		mock().mockResolvedValueOnce(new Response(text, { status }));
		return call('inspections.getAnswers', { id: 'a1' });
	};
	const one = { result: { question_id: 'q1', note: '} "{ \\' } };
	it('reads each one, with or without something between them', async () => {
		const text = JSON.stringify(one);
		for (const gap of ['', '\n', ' ', ',\n'])
			expect(await read(text + gap + text)).toEqual({ answers: [one, one] });
		expect(await read('')).toEqual({ answers: [] });
	});
	it('fails when it breaks off or ends in an error, instead of giving half of it', async () => {
		const text = JSON.stringify(one);
		for (const bad of [
			text + '{"result":',
			text + '"',
			'"lost"',
			text + '"lost"',
			'<html>',
			'[' + text + ']',
		])
			await expect(read(bad)).rejects.toThrow('unreadable reply');
		await expect(
			read(text + '{"error":{"code":13,"message":"private"}}'),
		).rejects.toThrow('failed with 400');
	});
});
describe('groups.removeUser', () => {
	const org = 'role_1deba7cb63544377a1b2c3d4e5f60718';
	const group = 'role_53465cd989334518b1c2d3e4f5a60718';
	const run = async (group_id: string, groups: Value, users: Value) => {
		const spy = mock()
			.mockReset()
			.mockResolvedValueOnce(reply(groups))
			.mockResolvedValueOnce(reply(users))
			.mockResolvedValueOnce(Response.json({ ok: true }));
		const outcome = await call('groups.removeUser', {
			group_id,
			user_id: 'user_1',
		}).catch(String);
		const sent = spy.mock.calls.filter(([, init]) => init?.method === 'DELETE');
		return {
			outcome,
			sent: sent.map(([url]) => new URL(String(url)).pathname),
		};
	};
	const groups = { groups: [{ id: group, name: 'Night shift' }] };
	const users = { data: [{ id: 'user_1', organisation_id: org }] };
	it('takes a group, also by its UUID', async () => {
		const removed = ['/groups/' + group + '/users/user_1'];
		expect((await run(group, groups, users)).sent).toEqual(removed);
		expect(
			(await run('53465cd9-8933-4518-b1c2-d3e4f5a60718', groups, users)).sent,
		).toEqual(removed);
	});
	it('never sends the ID of the organization, even when Mitti lists it as a group', async () => {
		const both = { groups: [{ id: org, name: 'Acme' }, ...groups.groups] };
		for (const listed of [groups, both])
			expect(await run(org, listed, users)).toEqual({
				outcome: expect.stringContaining(
					'input at group_id. Take the ID of a group',
				),
				sent: [],
			});
	});
	it('stops when a look-up shows nothing', async () => {
		for (const [first, second] of [
			[{}, users],
			[{ groups: [] }, users],
			[null, users],
			[groups, {}],
			[groups, { data: [] }],
			[groups, { data: [{ id: 'user_1' }] }],
		] as [Value, Value][])
			expect(await run(group, first, second)).toEqual({
				outcome: expect.stringContaining('could not be checked'),
				sent: [],
			});
	});
});
describe('inspections.setAnswers', () => {
	const args = (responses: Json) => ({
		audit_id: 'audit_1',
		body: {
			archived: false,
			items: [{ item_id: 'i1', type: 'text', responses }],
		},
	});
	const saved = {
		audit_id: 'audit_1',
		items: [
			{
				item_id: 'i1',
				type: 'text',
				responses: { text: 'Old', notes: 'By the door' },
			},
		],
	};
	const sent = async (responses: Json, before: Value = saved) => {
		const spy = mock()
			.mockReset()
			.mockResolvedValueOnce(reply(before))
			.mockResolvedValueOnce(Response.json({ audit_id: 'audit_1' }));
		await call('inspections.setAnswers', args(responses));
		return JSON.parse(String(spy.mock.calls.at(-1)![1]?.body)).items[0]
			.responses;
	};
	it('keeps the saved note beside a new answer', async () => {
		expect(await sent({ text: 'New' })).toEqual({
			text: 'New',
			note: 'By the door',
		});
		expect(await sent({ text: 'New', note: 'Moved' })).toEqual({
			text: 'New',
			note: 'Moved',
		});
		expect(await sent({ text: 'New', note: '' })).toEqual({
			text: 'New',
			note: '',
		});
		expect(await sent({ text: 'New' }, { audit_id: 'audit_1' })).toEqual({
			text: 'New',
		});
	});
	it('changes nothing when the inspection cannot be read', async () => {
		const odd: Value[] = [{}, { items: [] }, null];
		for (const before of odd) {
			const spy = mock().mockReset().mockResolvedValueOnce(reply(before));
			await expect(
				call('inspections.setAnswers', args({ text: 'New' })),
			).rejects.toThrow('could not be checked');
			expect(spy).toHaveBeenCalledTimes(1);
		}
	});
	it('stops when the question is of another type', async () => {
		const other = {
			...saved,
			items: [{ item_id: 'i1', type: 'slider', responses: { value: '3' } }],
		};
		const spy = mock().mockReset().mockResolvedValueOnce(reply(other));
		await expect(
			call('inspections.setAnswers', args({ text: 'New' })),
		).rejects.toThrow('A type differs');
		expect(spy).toHaveBeenCalledTimes(1);
	});
	it('sends an answer of each type', async () => {
		const kinds: [string, Json][] = [
			['textsingle', { text: 'Store 12' }],
			['address', { location_text: '145 Corben St' }],
			['datetime', { datetime: '2027-01-04T12:00:00Z' }],
			['question', { selected: [{ id: 'o1' }] }],
			['question', { text: 'Other' }],
			['list', { selected: [{ id: 'o1' }, { id: 'o2' }] }],
			['slider', { value: 7 }],
			['slider', { value: '7.5' }],
			['switch', { value: '1' }],
			['checkbox', { value: 1 }],
		];
		for (const [type, responses] of kinds) {
			const items = [{ item_id: 'i1', type, responses }];
			const spy = mock()
				.mockReset()
				.mockResolvedValueOnce(reply({ audit_id: 'audit_1', items }))
				.mockResolvedValueOnce(Response.json({ audit_id: 'audit_1' }));
			await call('inspections.setAnswers', {
				audit_id: 'audit_1',
				body: { archived: false, items },
			});
			expect(JSON.parse(String(spy.mock.calls.at(-1)![1]?.body)).items).toEqual(
				items,
			);
		}
	});
});
describe('users.save', () => {
	const args = (user: Json, validate_only = false) => ({
		body: {
			users: [{ user: { username: 'Sam@example.org', ...user } }],
			validate_only,
			email_settings: { send_email: true },
		},
	});
	const found = (action: string | null = null) => ({
		users: [{ operation: { action }, user: { username: 'sam@example.org' } }],
	});
	const run = async (input: Json, first: Value) => {
		const spy = mock()
			.mockReset()
			.mockResolvedValueOnce(Response.json(first))
			.mockResolvedValueOnce(Response.json(found('ACTION_UPDATE')));
		const outcome = await call('users.save', input).catch(String);
		return {
			outcome,
			bodies: spy.mock.calls.map(([, init]) => JSON.parse(String(init?.body))),
		};
	};
	it('asks for the seat of a new user before it saves', async () => {
		for (const first of [found('ACTION_CREATE'), found(), { users: [] }]) {
			const { outcome, bodies } = await run(args({}), first);
			expect(outcome).toContain('Give a seat_type to every user who is new');
			expect(bodies.at(-1)).toMatchObject({
				validate_only: true,
				email_settings: { send_email: false },
			});
		}
	});
	it('changes someone who exists without one', async () => {
		const { bodies } = await run(
			args({ first_name: 'Sam' }),
			found('ACTION_NO_CHANGE'),
		);
		expect(bodies.map((body) => body.validate_only)).toEqual([true, false]);
	});
	it('knows someone who exists under another username', async () => {
		const renamed = {
			users: [
				{ operation: { action: 'ACTION_UPDATE' }, user: { username: 'sam' } },
			],
		};
		const { bodies } = await run(args({}), renamed);
		expect(bodies.map((body) => body.validate_only)).toEqual([true, false]);
	});
	it('needs no look when every seat is named', async () => {
		const { bodies } = await run(
			args({ seat_type: 'SUBSCRIPTION_SEAT_TYPE_LITE' }),
			found('ACTION_CREATE'),
		);
		expect(bodies.map((body) => body.validate_only)).toEqual([false]);
	});
});
describe('removing a due date', () => {
	it.each(['actions.setDueDate', 'issues.setDueDate'])(
		'sends null for %s',
		async (id) => {
			const spy = mock().mockReset().mockResolvedValueOnce(Response.json({}));
			await call(id, { task_id: 't1', body: { due_at: null } });
			expect(JSON.parse(String(spy.mock.calls[0]![1]?.body))).toEqual({
				due_at: null,
			});
		},
	);
});
it('keeps the access of another organization', async () => {
	const permissions = [
		{
			actor: {
				organisation: { organisation_id: 'org_external' },
				cross_org: true,
				organisation_id: 'org_external',
			},
			access_level: 'ACCESS_LEVEL_VIEW',
		},
	];
	const body = { owner_id: 'user_1', permissions };
	const spy = mock().mockReset().mockResolvedValueOnce(reply(body));
	await call('inspections.setAccess', { inspection_id: 'a1', body });
	expect(JSON.parse(String(spy.mock.calls[0]![1]?.body))).toEqual(body);
});
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid Mitti (SafetyCulture)',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ message: 'private', code: 'rate_limited' },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('rate_limited');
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
	const check = cases.find((c) => c.id === 'templates.search')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(Response.json({}, { status: 401 }));
	for (let i = 0; i < 2; i++)
		await expect(call(check.id, check.args)).rejects.toThrow(
			'Invalid or empty',
		);
	expect(await refusal(check)).toMatchObject({ status: 401 });
});
it('never reports a finished change as failed', async () => {
	const change = cases.find(
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty && !c.before,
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
		expect(message).toContain('Mitti (SafetyCulture) accepted ' + change.id);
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
			'{"status":"error","message":"private"}',
		];
		if (empty) words.push('false', '0', '"Failed"', '["x"]');
		else if (!mayBeEmpty) words.push('{}');
		for (const body of words) {
			answer(c, new Response(body));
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
		answer(c, Response.json({ ...record, state: 'failed' }));
		await expect(call(c.id, c.args)).resolves.toBeTruthy();
	}
});
it('waits longer where the vendor asks for it', async () => {
	const timer = jest.spyOn(AbortSignal, 'timeout');
	const slow = cases.filter((x) => byId[x.id]!.timeout);
	expect(slow.length).toBeGreaterThan(0);
	for (const c of [...slow, byRisk('read')]) {
		answer(c, reply(c.response));
		await call(c.id, c.args);
		expect(timer).toHaveBeenLastCalledWith(byId[c.id]!.timeout ?? 60_000);
	}
});
// Each of these publishes, shares, or replaces or removes something saved.
it.each([
	'issues.create',
	'inspections.setAccess',
	'inspections.share',
	'inspections.revealReportLink',
	'inspections.setAnswers',
	'actions.createAndNotify',
	'actions.setAssignees',
	'actions.createLink',
	'actions.deleteMany',
	'issues.createReportLink',
	'schedules.create',
	'schedules.setRecurrence',
	'users.save',
	'permissionSets.assign',
	'groups.addUser',
	'sites.move',
	'sites.delete',
	'training.setAssignments',
	'responseSets.deleteResponse',
	'webhookEndpoints.create',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'inspections.setAnswers',
		{
			audit_id: 'a1',
			body: {
				archived: false,
				items: [
					{ item_id: 'i1', type: 'text', responses: { note: 'checked' } },
				],
			},
		},
		'body.items.0.responses.text',
	],
	[
		'inspections.setAnswers',
		{
			audit_id: 'a1',
			body: {
				archived: false,
				items: [{ item_id: 'i1', type: 'text', responses: {} }],
			},
		},
		'body.items.0.responses.text',
	],
	[
		'inspections.setAnswers',
		{
			audit_id: 'a1',
			body: {
				archived: false,
				items: [
					{
						item_id: 'i1',
						type: 'text',
						responses: { value: 7, note: 'checked' },
					},
				],
			},
		},
		'body.items.0.responses.text',
	],
	[
		'inspections.setAnswers',
		{
			audit_id: 'a1',
			body: {
				archived: false,
				items: [
					{ item_id: 'i1', type: 'text', responses: { text: 'a', value: 7 } },
				],
			},
		},
		'body.items.0.responses',
	],
	[
		'inspections.setAnswers',
		{
			audit_id: 'a1',
			body: {
				archived: false,
				items: [{ item_id: 'i1', type: 'slider', responses: { text: 'a' } }],
			},
		},
		'body.items.0.responses.value',
	],
	[
		'inspections.setAnswers',
		{
			audit_id: 'a1',
			body: {
				archived: false,
				items: [
					{ item_id: 'i1', type: 'slider', responses: { value: 'high' } },
				],
			},
		},
		'body.items.0.responses.value',
	],
	[
		'inspections.setAnswers',
		{
			audit_id: 'a1',
			body: {
				archived: false,
				items: [{ item_id: 'i1', type: 'switch', responses: { text: 'on' } }],
			},
		},
		'body.items.0.responses.value',
	],
	[
		'inspections.setAnswers',
		{
			audit_id: 'a1',
			body: {
				archived: false,
				items: [
					{
						item_id: 'i1',
						type: 'textsingle',
						responses: { datetime: '2027-01-04T12:00:00Z' },
					},
				],
			},
		},
		'body.items.0.responses.text',
	],
	[
		'inspections.setAnswers',
		{
			audit_id: 'a1',
			body: {
				archived: false,
				items: [
					{ item_id: 'i1', type: 'datetime', responses: { text: '2027' } },
				],
			},
		},
		'body.items.0.responses.datetime',
	],
	[
		'inspections.setAnswers',
		{
			audit_id: 'a1',
			body: {
				archived: false,
				items: [
					{
						item_id: 'i1',
						type: 'datetime',
						responses: { datetime: '2027-01-04T12:00:00+02:00' },
					},
				],
			},
		},
		'body.items.0.responses.datetime',
	],
	[
		'inspections.setAnswers',
		{
			audit_id: 'a1',
			body: {
				archived: false,
				items: [
					{ item_id: 'i1', type: 'address', responses: { text: 'Main St' } },
				],
			},
		},
		'body.items.0.responses.location_text',
	],
	[
		'inspections.setAnswers',
		{
			audit_id: 'a1',
			body: {
				archived: false,
				items: [{ item_id: 'i1', type: 'question', responses: { value: 1 } }],
			},
		},
		'body.items.0.responses',
	],
	[
		'inspections.setAnswers',
		{
			audit_id: 'a1',
			body: {
				archived: false,
				items: [
					{ item_id: 'i1', type: 'list', responses: { note: 'checked' } },
				],
			},
		},
		'body.items.0.responses',
	],
	[
		'inspections.setAnswers',
		{
			audit_id: 'a1',
			body: {
				archived: false,
				items: [
					{
						item_id: 'i1',
						type: 'question',
						responses: { selected: [{ id: 'o1' }], text: 'a' },
					},
				],
			},
		},
		'body.items.0.responses',
	],
	[
		'inspections.setAnswers',
		{
			audit_id: 'a1',
			body: {
				archived: false,
				items: [
					{
						item_id: 'i1',
						type: 'question',
						responses: { selected: [{ id: 'o1' }, { id: 'o1' }] },
					},
				],
			},
		},
		'body.items.0.responses.selected',
	],
	[
		'inspections.setAnswers',
		{
			audit_id: 'a1',
			body: {
				archived: false,
				items: [
					{ item_id: 'i1', type: 'question', responses: { selected: [] } },
				],
			},
		},
		'body.items.0.responses.selected',
	],
	[
		'inspections.setAccess',
		{
			inspection_id: 'a1',
			body: {
				owner_id: 'u1',
				permissions: [
					{
						actor: { organisation: { organisation_id: 'role_1' } },
						access_level: 'ACCESS_LEVEL_VIEW',
					},
				],
			},
		},
		'body.permissions.0.actor.organisation',
	],
	[
		'inspections.setAccess',
		{
			inspection_id: 'a1',
			body: {
				owner_id: 'u1',
				permissions: [
					{
						actor: { user: { user_id: 'u1' }, everyone: {} },
						access_level: 'ACCESS_LEVEL_VIEW',
					},
				],
			},
		},
		'body.permissions.0.actor',
	],
	[
		'inspections.setAccess',
		{
			inspection_id: 'a1',
			body: {
				owner_id: 'u1',
				permissions: [{ actor: {}, access_level: 'ACCESS_LEVEL_VIEW' }],
			},
		},
		'body.permissions.0.actor',
	],
	[
		'users.save',
		{
			body: {
				users: [
					{ user: { username: 'a@example.org' } },
					{ user: { username: 'a@example.org' } },
					{ user: { username: 'a@example.org' } },
					{ user: { username: 'a@example.org' } },
					{ user: { username: 'a@example.org' } },
					{ user: { username: 'a@example.org' } },
					{ user: { username: 'a@example.org' } },
					{ user: { username: 'a@example.org' } },
					{ user: { username: 'a@example.org' } },
					{ user: { username: 'a@example.org' } },
					{ user: { username: 'a@example.org' } },
				],
				validate_only: true,
				email_settings: { send_email: false },
			},
		},
		'body.users',
	],
	['users.list', { body: {} }, 'body.list_all'],
	[
		'actions.create',
		{ body: { title: 'a', suppress_create_notifications: false } },
		'body.suppress_create_notifications',
	],
	[
		'actions.create',
		{ body: { title: 'a' } },
		'body.suppress_create_notifications',
	],
	[
		'actions.create',
		{
			body: {
				title: 'a',
				suppress_create_notifications: true,
				due_at: '2027-02-30T00:00:00Z',
			},
		},
		'body.due_at',
	],
	['actions.setAssignees', { task_id: 't1', body: {} }, 'body.assignees'],
	['actions.setDueDate', { task_id: 't1', body: {} }, 'body.due_at'],
	[
		'actions.setDueDate',
		{ task_id: 't1', body: { due_at: '' } },
		'body.due_at',
	],
	['issues.setDueDate', { task_id: 't1', body: {} }, 'body.due_at'],
	[
		'actions.setSite',
		{ task_id: 't1', body: { site_id: {} } },
		'body.site_id.value',
	],
	['actions.deleteMany', { body: { ids: [] } }, 'body.ids'],
	['issues.deleteMany', { body: { ids: [] } }, 'body.ids'],
	[
		'issues.setStatus',
		{ task_id: 't1', body: { status_id: 'open' } },
		'body.status_id',
	],
	[
		'issues.addAssignee',
		{
			task_id: 't1',
			body: {
				collaborators: [
					{
						collaborator_id: 'u1',
						collaborator_type: 'USER',
						assigned_role: 'ASSIGNEE',
					},
					{
						collaborator_id: 'u1',
						collaborator_type: 'USER',
						assigned_role: 'ASSIGNEE',
					},
				],
			},
		},
		'body.collaborators',
	],
	[
		'inspections.setAnswers',
		{
			audit_id: 'a1',
			body: {
				items: [{ item_id: 'i1', type: 'text', responses: { text: 'a' } }],
			},
		},
		'body.archived',
	],
	[
		'inspections.setAnswers',
		{ audit_id: 'a1', body: { archived: false } },
		'body.items',
	],
	[
		'inspections.setAccess',
		{ inspection_id: 'a1', body: { permissions: [] } },
		'body.owner_id',
	],
	[
		'inspections.share',
		{ audit_id: 'a1', body: { shares: [] } },
		'body.shares',
	],
	['assets.move', { id: 'a1', body: {} }, 'body.new_parent_id'],
	['sites.delete', { folder_ids: [] }, 'folder_ids'],
	['sites.move', { body: { ids: ['s1'] } }, 'body.parent_id'],
	['sites.removeUsers', { id: 's1' }, 'user_ids'],
	[
		'users.save',
		{
			body: {
				users: [{ user: { username: 'a***@example.org' } }],
				validate_only: true,
				email_settings: { send_email: false },
			},
		},
		'body.users.0.user.username',
	],
	[
		'users.save',
		{
			body: {
				users: [{ user: { username: 'a@example.org', password: 'x' } }],
				validate_only: true,
				email_settings: { send_email: false },
			},
		},
		'body.users.0.user',
	],
	[
		'users.save',
		{
			body: {
				users: [{ user: { username: 'a@example.org' } }],
				validate_only: true,
			},
		},
		'body.email_settings',
	],
	[
		'schedules.setRecurrence',
		{
			schedule_id: 's1',
			body: {
				recurrence: { dtstart_rrule: 'RRULE:FREQ=DAILY', duration: 'PT8H' },
				effective_from: 'UPDATE_EFFECTIVE_FROM_NEXT_OCCURRENCE',
			},
		},
		'body.recurrence.dtstart_rrule',
	],
	[
		'schedules.pause',
		{ id: 's1', body: { sites: { site_ids: ['x'] } } },
		'body',
	],
	[
		'training.setAssignments',
		{ courseId: 'c1', body: { clearAllUsers: true } },
		'body.assignments',
	],
	[
		'webhookEndpoints.create',
		{ body: { url: 'https://example.org', trigger_events: [] } },
		'body.trigger_events',
	],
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
	for (const body of ['false', '0', '"Failed"']) {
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
