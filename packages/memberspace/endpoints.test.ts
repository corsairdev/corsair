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
		reply(
			c.response,
			byId[c.id]!.paged
				? {
						headers: {
							'X-Has-More-Items-After': 'true',
							'X-Next-Cursor': 'eyJpZCI6MTczfQ',
						},
					}
				: undefined,
		),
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
		'Invalid MemberSpace',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ errors: [{ path: 'base', code: 'rateLimited', message: 'private' }] },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('rateLimited');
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
			{
				errors: [
					{ path: 'metadata.private', code: 'invalid', message: 'private' },
					{ path: 'metadata[private]', code: 'invalid', message: 'private' },
					{ path: 'private', code: 'invalid', message: 'private' },
					{ path: 'a b', code: 'invalid', message: 'private' },
				],
			},
			{ status: 422 },
		),
	);
	const { message } = await refusal(byRisk('write'));
	expect(message).toContain('Fields: metadata.');
	expect(message).not.toContain('private');
});
it('does not take an empty answer or a refused token for a working sign-in', async () => {
	const check = cases.find((c) => c.id === 'sites.list')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json(
				{
					errors: [
						{ path: 'base', code: 'accessDenied', message: 'invalid token' },
					],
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
		expect(message).toContain('MemberSpace accepted ' + change.id);
		expect(message).toContain(text);
		expect(message).toContain('Check the outcome before retrying');
	}
});
it('does not return an error inside a 200 as a record', async () => {
	mock().mockImplementation(async () =>
		Response.json({
			errors: [{ path: 'base', code: 'x', message: 'private' }],
		}),
	);
	const error = await refusal(byRisk('read'));
	expect(error).toMatchObject({ status: 400 });
	expect(error.message).not.toContain('private');
});
it.each<[string, Json, string]>([
	[
		'memberMetadata.update',
		{ memberId: 1, body: { metadata: {} } },
		'body.metadata',
	],
	['members.list', { customSignupFieldValue: 'a' }, 'customSignupFieldId'],
	['members.list', { memberIds: [] }, 'memberIds'],
	['members.list', { limit: 500 }, 'limit'],
	['memberships.list', { renewsAfter: '2026-02-30T00:00:00Z' }, 'renewsAfter'],
	['memberEvents.list', { eventType: ['login'] }, 'eventType.0'],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
});

it('never retries a throttled write and warns after an uncertain one', async () => {
	const c = byRisk('write');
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
it('stops at the last page', async () => {
	mock().mockResolvedValueOnce(
		Response.json([], { headers: { 'X-Has-More-Items-After': 'false' } }),
	);
	expect(await call('members.list', {})).toEqual({ items: [] });
});
it('says that the member can read and change metadata', () => {
	for (const id of ['memberMetadata.get', 'memberMetadata.update'])
		expect(byId[id]!.description).toContain('keep private notes out');
});
it('takes an empty object for a member without metadata, and only there', async () => {
	mock().mockImplementation(async () => Response.json({}));
	expect(await call('memberMetadata.get', { memberId: 1 })).toEqual({});
	await expect(call('plans.get', { id: 1 })).rejects.toThrow(
		'Invalid or empty',
	);
});
it('returns metadata as it was saved, and saves it unchanged', async () => {
	const metadata = {
		success: false,
		error: 'the last import failed',
		secret: 'a',
		token: 'https://example.org/reset?token=abc',
		list: [1, 'two', null],
	};
	const spy = mock().mockImplementation(async () => Response.json(metadata));
	const saved = await call('memberMetadata.get', { memberId: 1 });
	expect(saved).toEqual(metadata);
	await call('memberMetadata.update', {
		memberId: 1,
		body: { metadata: saved },
	});
	expect(JSON.parse(String(spy.mock.calls[1]![1]?.body))).toEqual({ metadata });
});
it('takes metadata that looks like an error for what it is', async () => {
	const stored = { success: false, errors: ['a'] };
	mock().mockImplementation(async () => Response.json(stored));
	const body = { metadata: { errors: ['a'] } };
	expect(await call('memberMetadata.get', { memberId: 1 })).toEqual(stored);
	expect(await call('memberMetadata.update', { memberId: 1, body })).toEqual(
		stored,
	);
});
it('repeats a list in the query with brackets', async () => {
	const spy = mock().mockResolvedValueOnce(Response.json([]));
	await call('members.list', { memberIds: [1234, 2345] });
	expect(decodeURIComponent(String(spy.mock.calls[0]![0]))).toContain(
		'?memberIds[]=1234&memberIds[]=2345',
	);
});
