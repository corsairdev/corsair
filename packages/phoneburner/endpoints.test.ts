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
		'Invalid PhoneBurner',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{
				http_status: 429,
				status: 'error',
				debug_codes: [{ code: 42900, reason: 'private' }],
				custom_messages: ['private'],
			},
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('42900');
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
	const check = cases.find((c) => c.id === 'members.getCurrent')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json(
				{
					http_status: 401,
					status: 'error',
					debug_codes: [{ code: 40108, reason: 'Invalid oauth token' }],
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
		expect(message).toContain('PhoneBurner accepted ' + change.id);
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
	'contacts.upsert',
	'contacts.transfer',
	'contacts.deletePermanently',
	'contactPhones.replaceAll',
	'dialSessions.launch',
	'doNotCall.remove',
	'members.create',
	'customFields.changeType',
	'groups.setMembers',
	'webhookUrls.create',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'contacts.update',
		{ contact_id: 1318004417, body: { city: 'Austin' } },
		'body.first_name',
	],
	[
		'contacts.create',
		{ body: { phone: '5125550143', email: 'a@example.org' } },
		'body.email_double_opt_status',
	],
	[
		'contacts.upsert',
		{ body: { phone: '5125550143', email: 'a@example.org' } },
		'body.email_double_opt_status',
	],
	[
		'dialSessions.launch',
		{
			body: {
				preview_mode: 1,
				contacts: [{ phone: '5125550143', email: 'a@example.org' }],
			},
		},
		'body.contacts.0.email_double_opt_status',
	],
	[
		'dialSessions.launch',
		{ body: { contact_user_ids: [1318004417] } },
		'body.preview_mode',
	],
	[
		'contacts.update',
		{
			contact_id: 1318004417,
			body: {
				first_name: 'a',
				ad_code: '',
				custom_fields: [{ id: 7781, value: '--' }],
			},
		},
		'body.custom_fields.0.value',
	],
	[
		'contacts.create',
		{ body: { phone: '5125550143', custom_fields: [{ type: 1, value: 'x' }] } },
		'body.custom_fields.0.id',
	],
	[
		'contactFields.set',
		{ contact_id: 1318004417, custom_field_id: 1, body: { value: '--' } },
		'body.value',
	],
	[
		'contacts.update',
		{
			contact_id: 1318004417,
			body: { first_name: 'a', ad_code: '', phone: '' },
		},
		'body.phone',
	],
	['contacts.create', { body: { phone: '5125550143', removed: 1 } }, 'body'],
	[
		'contacts.create',
		{ body: { phone: '5125550143', on_duplicate: 'update' } },
		'body',
	],
	[
		'contacts.trashMany',
		{ body: { contact_user_ids: [] } },
		'body.contact_user_ids',
	],
	['contacts.trash', { contact_id: 0 }, 'contact_id'],
	[
		'contactEmails.replaceAll',
		{ contact_id: 1318004417, body: { emails: [] } },
		'body.emails',
	],
	['customFields.update', { custom_field_id: 1, body: { type: 3 } }, 'body'],
	['members.update', { user_id: 1, body: { password: 'x' } }, 'body'],
	[
		'folders.delete',
		{ folder_id: '13186', move_folder_id: 13186 },
		'move_folder_id',
	],
	['numbers.getPrice', { number_id: '5125550143x' }, 'number_id'],
	[
		'contactPhones.replaceAll',
		{
			contact_id: 1318004417,
			body: {
				phones: [{ phone_number: '5125550143', type: 3, is_primary: false }],
			},
		},
		'body.phones',
	],
	[
		'webhookUrls.create',
		{ body: { type: 'sms_message', uri: 'https://example.org/***' } },
		'body.uri',
	],
	['dialSessions.launch', { body: { preview_mode: 1 } }, 'body.contacts'],
	[
		'webhookUrls.create',
		{ body: { type: 'sms_message', uri: 'http://example.org' } },
		'body.uri',
	],
	[
		'webhookUrls.create',
		{ body: { type: 'contact_activity', uri: 'https://example.org' } },
		'body.activities',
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
it('leaves out the tokens of team members', async () => {
	const member = { user_id: '1302441875', first_name: 'Drew' };
	const oauth = { bearer_token: 'private-token', expires: '1795017600' };
	mock().mockResolvedValueOnce(
		Response.json({ members: { members: [{ ...member, oauth }] } }),
	);
	expect(await call('members.list', {})).toEqual({
		members: { members: [member] },
	});
	const change = { user_id: 1, body: { last_name: 'Lee' } };
	const replies: [string, Json, object][] = [
		['members.get', { user_id: 1 }, [{ ...member, oauth }]],
		[
			'members.create',
			cases.find((c) => c.id === 'members.create')!.args,
			{ ...member, oauth },
		],
		['members.update', change, { ...member, oauth }],
	];
	for (const [id, args, members] of replies) {
		mock().mockResolvedValueOnce(Response.json({ members: { members } }));
		const shown = JSON.stringify(await call(id, args));
		expect(shown).toContain('Drew');
		expect(shown).not.toContain('private-token');
	}
});
it('names the contacts that a new one would duplicate', async () => {
	mock().mockResolvedValueOnce(
		Response.json(
			{
				http_status: 409,
				status: 'error',
				custom_messages: ['private'],
				duplicates: [1352900417, 'private'],
			},
			{ status: 409 },
		),
	);
	const error: Error = await call('contacts.create', {
		body: { phone: '5125550143' },
	}).then(
		() => new Error('was not refused'),
		(e) => e,
	);
	expect(error.message).toContain('Contacts that match: 1352900417.');
	expect(error.message).not.toContain('private');
});
it('reads a refusal in the envelope of PhoneBurner, also in a 200', async () => {
	const body = {
		http_status: 409,
		status: 'error',
		debug_codes: [{ code: 40010, reason: 'private' }],
		custom_messages: ['private'],
	};
	for (const status of [409, 200]) {
		mock().mockResolvedValueOnce(Response.json(body, { status }));
		const error = await refusal(byRisk('write'));
		expect(error).toMatchObject({ status: 409 });
		expect(error.message).toContain('(40010)');
		expect(error.message).not.toContain('private');
	}
});
it('leaves member tokens out of a list inside a list too', async () => {
	const member = { user_id: 1, oauth: { bearer_token: 'private' } };
	mock().mockResolvedValueOnce(
		Response.json({ members: { members: [[member]], total_results: 1 } }),
	);
	expect(await call('members.list', {})).toEqual({
		members: { members: [[{ user_id: 1 }]], total_results: 1 },
	});
});
it('does not call a launch without its link done', async () => {
	const c = cases.find((x) => x.id === 'dialSessions.launch')!;
	for (const dialsessions of [{}, { redirect_url: 5 }]) {
		mock().mockResolvedValueOnce(
			Response.json({ dialsessions }, { status: 201 }),
		);
		expect((await refusal(c)).message).toContain(
			'Check the outcome before retrying',
		);
	}
});
