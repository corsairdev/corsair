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
const credential = (key: string) =>
	JSON.stringify({ key, workspace: 'sv25cxf2' });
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
// These look at the table before they write to it.
const LOOKS = [
	'records.create',
	'records.createMany',
	'records.update',
	'records.updateMany',
	'records.replace',
	'records.replaceMany',
	'records.delete',
	'records.deleteMany',
	'records.restore',
	'files.attach',
];
const TABLE = { id: '6451093119bcf22befaed847', slug: 's61az3ub' };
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
	const spy = mock();
	const looks = LOOKS.includes(c.id);
	if (looks) {
		// The first write to a table looks at it.
		c = {
			...c,
			url: c.url.replace(TABLE.id, 'table-' + c.id),
			args: { ...c.args, tableId: 'table-' + c.id },
		};
		spy.mockResolvedValueOnce(Response.json(TABLE));
	}
	spy.mockResolvedValueOnce(
		c.response === null
			? new Response('')
			: reply(c.response, c.status ? { status: c.status } : undefined),
	);
	expect(await call(c.id, c.args)).toEqual(
		byId[c.id]!.empty ? null : (c.result ?? c.response),
	);
	expect(spy).toHaveBeenCalledTimes(looks ? 2 : 1);
	const [url, init] = spy.mock.calls.at(-1)!;
	expect(String(url)).toBe(c.url);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	// The mock takes anything. A real fetch refuses a GET with a body, for example.
	for (const [address, options] of spy.mock.calls)
		expect(() => new Request(address, options)).not.toThrow();
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Token ' + key);
	expect(headers.get('ACCOUNT-ID')).toBe('sv25cxf2');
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
		'Invalid SmartSuite',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ code: 'throttled', err: 'private' },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('throttled');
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
			{ page_size: ['"5" private'], 'a b': ['private'] },
			{ status: 422 },
		),
	);
	const { message } = await refusal(byRisk('destructive'));
	expect(message).toContain('Fields: page_size.');
	expect(message).not.toContain('private');
});
it('does not take an empty answer or a refused token for a working sign-in', async () => {
	const check = cases.find((c) => c.id === 'solutions.list')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json('Account ID abcd1234 is not valid', { status: 400 }),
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
		expect(message).toContain('SmartSuite accepted ' + change.id);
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
			[{ err: 'private' }, 400],
			[{ success: false }, 400],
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
	'comments.create',
	'files.attach',
	'records.replace',
	'records.replaceMany',
	'fields.update',
	'files.createPublicUrl',
	'comments.assign',
	'views.createShared',
	'members.update',
	'solutions.copyToWorkspace',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'comments.list',
		{ next: 'https://example.org/api/v1/comments/?page=2' },
		'next',
	],
	[
		'views.createShared',
		{
			body: {
				application: '6451093119bcf22befaed847',
				solution: '645570f23f026ab0fbd0f60c',
				label: 'Open work',
				view_mode: 'grid',
				sharing_enabled: true,
				sharing_password: 'a',
			},
		},
		'body',
	],
	['records.update', { tableId: '1', recordId: '2', body: {} }, 'body'],
	[
		'records.updateMany',
		{ tableId: '1', body: { items: [{ title: 'a' }] } },
		'body.items.0.*',
	],
	['records.deleteMany', { tableId: '1', body: { items: [] } }, 'body.items'],
	[
		'records.deleteMany',
		{ tableId: '1', body: { items: [{ id: '1' }] } },
		'body.items.0',
	],
	[
		'views.create',
		{
			body: {
				application: '6451093119bcf22befaed847',
				solution: '645570f23f026ab0fbd0f60c',
				label: 'Open work',
				view_mode: 'grid',
				sharing_enabled: true,
			},
		},
		'body',
	],
	[
		'comments.create',
		{
			body: {
				application: '640a3811c9d3ea77099331e7',
				record: '640a385d0a86e2924f8dd382',
				message: { html: '<b>A test</b>' },
				assigned_to: '63a1f65723aaf6bcb564b1f1',
			},
		},
		'body',
	],
	['members.updateProfile', { memberId: '1', body: { role: '1' } }, 'body'],
	[
		'webhooks.create',
		{
			body: {
				webhook: {
					locator: { solution_id: '645570f23f026ab0fbd0f60c' },
					kinds: ['RECORD_CREATED'],
					filter: {},
					notification_status: { enabled: { url: 'https://example.org/hook' } },
				},
			},
		},
		'body.webhook.filter',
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
it('says that the workspace ID is wrong, as a failed sign-in', async () => {
	mock().mockResolvedValueOnce(
		new Response('Account ID abcd1234 is not valid', { status: 400 }),
	);
	const error = await refusal(byRisk('read'));
	expect(error).toMatchObject({ status: 401 });
	expect(error.message).toContain('Check the workspace ID');
	expect(error.message).not.toContain('abcd1234');
});
it('waits 30 seconds after a 429 without a time', async () => {
	mock().mockResolvedValueOnce(Response.json({}, { status: 429 }));
	expect(await refusal(byRisk('read'))).toMatchObject({ retryAfter: 30_000 });
});
it('keeps the password and the key of a shared solution inside', async () => {
	const shared = {
		id: '1',
		name: 'A',
		sharing_hash: 'private',
		sharing_password: 'private',
	};
	mock()
		.mockResolvedValueOnce(Response.json([shared]))
		.mockResolvedValueOnce(Response.json(shared));
	expect(await call('solutions.list', {})).toEqual([{ id: '1', name: 'A' }]);
	expect(await call('solutions.get', { solutionId: '1' })).toEqual({
		id: '1',
		name: 'A',
	});
});
it('returns records exactly as they are, and saves them unchanged', async () => {
	const record = {
		id: '1',
		title: 'code 123456 https://example.com/reset-password/x?token=abc',
		error: 'the import failed',
		success: false,
		secret: 'a',
		sharing_password: 'mine',
		s251d4318b: null,
	};
	const spy = mock().mockImplementation(async () =>
		Response.json({ ...record, slug: 's61az3ub' }),
	);
	const args = { tableId: 'exact', recordId: '1' };
	expect(await call('records.get', args)).toMatchObject(record);
	await call('records.update', { ...args, body: record });
	expect(JSON.parse(String(spy.mock.calls[2]![1]?.body))).toEqual(record);
});
it('reads empty lists', async () => {
	mock()
		.mockResolvedValueOnce(Response.json([]))
		.mockResolvedValueOnce(
			Response.json({ total: 0, offset: 0, limit: 0, items: [] }),
		)
		.mockResolvedValueOnce(Response.json({ events: [], next_page_token: '' }));
	expect(await call('solutions.list', {})).toEqual([]);
	expect(await call('records.list', { tableId: 't' })).toMatchObject({
		items: [],
	});
	const body = { webhook_id: '1' };
	expect(await call('webhooks.listEvents', { body })).toMatchObject({
		events: [],
	});
});
it('reads a table without an ID when only some fields were asked for', async () => {
	mock()
		.mockResolvedValueOnce(Response.json([{ name: 'Tasks' }]))
		.mockResolvedValueOnce(Response.json({ name: 'Tasks' }));
	const fields = ['name'];
	expect(await call('tables.list', { fields })).toEqual([{ name: 'Tasks' }]);
	expect(await call('tables.get', { tableId: '1', fields })).toEqual({
		name: 'Tasks',
	});
});
it('follows the address of the next page of comments', async () => {
	const next =
		'https://app.smartsuite.com/api/v1/comments/?record=1&cursor=abc%3D';
	const spy = mock()
		.mockResolvedValueOnce(Response.json({ count: null, next, results: [] }))
		.mockResolvedValueOnce(
			Response.json({ count: null, next: null, results: [] }),
		);
	const page = (await call('comments.list', { record: '1' })) as {
		next: string;
	};
	await call('comments.list', { next: page.next });
	expect(String(spy.mock.calls[1]![0])).toBe(next);
});
it('shows only the host of a webhook address, and refuses that form back', async () => {
	const url = 'https://example.org/hook/key-in-path?token=1';
	const webhook = {
		webhook_id: '1',
		notification_status: { enabled: { url } },
	};
	const seen = { enabled: { url: 'https://example.org/***' } };
	mock()
		.mockResolvedValueOnce(Response.json({ webhooks: [webhook] }))
		.mockResolvedValueOnce(Response.json({ webhook }));
	expect(
		await call('webhooks.list', { body: { solution_id: '1' } }),
	).toMatchObject({
		webhooks: [{ notification_status: seen }],
	});
	expect(
		await call('webhooks.get', { body: { webhook_id: '1' } }),
	).toMatchObject({
		webhook: { notification_status: seen },
	});
	await expect(
		call('webhooks.create', {
			body: {
				webhook: {
					locator: { solution_id: '1' },
					kinds: ['RECORD_CREATED'],
					filter: { solution: {} },
					notification_status: seen,
				},
			},
		}),
	).rejects.toThrow('input at body.webhook.notification_status');
});
it.each(['teams', 'members'])(
	'keeps plain record writes out of the table of %s',
	async (slug) => {
		const spy = mock().mockImplementation(async () =>
			Response.json({ id: '1', slug }),
		);
		const at = { tableId: 'system-' + slug, recordId: '1' };
		for (const [id, args] of [
			['records.update', { ...at, body: { role: '1' } }],
			['records.create', { tableId: at.tableId, body: { name: 'A' } }],
			[
				'records.createMany',
				{ tableId: at.tableId, body: { items: [{ name: 'A' }] } },
			],
			[
				'records.updateMany',
				{ tableId: at.tableId, body: { items: [{ id: '1' }] } },
			],
			['records.replace', { ...at, body: { role: '1' } }],
			[
				'records.replaceMany',
				{ tableId: at.tableId, body: { items: [{ id: '1' }] } },
			],
			['records.delete', at],
			['records.deleteMany', { tableId: at.tableId, body: { items: ['1'] } }],
			['records.restore', at],
			[
				'files.attach',
				{ ...at, field: 'f', urls: ['https://example.org/a.png'] },
			],
		] as const)
			await expect(call(id, args as unknown as Json)).rejects.toThrow(
				'Nothing was changed',
			);
		expect(spy.mock.calls.every(([, init]) => init?.method === 'GET')).toBe(
			true,
		);
	},
);
it.each([null, [], {}, { slug: '' }, { slug: 5 }])(
	'does not write when the look at the table says %j',
	async (found) => {
		const spy = mock().mockImplementation(async () => Response.json(found));
		await expect(
			call('records.update', { tableId: 'odd', recordId: '1', body: { a: 1 } }),
		).rejects.toThrow('could not check which table');
		expect(spy).toHaveBeenCalledTimes(1);
	},
);
it('looks at a table once, and names no other table by its fields', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ id: '1', slug: 'projects' }),
	);
	const args = {
		tableId: 'mine',
		recordId: '1',
		body: { role: 'x', members: ['2'] },
	};
	await call('records.update', args);
	await call('records.update', args);
	expect(spy.mock.calls.map(([, init]) => init?.method)).toEqual([
		'GET',
		'PATCH',
		'PATCH',
	]);
	expect(String(spy.mock.calls[0]![0])).toContain(
		'/applications/mine/?fields=id&fields=slug',
	);
});
it('cuts the login off a webhook address too', async () => {
	const url = 'https://bob:pw123@example.org/hook?token=1';
	mock().mockResolvedValueOnce(
		Response.json({
			webhook: { webhook_id: '1', notification_status: { enabled: { url } } },
		}),
	);
	expect(
		JSON.stringify(await call('webhooks.get', { body: { webhook_id: '1' } })),
	).toContain('"https://example.org/***"');
});
it('looks at the table with a plain GET before it attaches a file', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ id: '1', slug: 'projects' }),
	);
	const urls = ['https://example.org/a.png'];
	await call('files.attach', {
		tableId: 'files',
		recordId: '1',
		field: 'f',
		urls,
	});
	const [look, change] = spy.mock.calls;
	expect(look![1]).toMatchObject({ method: 'GET', body: undefined });
	expect(change![1]?.method).toBe('PATCH');
	expect(JSON.parse(String(change![1]?.body))).toEqual({ f: urls, id: '1' });
});
