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
const signIn = (token: string) =>
	JSON.stringify({
		host: 'acme.my.workfront.adobe.com',
		client_id: 'client',
		token,
	});
const key = signIn('mock-access');
const reply = (body: Value, init?: ResponseInit) =>
	body === null
		? new Response(null, { status: 204, ...init })
		: Response.json(body, init);

// Files in a form are compared by their names.
const plain = (form: FormData) =>
	Object.fromEntries(
		[...form].map(([name, value]) => [
			name,
			typeof value === 'string' ? value : value.name,
		]),
	);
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
	expect(headers.get('x-api-key')).toBe('client');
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
			? plain(init.body)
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

it('refuses a malformed token before a request and never repeats it', async () => {
	const spy = mock();
	const c = byRisk('read');
	for (const bad of ['bad key', 'bad\nkey', 'clé', '']) {
		const error = await call(c.id, c.args, { key: signIn(bad) }).catch(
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
it('refuses an unknown field without repeating its name', async () => {
	const spy = mock();
	const c = byRisk('read');
	const error = await call(c.id, { ...c.args, AliceSmith: 1 }).catch((e) => e);
	expect(error.message).toContain('Invalid Adobe Workfront ' + c.id);
	expect(error.message).toContain('a field that this does not know');
	expect(error.message).not.toContain('AliceSmith');
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ error: { class: 'com.attask.TooMany', message: 'private' } },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('com.attask.TooMany');
	expect(error.message).not.toContain('private');
	// Our own sentence, for callers that show the body.
	const { message } = error.body as { message: string };
	expect(message).toContain('Rate limit reached');
	expect(error.message).toBe(
		'Adobe Workfront ' + c.id + ' failed with 429. ' + message,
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
	const check = cases.find((c) => c.id === 'users.getMe')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json(
				{ error: { message: 'You are not currently logged in.' } },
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
		expect(message).toContain('Adobe Workfront accepted ' + change.id);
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
	'projects.update',
	'projects.delete',
	'projects.attachTemplate',
	'projects.recalculateTimeline',
	'projects.recalculateFinance',
	'projects.approve',
	'projects.reject',
	'projects.recallApproval',
	'projects.share',
	'projects.unshare',
	'tasks.create',
	'tasks.update',
	'tasks.delete',
	'issues.create',
	'issues.update',
	'issues.delete',
	'tasks.assign',
	'tasks.unassign',
	'tasks.markDone',
	'tasks.markNotDone',
	'tasks.acceptWork',
	'tasks.replyToAssignment',
	'tasks.move',
	'tasks.approve',
	'tasks.reject',
	'tasks.recallApproval',
	'tasks.share',
	'tasks.unshare',
	'issues.assign',
	'issues.unassign',
	'issues.markDone',
	'issues.markNotDone',
	'issues.acceptWork',
	'issues.replyToAssignment',
	'issues.move',
	'issues.approve',
	'issues.reject',
	'issues.recallApproval',
	'issues.share',
	'issues.unshare',
	'issues.convertToTask',
	'issues.convertToProject',
	'assignments.create',
	'assignments.update',
	'assignments.delete',
	'comments.create',
	'comments.update',
	'comments.delete',
	'hours.update',
	'hours.delete',
	'hours.approve',
	'hours.unapprove',
	'timesheets.update',
	'documents.update',
	'documents.delete',
	'documents.addVersion',
	'documents.moveToFolder',
	'documents.checkOut',
	'documents.checkIn',
	'documentFolders.update',
	'documentFolders.delete',
	'portfolios.update',
	'portfolios.delete',
	'programs.update',
	'programs.delete',
	'risks.update',
	'risks.delete',
	'expenses.update',
	'expenses.delete',
	'iterations.update',
	'iterations.delete',
	'iterations.addStories',
	'iterations.addIssues',
	'users.update',
	'teams.update',
	'teams.delete',
	'companies.update',
	'customForms.attach',
	'customForms.detach',
	'accessRequests.grant',
	'accessRequests.ignore',
	'followers.add',
	'followers.remove',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	['projects.create', { body: {} }, 'body.name'],
	['projects.create', { body: { name: 'a', password: 'b' } }, 'body'],
	[
		'projects.update',
		{ project_id: '4c78821c0000d6fa8d5e52f07a1d54d0', body: {} },
		'body',
	],
	[
		'projects.update',
		{
			project_id: '4c78821c0000d6fa8d5e52f07a1d54d0',
			body: { plannedStartDate: '2027-02-30' },
		},
		'body.plannedStartDate',
	],
	[
		'projects.update',
		{
			project_id: '4c78821c0000d6fa8d5e52f07a1d54d0',
			body: { plannedStartDate: 'next week' },
		},
		'body.plannedStartDate',
	],
	[
		'projects.update',
		{
			project_id: '4c78821c0000d6fa8d5e52f07a1d54d0',
			body: { plannedStartDate: '2027-02-28T09:00:00+05:60' },
		},
		'body.plannedStartDate',
	],
	['projects.list', { first: 100 }, 'sort'],
	['projects.list', { limit: 5000 }, 'limit'],
	['projects.list', { fields: ['name,password'] }, 'fields.0'],
	[
		'projects.share',
		{
			project_id: '4c78821c0000d6fa8d5e52f07a1d54d0',
			accessorID: '4c78821c0000d6fa8d5e52f07a1d54d1',
			accessorObjCode: 'USER',
			coreAction: 'OWN',
		},
		'coreAction',
	],
	['tasks.create', { body: { name: 'a' } }, 'body.projectID'],
	['tasks.assign', { task_id: '4c78821c0000d6fa8d5e52f07a1d54d0' }, 'userIDs'],
	[
		'tasks.assign',
		{ task_id: '4c78821c0000d6fa8d5e52f07a1d54d0', userIDs: [] },
		'userIDs',
	],
	[
		'tasks.copyMany',
		{
			taskIDs: [
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
				'4c78821c0000d6fa8d5e52f07a1d54d0',
			],
			projectID: '4c78821c0000d6fa8d5e52f07a1d54d1',
		},
		'taskIDs',
	],
	[
		'assignments.create',
		{ body: { assignedToID: '4c78821c0000d6fa8d5e52f07a1d54d0' } },
		'body.taskID',
	],
	[
		'assignments.create',
		{
			body: {
				taskID: '4c78821c0000d6fa8d5e52f07a1d54d0',
				opTaskID: '4c78821c0000d6fa8d5e52f07a1d54d0',
				assignedToID: '4c78821c0000d6fa8d5e52f07a1d54d0',
			},
		},
		'body.taskID',
	],
	[
		'assignments.create',
		{ body: { taskID: '4c78821c0000d6fa8d5e52f07a1d54d0' } },
		'body.assignedToID',
	],
	[
		'hours.create',
		{ body: { hours: 1, entryDate: '2027-02-01', ownerID: 'this_connection' } },
		'body.taskID',
	],
	[
		'projects.update',
		{ project_id: '4c78821c0000d6fa8d5e52f07a1d54d0', body: { custom: {} } },
		'body.custom',
	],
	[
		'documents.uploadFile',
		{ body: { uploadedFile: 'http://example.org/a.pdf' } },
		'body.uploadedFile',
	],
	[
		'documents.uploadFile',
		{ body: { uploadedFile: { url: 'http://example.org/a.pdf' } } },
		'body.uploadedFile',
	],
	[
		'documents.create',
		{
			body: {
				name: 'a',
				docObjCode: 'PROJ',
				objID: '4c78821c0000d6fa8d5e52f07a1d54d0',
			},
		},
		'body.handle',
	],
	['documents.uploadFile', { body: {} }, 'body.uploadedFile'],
	['documentFolders.create', { body: { name: 'a' } }, 'body.projectID'],
	['hours.summarize', { sum: ['hours'] }, 'group_by'],
	[
		'timesheets.update',
		{ timesheet_id: '4c78821c0000d6fa8d5e52f07a1d54d0', body: { status: 'X' } },
		'body.status',
	],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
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
it('renews a refused write once and gives up on the second refusal', async () => {
	const c = byRisk('destructive');
	const fresh = signIn('fresh');
	const refresh = jest.fn(async () => fresh);
	const spy = mock().mockImplementation(async () =>
		Response.json({}, { status: 401 }),
	);
	await expect(
		call(c.id, c.args, { key, _refreshAuth: refresh }),
	).rejects.toMatchObject({ status: 401 });
	expect(refresh).toHaveBeenCalledTimes(1);
	expect(spy).toHaveBeenCalledTimes(2);
	expect(new Headers(spy.mock.calls[1]![1]?.headers).get('Authorization')).toBe(
		'Bearer fresh',
	);
});
it('keeps a new project in planning and logs hours for a named person', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ data: { ID: 'a1' } }),
	);
	const sent = () => JSON.parse(String(spy.mock.calls.at(-1)![1]?.body));
	await call('projects.create', {
		body: { name: 'Launch', templateID: 't1', custom: { 'DE:Region': 'EMEA' } },
	});
	expect(sent()).toEqual({
		status: 'PLN',
		name: 'Launch',
		templateID: 't1',
		'DE:Region': 'EMEA',
	});
	await expect(
		call('projects.create', { body: { name: 'Launch', status: 'CUR' } }),
	).rejects.toThrow('input at body. It has a field');
	const hour = { hours: 3, entryDate: '2027-02-03', taskID: 'a1' };
	await expect(call('hours.create', { body: hour })).rejects.toThrow(
		'body.ownerID',
	);
	await call('hours.create', { body: { ...hour, ownerID: 'u1' } });
	expect(sent()).toEqual({ ...hour, ownerID: 'u1' });
	await call('hours.create', { body: { ...hour, ownerID: 'this_connection' } });
	expect(sent()).toEqual(hour);
	expect(spy).toHaveBeenCalledTimes(3);
});
it('sends several IDs as repeated fields, as the API document describes them', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ data: { success: true } }),
	);
	const sent = () => [...new URL(String(spy.mock.lastCall![0])).searchParams];
	await call('tasks.assign', {
		task_id: 't1',
		userIDs: ['u1', 'u2'],
		roleIDs: ['r1', 'r2'],
	});
	expect(sent()).toEqual([
		['userIDs', 'u1'],
		['userIDs', 'u2'],
		['roleIDs', 'r1'],
		['roleIDs', 'r2'],
	]);
	await call('customForms.attach', {
		objID: 'p1',
		objCode: 'PROJ',
		categoryIDs: ['c1', 'c2'],
	});
	expect(sent()).toEqual([
		['objID', 'p1'],
		['objCode', 'PROJ'],
		['categoryIDs', 'c1'],
		['categoryIDs', 'c2'],
	]);
	expect(spy.mock.calls.every(([, init]) => init?.body === undefined)).toBe(
		true,
	);
});
it('does not take words for a finished action', async () => {
	const approve = (body: string) => {
		mock().mockResolvedValueOnce(new Response(body));
		return call('projects.approve', { project_id: 'a1' });
	};
	// Adobe describes no reply for actions, so a blank one is fine.
	for (const body of [
		'',
		'{}',
		'{"data":{"success":true}}',
		'{"data":{"ID":"a1"}}',
		'{"data":{"result":"a1"}}',
	])
		await approve(body);
	for (const body of [
		'{"data":"Failed"}',
		'{"data":{"message":"Not saved"}}',
		'{"data":{"success":false}}',
		'{"data":{"success":"no"}}',
	])
		await expect(approve(body)).rejects.toThrow('projects.approve');
});
it('takes an empty list for done when followers are removed, and only then', async () => {
	const change = (id: string, body: object) => {
		mock().mockResolvedValueOnce(Response.json(body));
		return call(id, { userIDs: ['a1'], objID: 'b1', objCode: 'PROJ' });
	};
	expect(await change('followers.remove', { data: [] })).toEqual({ data: [] });
	await expect(change('followers.add', { data: [] })).rejects.toThrow(
		'followers.add',
	);
	for (const data of ['', 'Failed', [''], { success: false }])
		await expect(change('followers.remove', { data })).rejects.toThrow(
			'followers.remove',
		);
	for (const more of [{ error: 'private' }, { message: 'Not removed' }])
		await expect(
			change('followers.remove', { data: [], ...more }),
		).rejects.toThrow('followers.remove');
});
it('leaves share tokens and logins out when all fields come back', async () => {
	const saved = {
		ID: 'a1',
		name: 'Brief',
		publicToken: 'private',
		owner: { ID: 'u1', password: 'private', apiKey: 'private' },
		'DE:Password': 'kept',
	};
	mock().mockResolvedValueOnce(Response.json({ data: saved }));
	expect(
		await call('documents.get', {
			document_id: 'a1',
			fields: ['*', 'owner:*'],
		}),
	).toEqual({
		data: {
			ID: 'a1',
			name: 'Brief',
			owner: { ID: 'u1' },
			'DE:Password': 'kept',
		},
	});
});
it('says that a name leads to no Workfront', async () => {
	const lost = Object.assign(new TypeError('fetch failed'), {
		cause: Object.assign(new Error('private'), { code: 'ENOTFOUND' }),
	});
	mock().mockRejectedValueOnce(lost);
	const error = await call('users.getMe', {}).catch((e) => e);
	expect(error).toMatchObject({ status: 400 });
	expect(error.body.message).toContain(
		'Paste the whole address you see in the browser',
	);
	expect(error.message).not.toContain('private');
	mock().mockRejectedValueOnce(new TypeError('fetch failed'));
	await expect(call('users.getMe', {})).rejects.toThrow('connection failed');
});
it('reads custom fields with the name of a login', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ data: [] }),
	);
	await call('tasks.list', {
		fields: ['DE:username', 'owner:DE:Password'],
		filters: { 'OR:1:DE:Username': 'x' },
	});
	expect(spy).toHaveBeenCalledTimes(1);
	await expect(
		call('tasks.list', { fields: ['owner:password:DE:x'] }),
	).rejects.toThrow('input at fields.0');
	await expect(
		call('documents.list', { fields: ['publicToken'] }),
	).rejects.toThrow('input at fields.0');
});
it('looks for records with filters, more fields, a sort and a page', async () => {
	const spy = mock().mockResolvedValueOnce(Response.json({ data: [] }));
	const filters = {
		status: 'CUR',
		'owner:name': 'Sam & Kim',
		'DE:Region': 'EMEA',
		entryDate: '$$TODAY-7d',
		entryDate_Mod: 'between',
		entryDate_Range: '$$TODAY',
	};
	expect(
		await call('projects.list', {
			filters,
			fields: ['name', 'owner:name', 'tasks:*', 'DE:Launch date'],
			sort: [{ field: 'entryDate', direction: 'desc' }, { field: 'ID' }],
			limit: 50,
			first: 100,
		}),
	).toEqual({ data: [] });
	const url = new URL(String(spy.mock.calls[0]![0]));
	expect(url.pathname).toBe('/attask/api/v22.0/project/search');
	expect(JSON.parse(url.searchParams.get('filters')!)).toEqual(filters);
	expect(Object.fromEntries(url.searchParams)).toMatchObject({
		fields: 'name,owner:name,tasks:*,DE:Launch date',
		entryDate_Sort: 'desc',
		ID_Sort: 'asc',
		$$LIMIT: '50',
		$$FIRST: '100',
	});
});
it('never reads a login', async () => {
	const spy = mock();
	for (const field of [
		'password',
		'owner:password',
		'owner:password:*',
		'apiKey',
		'user:apikey',
		'username',
		'sessionID',
	])
		await expect(call('users.list', { fields: [field] })).rejects.toThrow(
			'input at fields.0',
		);
	for (const name of [
		'apiKey',
		'method',
		'updates',
		'password',
		'owner:password',
		'OR:1:apiKey',
		'password_Mod',
		'owner:username_Range',
	])
		await expect(
			call('users.list', { filters: { [name]: 'x' } }),
		).rejects.toThrow('input at filters');
	expect(spy).not.toHaveBeenCalled();
});
it('checks a long name of a field quickly', async () => {
	const spy = mock();
	const started = Date.now();
	for (const field of [
		'a:' + 'DE:'.repeat(60) + ',',
		'a' + ':DE:0'.repeat(20000) + ',',
	])
		await expect(call('users.list', { fields: [field] })).rejects.toThrow(
			'input at fields.0',
		);
	expect(Date.now() - started).toBeLessThan(1000);
	expect(spy).not.toHaveBeenCalled();
});
it('sends the same file again after a refused token, and needs a handle back', async () => {
	const args = {
		body: {
			uploadedFile: {
				base64: 'aGVsbG8=',
				filename: 'brief.txt',
				contentType: 'text/plain',
			},
		},
	};
	const spy = mock()
		.mockResolvedValueOnce(Response.json({}, { status: 401 }))
		.mockResolvedValueOnce(Response.json({ data: { handle: 'h1' } }));
	const ctx = { key, _refreshAuth: async () => signIn('fresh') };
	expect(await call('documents.uploadFile', args, ctx)).toEqual({
		data: { handle: 'h1' },
	});
	const [first, second] = spy.mock.calls.map(
		([, init]) => init!.body as FormData,
	);
	// The same form, so the file was read once.
	expect(second).toBe(first);
	expect(await (second!.get('uploadedFile') as File).text()).toBe('hello');
	spy.mockResolvedValueOnce(Response.json({ data: { handle: '' } }));
	await expect(call('documents.uploadFile', args)).rejects.toThrow(
		'documents.uploadFile',
	);
});
it('puts the ID and the custom fields into the body', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json({ data: { ID: 'a1' } }),
	);
	await call('tasks.update', {
		task_id: 'a1',
		body: {
			percentComplete: 50,
			custom: { 'DE:Region': 'EMEA', 'DE:Tags': ['a', 'b'] },
		},
	});
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toMatch(/\/attask\/api\/v22\.0\/task$/);
	expect(JSON.parse(String(init?.body))).toEqual({
		ID: 'a1',
		percentComplete: 50,
		'DE:Region': 'EMEA',
		'DE:Tags': ['a', 'b'],
	});
	await expect(
		call('tasks.update', { task_id: 'a1', body: { custom: { ID: 'b2' } } }),
	).rejects.toThrow('body.custom');
});
it('adds up in groups', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json({ data: { A: { sum_hours: 1 } } }),
	);
	await call('hours.summarize', {
		group_by: ['project:name', 'owner:name'],
		sum: ['hours'],
		rollup: true,
	});
	expect(
		Object.fromEntries(new URL(String(spy.mock.calls[0]![0])).searchParams),
	).toEqual({
		'project:name_1_GroupBy': 'true',
		'owner:name_2_GroupBy': 'true',
		hours_AggFunc: 'sum',
		$$ROLLUP: 'true',
	});
});
it('takes success false for a refusal', async () => {
	mock().mockResolvedValueOnce(Response.json({ data: { success: false } }));
	await expect(call('tasks.delete', { task_id: 'a1' })).rejects.toThrow(
		'failed with 400',
	);
	mock().mockResolvedValueOnce(
		Response.json(
			{
				error: {
					class: 'com.attask.common.AuthorizationException',
					message: 'private',
				},
			},
			{ status: 403 },
		),
	);
	const error = await call('tasks.delete', { task_id: 'a1' }).catch((e) => e);
	expect(error.message).toContain('(com.attask.common.AuthorizationException)');
	expect(error.message).not.toContain('private');
});
