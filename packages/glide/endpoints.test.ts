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
const examples: { requests: [string, Json][] } = load('examples.json');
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
		reply(c.response, {
			...(c.status ? { status: c.status } : {}),
			headers: { ETag: '"42"' },
		}),
	);
	expect(await call(c.id, c.args)).toEqual(
		byId[c.id]!.empty ? null : (c.result ?? c.response),
	);
	expect(spy).toHaveBeenCalledTimes(1);
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe(c.url);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	// The mock takes anything. A real fetch refuses a GET with a body, for example.
	for (const [address, options] of spy.mock.calls)
		expect(() => new Request(address, options)).not.toThrow();
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(headers.get('Accept')).toBe('application/json');
	expect(headers.get('Content-Type')).toBe(
		c.body === undefined ? null : 'application/json',
	);
	for (const [name, value] of Object.entries(c.headers ?? {}))
		expect(headers.get(name)).toBe(value);
	expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
		c.body,
	);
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
	const c = cases.find((x) => /\{/.test(byId[x.id]!.path))!;
	const field = /\{(\w+)\}/.exec(byId[c.id]!.path)![1]!;
	for (const bad of [
		'..',
		'a/b',
		'a\\b',
		'',
		'a?b',
		'a#b',
		'a b',
		'%2e%2e',
		'a%2Fb',
		'a%252Fb',
	])
		await expect(call(c.id, { ...c.args, [field]: bad })).rejects.toThrow(
			field,
		);
	expect(spy).not.toHaveBeenCalled();
});
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid Glide',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ error: { type: 'rate_limited', message: 'private' } },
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
it('does not take an empty answer or a refused token for a working sign-in', async () => {
	const check = cases.find((c) => c.id === 'tables.list')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json(
				{ error: { type: 'request_error', message: 'No API Key' } },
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
		expect(message).toContain('Glide accepted ' + change.id);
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
	'rows.addFromStash',
	'tables.createFromStash',
	'tables.importFromUrl',
	'tables.overwrite',
	'rows.delete',
	'stashes.delete',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	['rows.list', { tableID: '1' }, 'limit'],
	['rows.add', { tableID: '1', body: { $stashID: 'a' } }, 'body'],
	[
		'tables.create',
		{ body: { name: 'a', rows: { $stashID: 'a' } } },
		'body.rows',
	],
	['rows.update', { tableID: '1', rowID: '2', body: {} }, 'body'],
	[
		'rows.update',
		{ tableID: '1', rowID: '2', version: 'W/1', body: { a: 1 } },
		'version',
	],
	['rows.add', { tableID: '1', body: [] }, 'body'],
	['stashes.put', { stashID: '-x', serial: '1', body: [{}] }, 'stashID'],
	[
		'tables.importFromUrl',
		{ body: { fromUrl: 'http://example.org/a.csv' } },
		'body.fromUrl',
	],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
});

it('takes only the answer of a finished change where the reply says nothing', async () => {
	const change = cases.find((c) => byId[c.id]!.empty)!;
	for (const body of ['', ' ', '{}', 'true', '{"id":1}']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect(await call(change.id, change.args)).toBeNull();
	}
	// Readable, but not the answer of a finished change.
	for (const body of ['false', '0', '"Failed"', '[]', '{"status":"error"}']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			'accepted ' + change.id + ', but its reply was unexpected',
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
it('reports the 404 for a wrong token as 401, and keeps every other 404', async () => {
	mock()
		.mockResolvedValueOnce(
			Response.json(
				{
					error: {
						type: 'request_error',
						message: 'API key not found, or duplicate IN****ID',
					},
				},
				{ status: 404 },
			),
		)
		.mockResolvedValueOnce(
			Response.json(
				{ error: { type: 'table_not_found', message: 'private' } },
				{ status: 404 },
			),
		);
	const list = cases.find((c) => c.id === 'tables.list')!;
	expect(await refusal(list)).toMatchObject({ status: 401 });
	const missing = await refusal(cases.find((c) => c.id === 'rows.list')!);
	expect(missing).toMatchObject({ status: 404 });
	expect(missing.message).toContain('table_not_found');
});
it('takes the version of a read back in an update', async () => {
	const spy = mock()
		.mockResolvedValueOnce(
			Response.json({ data: { a: 1 } }, { headers: { ETag: 'W/"7"' } }),
		)
		.mockResolvedValueOnce(Response.json({}));
	const id = { tableID: 't', rowID: 'r' };
	const row = (await call('rows.get', id)) as { version: string };
	await call('rows.update', { ...id, version: row.version, body: { a: 2 } });
	expect(new Headers(spy.mock.calls[1]![1]?.headers).get('If-Match')).toBe(
		'"7"',
	);
});
it('returns a background job in place of row IDs', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json({ data: { jobID: 'job-1' } }, { status: 202 }),
	);
	const args = { tableID: 't', asynchronous: true, body: { rows: [] } };
	expect(await call('tables.overwrite', args)).toEqual({
		data: { jobID: 'job-1' },
	});
	expect(
		new Headers(spy.mock.calls[0]![1]?.headers).get('x-glide-asynchronous'),
	).toBe('true');
});
it('returns rows exactly as they are, and saves them unchanged', async () => {
	const row = {
		secret: 'a',
		token: 'https://example.com/reset-password/x?token=abc',
		error: 'your verification code is 123456',
		list: [1, null, { success: false }],
	};
	const spy = mock()
		.mockResolvedValueOnce(Response.json({ data: [row] }))
		.mockResolvedValueOnce(Response.json({}));
	const page = (await call('rows.list', { tableID: 't', limit: 10 })) as {
		data: Json[];
	};
	expect(page.data).toEqual([row]);
	await call('rows.update', { tableID: 't', rowID: 'r', body: page.data[0]! });
	expect(JSON.parse(String(spy.mock.calls[1]![1]?.body))).toEqual(row);
});
it('reads an empty team and an empty table', async () => {
	mock().mockImplementation(async () => Response.json({ data: [] }));
	expect(await call('tables.list', {})).toEqual({ data: [] });
	expect(await call('rows.list', { tableID: 't', limit: 10 })).toEqual({
		data: [],
	});
});
