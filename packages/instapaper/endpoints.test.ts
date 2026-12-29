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
const credential = (key: string, parserKey?: string) =>
	JSON.stringify({ key, parserKey });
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
		'Invalid Instapaper',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ error: { code: 429, message: 'private' } },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('429');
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
				{ error: { code: 401, message: 'Authentication failed' } },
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
		expect(message).toContain('Instapaper accepted ' + change.id);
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
it.each(['bookmarks.publish'] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'bookmarks.save',
		{ body: { url: 'https://example.com/a', folder_id: ' 99' } },
		'body.folder_id',
	],
	[
		'bookmarks.savePrivate',
		{ body: { private_source: 'a', content: 'b', folder_id: ' 99' } },
		'body.folder_id',
	],
	[
		'bookmarks.save',
		{ body: { url: 'https://example.com/a', folder_id: '099' } },
		'body.folder_id',
	],
	[
		'bookmarks.savePrivate',
		{ body: { private_source: 'a', content: 'b', folder_id: '099' } },
		'body.folder_id',
	],
	[
		'bookmarks.save',
		{ body: { url: 'https://example.com/a', folder_id: -99 } },
		'body.folder_id',
	],
	[
		'bookmarks.savePrivate',
		{ body: { private_source: 'a', content: 'b', folder_id: -99 } },
		'body.folder_id',
	],
	[
		'bookmarks.save',
		{ body: { url: 'https://example.com/a', folder_id: 'liked' } },
		'body.folder_id',
	],
	[
		'bookmarks.savePrivate',
		{ body: { private_source: 'a', content: 'b', folder_id: 'liked' } },
		'body.folder_id',
	],
	[
		'bookmarks.move',
		{ bookmark_id: 1, body: { section: ' 99' } },
		'body.section',
	],
	[
		'bookmarks.move',
		{ bookmark_id: 1, body: { section: 'Archive' } },
		'body.section',
	],
	[
		'bookmarks.publish',
		{ bookmark_id: 1, body: { section: 'archive' } },
		'body.section',
	],
	['bookmarks.list', { folder_id: 1, tag: 'a' }, 'tag'],
	['bookmarks.list', { section: 'folder' }, 'folder_id'],
	['bookmarks.save', { body: { url: 'ftp://example.org' } }, 'body.url'],
	[
		'bookmarks.savePrivate',
		{ body: { private_source: 'Acme' } },
		'body.content',
	],
	['bookmarks.update', { bookmark_id: 1, body: {} }, 'body'],
	[
		'bookmarks.update',
		{ bookmark_id: 1, body: { progress: { percentage: 42, timestamp: 1 } } },
		'body.progress.percentage',
	],
	[
		'bookmarks.move',
		{ bookmark_id: 1, body: { section: 'liked' } },
		'body.section',
	],
	[
		'bookmarks.updateTags',
		{ bookmark_id: 1, body: { add_tags: [] } },
		'body.add_tags',
	],
	['folders.reorder', { body: { order: [] } }, 'body.order'],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
});

it('takes any readable answer where the reply says nothing', async () => {
	const change = cases.find((c) => byId[c.id]!.empty)!;
	for (const body of ['', ' ', '{}', 'true', '{"id":1}']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect(await call(change.id, change.args)).toBeNull();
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
		{
			error: {
				code: 403,
				message:
					"Application is not approved; unapproved applications may only be used with their owner's account",
			},
		},
		'Until Instapaper approves an app, only the person who registered it can use it',
	],
	[
		{ error: { code: 403, message: 'Application is suspended' } },
		'Instapaper has suspended the app',
	],
	[
		{
			error: {
				code: 403,
				message:
					'Application is not authorized for non-personal content access; an Instaparser API key is required',
			},
		},
		'Article text through this app needs an Instaparser key. Add one to the connection',
	],
	[
		{
			error: {
				code: 403,
				message: 'Invalid or unauthorized Instaparser API key',
			},
		},
		'Instaparser refused the key on the connection',
	],
	[
		{ error: { code: 403, message: 'Instaparser free credit limit exceeded' } },
		'The Instaparser account is out of credits',
	],
	[
		{ error: { code: 403, message: 'Premium account required' } },
		'This needs Instapaper Premium',
	],
	[
		{
			error: {
				code: 403,
				message: 'Non-subscribers are limited to 5 highlights per month',
			},
		},
		'Accounts without Premium can add five highlights a month',
	],
	[
		{ error: { code: 403, message: 'Parsed content unavailable' } },
		'Instapaper found no readable text on that page',
	],
	[
		{
			error: {
				code: 403,
				message: 'Domain requires full content to be supplied',
			},
		},
		'This site can only be saved with its HTML in content',
	],
	[
		{
			error: {
				code: 403,
				message: 'Domain has opted out of Instapaper compatibility',
			},
		},
		'This site asked not to be saved',
	],
	[
		{ error: { code: 403, message: 'User already has a tag with this name' } },
		'That name is already in use',
	],
	[
		{
			error: {
				code: 403,
				message:
					'Highlight already exists with same bookmark ID, position, and text',
			},
		},
		'That passage is highlighted already',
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
it('sends an Instaparser key only where the article is read', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ content: { body: '<p>Hi</p>' }, folders: [] }),
	);
	const ctx = { key: credential(key, 'parser') };
	await call('bookmarks.getContent', { bookmark_id: 1, force: '1' }, ctx);
	expect(String(spy.mock.calls[0]![0])).toBe(
		'https://www.instapaper.com/api/2/bookmarks/1/parse?force=1&instaparser_api_key=parser',
	);
	await call(
		'bookmarks.parseHtml',
		{ bookmark_id: 1, body: { content: '<p>Hi</p>' } },
		ctx,
	);
	expect(String(spy.mock.calls[1]![0])).not.toContain('parser');
	expect(JSON.parse(String(spy.mock.calls[1]![1]?.body))).toEqual({
		content: '<p>Hi</p>',
		instaparser_api_key: 'parser',
	});
	await call('folders.list', {}, ctx);
	expect(JSON.stringify(spy.mock.calls[2])).not.toContain('parser');
});
const file = {
	base64: Buffer.from('# Notes').toString('base64'),
	filename: 'notes.md',
};
const url = 'https://example.com/article';
const html = { private_source: 'Email', content: '<p>Hi</p>' };
const intoFolder: [string, (folder: number) => Json][] = [
	['bookmarks.save', (folder_id) => ({ body: { url, folder_id } })],
	['bookmarks.savePrivate', (folder_id) => ({ body: { ...html, folder_id } })],
	[
		'bookmarks.move',
		(id) => ({ bookmark_id: 1, body: { section: String(id) } }),
	],
	['bookmarks.uploadFile', (folder_id) => ({ file, folder_id })],
];
describe.each(intoFolder)('%s into a folder', (id, args) => {
	const folders = [
		{ id: 99, title: 'Shared', public: true },
		{ id: 100, title: 'Private', public: false },
		{ id: 101, title: 'Unclear' },
	];
	it.each([
		[99, 'That folder is public. Use bookmarks.publish'],
		[101, "didn't confirm that the folder exists and is private"],
		[7, "didn't confirm that the folder exists and is private"],
	])('refuses folder %s and sends nothing', async (folder, text) => {
		const spy = mock().mockImplementation(async () =>
			Response.json({ folders }),
		);
		await expect(call(id, args(folder))).rejects.toThrow(text);
		expect(spy).toHaveBeenCalledTimes(1);
		expect(spy.mock.calls[0]![1]?.method).toBe('GET');
	});
	it('refuses when the folders cannot be read', async () => {
		const spy = mock().mockResolvedValueOnce(
			Response.json({}, { status: 500 }),
		);
		await expect(call(id, args(100))).rejects.toThrow('folders.list failed');
		expect(spy).toHaveBeenCalledTimes(1);
	});
	it('goes ahead with a private one', async () => {
		const spy = mock()
			.mockResolvedValueOnce(Response.json({ folders }))
			.mockResolvedValueOnce(Response.json({ id: 1, folder_id: 100 }));
		expect(await call(id, args(100))).toEqual({ id: 1, folder_id: 100 });
		expect(spy.mock.calls[1]![1]?.method).toBe('POST');
	});
});
