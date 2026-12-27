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
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(headers.get('Accept')).toBe(
		byId[c.id]!.binary ? '*/*' : 'application/json',
	);
	expect(headers.get('Content-Type')).toBe(
		byId[c.id]!.form ? 'application/x-www-form-urlencoded' : null,
	);
	for (const [name, value] of Object.entries(c.headers ?? {}))
		expect(headers.get(name)).toBe(value);
	const sent =
		init?.body instanceof URLSearchParams
			? Object.fromEntries(init.body)
			: init?.body;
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
it('sends a change as a form and what it is in the address', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json({ Success: '5 updated' }),
	);
	await call('contacts.update', {
		body: { clientID: 5, AddCategories: ['New Lead', 'R&D'] },
	});
	const [url, init] = spy.mock.calls.at(-1)!;
	expect(String(url)).toBe(
		'https://sync.thewiseagent.com/http/webconnect.asp?requestType=updateContact',
	);
	expect(String(init?.body)).toBe('clientID=5&AddCategories=New+Lead%2CR%26D');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/x-www-form-urlencoded',
	);
});
it('reads every refusal that comes with status 200', async () => {
	const update = cases.find((c) => c.id === 'contacts.update')!;
	const create = cases.find((c) => c.id === 'properties.create')!;
	for (const [c, body, text] of [
		[
			update,
			{ Error: 'Invalid Field Zip - 5 not updated' },
			'with 400. Check the request fields. Fields: Zip.',
		],
		[update, { Error: 'Missing ClientID' }, 'with 400'],
		[update, { success: false, message: 'private' }, 'with 400'],
		[update, [{ success: 'false' }], 'with 400'],
		[
			create,
			{ status: 'error', data: { message: 'user not found' } },
			'with 404. Not found',
		],
		[byRisk('read'), { error: 'SearchID not found' }, 'with 404. Not found'],
		[byRisk('read'), [{ error: 'private' }], 'with 400'],
		[
			byRisk('read'),
			[{ error: 'private', error_description: 'private' }],
			'with 400',
		],
	] as [Case, Value, string][]) {
		mock().mockResolvedValueOnce(Response.json(body));
		const { message } = await refusal(c);
		expect(message).toContain(c.id + ' failed ' + text);
		expect(message).not.toContain('private');
	}
	for (const c of [update, byRisk('read')]) {
		mock().mockResolvedValueOnce(new Response('error: permission denied'));
		const error = await refusal(c);
		expect(error).toMatchObject({ status: 403 });
		expect(error.message).toContain('granted access does not allow this');
	}
});
it('takes no other word than success for a change that is done', async () => {
	for (const id of [
		'properties.create',
		'properties.addPhotos',
		'files.attach',
	]) {
		const c = cases.find((x) => x.id === id)!;
		mock().mockResolvedValueOnce(
			Response.json({ status: 'rejected', data: { message: 'private' } }),
		);
		const { message } = await refusal(c);
		expect(message).toContain('Check the outcome before retrying');
		expect(message).not.toContain('private');
	}
});
it('saves a search profile again the way it was read', async () => {
	const { response } = cases.find((x) => x.id === 'searchProfiles.get')!;
	const spy = mock().mockResolvedValueOnce(Response.json({ success: true }));
	await call('searchProfiles.update', {
		body: { searchID: 1234, ...(response as Json), maxPrice: 220000 },
	});
	expect(String(spy.mock.calls.at(-1)![1]?.body)).toContain('propRentOwn=&');
});
it('gives one answer for a change, in a list or not', async () => {
	const create = cases.find((c) => c.id === 'searchProfiles.create')!;
	const done = {
		success: 'property search profile added',
		clientid: '5',
		searchID: '7',
	};
	const { success, ...ids } = done;
	for (const body of [
		// The reference shows two objects without brackets.
		JSON.stringify({ success }) + ',' + JSON.stringify(ids),
		JSON.stringify([{ success }, ids]),
		JSON.stringify(done),
	]) {
		mock().mockResolvedValueOnce(new Response(body));
		expect(await call(create.id, create.args)).toEqual(done);
	}
	mock().mockResolvedValueOnce(Response.json([]));
	expect((await refusal(create)).message).toContain(
		'Check the outcome before retrying',
	);
});
it('opens the lists that come as text', async () => {
	const contact = {
		ClientID: 5,
		Categories: '[{"name":"Buyer"}]',
		CustomData: '[broken',
		InsideTeamAssignment: '',
		OutsideTeamAssignment: null,
	};
	mock().mockResolvedValueOnce(Response.json([contact]));
	expect(await call('contacts.get', { clientID: 5 })).toEqual([
		{ ...contact, Categories: [{ name: 'Buyer' }] },
	]);
});
it('takes no user for a sign-in that does not work', async () => {
	mock().mockResolvedValueOnce(Response.json([]));
	await expect(call('account.get', {})).rejects.toThrow('Invalid or empty');
});
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid Wise Agent',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ error: 'limit_reached', error_description: 'private' },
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
	const check = cases.find((c) => c.id === 'account.get')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json(
				{
					error: 'invalid_client',
					error_description: 'The OAuth client was not found.',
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
		expect(message).toContain('Wise Agent answered ' + change.id);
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
	'contacts.assign',
	'contacts.markDoNotCall',
	'contactNotes.delete',
	'programs.addContacts',
	'contents.replace',
	'properties.delete',
	'webhookSubscriptions.create',
	'webhookSubscriptions.replace',
	'webhookSubscriptions.delete',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'contacts.create',
		{ body: { CFirst: 'Jane', CLast: 'Doe' } },
		'body.Source',
	],
	[
		'contacts.create',
		{
			body: {
				CFirst: 'Jane',
				CLast: 'Doe',
				Source: 'API',
				OutsideTeamAssignment: 'a@example.org',
			},
		},
		'body',
	],
	[
		'contacts.create',
		{
			body: {
				CFirst: 'Jane',
				CLast: 'Doe',
				Source: 'API',
				Categories: 'Buyer; New Lead',
			},
		},
		'body.Categories',
	],
	['contacts.update', { body: { clientID: 5 } }, 'body'],
	['contacts.update', { body: { clientID: 5, Dnc: 'Y' } }, 'body'],
	['contacts.update', { body: { clientID: 5, InsideTeamId: 1 } }, 'body'],
	[
		'contacts.update',
		{ body: { clientID: 5, AddCategories: ['A,B'] } },
		'body.AddCategories.0',
	],
	[
		'contacts.assign',
		{ body: { clientID: 5, InsideTeamId: 1 } },
		'body.Reassignment',
	],
	[
		'contacts.assign',
		{
			body: {
				clientID: 5,
				InsideTeamId: 1,
				Reassignment: true,
				OutsideTeamAssignment: 'a@example.org',
			},
		},
		'body.InsideTeamId',
	],
	['contacts.list', { email: 'a@example.org', nameQuery: 'Jane' }, 'email'],
	['contacts.list', { firstName: 'Jane', phone: '4808360345' }, 'email'],
	[
		'contacts.list',
		{ email: 'a@example.org', dtupdated: '2026-01-01 10:00' },
		'dtupdated',
	],
	['contacts.list', { categoryAll: true }, 'categoryAll'],
	['contacts.list', { dtupdated: '2026-02-30 10:00' }, 'dtupdated'],
	['contacts.get', { clientID: 'C5' }, 'clientID'],
	[
		'contactAddresses.create',
		{
			body: { clientid: 5, addressNum: '1', address: 'Main St', city: 'Mesa' },
		},
		'body.zip',
	],
	['calls.list', {}, 'clientId'],
	['calls.update', { body: { CallId: 5 } }, 'body'],
	[
		'tasks.create',
		{ body: { Description: 'a', TaskDue: '2026-04-10' } },
		'body.TaskDue',
	],
	[
		'tasks.create',
		{ body: { Description: 'a', TaskDue: '02/30/2026' } },
		'body.TaskDue',
	],
	[
		'calendar.list',
		{ startDate: '2026-01-02 00:00', endDate: '2026-01-01 00:00' },
		'endDate',
	],
	[
		'calendar.createEvent',
		{
			body: {
				eventName: 'a',
				eventStartDate: '2026-01-02',
				eventStartTime: '14:30',
				eventAMPM: 'PM',
			},
		},
		'body.eventStartTime',
	],
	[
		'calendar.createEvent',
		{
			body: {
				eventName: 'a',
				eventStartDate: '2026-01-02',
				eventStartTime: '02:30',
			},
		},
		'body.eventAMPM',
	],
	[
		'files.attach',
		{ body: { url: 'http://example.org/a.pdf', ClientID: 5 } },
		'body.url',
	],
	[
		'files.attach',
		{ body: { url: 'https://example.org/a.pdf' } },
		'body.ClientID',
	],
	['contents.create', { body: { Name: 'a', Html: 'b', ContentId: 5 } }, 'body'],
	[
		'webhookSubscriptions.create',
		{
			body: {
				EventType: 'contactCreate',
				Status: 'Active',
				Url: 'https://example.org/***',
			},
		},
		'body.Url',
	],
	['properties.get', {}, 'request'],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
});

it.each([
	[
		{
			status: 'error',
			data: { message: 'File Exceeded maximum upload size of 20MB' },
		},
		'The file is over 20 MB',
	],
	[
		{ status: 'error', data: { message: 'File type not allowed' } },
		'Wise Agent does not take this type of file',
	],
	[
		{
			success: false,
			message:
				"Duplicate Key 'private' cannot be inserted for ClientID 1187985",
		},
		'The contact already has a field with this name',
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
