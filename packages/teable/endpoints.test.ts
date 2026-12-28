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
const hash = 'hashed-share-password:v1:abc';
const shared = (id: Value) => ({
	id,
	shareMeta: { password: hash, includeRecords: true, allowCopy: true },
});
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
	const spy = mock();
	const reads = c.id === 'views.updateShare' ? 1 : 0;
	if (reads) spy.mockResolvedValueOnce(Response.json(shared(c.args.viewId!)));
	spy.mockResolvedValueOnce(
		reply(c.response, c.status ? { status: c.status } : undefined),
	);
	expect(await call(c.id, c.args)).toEqual(
		byId[c.id]!.empty ? null : (c.result ?? c.response),
	);
	expect(spy).toHaveBeenCalledTimes(reads + 1);
	// The stand-in takes any request. A real fetch refuses some, such as a GET with a body.
	for (const [target, options] of spy.mock.calls)
		expect(() => new Request(target, options)).not.toThrow();
	const [url, init] = spy.mock.calls.at(-1)!;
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
		// These have a file of their own.
		...([
			[
				'records.uploadAttachment',
				{
					tableId: 'tblR8kT2pVqXyZ1aBcD',
					recordId: 'recR8kT2pVqXyZ1aBcD',
					fieldId: 'fldR8kT2pVqXyZ1aBcD',
					file: 'https://example.org/photo.jpg',
				},
				'/table/{tableId}/record/{recordId}/{fieldId}/uploadAttachment',
			],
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
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid Teable',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ message: 'private', status: 429, code: 'too_many_requests' },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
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
		.mockResolvedValueOnce(
			Response.json(
				{ message: 'Unauthorized', status: 401, code: 'unauthorized' },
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
		expect(message).toContain('Teable accepted ' + change.id);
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
	'bases.duplicate',
	'nodes.move',
	'bases.delete',
	'tables.delete',
	'fields.convert',
	'fields.fillWithAi',
	'views.share',
	'views.setFilter',
	'views.setColumns',
	'records.clickButton',
	'records.submitForm',
	'comments.create',
	'automations.setActive',
	'routines.runNow',
	'spaces.invite',
	'views.updateShare',
	'folders.delete',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'records.deleteMany',
		{ tableId: 'tblR8kT2pVqXyZ1aBcD', recordIds: [] },
		'recordIds',
	],
	[
		'records.updateMany',
		{ tableId: 'tblR8kT2pVqXyZ1aBcD', body: { records: [] } },
		'body.records',
	],
	['records.list', { tableId: 'tblR8kT2pVqXyZ1aBcD', take: 1001 }, 'take'],
	[
		'records.list',
		{
			tableId: 'tblR8kT2pVqXyZ1aBcD',
			filter: {
				conjunction: 'and',
				filterSet: [{ fieldId: 'fld1', operator: 'equals' }],
			},
		},
		'filter.filterSet.0',
	],
	[
		'records.getHistory',
		{
			tableId: 'tblR8kT2pVqXyZ1aBcD',
			recordId: 'rec1',
			startDate: '2026-02-30T00:00:00Z',
		},
		'startDate',
	],
	[
		'fields.create',
		{
			tableId: 'tblR8kT2pVqXyZ1aBcD',
			body: { type: 'singleLineText', aiConfig: { type: 'summary' } },
		},
		'body',
	],
	['bases.update', { baseId: 'bse1', body: {} }, 'body'],
	[
		'views.create',
		{
			tableId: 'tblR8kT2pVqXyZ1aBcD',
			body: { type: 'grid', enableShare: true },
		},
		'body',
	],
	[
		'spaces.invite',
		{ spaceId: 'spc1', body: { emails: ['s***@example.org'], role: 'viewer' } },
		'body.emails.0',
	],
	[
		'automations.setActive',
		{ baseId: 'bse1', workflowId: 'wfl1', body: { method: 'discard' } },
		'body.method',
	],
	[
		'records.list',
		{
			tableId: 'tblR8kT2pVqXyZ1aBcD',
			filter: {
				conjunction: 'and',
				filterSet: [{ fieldId: 'fld1', operator: 'contains' }],
			},
		},
		'filter.filterSet.0',
	],
	[
		'records.list',
		{
			tableId: 'tblR8kT2pVqXyZ1aBcD',
			filter: {
				conjunction: 'and',
				filterSet: [{ fieldId: 'fld1', operator: 'isGreater', value: null }],
			},
		},
		'filter.filterSet.0',
	],
	[
		'records.list',
		{
			tableId: 'tblR8kT2pVqXyZ1aBcD',
			filter: {
				conjunction: 'and',
				filterSet: [{ fieldId: 'fld1', operator: 'isAnyOf', value: [] }],
			},
		},
		'filter.filterSet.0',
	],
	[
		'views.setFilter',
		{
			tableId: 'tblR8kT2pVqXyZ1aBcD',
			viewId: 'viw1',
			body: { filter: { conjunction: 'and', filterSet: [] } },
		},
		'body.filter.filterSet',
	],
	[
		'fields.convert',
		{
			tableId: 'tblR8kT2pVqXyZ1aBcD',
			fieldId: 'fld1',
			body: { type: 'singleSelect' },
		},
		'body.options',
	],
	[
		'nodes.move',
		{ baseId: 'bse1', nodeId: 'bno1', body: { anchorId: 'bno2' } },
		'body.anchorId',
	],
	[
		'records.deleteMany',
		{
			tableId: 'tblR8kT2pVqXyZ1aBcD',
			recordIds: [
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
				'rec1',
			],
		},
		'recordIds',
	],
	[
		'views.updateShare',
		{
			tableId: 'tblR8kT2pVqXyZ1aBcD',
			viewId: 'viw1',
			body: { password: 'short' },
		},
		'body.password',
	],
	[
		'views.updateShare',
		{
			tableId: 'tblR8kT2pVqXyZ1aBcD',
			viewId: 'viw1',
			body: { password: 'hashed-share-password:v1:abc' },
		},
		'body.password',
	],
	[
		'views.updateShare',
		{ tableId: 'tblR8kT2pVqXyZ1aBcD', viewId: 'viw1', body: {} },
		'body',
	],
	[
		'views.updateShare',
		{ tableId: 'tblR8kT2pVqXyZ1aBcD', viewId: 'viw1', body: { submit: {} } },
		'body.submit.requireLogin',
	],
	[
		'records.list',
		{ tableId: 'tblR8kT2pVqXyZ1aBcD', selectedRecordIds: [] },
		'selectedRecordIds',
	],
	[
		'records.list',
		{ tableId: 'tblR8kT2pVqXyZ1aBcD', projection: [] },
		'projection',
	],
	[
		'records.get',
		{ tableId: 'tblR8kT2pVqXyZ1aBcD', recordId: 'rec1', projection: [] },
		'projection',
	],
	[
		'records.listHistory',
		{ tableId: 'tblR8kT2pVqXyZ1aBcD', createdByIds: [] },
		'createdByIds',
	],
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
describe('changing a public link', () => {
	const ids = { tableId: 'tbl1', viewId: 'viw1' };
	const change = async (body: Json, view: Value) => {
		const spy = mock()
			.mockResolvedValueOnce(Response.json(view))
			.mockResolvedValueOnce(new Response(''));
		const result = await call('views.updateShare', { ...ids, body });
		return {
			result,
			sent: JSON.parse(String(spy.mock.calls.at(-1)![1]?.body)),
		};
	};
	it('keeps the password and the other settings', async () => {
		const { result, sent } = await change({ allowCopy: false }, shared('viw1'));
		expect(sent).toEqual({
			password: hash,
			includeRecords: true,
			allowCopy: false,
		});
		expect(result).toBeNull();
	});
	it('sets a new password, and removes it only for null', async () => {
		const set = await change({ password: 'new-password' }, shared('viw1'));
		expect(set.sent.password).toBe('new-password');
		const { sent } = await change({ password: null }, shared('viw1'));
		expect(sent).toEqual({ includeRecords: true, allowCopy: true });
	});
	it('keeps what a group of settings has beside the one that changes', async () => {
		const submit = { requireLogin: true, note: 'a' };
		const view = { id: 'viw1', shareMeta: { password: hash, submit } };
		const { sent } = await change({ submit: { requireLogin: false } }, view);
		expect(sent.submit).toEqual({ requireLogin: false, note: 'a' });
		const other = await change({ allowCopy: true }, view);
		expect(other.sent.submit).toEqual(submit);
	});
	it('takes a link without settings', async () => {
		const { sent } = await change({ allowCopy: true }, { id: 'viw1' });
		expect(sent).toEqual({ allowCopy: true });
	});
	it('changes nothing when the present settings cannot be read', async () => {
		const spy = mock().mockImplementation(async () =>
			Response.json({ id: 'viw2' }),
		);
		await expect(
			call('views.updateShare', { ...ids, body: { allowCopy: true } }),
		).rejects.toThrow('changed nothing');
		expect(spy).toHaveBeenCalledTimes(1);
	});
});
it('leaves the input of a step out of a run', async () => {
	const step = { id: 's1', status: 'success', outputRaw: { ok: true } };
	mock().mockResolvedValueOnce(
		Response.json([
			{
				...step,
				inputRaw: { headers: { Authorization: 'Bearer private' } },
				inputVariables: { token: 'private' },
			},
		]),
	);
	const ids = { baseId: 'bse1', workflowId: 'wfl1', runId: 'wrn1' };
	expect(await call('automations.getRun', ids)).toEqual([step]);
});
