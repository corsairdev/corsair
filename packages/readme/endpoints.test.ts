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
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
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
	// Titles, search words and page addresses can hold a slash. It is encoded.
	for (const [id, args, path] of paths)
		for (const [, field] of path.matchAll(/\{(\w+)\}/g))
			for (const value of ['title', 'searchTerm', 'path'].includes(field!)
				? ['', '.', '..']
				: bad) {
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
		'Invalid ReadMe',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ title: 'private', detail: 'private', status: 429 },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('');
	expect(error.message).not.toContain('private');
	// Our own sentence, for callers that show the body.
	const { message } = error.body as { message: string };
	expect(message).toContain('Rate limit reached');
	expect(error.message).toBe('ReadMe ' + c.id + ' failed with 429. ' + message);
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
	const check = cases.find((c) => c.id === 'project.get')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json(
				{
					type: 'https://docs.readme.com/main/reference/intro/authentication',
					title: 'The API key could not be located.',
					status: 401,
					detail:
						'The API key you passed in does not match any keys we have in our system.',
					errors: [],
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
		expect(message).toContain('ReadMe accepted ' + change.id);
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
	'pages.create',
	'pages.update',
	'pages.delete',
	'categories.create',
	'categories.update',
	'categories.delete',
	'branches.create',
	'branches.update',
	'branches.delete',
	'branches.deleteVersion',
	'apiDefinitions.create',
	'apiDefinitions.update',
	'apiDefinitions.delete',
	'recipes.create',
	'recipes.update',
	'recipes.delete',
	'customPages.create',
	'customPages.update',
	'customPages.delete',
	'customBlocks.update',
	'customBlocks.delete',
	'changelogs.create',
	'changelogs.update',
	'changelogs.delete',
	'fonts.upload',
	'glossary.update',
	'glossary.replace',
	'project.update',
	'apiKeys.rename',
	'apiKeys.delete',
	'askAi.ask',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'pages.update',
		{
			branch: 'stable',
			section: 'guides',
			slug: 'a',
			body: { privacy: { view: 'public' } },
		},
		'body.should_cascade_visibility',
	],
	[
		'pages.update',
		{
			branch: 'stable',
			section: 'guides',
			slug: 'a',
			body: { privacy: { view: 'public' }, should_cascade_visibility: true },
		},
		'pages_below',
	],
	['branches.delete', { branch: '2.0_a' }, 'require_no_changes'],
	[
		'pages.get',
		{
			branch:
				'1-____________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________',
			section: 'guides',
			slug: 'a',
		},
		'branch',
	],
	[
		'pages.create',
		{ branch: 'stable', section: 'guides', body: { title: 'a' } },
		'body.category',
	],
	[
		'pages.create',
		{
			branch: 'stable',
			section: 'guides',
			body: { title: 'a', category: { uri: 'Setup' } },
		},
		'body.category.uri',
	],
	[
		'pages.create',
		{
			branch: 'stable',
			section: 'guides',
			prefer: 'strict',
			body: {
				title: 'a',
				category: { uri: '/branches/stable/categories/guides/Setup' },
			},
		},
		'prefer',
	],
	[
		'pages.create',
		{
			branch: 'stable',
			section: '../x',
			body: {
				title: 'a',
				category: { uri: '/branches/stable/categories/guides/Setup' },
			},
		},
		'section',
	],
	[
		'pages.update',
		{ branch: 'stable', section: 'guides', slug: 'a', body: {} },
		'body',
	],
	['pages.get', { branch: 'a/b', section: 'guides', slug: 'a' }, 'branch'],
	[
		'branches.create',
		{ body: { name: '2.0_guide', display_name: 'x' } },
		'body',
	],
	['branches.create', { body: { name: 'my branch' } }, 'body.name'],
	['branches.update', { branch: 'stable', body: {} }, 'body'],
	['branches.list', { page: 2 }, 'prefix'],
	['apiDefinitions.create', { branch: 'stable', body: {} }, 'body.schema'],
	['apiDefinitions.create', { branch: 'stable' }, 'body'],
	['images.upload', { body: {} }, 'body.file'],
	['branches.update', { branch: 'stable', body: { base: '1.0' } }, 'body'],
	[
		'apiDefinitions.create',
		{ branch: 'stable', body: { url: 'ftp://example.org/a.json' } },
		'body.url',
	],
	[
		'apiDefinitions.get',
		{ branch: 'stable', filename: '../a.json' },
		'filename',
	],
	['project.update', { body: { subdomain: 'other' } }, 'body'],
	['project.update', { body: { privacy: { password: 'x' } } }, 'body.privacy'],
	[
		'project.update',
		{ body: { privacy: { view: 'password' } } },
		'body.privacy.view',
	],
	['project.update', { body: {} }, 'body'],
	['glossary.update', { body: { terms: [] } }, 'body.terms'],
	[
		'apiKeys.rename',
		{ subdomain: 'acme', api_key_id: 'k', body: { label: '' } },
		'body.label',
	],
	[
		'search.query',
		{ query: 'a', section: 'guides', include_counts: true },
		'include_counts',
	],
	['search.query', { query: 'a', page: 30, per_page: 50 }, 'page'],
	['metrics.listTopPages', { rangeStart: '2027-01-01' }, 'rangeStart'],
	[
		'metrics.listTopPages',
		{ rangeStart: '2027-02-01', rangeEnd: '2027-01-01' },
		'rangeEnd',
	],
	[
		'metrics.listTopPages',
		{ rangeStart: '2027-01-01', rangeEnd: '2027-01-02', rangeLength: 3 },
		'rangeLength',
	],
	['metrics.getPageReaders', { path: 'docs/a' }, 'path'],
	[
		'glossary.replace',
		{
			body: {
				terms: [
					{
						term: '<every term from glossary.get>',
						definition: '<its definition>',
					},
				],
			},
		},
		'body.terms.0.term',
	],
	[
		'glossary.update',
		{
			body: { terms: [{ term: '<the term>', definition: '<what it means>' }] },
		},
		'body.terms.0.term',
	],
	[
		'project.update',
		{ body: { description: '<the new description>' } },
		'body.description',
	],
	['askAi.ask', { body: { question: '<your question>' } }, 'body.question'],
	[
		'fonts.upload',
		{
			slot: '<heading, body or code>',
			body: { file: { url: 'https://example.org/brand.woff2' } },
		},
		'slot',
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
it('publishes the pages below one only when their number was given', async () => {
	const uri = (slug: string) => '/branches/2.0/guides/' + slug;
	const page = Response.json({
		data: {
			uri: uri('top'),
			category: { uri: '/branches/2.0/categories/guides/Set%20up' },
		},
	});
	const row = (slug: string, parent: string | null) => ({
		uri: uri(slug),
		slug,
		title: slug,
		parent: { uri: parent && uri(parent) },
	});
	const rows = [
		row('top', null),
		row('a', 'top'),
		row('b', 'a'),
		row('c', 'b'),
		row('other', null),
		row('d', 'other'),
	];
	const change = (more: Json, body: Json = {}) =>
		call('pages.update', {
			branch: '2.0',
			section: 'guides',
			slug: 'top',
			...more,
			body: {
				privacy: { view: 'public' },
				should_cascade_visibility: true,
				...body,
			},
		});
	const look = (
		data: Value,
		total: Value = Array.isArray(data) ? data.length : 0,
	) =>
		mock()
			.mockReset()
			.mockResolvedValueOnce(page.clone())
			.mockResolvedValueOnce(Response.json({ total, data }));
	const done = () => Response.json({ data: { uri: uri('top') } });

	let spy = look(rows);
	await expect(change({ pages_below: 0 })).rejects.toThrow(
		'3 pages below this one would change too. Nothing was changed',
	);
	expect(
		spy.mock.calls.map(([url, init]) => [init?.method, String(url)]),
	).toEqual([
		['GET', 'https://api.readme.com/v2/branches/2.0/pages/guides/top'],
		[
			'GET',
			'https://api.readme.com/v2/branches/2.0/categories/guides/Set%20up/pages',
		],
	]);
	// A page at the top has no parent, in either form.
	spy = look([
		...rows,
		{ ...row('e', null), parent: null },
	]).mockResolvedValueOnce(done());
	await change({ pages_below: 3 });
	expect(JSON.parse(String(spy.mock.calls[2]![1]?.body))).toEqual({
		privacy: { view: 'public' },
		should_cascade_visibility: true,
	});
	expect(String(spy.mock.calls[2]![0])).toBe(
		'https://api.readme.com/v2/branches/2.0/pages/guides/top',
	);

	// What it can't count, it doesn't publish.
	const { parent: _, ...lost } = row('e', 'top');
	for (const [data, total] of [
		[rows.slice(1), 5],
		[rows, 9],
		[{}, 0],
		[[null], 1],
		[[...rows, lost], 7],
		[[...rows, { ...lost, parent: {} }], 7],
	] as [Value, number][]) {
		spy = look(data, total);
		await expect(change({ pages_below: 3 })).rejects.toThrow(
			'could not be counted. Nothing was changed',
		);
		expect(spy).toHaveBeenCalledTimes(2);
	}
	spy = mock().mockReset().mockResolvedValueOnce(done());
	await change({}, { should_cascade_visibility: false });
	expect(spy).toHaveBeenCalledTimes(1);
});
it('tells a branch from a version before it deletes one', async () => {
	const spy = mock();
	for (const branch of ['2.0', 'v2.0', 'stable', 'main', 'stable_x'])
		for (const require_no_changes of [true, false])
			await expect(
				call('branches.delete', { branch, require_no_changes }),
			).rejects.toThrow('input at branch');
	for (const branch of ['stable', '2.0_new-guide', 'vstable'])
		await expect(call('branches.deleteVersion', { branch })).rejects.toThrow(
			'input at branch',
		);
	expect(spy).not.toHaveBeenCalled();
	spy.mockImplementation(async () => new Response(null, { status: 204 }));
	await call('branches.delete', {
		branch: '2.0_new-guide',
		require_no_changes: true,
	});
	await call('branches.deleteVersion', { branch: '1.0' });
	expect(spy.mock.calls.map(([url]) => String(url))).toEqual([
		'https://api.readme.com/v2/branches/2.0_new-guide?require_no_changes=true',
		'https://api.readme.com/v2/branches/1.0',
	]);
});
it('takes a blank 204 to a page change for done', async () => {
	mock().mockResolvedValueOnce(new Response(null, { status: 204 }));
	const change = () =>
		call('pages.update', {
			branch: '2.0',
			section: 'guides',
			slug: 'a',
			body: { title: 'A' },
		});
	expect(await change()).toBeNull();
	for (const body of ['', 'null']) {
		mock().mockResolvedValueOnce(new Response(body));
		await expect(change()).rejects.toThrow('Check the outcome');
	}
});
it('reads the custom blocks of a page on their second page', async () => {
	const block = cases.find((c) => c.id === 'pages.listCustomBlocks')!
		.response as Json;
	const spy = mock().mockResolvedValueOnce(
		Response.json({
			...block,
			page: 2,
			paging: { next: null, previous: '/a', first: null, last: null },
		}),
	);
	expect(
		await call('pages.listCustomBlocks', {
			branch: '2.0',
			section: 'guides',
			slug: 'a',
			page: 2,
			per_page: 50,
		}),
	).toMatchObject({ page: 2 });
	expect(String(spy.mock.calls[0]![0])).toMatch(
		/custom_blocks\?page=2&per_page=50$/,
	);
});
it('gives the redirects back in the form project.update takes', async () => {
	const redirects = [{ from: '/old', to: '/new' }];
	mock().mockResolvedValueOnce(
		Response.json({
			data: { name: 'Docs', redirects, default_version: { name: '2.0' } },
		}),
	);
	const { data } = endpointSchemas['project.get'].output.parse(
		await call('project.get', {}),
	);
	// Typed, so no cast is needed to send the list back.
	const kept = (data.redirects ?? []).map(({ from, to }) => ({ from, to }));
	const spy = mock().mockResolvedValueOnce(
		Response.json({ data: { name: 'Docs', redirects } }),
	);
	await call('project.update', {
		body: { redirects: [...kept, { from: '/a', to: '/b' }] },
	});
	expect(JSON.parse(String(spy.mock.lastCall![1]?.body))).toEqual({
		redirects: [...redirects, { from: '/a', to: '/b' }],
	});
});
it('takes an emptied glossary for done, and an export with a number for its ID', async () => {
	mock()
		.mockResolvedValueOnce(
			Response.json({
				data: { terms: [], changes: { added: 0, updated: 0, removed: 4 } },
			}),
		)
		.mockResolvedValueOnce(
			Response.json({ data: { id: 12 } }, { status: 202 }),
		);
	expect(await call('glossary.replace', { body: { terms: [] } })).toMatchObject(
		{ data: { terms: [] } },
	);
	expect(
		await call('askAi.startExport', {
			body: { range_start: '2027-01-01', range_end: '2027-01-31' },
		}),
	).toMatchObject({ data: { id: 12 } });
});
it('takes the public address of a new image for done, when the uri is null', async () => {
	// The reference lets uri be null, for a legacy image.
	const upload = (data: object) => {
		mock().mockResolvedValueOnce(Response.json({ data }, { status: 201 }));
		const file = {
			base64: 'aGVsbG8=',
			filename: 'logo.png',
			contentType: 'image/png',
		};
		return call('images.upload', { body: { file } });
	};
	const url = 'https://files.readme.io/logo.png';
	expect(await upload({ name: 'logo.png', uri: null, url })).toMatchObject({
		data: { url },
	});
	await expect(
		upload({ name: 'logo.png', uri: null, url: null }),
	).rejects.toThrow('images.upload');
});
it('names the fields ReadMe refuses, and nothing else of its answer', async () => {
	mock().mockResolvedValueOnce(
		Response.json(
			{
				type: 'https://docs.readme.com/private',
				title: 'private',
				status: 400,
				detail: 'private',
				errors: [
					{ key: 'category.uri', message: 'private' },
					{ key: 'not a field: private', message: 'private' },
					null,
				],
				debug: { log: 'https://example.org/private' },
			},
			{ status: 400 },
		),
	);
	const error = await call('changelogs.create', { body: { title: 'a' } }).catch(
		(e) => e,
	);
	expect(error).toMatchObject({ status: 400 });
	expect(error.message).toContain('Fields: category.uri.');
	expect(error.message).not.toContain('private');
});
it('leaves the keys of the project and of its services out', async () => {
	const key = {
		token: 'rdme_private',
		label: 'Build',
		scopes: ['readonly'],
		created_by: null,
		last_accessed_on: null,
		created_at: '2027-01-01T00:00:00Z',
		uri: '/projects/me/apikeys/65b0c1d2e3f4a5b6c7d8e9f0',
	};
	const project = {
		data: {
			name: 'Docs',
			subdomain: 'acme',
			custom_login: {
				jwt_secret: 'private',
				login_url: 'https://example.org/login',
			},
			integrations: {
				intercom: { app_id: 'a', secure_mode: { key: 'private' } },
				postman: { key: 'private', client_secret: 'private' },
				recaptcha: { site_key: 'public', secret_key: 'private' },
				speakeasy: { key: 'private' },
			},
			mcp: { openai_challenge_token: 'private' },
			// A parser would make https://hooks.example.org/ of the second one.
			webhooks: [
				{ url: 'https://hooks.example.org/a?key=private' },
				{ url: 'https://hooks.example.org/private/..' },
				{ url: 'https://private@hooks.example.org' },
				{ url: 'https://hooks.example.org\\private' },
				{ url: 'https://open.example.org/' },
			],
		},
	};
	mock()
		.mockResolvedValueOnce(
			Response.json({
				total: 1,
				page: 1,
				per_page: 10,
				paging: { next: null, previous: null, first: null, last: null },
				data: [key],
			}),
		)
		.mockResolvedValueOnce(Response.json({ data: key }))
		.mockResolvedValueOnce(Response.json(project))
		.mockResolvedValueOnce(Response.json(project));
	const seen = JSON.stringify([
		await call('apiKeys.list', { subdomain: 'acme' }),
		await call('apiKeys.rename', {
			subdomain: 'acme',
			api_key_id: 'k1',
			body: { label: 'Build' },
		}),
		await call('project.get', {}),
		await call('project.update', { body: { name: 'Docs' } }),
	]);
	expect(seen).toContain('Build');
	expect(seen).toContain('https://example.org/login');
	expect(seen.split('https://hooks.example.org/***')).toHaveLength(9);
	expect(seen).toContain('"https://open.example.org"');
	expect(seen).not.toContain('private');
});
it('says when an export is not ready yet', async () => {
	mock()
		.mockResolvedValueOnce(new Response(null, { status: 202 }))
		.mockResolvedValueOnce(
			Response.json({ data: { url: 'https://files.example.org/export.csv' } }),
		);
	expect(await call('askAi.getExport', { id: 'e1' })).toBeNull();
	expect(await call('askAi.getExport', { id: 'e1' })).toEqual({
		data: { url: 'https://files.example.org/export.csv' },
	});
});
it('does not take a failed upload for done', async () => {
	const upload = (status: string) =>
		Response.json(
			{ data: { upload: { status }, uri: '/branches/2.0/apis/a.json' } },
			{ status: 202 },
		);
	mock()
		.mockResolvedValueOnce(upload('failed'))
		.mockResolvedValueOnce(upload('pending'));
	const input = {
		branch: 'stable',
		body: { url: 'https://example.org/openapi.json' },
	};
	await expect(call('apiDefinitions.create', input)).rejects.toThrow(
		'Check the outcome',
	);
	expect(await call('apiDefinitions.create', input)).toMatchObject({
		data: { upload: { status: 'pending' } },
	});
});
it('sends titles, search words and page addresses as one part of the address', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ breakdown: {} }),
	);
	await call('metrics.getPageReaders', { path: '/docs/a b' });
	await call('metrics.getSearchTerm', { searchTerm: 'a/b?c#d' });
	const urls = spy.mock.calls.map(([url]) => String(url));
	expect(urls[0]).toContain('/v2/pageview/%2Fdocs%2Fa%20b');
	expect(urls[1]).toContain('/v2/search/a%2Fb%3Fc%23d');
	for (const title of ['..', '.'])
		await expect(
			call('categories.get', { branch: 'stable', section: 'guides', title }),
		).rejects.toThrow('only dots');
});
