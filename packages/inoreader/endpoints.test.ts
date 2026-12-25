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
		byId[c.id]!.empty
			? new Response('OK')
			: reply(c.response, c.status ? { status: c.status } : undefined),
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
	// Every value goes in the address, as in Inoreader's own examples.
	expect(headers.get('Content-Type')).toBeNull();
	for (const [name, value] of Object.entries(c.headers ?? {}))
		expect(headers.get(name)).toBe(value);
	expect(init?.body).toBeUndefined();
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
	const c = cases.find((x) => /\{/.test(byId[x.id]!.path))!;
	const field = /\{(\w+)\}/.exec(byId[c.id]!.path)![1]!;
	for (const bad of ['..', 'a/b', 'a\\b', ''])
		await expect(call(c.id, { ...c.args, [field]: bad })).rejects.toThrow(
			field,
		);
	expect(spy).not.toHaveBeenCalled();
});
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid Inoreader',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ error: { code: 'daily_limit', message: 'private' } },
			{
				status: 429,
				headers: { 'X-Reader-Limits-Reset-After': '1416' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 1_416_000 });
	expect(error.message).toContain('daily limit');
	expect(error.message).not.toContain('private');
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toMatchObject({
		maxRetries: 0,
		headersRetryAfterMs: 1_416_000,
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
		expect(message).toContain('Inoreader accepted ' + change.id);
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
// Each of these publishes, shares, or replaces or removes something saved.
it.each([
	'articles.broadcast',
	'articles.markAllRead',
	'feeds.unfollow',
	'tags.delete',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'articles.markAllRead',
		{ stream: 'user/-/label/a', before: 1618212570000 },
		'before',
	],
	[
		'articles.markAllRead',
		{ stream: 'user/-/label/a', before: 99999999999 },
		'before',
	],
	['articles.listIds', { since: 1618212570000 }, 'since'],
	['feeds.unfollow', { feed: 'user/-/label/Tech' }, 'feed'],
	['feeds.unfollow', { feed: 'user/-/state/com.google/reading-list' }, 'feed'],
	['feeds.update', { feed: 'user/-/label/Tech', title: 'a' }, 'feed'],
	[
		'articles.updateTags',
		{ articles: [1], add: 'user/-/state/com.google/broadcast' },
		'add',
	],
	['articles.updateTags', { articles: [], add: 'user/-/label/a' }, 'articles'],
	['articles.updateTags', { articles: [1] }, 'add'],
	[
		'articles.updateTags',
		{ articles: [1, 2], remove: 'user/-/state/com.google/read' },
		'articles',
	],
	['articles.markAllRead', { stream: 'user/-/label/a' }, 'before'],
	['feeds.update', { feed: 'feed/https://example.org/rss' }, 'title'],
	['feeds.follow', { feed: 'https://example.org/rss' }, 'feed'],
	['tags.delete', { tag: 'user/-/state/com.google/starred' }, 'tag'],
	['tags.rename', { tag: 'user/-/label/a', name: 'user/-/label/b' }, 'name'],
	[
		'feedOrder.set',
		{ folder: 'user/-/label/a', order: '00005C9F0000' },
		'order',
	],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
});

it('reports a change as done only when the answer is OK', async () => {
	const change = cases.find((c) => byId[c.id]!.empty)!;
	mock().mockResolvedValueOnce(new Response(' OK\n'));
	expect(await call(change.id, change.args)).toBeNull();
	for (const body of ['', '{}', 'false', '{"id":1}']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toBe(
			'Inoreader accepted ' +
				change.id +
				', but it did not answer OK. Check the outcome before retrying.',
		);
	}
});

it('never retries a throttled write and warns after an uncertain one', async () => {
	const c = byRisk('destructive');
	mock()
		.mockResolvedValueOnce(Response.json({}, { status: 429 }))
		.mockRejectedValueOnce(new Error('private'))
		.mockResolvedValueOnce(Response.json({}, { status: 502 }));
	const error = await refusal(c);
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toMatchObject({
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
it('takes OK for a finished change and Error= for a refused one', async () => {
	const change = cases.find((c) => c.id === 'articles.updateTags')!;
	mock()
		.mockResolvedValueOnce(new Response('OK'))
		.mockResolvedValueOnce(new Response('Error=private'))
		.mockResolvedValueOnce(new Response('Error=private', { status: 400 }));
	expect(await call(change.id, change.args)).toBeNull();
	for (let i = 0; i < 2; i++) {
		const error = await refusal(change);
		expect(error).toMatchObject({ status: 400 });
		expect(error.message).not.toContain('private');
	}
});
it('takes seconds and microseconds for a time', async () => {
	const spy = mock().mockImplementation(async () => new Response('OK'));
	for (const before of [1618212570, 1618212570146918])
		await call('articles.markAllRead', { stream: 'user/-/label/a', before });
	expect(spy).toHaveBeenCalledTimes(2);
});
it('sends the full name when it renames a tag', async () => {
	const spy = mock().mockResolvedValueOnce(new Response('OK'));
	await call('tags.rename', { tag: 'user/-/label/Tech', name: 'New tech' });
	expect(new URL(String(spy.mock.calls[0]![0])).searchParams.get('dest')).toBe(
		'user/-/label/New tech',
	);
});
it('says how to get write access', async () => {
	mock().mockResolvedValueOnce(
		new Response('', {
			status: 403,
			headers: { 'WWW-Authenticate': 'Bearer error="insufficient_scope"' },
		}),
	);
	expect((await refusal(byRisk('write'))).message).toContain('Read and write');
});
it('sends the article IDs one by one, as the reference does', async () => {
	const spy = mock().mockResolvedValueOnce(new Response('OK'));
	await call('articles.updateTags', {
		articles: [
			'12345678',
			-5,
			'tag:google.com,2005:reader/item/00000000148b9369',
		],
		remove: 'user/1012345678/state/com.google/broadcast',
	});
	const url = new URL(String(spy.mock.calls[0]![0]));
	expect(url.searchParams.getAll('i')).toEqual([
		'12345678',
		'-5',
		'tag:google.com,2005:reader/item/00000000148b9369',
	]);
});
