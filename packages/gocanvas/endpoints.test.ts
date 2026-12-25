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
		reply(c.response, {
			...(c.status ? { status: c.status } : {}),
			...(byId[c.id]!.paged
				? {
						headers: {
							'current-page': '1',
							total_pages: '5',
							'total-count': '500',
						},
					}
				: {}),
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
		'Invalid GoCanvas',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ errors: ['private'], error_id: 'b7f0a2c4-5e31' },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('b7f0a2c4-5e31');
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
			Response.json({ error: 'Bearer token not authorized.' }, { status: 401 }),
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
		expect(message).toContain('GoCanvas accepted ' + change.id);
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
	'submissions.saveDraft',
	'submissions.uploadFile',
	'dispatches.create',
	'forms.update',
	'forms.assignUser',
	'departments.addUser',
	'groups.replaceAssignments',
	'submissions.create',
	'submissions.update',
	'submissions.replace',
	'submissions.assign',
	'submissions.advanceWorkflow',
	'users.create',
	'users.setEnabled',
	'users.changePassword',
	'formWebhooks.create',
	'formWebhooks.sendTest',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'referenceData.updateRows',
		{
			reference_data_id: 1,
			body: { headers: [' GC_row_index', 'Name'], rows: [['3', '']] },
		},
		'body.rows',
	],
	[
		'referenceData.updateRows',
		{
			reference_data_id: 1,
			body: { headers: ['gc_row_index', 'gc_row_index'], rows: [['', '3']] },
		},
		'body.rows',
	],
	[
		'customers.update',
		{
			customer_id: 1,
			body: { customer_type: 'business', business_name: 'a', site_ids: [] },
		},
		'body.site_ids',
	],
	[
		'referenceData.updateRows',
		{
			reference_data_id: 1,
			body: { headers: ['gc_row_index', 'Name'], rows: [['3', '']] },
		},
		'body.rows',
	],
	[
		'referenceData.updateRows',
		{
			reference_data_id: 1,
			body: { headers: ['Name', 'gc_row_index'], rows: [[null, 3]] },
		},
		'body.rows',
	],
	['dispatches.list', {}, 'form_id'],
	[
		'submissions.list',
		{ form_id: 1, user_id: 2, user_email: 'a@example.org' },
		'user_email',
	],
	['submissions.list', { form_id: 1, status: 'handed-off' }, 'hand_off'],
	['submissions.list', { form_id: 1, start_date: '2026-02-30' }, 'start_date'],
	[
		'locations.list',
		{ start_date: '2026-01-01', end_date: '2026-02-01' },
		'end_date',
	],
	[
		'dispatches.create',
		{ body: { form_id: 1, dispatch_type: 'scheduled_dispatch' } },
		'body.scheduled_at',
	],
	[
		'dispatches.create',
		{
			body: {
				form_id: 1,
				dispatch_type: 'scheduled_dispatch',
				scheduled_at: 'x',
				scheduled_end: 'x',
			},
		},
		'body.scheduled_at',
	],
	[
		'dispatches.create',
		{
			body: {
				form_id: 1,
				dispatch_type: 'scheduled_dispatch',
				scheduled_at: '2/30/2026 8:00:00 AM',
				scheduled_end: '3/1/2026 8:00:00 AM',
			},
		},
		'body.scheduled_at',
	],
	['forms.create', { body: { name: 'x', status: 'published' } }, 'body'],
	[
		'submissions.saveNewDraft',
		{
			body: {
				guid: 'a',
				form: { id: 1 },
				responses: [],
				recipients: ['a@example.org'],
			},
		},
		'body',
	],
	[
		'submissions.saveDraft',
		{ submission_id: 1, body: { responses: [{ value_id: 1, delete: true }] } },
		'body.responses.0',
	],
	['submissions.replace', { submission_id: 1, body: {} }, 'body.responses'],
	[
		'submissions.update',
		{
			submission_id: 1,
			body: { responses: [{ value_id: 1, updated: false, value: 'x' }] },
		},
		'body.responses.0.updated',
	],
	['groups.updateDetails', { group_id: 1, body: { members: [] } }, 'body'],
	['users.update', { user_id: 1, body: { enabled: false } }, 'body'],
	[
		'referenceData.updateRows',
		{ reference_data_id: 1, body: { headers: ['a', 'b'], rows: [['1']] } },
		'body.rows',
	],
	[
		'companyWebhooks.create',
		{
			body: {
				event_type: 'submission_create',
				format: 'json',
				push_url: 'https://***@example.org/hook',
			},
		},
		'body.push_url',
	],
	[
		'formWebhooks.create',
		{
			form_id: 1,
			body: {
				event_type: 'submission_create',
				format: 'json',
				push_url: 'http://example.org',
			},
		},
		'body.push_url',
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
	[{ errors: ['No seats available'] }, 'The company has no free seat'],
	[
		{ errors: ['You are not assigned to this form'] },
		'You must be assigned to this form first',
	],
	[
		{ error: 'Submission guid must be unique.' },
		'A submission with this GUID exists already, so it was sent before',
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
it('hides the password and the query of a webhook address', async () => {
	const row = (push_url: string) => ({ id: 1, push_url });
	mock().mockResolvedValueOnce(
		Response.json([
			row('https://sam:secret@example.org/hook?token=abc&x=1'),
			row('https://example.org/hook'),
		]),
	);
	const reply = await call('companyWebhooks.list', {});
	expect(reply).toMatchObject({
		items: [
			row('https://***@example.org/hook?token=***&x=***'),
			row('https://example.org/hook'),
		],
	});
});
it('returns answers exactly as people gave them', async () => {
	const record = {
		id: 1,
		responses: [
			{ id: 2, value: 'https://example.org/reset?token=abc', label: 'secret' },
			{ id: 3, value: 'Your code is 123456', label: 'authorization' },
		],
	};
	mock().mockResolvedValueOnce(Response.json(record));
	expect(await call('submissions.get', { submission_id: 1 })).toEqual(record);
});
it('checks who holds a submission after assigning it', () => {
	const { output } = endpointSchemas['submissions.assign'];
	const reply = (next: Json | number | null) =>
		output.safeParse({ next_assigned_workflow_user_id: next }).success;
	expect([reply(843211), reply(null), reply({})]).toEqual([true, true, false]);
});
