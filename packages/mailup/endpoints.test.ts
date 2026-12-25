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
const lists = {
	UnsubscribedOnEmailChannel: [4],
	PendingOnEmailChannel: [5],
	'UnsubscribedOnSmsChannel ': [6],
	PendingOnSmsChannel: [7],
};
// What the plugin reads before it sends one of these.
const readsBefore: Record<string, Value[]> = {
	'recipients.subscribe': [lists],
	'smsRecipients.subscribe': [lists],
	'smsMessages.sendToRecipient': [
		{ idMessage: 41 },
		{ Items: [lists] },
		{ Items: [] },
	],
	'trustedSenders.request': [
		{ Items: [{ EmailAddress: 'news@example.org', StatusCode: 0 }] },
	],
};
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
	const before = readsBefore[c.id] ?? [];
	for (const body of before) spy.mockResolvedValueOnce(Response.json(body));
	spy.mockResolvedValueOnce(
		reply(c.response, c.status ? { status: c.status } : undefined),
	);
	expect(await call(c.id, c.args)).toEqual(
		byId[c.id]!.empty ? null : (c.result ?? c.response),
	);
	expect(spy).toHaveBeenCalledTimes(before.length + 1);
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
		// These have a file of their own.
		...([
			[
				'messageAttachments.add',
				{
					list_id: 12,
					message_id: 12,
					slot: 1,
					file: 'https://example.org/brochure.pdf',
				},
				'/List/{list_id}/Email/{message_id}/Attachment/{slot}',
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
		'Invalid MailUp',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{
				ErrorCode: '429',
				ErrorDescription: 'private',
				ErrorName: 'TooManyRequests',
				ErrorStack: null,
			},
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('TooManyRequests');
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
				{
					ErrorCode: '401',
					ErrorDescription:
						'Authorization error (invalid_token): Invalid access token',
					ErrorName: 'Unauthorized',
					ErrorStack: null,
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
		expect(message).toContain('MailUp accepted ' + change.id);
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
	'smsRecipients.add',
	'smsRecipients.subscribe',
	'recipients.add',
	'recipients.addToGroup',
	'recipients.importToList',
	'recipients.importToGroup',
	'messages.sendToList',
	'messages.sendToRecipient',
	'smsMessages.sendToRecipient',
	'recipients.addWithConfirmation',
	'recipients.unsubscribe',
	'recipients.importAsUnsubscribed',
	'messages.update',
	'messages.setOnlineVisibility',
	'sendings.start',
	'lists.delete',
	'groups.empty',
	'trustedSenders.request',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'messages.sendToList',
		{ list_id: 1, message_id: 2, inGroups: [] },
		'inGroups',
	],
	[
		'messages.sendToList',
		{ list_id: 1, message_id: 2, datetime: '2027-02-30 09:00:00Z' },
		'datetime',
	],
	['messages.sendToList', { list_id: 0, message_id: 2 }, 'list_id'],
	['recipients.find', {}, 'email'],
	['recipients.importToList', { list_id: 1, body: [] }, 'body'],
	['recipients.unsubscribeFromLists', { recipient_id: 1, body: [] }, 'body'],
	[
		'recipients.listSubscribed',
		{ list_id: 1, filterby: 'Email=="a"' },
		'filterby',
	],
	[
		'recipients.add',
		{ list_id: 1, body: { Email: 'p***@example.com' } },
		'body.Email',
	],
	[
		'recipients.add',
		{ list_id: 1, body: { Email: 'a@example.com', ConfirmEmail: true } },
		'body',
	],
	['messages.create', { list_id: 1, body: { Subject: 'a' } }, 'body.Content'],
	['lists.create', { body: { Name: 'x' } }, 'body.Business'],
	[
		'messages.sendToList',
		{ list_id: 1, message_id: 2, datetime: 'undefined' },
		'datetime',
	],
	['lists.delete', { list_id: 1 }, 'list_guid'],
	[
		'smsMessages.sendToList',
		{ list_id: 1, message_id: 2, datetime: 'hold' },
		'datetime',
	],
	[
		'messages.sendToList',
		{ list_id: 1, message_id: 2, datetime: '2014-10-20 05:00:00Z' },
		'datetime',
	],
	[
		'sendings.schedule',
		{ sending_id: 1, body: { Date: '2014-10-20 05:00:00Z' } },
		'body.Date',
	],
	[
		'messages.sendToList',
		{ list_id: 1, message_id: 2, SenderAddress: 'a@example.com' },
		'SenderName',
	],
	[
		'messages.sendToRecipient',
		{ SenderName: 'A', body: { Email: 'a@example.com', idMessage: 1 } },
		'SenderName',
	],
	['lists.create', { body: { Public: true } }, 'body.Name'],
	[
		'recipients.update',
		{
			body: {
				idRecipient: 1,
				Email: 'a@example.com',
				Name: '',
				Fields: [{ Id: 1, Value: 'a' }],
			},
		},
		'body.MobileNumber',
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

it.each([
	[
		{
			ErrorCode: '500',
			ErrorDescription: 'Resource internal error. Another import is running',
			ErrorName: 'InternalServerError',
		},
		'Another import is running, so wait until imports.getStatus says it is done',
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
describe('sending to groups of a list', () => {
	const groups = (...ids: number[]) =>
		Response.json({ Items: ids.map((idGroup) => ({ idGroup, Name: 'A' })) });
	const send = (args: Json) =>
		call('messages.sendToList', { list_id: 1, message_id: 2, ...args });
	it('sends when every group is in the list', async () => {
		const spy = mock()
			.mockResolvedValueOnce(groups(12, 23, 89))
			.mockResolvedValueOnce(Response.json({ Id: 74, Sent: 7 }));
		await send({ inGroups: [12, 23], notInGroups: [89] });
		const { searchParams } = new URL(String(spy.mock.calls[1]![0]));
		expect(Object.fromEntries(searchParams)).toEqual({
			inGroups: '12,23',
			notInGroups: '89',
		});
	});
	it.each<Json>([{ inGroups: [99] }, { inGroups: [12], notInGroups: [99] }])(
		'sends nothing for %j when the group is not there',
		async (args) => {
			const spy = mock().mockResolvedValueOnce(groups(12));
			await expect(send(args)).rejects.toThrow(
				'sent nothing: this list has no group 99.',
			);
			expect(spy).toHaveBeenCalledTimes(1);
		},
	);
	it('finds a group on a later page', async () => {
		const spy = mock()
			.mockResolvedValueOnce(
				groups(...Array.from({ length: 1000 }, (_, i) => i + 1)),
			)
			.mockResolvedValueOnce(groups(1001))
			.mockResolvedValueOnce(Response.json({ Id: 74, Sent: 7 }));
		await send({ inGroups: [5, 1001] });
		const pages = spy.mock.calls.map(([url]) =>
			new URL(String(url)).searchParams.get('pageNumber'),
		);
		expect(pages).toEqual(['0', '1', null]);
	});
	it('sends nothing when the groups cannot be read', async () => {
		const spy = mock().mockResolvedValueOnce(Response.json({}));
		await expect(send({ notInGroups: [89] })).rejects.toThrow('sent nothing');
		expect(spy).toHaveBeenCalledTimes(1);
	});
});
it.each<[string, Json]>([
	['messages.sendToList', { list_id: 1, message_id: 2 }],
	['messages.sendToGroup', { group_id: 1, message_id: 2 }],
])(
	'%s keeps a sending on hold, and never by leaving out the time',
	async (id, args) => {
		const spy = mock().mockResolvedValueOnce(
			Response.json({ Id: 74, Sent: 0 }),
		);
		await call(id, { ...args, datetime: 'hold' });
		const { searchParams } = new URL(String(spy.mock.calls[0]![0]));
		expect(searchParams.get('datetime')).toBe('"undefined"');
	},
);
it.each<[string, Json, Json]>([
	[
		'recipients.deleteFromList',
		{ list_id: 1, recipient_id: 2 },
		{ Deleted: false, IdList: 1, Message: 'private' },
	],
	['sendings.delete', { sending_id: 1 }, { IsDeleted: false }],
])('%s says so when nothing was deleted', async (id, args, reply) => {
	mock().mockResolvedValueOnce(Response.json(reply));
	await expect(call(id, args)).rejects.toThrow(
		'MailUp ' + id + ' deleted nothing',
	);
});
const text = { Number: '3351234567', Prefix: '+39', idMessage: 41 };
it.each<[string, Json, Value[], string]>([
	[
		'recipients.subscribe',
		{ list_id: 4, recipient_id: 1 },
		[lists],
		'the person left this list',
	],
	[
		'recipients.subscribe',
		{ list_id: 5, recipient_id: 1 },
		[lists],
		'has to confirm',
	],
	[
		'recipients.subscribe',
		{ list_id: 1, recipient_id: 1 },
		[{ idRecipient: 1 }],
		'did not say',
	],
	[
		'smsRecipients.subscribe',
		{ list_id: 6, recipient_id: 1 },
		[lists],
		'the person left this list',
	],
	[
		'smsMessages.sendToRecipient',
		{ list_id: 6, body: text },
		[{}, { Items: [{ ...lists, UnsubscribedOnSmsChannel: [] }, lists] }],
		'left this list',
	],
	[
		'smsMessages.sendToRecipient',
		{ list_id: 6, body: text },
		[{}, { Items: [] }, { Items: [lists] }],
		'left this list',
	],
	[
		'smsMessages.sendToRecipient',
		{ list_id: 7, body: text },
		[{}, { Items: [lists] }],
		'has to confirm',
	],
	[
		'smsMessages.sendToRecipient',
		{ list_id: 1, body: text },
		[{}, {}],
		'could not be looked up',
	],
	[
		'trustedSenders.request',
		{ body: { Email: 'News@example.org' } },
		[{ Items: [{ EmailAddress: 'news@example.org', StatusCode: 1 }] }],
		'works already',
	],
	[
		'trustedSenders.request',
		{ body: { Email: 'news@example.org' } },
		[{}],
		'could not be read',
	],
])(
	'%s %j is refused before it changes anything',
	async (id, args, replies, why) => {
		const spy = mock();
		for (const body of replies) spy.mockResolvedValueOnce(Response.json(body));
		const error = await call(id, args).catch((e: Error) => e);
		expect(String(error)).toContain('MailUp ' + id + ' sent nothing: ');
		expect(String(error)).toContain(why);
		expect(spy.mock.calls.map(([, init]) => init?.method)).toEqual(
			replies.map(() => 'GET'),
		);
	},
);
it('looks a number up with both ways to write its prefix, one at a time', async () => {
	const spy = mock()
		.mockResolvedValueOnce(Response.json({ idMessage: 41 }))
		.mockResolvedValueOnce(Response.json({ Items: [] }))
		.mockResolvedValueOnce(Response.json({ Items: [] }))
		.mockResolvedValueOnce(Response.json({ Sent: 1, idMessage: 41 }));
	await call('smsMessages.sendToRecipient', { list_id: 1, body: text });
	const asked = spy.mock.calls.map(([url]) =>
		new URL(String(url)).searchParams.get('sms'),
	);
	expect(asked).toEqual([null, '"00393351234567"', '"+393351234567"', null]);
});
it('sends an empty name with an import when nobody gives one', async () => {
	const spy = mock().mockResolvedValueOnce(Response.json(7));
	const body = [{ Email: 'john@example.com' }];
	await call('recipients.importAsUnsubscribed', { list_id: 1, body });
	expect(JSON.parse(String(spy.mock.calls[0]![1]?.body))).toEqual([
		{ ...body[0], Name: '' },
	]);
});
it('takes back an empty mobile number as it was read', async () => {
	const spy = mock().mockResolvedValueOnce(Response.json({ idRecipient: 1 }));
	const body = {
		idRecipient: 1,
		Email: 'peter@example.com',
		Name: '',
		MobileNumber: '',
		MobilePrefix: '',
		Fields: [{ Id: 1, Value: 'Peter' }],
	};
	await call('recipients.update', { body });
	expect(JSON.parse(String(spy.mock.calls[0]![1]?.body))).toEqual(body);
});
it('says for each list whether a person was removed', async () => {
	const reply = [
		{ Deleted: true, IdList: 1, Message: null },
		{ Deleted: false, IdList: 2, Message: null },
	];
	mock().mockResolvedValueOnce(Response.json(reply));
	expect(
		await call('recipients.deleteEverywhere', { recipient_id: 2 }),
	).toEqual(reply);
});
it('puts filters, sort orders and names in double quotes', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ Items: [] }),
	);
	await call('recipients.listSubscribed', {
		list_id: 3,
		filterby: "Email=='peter@example.com'",
		orderby: 'idRecipient desc',
	});
	const { searchParams } = new URL(String(spy.mock.calls[0]![0]));
	expect(Object.fromEntries(searchParams)).toEqual({
		filterby: '"Email==\'peter@example.com\'"',
		orderby: '"idRecipient desc"',
	});
});
it('saves a message exactly as it was read', async () => {
	const saved = {
		CreationDate: null,
		Notes: 'Issue n. 5',
		Subject: 'Monthly newsletter',
		idList: 2,
		idMessage: 24,
		Content: '<a href="https://example.org/reset?token={{x}}">secret</a>',
		Fields: [{ Description: 'FirstName', Id: 1, Value: '' }],
		Structure: null,
		Tags: [{ Enabled: false, Id: 5, Name: 'news' }],
		UseDynamicField: true,
		Embed: false,
		IsConfirmation: false,
		PreHeader: null,
		TrackingInfo: { CustomParams: '', Enabled: true, Protocols: ['http:'] },
		Attachments: [{ Name: '24/jp.txt', Path: 'x', Slot: 1 }],
	};
	const spy = mock()
		.mockResolvedValueOnce(Response.json(saved))
		.mockResolvedValueOnce(Response.json({ idList: 2, idMessage: 24 }));
	const body = await call('messages.get', { list_id: 2, message_id: 24 });
	expect(body).toEqual(saved);
	// MailUp never shows the PreHeader, so saving what was read would lose it.
	const ids = { list_id: 2, message_id: 24 };
	await expect(call('messages.update', { ...ids, body })).rejects.toThrow(
		'body.PreHeader',
	);
	const whole = { ...saved, PreHeader: 'New in store' };
	await call('messages.update', { ...ids, body: whole });
	expect(JSON.parse(String(spy.mock.calls[1]![1]?.body))).toEqual(whole);
});
