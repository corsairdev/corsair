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

// A file comes back as text or base64, with its type and size.
function file(value: Value) {
	const { text, contentBase64, contentType } = value as Record<string, string>;
	return new Response(text ?? Buffer.from(contentBase64!, 'base64'), {
		headers: { 'Content-Type': contentType! },
	});
}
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
		byId[c.id]!.binary
			? file(c.response)
			: byId[c.id]!.accept
				? new Response(String(c.response))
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
		byId[c.id]!.binary ? '*/*' : (byId[c.id]!.accept ?? 'application/json'),
	);
	expect(headers.get('User-Agent')).toBe(
		'Corsair-Openstreetmap/' +
			load('package.json').version +
			' (+https://corsair.dev)',
	);
	expect(headers.get('Content-Type')).toBe(
		c.method === 'GET' || byId[c.id]!.form || byId[c.id]!.files
			? null
			: byId[c.id]!.urlencoded
				? 'application/x-www-form-urlencoded'
				: byId[c.id]!.xml
					? 'application/xml'
					: 'application/json',
	);
	for (const [name, value] of Object.entries(c.headers ?? {}))
		expect(headers.get(name)).toBe(value);
	const sent =
		init?.body instanceof FormData
			? plain(init.body)
			: byId[c.id]!.urlencoded
				? Object.fromEntries(new URLSearchParams(String(init?.body)))
				: byId[c.id]!.xml
					? undefined // compared below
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
		'Invalid OpenStreetMap',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json('private', {
			status: 429,
			headers: { 'Retry-After': '4' },
		}),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('');
	expect(error.message).not.toContain('private');
	// Our own sentence, for callers that show the body.
	const { message } = error.body as { message: string };
	expect(message).toContain('in a short time. Wait');
	expect(error.message).toBe(
		'OpenStreetMap ' + c.id + ' failed with 429. ' + message,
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
			Response.json("Couldn't authenticate you", { status: 401 }),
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
		expect(message).toContain('OpenStreetMap accepted ' + change.id);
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
it('does not take an empty download for a file', async () => {
	for (const c of cases.filter((x) => byId[x.id]!.binary)) {
		mock().mockResolvedValueOnce(new Response(''));
		await expect(call(c.id, c.args)).rejects.toThrow('unreadable reply');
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
		for (const [frame, inside] of Object.entries(c.response ?? {}))
			if (inside && typeof inside === 'object')
				for (const word of [
					...(mayBeEmpty ? [] : [{}]),
					...['Failed', { message: 'Not saved' }, { status: 'rejected' }],
				])
					words.push(JSON.stringify({ [frame]: word }));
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

// Each of these publishes, shares, or replaces or removes something saved.
it.each([
	'changesets.open',
	'changesets.close',
	'changesets.upload',
	'changesets.comment',
	'elements.create',
	'elements.update',
	'elements.delete',
	'notes.create',
	'notes.comment',
	'notes.close',
	'notes.reopen',
	'traces.upload',
	'traces.delete',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	['map.getArea', {}, 'bbox'],
	['map.getArea', { bbox: { west: 0, south: 51, east: 1, north: 52 } }, 'bbox'],
	[
		'map.getArea',
		{ bbox: { west: 1, south: 51, east: 0.9, north: 51.1 } },
		'bbox',
	],
	[
		'map.getArea',
		{ bbox: { west: 190, south: 51, east: 191, north: 51.1 } },
		'bbox.west',
	],
	['notes.list', { bbox: { west: 0, south: 40, east: 10, north: 50 } }, 'bbox'],
	['elements.get', { type: 'area', id: 1 }, 'type'],
	['elements.get', { type: 'node', id: -1 }, 'id'],
	[
		'elements.create',
		{ changeset_id: 1, element: { type: 'node', lat: 91, lon: 2 } },
		'element',
	],
	[
		'elements.create',
		{ changeset_id: 1, element: { type: 'way', nodes: [1, 2] } },
		'element',
	],
	[
		'elements.create',
		{
			changeset_id: 1,
			element: {
				type: 'node',
				lat: 1,
				lon: 2,
				tags: {
					name: 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
				},
			},
		},
		'element',
	],
	[
		'elements.create',
		{ element: { type: 'node', lat: 1, lon: 2 } },
		'changeset_id',
	],
	[
		'elements.update',
		{
			changeset_id: 1,
			element: { type: 'node', lat: 1, lon: 2, id: 5, version: 1 },
		},
		'element',
	],
	[
		'elements.update',
		{
			changeset_id: 1,
			element: { type: 'node', lat: 1, lon: 2, id: 5, tags: {} },
		},
		'element',
	],
	[
		'elements.delete',
		{ changeset_id: 1, element: { type: 'node', id: 5, version: 1 } },
		'element',
	],
	['changesets.open', {}, 'comment'],
	['changesets.open', { comment: 'a', tags: { created_by: 'JOSM' } }, 'tags'],
	['changesets.open', { comment: 'a\u0001b' }, 'comment'],
	['changesets.upload', { changeset_id: 1 }, 'create'],
	[
		'changesets.upload',
		{ changeset_id: 1, create: [{ type: 'node', lat: 1, lon: 2, id: 5 }] },
		'create.0',
	],
	[
		'changesets.upload',
		{
			changeset_id: 1,
			create: [
				{ type: 'node', lat: 1, lon: 2, id: -1 },
				{ type: 'node', lat: 1, lon: 2, id: -1 },
			],
		},
		'create',
	],
	['changesets.list', { to: '2027-01-01' }, 'from'],
	['changesets.list', { user: 1, display_name: 'a' }, 'display_name'],
	['changesets.list', { from: '2027-02-30' }, 'from'],
	['changesets.list', { open: true, closed: true }, 'closed'],
	['notes.create', { body: { lat: 1, lon: 2, text: ' ' } }, 'body.text'],
	[
		'notes.create',
		{ body: { lat: 1, lon: 2, text: '<what is wrong>' } },
		'body.text',
	],
	['notes.comment', { note_id: 1, text: '<your comment>' }, 'text'],
	[
		'changesets.comment',
		{ changeset_id: 1, body: { text: '<your comment>' } },
		'body.text',
	],
	[
		'traces.upload',
		{
			body: {
				file: { base64: 'PGdweC8+', filename: 'a.gpx' },
				description: 'a',
				visibility: 'public',
			},
		},
		'body.visibility',
	],
	[
		'notes.create',
		{
			body: {
				lat: '<latitude>',
				lon: '<longitude>',
				text: '<what is wrong, in the words of the person>',
			},
		},
		'body.lat',
	],
	[
		'traces.upload',
		{
			body: {
				file: { url: 'https://example.org/ride.gpx' },
				description: '<what the trace shows>',
				visibility: '<identifiable or trackable>',
			},
		},
		'body.description',
	],
	[
		'changesets.open',
		{
			comment: '<what you change and why>',
			source: '<how you know, such as survey>',
		},
		'comment',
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
		'Version mismatch: Provided 1, server had: 2 of Node 1',
		'Somebody changed it since you read it. Read it again and start from that version',
	],
	[
		'The changeset 10 was closed at 2027-01-01 10:00:00 UTC.',
		'The changeset is closed. Open a new one',
	],
	[
		"The user doesn't own that changeset",
		'The changeset belongs to somebody else',
	],
	[
		'Node 1 is still used by ways 2.',
		'Another element still uses it. Change that one first',
	],
	[
		'Way 1 requires the nodes with id in (2), which either do not exist, or are not visible.',
		'It names elements that do not exist or were deleted',
	],
	[
		'You requested too many nodes (limit is 50000). Either request a smaller area, or use planet.osm',
		'The area is too large or holds too much. Take a smaller one',
	],
	[
		'Your access to the API has been blocked. Please log-in to the web interface to find out more.',
		'The account is blocked for now. Its owner has to read the message on openstreetmap.org',
	],
	[
		'You must accept the contributor terms before you can edit.',
		'The owner of the account has to accept the contributor terms on openstreetmap.org first',
	],
	[
		'The note with the id 1 has already been deleted',
		'It was deleted or hidden before',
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
const sentBy = async (id: string, args: Json, answers: string) => {
	const spy = mock().mockResolvedValueOnce(new Response(answers));
	const result = await call(id, args);
	const [url, init] = spy.mock.calls.at(-1)!;
	return {
		result,
		method: init?.method,
		path: new URL(String(url)).pathname,
		body: String(init?.body),
	};
};
it('writes edits as XML, with every value escaped', async () => {
	expect(
		await sentBy(
			'changesets.open',
			{
				comment: 'Fish & "Chips" <new>',
				source: 'survey',
				tags: { locale: 'en' },
			},
			'123',
		),
	).toEqual({
		result: { changeset_id: 123 },
		method: 'PUT',
		path: '/api/0.6/changeset/create',
		body: '<osm><changeset><tag k="locale" v="en"/><tag k="comment" v="Fish &amp; &quot;Chips&quot; &lt;new&gt;"/><tag k="source" v="survey"/><tag k="created_by" v="Corsair"/></changeset></osm>',
	});
	expect(
		await sentBy(
			'elements.create',
			{
				changeset_id: 10,
				element: {
					type: 'node',
					lat: 51.5,
					lon: -0.1,
					tags: { name: 'A"/><node lat="0' },
				},
			},
			'7',
		),
	).toEqual({
		result: { id: 7 },
		method: 'POST',
		path: '/api/0.6/nodes',
		body: '<osm><node changeset="10" lat="51.5" lon="-0.1"><tag k="name" v="A&quot;/&gt;&lt;node lat=&quot;0"/></node></osm>',
	});
	expect(
		await sentBy(
			'elements.update',
			{
				changeset_id: 10,
				element: {
					type: 'relation',
					id: 5,
					version: 2,
					members: [
						{ type: 'way', ref: 6, role: 'outer' },
						{ type: 'node', ref: 7 },
					],
					tags: { type: 'multipolygon' },
				},
			},
			'3',
		),
	).toEqual({
		result: { version: 3 },
		method: 'PUT',
		path: '/api/0.6/relation/5',
		body: '<osm><relation id="5" version="2" changeset="10"><member type="way" ref="6" role="outer"/><member type="node" ref="7" role=""/><tag k="type" v="multipolygon"/></relation></osm>',
	});
	expect(
		await sentBy(
			'elements.delete',
			{
				changeset_id: 10,
				element: { type: 'way', id: '9007199254740993', version: 2 },
			},
			'3',
		),
	).toMatchObject({
		method: 'DELETE',
		path: '/api/0.6/way/9007199254740993',
		body: '<osm><way id="9007199254740993" version="2" changeset="10"></way></osm>',
	});
});
it('uploads changes in an order the server takes', async () => {
	const { body, result } = await sentBy(
		'changesets.upload',
		{
			changeset_id: 10,
			create: [
				{ type: 'way', id: -3, nodes: [-1, 8], tags: { highway: 'path' } },
				{ type: 'node', id: -1, lat: 1, lon: 2 },
			],
			delete: [
				{ type: 'node', id: 4, version: 1, lat: 1, lon: 2 },
				{ type: 'way', id: 5, version: 6 },
			],
			skip_used: true,
		},
		'<?xml version="1.0"?>\n<diffResult version="0.6"><node old_id="-1" new_id="101" new_version="1"/>\n<way new_version="1" new_id="102" old_id="-3"/><way old_id="5"/><node old_id="4" new_id="4" new_version="1"/></diffResult>',
	);
	expect(body).toBe(
		'<osmChange version="0.6" generator="Corsair"><create><node id="-1" changeset="10" lat="1" lon="2"></node><way id="-3" changeset="10"><nd ref="-1"/><nd ref="8"/><tag k="highway" v="path"/></way></create><delete if-unused="true"><way id="5" version="6" changeset="10"></way><node id="4" version="1" changeset="10" lat="1" lon="2"></node></delete></osmChange>',
	);
	expect(result).toEqual({
		results: [
			{ type: 'node', old_id: -1, new_id: 101, new_version: 1 },
			{ type: 'way', old_id: -3, new_id: 102, new_version: 1 },
			{ type: 'way', old_id: 5 },
			// Something else still uses it.
			{ type: 'node', old_id: 4, new_id: 4, new_version: 1, skipped: true },
		],
	});
	const many = Array.from({ length: 51 }, (_, i) => ({
		type: 'node',
		id: -1 - i,
		lat: 1,
		lon: 2,
	}));
	await expect(
		call('changesets.upload', { changeset_id: 10, create: many }),
	).rejects.toThrow('At most 50');
});
it('does not take a part of an answer for all of it', async () => {
	const create = [1, 2].map((id) => ({
		type: 'node',
		id: -id,
		lat: 1,
		lon: 2,
	}));
	const whole =
		'<diffResult version="0.6"><node old_id="-1" new_id="101" new_version="1"/><node old_id="-2" new_id="102" new_version="1"/></diffResult>';
	const cut = whole.indexOf('new_id="102"');
	for (const text of [
		whole.slice(0, cut),
		whole.replace('</diffResult>', ''),
		whole.replace(/<node old_id="-2"[^>]*>/, ''),
	]) {
		mock().mockResolvedValueOnce(new Response(text));
		await expect(
			call('changesets.upload', { changeset_id: 10, create }),
		).rejects.toThrow('changesets.upload');
	}
	mock().mockResolvedValueOnce(new Response(whole));
	expect(
		await call('changesets.upload', { changeset_id: 10, create }),
	).toMatchObject({ results: [{ new_id: 101 }, { new_id: 102 }] });
});
// The editing API is not for apps that only read, so nothing goes out without an account.
it('asks for a sign-in before every request, reads included', async () => {
	const spy = mock();
	for (const c of cases)
		await expect(call(c.id, c.args, { key: '' })).rejects.toThrow(
			'auth-missing',
		);
	expect(spy).not.toHaveBeenCalled();
});
it('reads GPS points by page from the first call on', async () => {
	const spy = mock().mockResolvedValueOnce(new Response('<gpx/>'));
	await call('traces.listPoints', {
		bbox: { west: 0.05, south: 51.6, east: 0.06, north: 51.61 },
	});
	// Without page the server goes by cursor and holds the last points back.
	expect(new URL(String(spy.mock.calls[0]![0])).searchParams.get('page')).toBe(
		'0',
	);
});
it('reads two things at a time at most', async () => {
	let now = 0;
	let most = 0;
	mock().mockImplementation(async () => {
		most = Math.max(most, ++now);
		await new Promise((done) => setTimeout(done, 5));
		now--;
		return Response.json({ elements: [] });
	});
	const reads = Array.from({ length: 7 }, (_, i) =>
		call('elements.listWays', { id: i + 1 }),
	);
	expect(await Promise.all(reads)).toHaveLength(7);
	expect(most).toBe(2);
});
it('explains the refusals of the server in its own words', async () => {
	for (const [text, status, wanted] of [
		[
			'Version mismatch: Provided 1, server had: 2 of Node 5 private',
			409,
			'Read it again',
		],
		[
			'The changeset 10 was closed at 2027-01-01 private',
			409,
			'Open a new one',
		],
		[
			'Node 5 is still used by ways 6 private.',
			412,
			'Another element still uses it',
		],
		[
			'Your access to the API has been blocked. private',
			403,
			'has to read the message',
		],
		// A limit on edits speaks of a block too.
		[
			'Upload has been blocked due to rate limiting. private',
			429,
			'Wait some minutes',
		],
		['You have downloaded too much data. private', 429, 'Wait some minutes'],
		[
			'Changeset bounding box size limit exceeded. private',
			413,
			'open one for each area',
		],
		['', 410, 'It was deleted'],
	] as const) {
		mock().mockResolvedValueOnce(new Response(text, { status }));
		const error = await call('elements.delete', {
			changeset_id: 10,
			element: { type: 'way', id: 5, version: 1 },
		}).catch((e) => e);
		expect(error).toMatchObject({ status });
		expect(error.message).toContain(wanted);
		expect(error.message).not.toContain('private');
		expect(error.message.includes('read the message')).toBe(status === 403);
	}
});
