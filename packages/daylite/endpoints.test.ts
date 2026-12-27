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
	/** The least that a finished change answers. */
	plain?: Json;
	status?: number;
	headers?: Record<string, string>;
	body?: Value;
	/** What the operation looks up before its change. */
	before?: { method: string; url: string; response: Value }[];
	/** What it reads again after its change. */
	after?: { method: string; url: string; response: Value }[];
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
	// A refused change reads nothing afterwards. Its answers would stay in the queue.
	const spy = mock().mockReset();
	for (const look of c.before ?? [])
		spy.mockResolvedValueOnce(reply(look.response));
	spy.mockResolvedValueOnce(response);
	for (const look of c.after ?? [])
		spy.mockResolvedValueOnce(reply(look.response));
	return spy;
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
	const calls = spy.mock.calls.map(([url, init]) => [
		init?.method,
		String(url),
	]);
	const own = c.before?.length ?? 0;
	expect(calls.slice(0, own)).toEqual(
		(c.before ?? []).map((look) => [look.method, look.url]),
	);
	expect(calls.slice(own + 1)).toEqual(
		(c.after ?? []).map((look) => [look.method, look.url]),
	);
	const [url, init] = spy.mock.calls[own]!;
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
		// These have a file of their own.
		...([
			['emails.getBody', { id: 4005 }, '/emails/{id}/body'],
			[
				'emails.setBody',
				{ id: 4005, html: '<p>Hi Bob, here is the proposal.</p>' },
				'/emails/{id}/body',
			],
			['images.get', { type: 'contacts', id: 1000 }, '/{type}/{id}/image'],
			[
				'images.set',
				{ type: 'contacts', id: 1000, file: 'https://example.org/photo.jpg' },
				'/{type}/{id}/image',
			],
			['files.download', { id: 5000 }, '/files/{id}/content'],
		] as [string, Json, string][]),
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
it('takes the address of a record in place of its number', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ self: '/v1/contacts/1000' }),
	);
	for (const id of [1000, '1000', '/v1/contacts/1000'])
		await call('contacts.get', { id });
	expect(new Set(spy.mock.calls.map(([url]) => String(url)))).toEqual(
		new Set(['https://api.marketcircle.net/v1/contacts/1000']),
	);
	await expect(
		call('contacts.get', { id: '/v1/companies/1000' }),
	).rejects.toThrow('input at id');
});
it('reads an answer without results as nothing found', async () => {
	// Daylite leaves empty lists out of every answer.
	mock().mockResolvedValueOnce(Response.json({}));
	expect(
		await call('contacts.search', { body: { last_name: { equal: 'Nobody' } } }),
	).toEqual({ results: [] });
	mock().mockResolvedValueOnce(Response.json({ message: 'private' }));
	await expect(call('contacts.search', { body: {} })).rejects.toThrow(
		'Invalid or empty',
	);
});
it('counts only with a filter that the search of the type takes', async () => {
	const spy = mock();
	for (const [type, body, place] of [
		[
			'tasks',
			{
				due: {
					less_than: '2026-04-01T00:00:00Z',
					greater_than: '2026-03-01T00:00:00Z',
				},
			},
			'body.*. due: Use one operator for each field',
		],
		[
			'tasks',
			[{ status: { equal: 'open' } }, { due: { after: 'x' } }],
			'body.1.*. due: Use the fields and the operators',
		],
		[
			'contacts',
			{ due: { less_than: '2026-04-01T00:00:00Z' } },
			'body. Use the fields and the operators',
		],
	] as [string, Value, string][])
		await expect(call('records.count', { type, body })).rejects.toThrow(
			'input at ' + place,
		);
	expect(spy).not.toHaveBeenCalled();
	// Every filter that a search takes counts too.
	for (const c of cases.filter(
		(x) => x.id.endsWith('.search') && x.args.body,
	)) {
		const type = c.url.split('/v1/')[1]!.split('/')[0]!;
		mock().mockResolvedValueOnce(Response.json({ count: 2 }));
		expect([
			type,
			await call('records.count', { type, body: c.args.body! }),
		]).toEqual([type, { count: 2 }]);
	}
});
it('goes on where next says', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json({ results: [{ self: '/v1/contacts/2001' }] }),
	);
	await call('contacts.search', {
		body: [],
		start: 2001,
		limit: 250,
		full_records: true,
	});
	expect(new URL(String(spy.mock.calls.at(-1)![0])).search).toBe(
		'?full-records=true&limit=250&start=2001',
	);
});
it('names what Daylite refused in a record or a filter', async () => {
	const c = cases.find((x) => x.id === 'groups.create')!;
	mock().mockResolvedValueOnce(
		Response.json(
			{ name: [{ error: 'blank' }], start: [{ error: 'invalid' }] },
			{ status: 400 },
		),
	);
	expect((await refusal(c)).message).toContain(
		'Fields: name (blank), start (invalid).',
	);
	mock().mockResolvedValueOnce(
		Response.json(
			{
				error: 'unsupported_operator',
				attribute: 'first_name',
				operator: 'less_than',
				operand: 'private',
			},
			{ status: 400 },
		),
	);
	const { message } = await refusal(
		cases.find((x) => x.id === 'contacts.search')!,
	);
	expect(message).toContain('(unsupported_operator). Fields: first_name.');
	expect(message).not.toContain('private');
});
it('takes a record out of the trash and never puts one in with an update', async () => {
	const c = cases.find((x) => x.id === 'trash.restore')!;
	const spy = answer(c, reply(null));
	await call(c.id, { type: 'tasks', id: '/v1/tasks/9' });
	const [url, init] = spy.mock.calls.at(-1)!;
	expect(String(url)).toBe('https://api.marketcircle.net/v1/tasks/9');
	expect(JSON.parse(String(init?.body))).toEqual({ trashed: false });
});
it('takes an update without an answer for done', async () => {
	for (const id of ['contacts.update', 'records.setOwner', 'trash.restore']) {
		const c = cases.find((x) => x.id === id)!;
		answer(c, reply(null));
		expect(await call(id, c.args)).toBeNull();
	}
});
it('reads the page Daylite shows for a wrong token as a failed sign-in', async () => {
	mock().mockResolvedValueOnce(
		new Response(
			'<html><head><title>401 Authorization Required</title></head></html>',
			{ status: 401 },
		),
	);
	expect(
		await refusal(cases.find((c) => c.id === 'account.get')!),
	).toMatchObject({ status: 401 });
});
it('never clears every extra field by accident', async () => {
	const spy = mock();
	const nothing: Value[] = [
		{},
		null,
		{ 'com.marketcircle.daylite/extra1': {} },
	];
	for (const type of [
		'contacts',
		'companies',
		'groups',
		'opportunities',
		'projects',
	])
		for (const extra_fields of nothing)
			await expect(
				call(type + '.update', { id: 5, body: { extra_fields } }),
			).rejects.toThrow('input at body.extra_fields');
	await expect(
		call('groups.update', { id: 5, body: { extra_fields: {} } }),
	).rejects.toThrow('Daylite clears every extra field when it gets none');
	expect(spy).not.toHaveBeenCalled();
	// No text may ask for what is refused here.
	const told = JSON.stringify(
		cases
			.filter((c) => /\.(create|update)$/.test(c.id))
			.map((c) =>
				endpointSchemas[
					c.id as keyof typeof endpointSchemas
				].input.toJSONSchema({ io: 'input', unrepresentable: 'any' }),
			),
	);
	expect(told).toContain('Never send {} or null');
	expect(told).not.toMatch(/to clear all of them/);
});
it('wants the address of a new record before it calls it made', async () => {
	const creates = cases.filter((c) => c.id.endsWith('.create'));
	expect(creates.length).toBeGreaterThan(10);
	for (const c of creates)
		for (const location of ['', 'saved', null]) {
			answer(c, Response.json({ location }));
			expect((await refusal(c)).message).toContain(
				'Check the outcome before retrying',
			);
		}
});
it('links only to the type of record that a field is for', async () => {
	const spy = mock();
	for (const [id, args, place] of [
		[
			'tasks.create',
			{ body: { title: 'a', contacts: [{ contact: '/v1/companies/5' }] } },
			'body.contacts.0.contact',
		],
		[
			'tasks.update',
			{ id: 1, body: { projects: { add: [{ project: '/v1/tasks/5' }] } } },
			'body.projects.add.0.project',
		],
		[
			'forms.create',
			{ body: { definition: '/v1/forms/5' } },
			'body.definition',
		],
		[
			'appointments.changeInvitations',
			{
				id: 1,
				body: { invitations: { add: [{ invitee: '/v1/companies/5' }] } },
			},
			'body.invitations.add.0.invitee',
		],
		[
			'groups.changeSubgroups',
			{ id: 1, body: { subgroups: { add: ['/v1/tasks/5'] } } },
			'body.subgroups.add.0',
		],
		[
			'records.setOwner',
			{ type: 'contacts', id: 1, body: { owner: '/v1/contacts/2' } },
			'body.owner',
		],
	] as [string, Json, string][])
		await expect(call(id, args)).rejects.toThrow('input at ' + place);
	expect(spy).not.toHaveBeenCalled();
});
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid Daylite',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ error: 'too_many_requests', message: 'private' },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	// Our own sentence, never the words of the vendor.
	expect(error.body).toEqual({ message: error.message });
	expect(error.message).toContain('too_many_requests');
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
	const check = cases.find((c) => c.id === 'account.get')!;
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
		expect(message).toContain('Daylite accepted ' + change.id);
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
it('takes a reply with only the ID or another proof for done, and no empty record', async () => {
	const saved = cases.filter((c) => byId[c.id]!.tells);
	expect(saved.length).toBeGreaterThan(0);
	for (const c of saved) {
		answer(c, Response.json(c.plain!));
		await expect(call(c.id, c.args)).resolves.toBeTruthy();
		const fields = byId[c.id]!.tells!.map((path) => path.split('.')[0]!);
		for (const body of [
			Object.fromEntries(fields.map((name) => [name, {}])),
			{
				errorMessage: 'private',
				workflowError: 'private',
				failureReason: 'private',
			},
		]) {
			answer(c, Response.json(body));
			const { message } = await refusal(c);
			// A documented field for errors has a sentence of its own.
			if (!byId[c.id]!.fault)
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
it('hides every part of a saved address but its host', async () => {
	const c = cases.find((x) => byId[x.id]!.maskUrls)!;
	const field = byId[c.id]!.maskUrls![0]!.split('.').at(-1)!;
	for (const [saved, shown] of [
		['https://example.org', 'https://example.org'],
		['https://example.org/', 'https://example.org'],
		['https://example.org/private/..', 'https://example.org/***'],
		['https://example.org/private/%2e%2e/', 'https://example.org/***'],
		['https://user:private@example.org/', 'https://example.org/***'],
		['https://example.org/?key=private', 'https://example.org/***'],
		['https://example.org/#private', 'https://example.org/***'],
		['private', '***'],
	]) {
		const body = JSON.parse(JSON.stringify(c.response), (name, item) =>
			name === field && item ? saved : item,
		);
		answer(c, Response.json(body));
		const text = JSON.stringify(await call(c.id, c.args));
		expect(text).toContain(JSON.stringify(field) + ':' + JSON.stringify(shown));
		expect(text).not.toContain('private');
	}
});

// Each of these publishes, shares, or replaces or removes something saved.
it.each([
	'formDefinitions.removeFields',
	'contacts.delete',
	'groups.delete',
	'records.setOwner',
	'appointments.changeInvitations',
	'roleTypes.delete',
	'resources.delete',
	'categories.delete',
	'images.delete',
	'webhookSubscriptions.create',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	['contacts.create', { body: {} }, 'body'],
	[
		'contacts.create',
		{ body: { first_name: 'a', companies: [{ title: 'CEO' }] } },
		'body.companies.0.company',
	],
	['contacts.update', { id: 1, body: { keywords: ['VIP'] } }, 'body.keywords'],
	['contacts.update', { id: 1, body: { keywords: {} } }, 'body.keywords'],
	['contacts.update', { id: 1, body: { trashed: true } }, 'body'],
	['contacts.update', { id: 1, body: { owner: '/v1/users/2' } }, 'body'],
	['contacts.update', { id: 1, body: {} }, 'body'],
	[
		'appointments.create',
		{
			body: {
				subject: 'a',
				utc_start: '2026-04-06T09:00:00Z',
				utc_end: '2026-04-06T10:00:00Z',
				invitations: [{ invitee: '/v1/users/1' }],
			},
		},
		'body',
	],
	[
		'appointments.create',
		{
			body: {
				subject: 'a',
				local_start: '2026-04-06T09:00:00',
				local_end: '2026-04-06T10:00:00',
			},
		},
		'body.utc_start',
	],
	[
		'appointments.create',
		{
			body: {
				subject: 'a',
				utc_start: '2026-04-06T09:00:00',
				utc_end: '2026-04-06T10:00:00Z',
			},
		},
		'body.utc_start',
	],
	[
		'appointments.create',
		{
			body: {
				subject: 'a',
				timezone: 'UTC',
				local_start: '2026-02-30T09:00:00',
				local_end: '2026-04-06T10:00:00',
			},
		},
		'body.local_start',
	],
	['tasks.update', { id: 1, body: { status: 'finished' } }, 'body.status'],
	[
		'tasks.search',
		{
			body: {
				due: {
					less_than: '2026-04-01T00:00:00Z',
					greater_than: '2026-03-01T00:00:00Z',
				},
			},
		},
		'body.due',
	],
	['contacts.search', { body: { first: { equal: 'a' } } }, 'body'],
	['records.count', { type: 'invoices', body: {} }, 'type'],
	['roles.create', { body: { contact: '/v1/contacts/1' } }, 'body.contact'],
	[
		'relationships.create',
		{
			body: {
				source_contact: '/v1/contacts/1',
				destination_company: '/v1/companies/1',
			},
		},
		'body.source_contact',
	],
	[
		'webhookSubscriptions.create',
		{ body: { target_url: 'https://example.org', event: 'contact.insert' } },
		'body.target_url',
	],
	[
		'extraFields.rename',
		{ type: 'contacts', body: { extra_fields: null } },
		'body.extra_fields',
	],
	['trash.get', { type: 'contacts', id: 0 }, 'id'],
	['roleTypes.update', { id: 5, body: { entities: [] } }, 'body.entities'],
	[
		'formDefinitions.update',
		{ id: 5, body: { key_definitions: { remove: [{ name: 'Rating' }] } } },
		'body.key_definitions',
	],
	[
		'formDefinitions.update',
		{ id: 5, body: { entities: [] } },
		'body.entities',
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
it('renews a refused write once and gives up on the second refusal', async () => {
	const c = byRisk('destructive');
	const fresh = 'fresh';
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
