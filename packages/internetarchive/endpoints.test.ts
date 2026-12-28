import { readFileSync } from 'node:fs';
import type { ApiError } from 'corsair/http';
import type { z } from 'zod';
import {
	endpointMeta,
	endpointSchemas,
	endpoints as endpointTree,
} from './endpoints';
import { fileMeta } from './endpoints/files';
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
	form?: Record<string, string>;
};
const load = (file: string) =>
	JSON.parse(readFileSync(__dirname + '/' + file, 'utf8'));
const cases: Case[] = load('wire.json');
const examples: { requests: [string, Json][]; replies: [string, Value][] } =
	load('examples.json');
const key = 'AKTEST:mock-access';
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
	expect(Object.keys(endpointMeta).length).toBe(
		cases.length + Object.keys(fileMeta).length,
	);
	expect(Object.keys(endpointMeta).sort()).toEqual(
		Object.keys(endpointSchemas).sort(),
	);
});

it.each(cases)('$id sends $method and reads the reply', async (c) => {
	const spy = mock().mockResolvedValueOnce(
		byId[c.id]!.accept ? new Response(String(c.response)) : reply(c.response),
	);
	expect(await call(c.id, c.args)).toEqual(c.result ?? c.response);
	expect(spy).toHaveBeenCalledTimes(1);
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe(c.url);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe(
		byId[c.id]!.auth ? 'LOW AKTEST:mock-access' : null,
	);
	expect(headers.get('Accept')).toBe(byId[c.id]!.accept ?? 'application/json');
	expect(headers.get('User-Agent')).toBe('Corsair-InternetArchive/0.1');
	expect(headers.get('Content-Type')).toBe(
		c.form
			? 'application/x-www-form-urlencoded'
			: c.body
				? 'application/json'
				: null,
	);
	const sent = init?.body === undefined ? undefined : String(init.body);
	if (c.form)
		expect(Object.fromEntries(new URLSearchParams(sent))).toEqual(c.form);
	else expect(sent ? JSON.parse(sent) : undefined).toEqual(c.body);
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

it('refuses an unknown field without repeating its name', async () => {
	const spy = mock();
	const c = byRisk('read');
	const { message } = await refusal({ ...c, args: { ...c.args, Jane_Doe: 1 } });
	expect(message).toContain('Invalid Internet Archive ' + c.id);
	expect(message).toContain('a field that this operation does not take');
	expect(message).not.toContain('Jane');
	expect(spy).not.toHaveBeenCalled();
});
it('leaves out who changed a list wherever a reply holds lists', async () => {
	const some = cases.filter((c) =>
		JSON.stringify(c.response).includes('sys_changed_by'),
	);
	expect(some.map((c) => c.id)).toEqual(['items.get', 'lists.listForItem']);
	for (const c of some) {
		mock().mockResolvedValueOnce(reply(c.response));
		const said = JSON.stringify(await call(c.id, c.args));
		expect(said).toContain('sys_last_changed');
		expect(said).not.toContain('sys_changed_by');
	}
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ error: 'private' },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('Rate limit reached');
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
it('takes only the documented answer to a change for done', async () => {
	const changes = cases.filter((c) => byId[c.id]!.riskLevel !== 'read');
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes) {
		const words = [
			'{"status":"rejected"}',
			'{"message":"Not saved"}',
			'{"success":"false"}',
			'"Failed"',
			'{"status":"error","message":"private"}',
		];
		words.push('{}', '[]');
		// Without a job, a message says why. A save that failed says error.
		const told = c.id === 'pages.save' ? ['Not saved', '"error"'] : [];
		for (const body of words.filter(
			(one) => !told.some((x) => one.includes(x)),
		)) {
			mock().mockResolvedValueOnce(new Response(body));
			const { message } = await refusal(c);
			expect(message).toContain(c.id);
			expect(message).toContain('Check the outcome before retrying');
			expect(message).not.toContain('private');
		}
	}
});
it.each<[string, Json, string]>([
	['items.scan', { q: 'a', count: 100 }, 'count'],
	['items.search', { q: 'a', rows: 1000, page: 11 }, 'page'],
	['items.search', { q: 'a', fl: [] }, 'fl'],
	['items.updateMetadata', { identifier: 'a' }, 'set'],
	['items.updateMetadata', { identifier: 'a', set: {} }, 'set'],
	[
		'items.updateMetadata',
		{ identifier: 'a', set: { identifier: 'b' } },
		'set.identifier',
	],
	['items.updateMetadata', { identifier: 'a', remove: ['a/b'] }, 'remove.0'],
	['items.updateMetadata', { identifier: 'a', remove: [] }, 'remove'],
	[
		'items.updateMetadata',
		{ identifier: 'a', set: { title: 'b' }, remove: ['title'] },
		'remove. Names a field that set writes',
	],
	[
		'files.updateMetadata',
		{ identifier: 'a', name: 'b', set: { title: 'b' }, remove: ['title'] },
		'remove. Names a field that set writes',
	],
	[
		'files.updateMetadata',
		{ identifier: 'a', name: '../b', set: { title: 'b' } },
		'name',
	],
	['reviews.save', { identifier: 'a', title: 'b', body: 'c' }, 'stars'],
	['tasks.list', { include: ['history'] }, 'include'],
	['tasks.list', { include: ['history'], identifier: 'pod*' }, 'include'],
	['tasks.list', { submitted_after: '2026-02-30' }, 'submitted_after'],
	[
		'views.getItemRegions',
		{ identifier: 'a', start: '2026-01-02', end: '2026-01-02' },
		'end',
	],
	[
		'wayback.listCaptures',
		{ url: 'a.example', latest: true, resumeKey: 'b' },
		'resumeKey',
	],
	['pages.save', { url: 'https://sam:pw@example.org/' }, 'url'],
	[
		'pages.save',
		{ url: 'https://example.org/', capture_cookie: 'a=b' },
		'request',
	],
	['items.hide', { identifier: 'a' }, 'comment'],
	['items.delete', { identifier: '*' }, 'identifier'],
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

it('keeps path values inside their segment', async () => {
	const spy = mock();
	const bad = [
		...['', '.', '..', '%2e%2e', '%252e%252e', '%2E.', 'a/b', '../a', 'a\\b'],
		...['a%2Fb', 'a%252Fb', 'a%5Cb', 'a?b=1', 'a#b', ' ', 'a\tb', 'a\nb', ' a'],
	];
	let checked = 0;
	for (const c of cases)
		for (const [, field] of byId[c.id]!.path.matchAll(/\{(\w+)\}/g))
			for (const value of bad) {
				checked++;
				const given = Array.isArray(c.args[field!]) ? [value] : value;
				await expect(
					call(c.id, { ...c.args, [field!]: given }),
				).rejects.toThrow('input at ' + field);
			}
	expect(checked).toBeGreaterThan(300);
	expect(spy).not.toHaveBeenCalled();
});
it('asks for the keys before a request that needs them, and never repeats them', async () => {
	const spy = mock();
	const some = cases.filter((c) => byId[c.id]!.auth);
	expect(some.length).toBeGreaterThan(20);
	for (const c of some)
		await expect(call(c.id, c.args, { key: '' })).rejects.toThrow(
			'auth-missing',
		);
	for (const bad of ['only-one', 'AK:clé', ':secret', 'AK:', 'AK:a b']) {
		const error = await call(some[0]!.id, some[0]!.args, { key: bad }).catch(
			(e) => e,
		);
		expect(String(error)).toContain('auth-missing');
		expect(String(error)).not.toContain(bad);
	}
	expect(spy).not.toHaveBeenCalled();
});
it.each(['LOW AK:se:cret', 'AK se:cret', ' AK\nse:cret ', 'AK : se:cret'])(
	'takes the two keys as %j',
	async (pasted) => {
		const spy = mock().mockResolvedValueOnce(
			Response.json({ authorized: true }),
		);
		await call('account.get', {}, { key: pasted });
		expect(
			new Headers(spy.mock.calls[0]![1]?.headers).get('Authorization'),
		).toBe('LOW AK:se:cret');
	},
);
it('reports wrong keys as a 401, although the check answers 200', async () => {
	const check = cases.find((c) => c.id === 'account.get')!;
	mock()
		.mockResolvedValueOnce(
			Response.json({
				error:
					'The AWS Access Key Id you provided does not exist in our records.',
				accesskey: '',
				authorized: false,
			}),
		)
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}));
	expect(await refusal(check)).toMatchObject({ status: 401 });
	for (let i = 0; i < 2; i++)
		await expect(call(check.id, check.args)).rejects.toThrow(
			'Invalid or empty',
		);
});
// Sentences the Archive really sends, most of them with status 200.
it.each<[string, Json, number, string]>([
	[
		'items.search',
		{
			error: 'a structure was opened but not closed (group open at position 7)',
		},
		400,
		'quotes and brackets',
	],
	[
		'items.search',
		{
			error:
				'[DEEP_PAGING] Requested results would exceed the deep paging limit',
		},
		400,
		'Use items.scan',
	],
	[
		'files.list',
		{ error: "Couldn't get part '/9999' of 'files' for item xfetch" },
		404,
		'no such part',
	],
	[
		'reviews.list',
		{ error: "Couldn't get 'reviews' for item xfetch" },
		404,
		'none of these',
	],
	[
		'items.get',
		{ errcode: 104, error: 'private' },
		404,
		'The item was deleted',
	],
	['items.get', {}, 404, 'Not found'],
	[
		'items.updateMetadata',
		{ success: false, error: 'no changes to _meta.xml' },
		400,
		'Nothing changed',
	],
	[
		'reviews.getMine',
		{ success: false, error: 'Authentication failed' },
		401,
		'keys are wrong',
	],
	['reviews.delete', { success: false }, 400, 'may be nothing to change'],
	[
		'items.getMetadata',
		{ error: "Couldn't locate item 'xfetch'" },
		404,
		'no item with this identifier',
	],
	[
		'items.search',
		{ error: '[UNSUPPORTED_SORT] Cannot sort with specified field (private)' },
		400,
		'A field in sort does not exist',
	],
	[
		'items.search',
		{ error: 'something new' },
		400,
		'refused without a known reason.',
	],
	[
		'tasks.getLog',
		{ success: false, error: 'No such task private' },
		404,
		'Not found',
	],
	['tasks.getLog', { success: false }, 400, 'refused without a known reason.'],
	[
		'pages.save',
		{ status: 'error', status_ext: 'error:blocked-url', message: 'private' },
		400,
		'(error:blocked-url)',
	],
])('%s explains %j', async (id, body, status, text) => {
	mock().mockResolvedValueOnce(Response.json(body));
	const error = await refusal(cases.find((c) => c.id === id)!);
	expect(error).toMatchObject({ status });
	expect(error.message).toContain(text);
	expect(error.message).not.toMatch(/private|xfetch|DEEP/);
});
it('never reports a finished change as failed', async () => {
	const change = byRisk('destructive');
	const replies: [string, string][] = [
		['"text"', 'but its reply was unexpected'],
		['{"success":true}x', "but its reply couldn't be read"],
		['<html>', "but its reply couldn't be read"],
	];
	for (const [body, text] of replies) {
		mock().mockResolvedValueOnce(new Response(body));
		const { message } = await refusal(change);
		expect(message).toContain('Internet Archive accepted ' + change.id);
		expect(message).toContain(text);
		expect(message).toContain('Check the outcome before retrying');
	}
});
it('says that a search without results proves little', async () => {
	mock()
		.mockResolvedValueOnce(
			Response.json({ response: { numFound: 0, start: 0, docs: [] } }),
		)
		.mockResolvedValueOnce(Response.json({ items: [], count: 0, total: 0 }))
		.mockResolvedValueOnce(Response.json([]));
	expect(await call('items.search', { q: 'titel:a' })).toMatchObject({
		total: 0,
		note: expect.stringContaining('mistyped'),
	});
	expect(await call('items.scan', { q: 'titel:a' })).toMatchObject({
		total: 0,
		note: expect.stringContaining('mistyped'),
	});
	expect(
		await call('wayback.listCaptures', { url: 'a.example' }),
	).toMatchObject({
		captures: [],
		note: expect.stringContaining('mistyped'),
	});
});
it('says when saving a page started no job', async () => {
	const url = 'https://example.org/';
	mock().mockResolvedValueOnce(
		Response.json({ url, message: 'Saved a minute ago' }),
	);
	expect(await call('pages.save', { url })).toMatchObject({
		note: expect.stringContaining('No job was started'),
	});
});
it('gives no key for a next part that does not exist', async () => {
	const c = cases.find(({ id }) => id === 'wayback.listCaptures')!;
	mock().mockImplementation(async () => Response.json(c.response));
	expect(await call(c.id, c.args)).toHaveProperty('resumeKey');
	expect(await call(c.id, { ...c.args, latest: true })).not.toHaveProperty(
		'resumeKey',
	);
});
it('fills in the values the Archive would choose badly', async () => {
	const spy = mock().mockImplementation(async () => Response.json({}));
	const asked = async (id: string, args: Json) => {
		await call(id, args).catch(() => 0);
		return new URL(String(spy.mock.calls.at(-1)![0])).searchParams;
	};
	expect((await asked('items.scan', { q: 'a' })).get('count')).toBe('1000');
	const search = await asked('items.search', { q: 'a' });
	expect([search.get('rows'), search.getAll('fl[]').length]).toEqual(['50', 6]);
	const newest = await asked('wayback.listCaptures', {
		url: 'a.example',
		latest: true,
	});
	expect([newest.get('limit'), newest.has('latest')]).toEqual(['-100', false]);
	const open = await asked('tasks.list', {});
	expect(['summary', 'catalog', 'history'].map((n) => open.get(n))).toEqual([
		'1',
		'0',
		'0',
	]);
});
