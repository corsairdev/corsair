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
		'Invalid Workflowy',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ code: 'rate_limited', message: 'private' },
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
	const check = cases.find((c) => c.id === 'targets.list')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json(
				{ errors: 'Invalid Credentials, try again.' },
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
		expect(message).toContain('Workflowy accepted ' + change.id);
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
it.each(['nodes.delete', 'nodes.deleteMirror'] as const)(
	'%s needs approval',
	(id) => {
		expect(endpointMeta[id].riskLevel).toBe('destructive');
	},
);
it.each<[string, Json, string]>([
	[
		'nodes.delete',
		{ id: 'https://workflowy.com/#/d8754237b505/aaaaaaaaaaaa' },
		'id',
	],
	['nodes.delete', { id: 'https://workflowy.com/#/d8754237b505?q=x' }, 'id'],
	[
		'nodes.delete',
		{ id: 'https://workflowy.com/#/d8754237b505/../../x' },
		'id',
	],
	['nodes.delete', { id: 'today' }, 'id'],
	['nodes.move', { id: 'today', body: { parent_id: 'inbox' } }, 'id'],
	['nodes.update', { id: 'today', body: { name: 'a' } }, 'id'],
	['nodes.complete', { id: 'today' }, 'id'],
	['nodes.uncomplete', { id: 'today' }, 'id'],
	[
		'nodes.mirror',
		{
			id: 'today',
			body: { parent_id: '5b401959-4740-4e1a-905a-62a961daa8c9' },
		},
		'id',
	],
	['nodes.deleteMirror', { id: 'today' }, 'id'],
	['nodes.delete', { id: 'calendar' }, 'id'],
	['nodes.move', { id: 'calendar', body: { parent_id: 'inbox' } }, 'id'],
	['nodes.update', { id: 'calendar', body: { name: 'a' } }, 'id'],
	['nodes.complete', { id: 'calendar' }, 'id'],
	['nodes.uncomplete', { id: 'calendar' }, 'id'],
	[
		'nodes.mirror',
		{
			id: 'calendar',
			body: { parent_id: '5b401959-4740-4e1a-905a-62a961daa8c9' },
		},
		'id',
	],
	['nodes.deleteMirror', { id: 'calendar' }, 'id'],
	['nodes.delete', { id: 'None' }, 'id'],
	['nodes.move', { id: 'None', body: { parent_id: 'inbox' } }, 'id'],
	['nodes.update', { id: 'None', body: { name: 'a' } }, 'id'],
	['nodes.complete', { id: 'None' }, 'id'],
	['nodes.uncomplete', { id: 'None' }, 'id'],
	[
		'nodes.mirror',
		{ id: 'None', body: { parent_id: '5b401959-4740-4e1a-905a-62a961daa8c9' } },
		'id',
	],
	['nodes.deleteMirror', { id: 'None' }, 'id'],
	['nodes.delete', { id: '2026' }, 'id'],
	['nodes.move', { id: '2026', body: { parent_id: 'inbox' } }, 'id'],
	['nodes.update', { id: '2026', body: { name: 'a' } }, 'id'],
	['nodes.complete', { id: '2026' }, 'id'],
	['nodes.uncomplete', { id: '2026' }, 'id'],
	[
		'nodes.mirror',
		{ id: '2026', body: { parent_id: '5b401959-4740-4e1a-905a-62a961daa8c9' } },
		'id',
	],
	['nodes.deleteMirror', { id: '2026' }, 'id'],
	['nodes.delete', { id: 'https://workflowy.com/#/today' }, 'id'],
	[
		'nodes.move',
		{ id: 'https://workflowy.com/#/today', body: { parent_id: 'inbox' } },
		'id',
	],
	[
		'nodes.update',
		{ id: 'https://workflowy.com/#/today', body: { name: 'a' } },
		'id',
	],
	['nodes.complete', { id: 'https://workflowy.com/#/today' }, 'id'],
	['nodes.uncomplete', { id: 'https://workflowy.com/#/today' }, 'id'],
	[
		'nodes.mirror',
		{
			id: 'https://workflowy.com/#/today',
			body: { parent_id: '5b401959-4740-4e1a-905a-62a961daa8c9' },
		},
		'id',
	],
	['nodes.deleteMirror', { id: 'https://workflowy.com/#/today' }, 'id'],
	[
		'nodes.mirror',
		{ id: 'd8754237b505', body: { parent_id: 'inbox' } },
		'body.parent_id',
	],
	['nodes.update', { id: 'd8754237b505', body: {} }, 'body'],
	['nodes.create', { body: { name: 'a', position: -1 } }, 'body.position'],
	['nodes.move', { id: 'd8754237b505', body: {} }, 'body.parent_id'],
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
it('takes the pasted address of a node wherever an ID goes', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ status: 'ok' }),
	);
	await call('nodes.complete', { id: 'https://workflowy.com/#/d8754237b505' });
	expect(String(spy.mock.calls[0]![0])).toBe(
		'https://workflowy.com/api/v1/nodes/d8754237b505/complete',
	);
	// Workflowy reads whole addresses itself in these places.
	const parent_id = 'https://workflowy.com/#/d8754237b505';
	await call('nodes.move', { id: 'd8754237b505', body: { parent_id } });
	expect(JSON.parse(String(spy.mock.calls[1]![1]?.body))).toEqual({
		parent_id,
	});
});
it('waits until the minute is over', async () => {
	jest.spyOn(Date, 'now').mockReturnValue(1795098540_000);
	mock().mockResolvedValueOnce(
		Response.json(
			{},
			{ status: 429, headers: { 'X-RateLimit-Reset': '1795098580' } },
		),
	);
	const error = await refusal(cases.find((c) => c.id === 'nodes.export')!);
	expect(error).toMatchObject({ status: 429, retryAfter: 40_000 });
});
it('returns text exactly as it was written, and saves it unchanged', async () => {
	const name =
		'<a href="https://example.com/reset-password/x?token=abc">code 123456</a>';
	const spy = mock()
		.mockResolvedValueOnce(
			Response.json({ node: { id: '1', name, note: 'secret: a' } }),
		)
		.mockResolvedValueOnce(Response.json({ status: 'ok' }));
	const { node } = (await call('nodes.get', { id: '1' })) as { node: Json };
	expect(node).toEqual({ id: '1', name, note: 'secret: a' });
	await call('nodes.update', {
		id: 'd8754237b505',
		body: { name: node.name! },
	});
	expect(JSON.parse(String(spy.mock.calls[1]![1]?.body))).toEqual({ name });
});
it('keeps the sentence of an older error shape out of the message', async () => {
	mock().mockResolvedValueOnce(
		Response.json({ errors: 'private sentence' }, { status: 404 }),
	);
	const { message } = await refusal(byRisk('read'));
	expect(message).toContain('failed with 404. Not found.');
	expect(message).not.toContain('private');
});
it('reads an empty outline', async () => {
	mock().mockResolvedValueOnce(Response.json({ nodes: [] }));
	expect(await call('nodes.list', {})).toEqual({ nodes: [] });
});
it('takes a word for what it reads, and only ok for a finished change', async () => {
	const spy = mock()
		.mockResolvedValueOnce(Response.json({ node: { id: '1' } }))
		.mockResolvedValueOnce(Response.json({ status: 'failed' }));
	await call('nodes.get', { id: 'today' });
	expect(String(spy.mock.calls[0]![0])).toMatch(/nodes\/today$/);
	await expect(call('nodes.complete', { id: 'd8754237b505' })).rejects.toThrow(
		'accepted nodes.complete, but its reply was unexpected',
	);
});
