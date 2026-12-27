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

// auth.ts has tests of its own.
jest.mock('./auth', () => ({
	accessToken: async () => 'mock-access',
	forget: () => undefined,
}));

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
	/** Headers of the reply that the operation reads. */
	replyHeaders?: Record<string, string>;
	/** What the operation looks up before its change. */
	before?: { method: string; url: string; response: Value }[];
};
const load = (file: string) =>
	JSON.parse(readFileSync(__dirname + '/' + file, 'utf8'));
const cases: Case[] = load('wire.json');
const examples: { requests: [string, Json][]; replies: [string, Value][] } =
	load('examples.json');
const key = JSON.stringify({
	accountId: '9900000',
	clientId: 'client',
	clientSecret: 'secret',
});
const reply = (body: Value, init?: ResponseInit) =>
	body === null
		? new Response(null, { status: 204, ...init })
		: Response.json(body, init);

// A file comes back as text or base64, with its type and size.
function file(value: Value) {
	const { text, contentBase64, contentType } = value as Record<string, string>;
	return new Response(text ?? Buffer.from(contentBase64!, 'base64'), {
		headers: { 'Content-Type': contentType! },
	});
}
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
	cases.find((c) => byId[c.id]!.riskLevel === risk && !c.before)!;
// Lets every look-up before a change succeed, then answers the change itself.
function answer(c: Case, response: Response) {
	const spy = mock();
	for (const look of c.before ?? [])
		spy.mockResolvedValueOnce(reply(look.response));
	return spy.mockResolvedValueOnce(response);
}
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
	const spy = answer(
		c,
		byId[c.id]!.binary
			? file(c.response)
			: reply(c.response, {
					...(c.status ? { status: c.status } : {}),
					...(c.replyHeaders ? { headers: c.replyHeaders } : {}),
				}),
	);
	expect(await call(c.id, c.args)).toEqual(
		byId[c.id]!.empty ? null : (c.result ?? c.response),
	);
	expect(
		spy.mock.calls
			.slice(0, -1)
			.map(([url, init]) => [init?.method, String(url)]),
	).toEqual((c.before ?? []).map((look) => [look.method, look.url]));
	const [url, init] = spy.mock.calls.at(-1)!;
	expect(String(url)).toBe(c.url);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer mock-access');
	expect(headers.get('Accept')).toBe(
		byId[c.id]!.binary ? '*/*' : 'application/json',
	);
	expect(headers.get('Content-Type')).toBe(
		c.method === 'GET' || byId[c.id]!.form || byId[c.id]!.files
			? null
			: byId[c.id]!.urlencoded
				? 'application/x-www-form-urlencoded'
				: byId[c.id]!.raw
					? 'image/png'
					: byId[c.id]!.xml
						? 'application/xml'
						: 'application/json',
	);
	for (const [name, value] of Object.entries(c.headers ?? {}))
		expect(headers.get(name)).toBe(value);
	const sent =
		init?.body instanceof FormData
			? Object.fromEntries(init.body)
			: byId[c.id]!.urlencoded
				? Object.fromEntries(new URLSearchParams(String(init?.body)))
				: byId[c.id]!.raw || byId[c.id]!.xml
					? undefined // these have a test of their own
					: init?.body && JSON.parse(String(init.body));
	expect(sent ?? undefined).toEqual(c.body);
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
		'Invalid Bandwidth',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ type: 'private text', description: 'private' },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('');
	expect(error.message).not.toContain('private');
	// Our own sentence, for callers that show the body.
	const { message } = error.body as { message: string };
	expect(message).toContain('Rate limit reached');
	expect(error.message).toBe(
		'Bandwidth ' + c.id + ' failed with 429. ' + message,
	);
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toMatchObject({
		maxRetries: 3,
		headersRetryAfterMs: 4000,
	});
});
it('takes a missing scope for a permission and does not send the change again', async () => {
	const c = byRisk('destructive');
	const spy = mock().mockResolvedValueOnce(
		Response.json({ error: 'insufficient_scope' }, { status: 401 }),
	);
	const refresh = jest.fn(async () => 'fresh');
	const error = await call(c.id, c.args, { key, _refreshAuth: refresh }).catch(
		(e) => e,
	);
	expect(error).toMatchObject({ status: 403 });
	expect(error.message).not.toContain('Reconnect');
	expect(refresh).not.toHaveBeenCalled();
	expect(spy).toHaveBeenCalledTimes(1);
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
		.mockImplementation(async () =>
			Response.json(
				{
					type: 'authentication-error',
					description: 'The bearer token is invalid.',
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
		(c) =>
			byId[c.id]!.riskLevel !== 'read' &&
			!byId[c.id]!.empty &&
			!byId[c.id]!.says &&
			!c.before,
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
		expect(message).toContain('Bandwidth accepted ' + change.id);
		expect(message).toContain(text);
		expect(message).toContain('Check the outcome before retrying');
	}
});
it('does not return a refusal inside a 200 as a record', async () => {
	const some = cases.filter((c) => !byId[c.id]!.accept && !byId[c.id]!.binary);
	const write = some.find(
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty && !c.before,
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
it('does not take an empty download for a file', async () => {
	for (const c of cases.filter((x) => byId[x.id]!.binary)) {
		mock().mockResolvedValueOnce(new Response(''));
		await expect(call(c.id, c.args)).rejects.toThrow('unreadable reply');
	}
});
it('takes only the documented answer to a change for done', async () => {
	const changes = cases.filter((c) => byId[c.id]!.riskLevel !== 'read');
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes) {
		const { empty, mayBeEmpty } = byId[c.id]!;
		const words = [
			'{"status":"rejected"}',
			'{"message":"Not saved"}',
			'{"success":"false"}',
			'"Failed"',
			'{"status":"error","message":"private"}',
		];
		words.push('"FAILED"', '{"approved":false}', '{"error_message":"private"}');
		if (empty) words.push('false', '0', '["x"]');
		else if (!mayBeEmpty) words.push('{}', '[]', '{"id":0}');
		// The same inside the frame that the documented reply comes in.
		// What stands under errors is a refusal of its own kind.
		for (const [frame, inside] of Object.entries(c.response ?? {}))
			if (frame !== 'errors' && inside && typeof inside === 'object')
				for (const word of [
					...(mayBeEmpty ? [] : [{}]),
					...['Failed', { message: 'Not saved' }, { status: 'rejected' }],
				])
					words.push(JSON.stringify({ [frame]: word }));
		for (const body of words) {
			answer(c, new Response(body));
			const { message } = await refusal(c);
			expect(message).toContain(c.id);
			// Some refusals have a sentence of their own.
			const { fails } = byId[c.id]!;
			if (!fails || !message.includes(fails.say))
				expect(message).toContain('Check the outcome before retrying');
			expect(message).not.toContain('private');
		}
	}
});
it('keeps a saved record whose own status is a failure', async () => {
	const saved = cases.filter(
		(c) => byId[c.id]!.tells && !Array.isArray(c.response),
	);
	expect(saved.length).toBeGreaterThan(0);
	for (const c of saved) {
		// Every reply here is an object, which the filter above can't tell TypeScript.
		const { status: _, ...record } = c.response as Json;
		answer(c, Response.json({ ...record, state: 'failed' }));
		await expect(call(c.id, c.args)).resolves.toBeTruthy();
	}
});

// Each of these publishes, shares, or replaces or removes something saved.
it.each([
	'calls.create',
	'calls.update',
	'calls.runBxml',
	'conferences.update',
	'conferences.runBxml',
	'conferences.updateMember',
	'recordings.setState',
	'recordings.delete',
	'recordings.deleteMedia',
	'recordings.transcribe',
	'recordings.deleteTranscription',
	'transcriptions.delete',
	'messages.send',
	'messages.sendMultiChannel',
	'media.upload',
	'media.delete',
	'lookups.startBulk',
	'codes.sendByCall',
	'codes.sendByText',
	'reservations.delete',
	'numberOrders.create',
	'numberOrders.update',
	'disconnects.create',
	'tags.update',
	'tags.delete',
	'moves.create',
	'activation.createOrder',
	'assignments.create',
	'reputation.updateGroup',
	'reputation.deleteGroup',
	'reputation.setNumbers',
	'subAccounts.delete',
	'applications.update',
	'applications.delete',
	'campaigns.deactivate',
	'campaigns.nudge',
	'tollFree.requestVerification',
	'tollFree.updateVerification',
	'tollFree.deleteVerification',
	'portIns.activate',
	'portIns.cancel',
	'portIns.deleteDocument',
	'lineOptions.create',
	'reports.updateSchedule',
	'reports.deleteSchedule',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'calls.create',
		{
			body: {
				to: '+19195551234',
				from: '9195554321',
				applicationId: 'a',
				answerUrl: 'https://example.org/a',
			},
		},
		'body.from',
	],
	[
		'calls.create',
		{
			body: {
				to: '+19195551234',
				from: '+19195551234',
				applicationId: 'a',
				answerUrl: 'https://example.org/a',
				password: 'x',
			},
		},
		'body',
	],
	['calls.update', { callId: 'c1', body: { tag: 'a' } }, 'body.redirectUrl'],
	[
		'messages.send',
		{
			body: { applicationId: 'a', to: ['+19195551234'], from: '+19195554321' },
		},
		'body.text',
	],
	[
		'messages.send',
		{
			body: {
				applicationId: 'a',
				to: ['9195551234'],
				from: '+19195554321',
				text: 'a',
			},
		},
		'body.to.0',
	],
	[
		'messages.send',
		{ body: { applicationId: 'a', to: [], from: '+19195554321', text: 'a' } },
		'body.to',
	],
	[
		'messages.sendMultiChannel',
		{ body: { to: '+19195551234', channelList: [] } },
		'body.channelList',
	],
	['messages.list', { limit: 5 }, 'fromDateTime'],
	['media.upload', { mediaId: '../a.png', file: 'x' }, 'mediaId'],
	[
		'codes.sendByText',
		{
			body: {
				to: '+19195551234',
				from: '+19195551234',
				applicationId: 'a',
				message: 'Your code',
				digits: 6,
			},
		},
		'body.message',
	],
	[
		'codes.sendByText',
		{
			body: {
				to: '+19195551234',
				from: '+19195551234',
				applicationId: 'a',
				message: '{CODE}',
				digits: 9,
			},
		},
		'body.digits',
	],
	[
		'numberOrders.create',
		{ body: { subAccountId: 1, backOrderRequested: false } },
		'body.orderType',
	],
	[
		'numberOrders.create',
		{
			body: {
				subAccountId: 1,
				backOrderRequested: false,
				orderType: {
					type: 'combinedSearchAndOrderType',
					areaCode: '617',
					quantity: 0,
				},
			},
		},
		'body.orderType',
	],
	[
		'numberOrders.create',
		{
			body: {
				subAccountId: 1,
				backOrderRequested: false,
				orderType: {
					type: 'combinedSearchAndOrderType',
					areaCode: '617',
					quantity: -1,
				},
			},
		},
		'body.orderType',
	],
	[
		'numberOrders.create',
		{
			body: {
				subAccountId: 1,
				backOrderRequested: false,
				orderType: {
					type: 'combinedSearchAndOrderType',
					areaCode: '617',
					quantity: 101,
				},
			},
		},
		'body.orderType',
	],
	[
		'numberOrders.create',
		{
			body: {
				subAccountId: 1,
				backOrderRequested: false,
				orderType: {
					type: 'combinedSearchAndOrderType',
					areaCode: '617',
					quantity: 1000000,
				},
			},
		},
		'body.orderType',
	],
	[
		'numberOrders.create',
		{
			body: {
				subAccountId: 1,
				backOrderRequested: false,
				orderType: {
					type: 'combinedSearchAndOrderType',
					areaCode: '617',
					quantity: 1.5,
				},
			},
		},
		'body.orderType',
	],
	[
		'numberOrders.create',
		{
			body: {
				subAccountId: 1,
				backOrderRequested: false,
				orderType: { type: 'combinedSearchAndOrderType', quantity: 1 },
			},
		},
		'body.orderType.areaCode',
	],
	[
		'numberOrders.create',
		{
			body: {
				subAccountId: 1,
				backOrderRequested: false,
				orderType: { type: 'existingPhoneNumberOrderType', phoneNumbers: [] },
			},
		},
		'body.orderType',
	],
	[
		'numberOrders.create',
		{
			body: {
				subAccountId: 1,
				backOrderRequested: false,
				orderType: {
					type: 'existingPhoneNumberOrderType',
					phoneNumbers: ['919'],
				},
			},
		},
		'body.orderType',
	],
	[
		'numberOrders.create',
		{
			body: {
				subAccountId: 1,
				backOrderRequested: false,
				orderType: {
					type: 'existingPhoneNumberOrderType',
					phoneNumbers: [
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
					],
				},
			},
		},
		'body.orderType',
	],
	[
		'numberOrders.create',
		{
			body: {
				subAccountId: 1,
				orderType: {
					type: 'combinedSearchAndOrderType',
					areaCode: '617',
					quantity: 1,
				},
			},
		},
		'body.backOrderRequested',
	],
	[
		'disconnects.create',
		{
			body: {
				disconnectOrderType: {
					phoneNumbers: [
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
						'+19195551234',
					],
					protected: 'UNCHANGED',
				},
			},
		},
		'body.disconnectOrderType.phoneNumbers',
	],
	[
		'activation.createOrder',
		{
			body: {
				phoneNumbers: ['+19195551234'],
				services: {},
				action: 'DEACTIVATE',
			},
		},
		'body.services',
	],
	[
		'reports.createSchedule',
		{
			body: {
				category: 'USAGE',
				domain: 'MESSAGING',
				reportName: 'a',
				ownerAccountId: '1',
				region: 'US',
				cronExpression: '0 6 1 * *',
			},
		},
		'body.cronExpression',
	],
	[
		'reports.createSchedule',
		{
			body: {
				category: 'USAGE',
				domain: 'MESSAGING',
				reportName: 'a',
				ownerAccountId: '1',
				region: 'US',
				cronExpression: '0 6 1 * * *',
			},
		},
		'body.cronExpression',
	],
	[
		'reports.createSchedule',
		{
			body: {
				category: 'USAGE',
				domain: 'MESSAGING',
				reportName: 'a',
				ownerAccountId: '1',
				region: 'US',
				cronExpression: '0 6 ? * ? *',
			},
		},
		'body.cronExpression',
	],
	[
		'reports.createSchedule',
		{
			body: {
				category: 'USAGE',
				domain: 'MESSAGING',
				reportName: 'a',
				ownerAccountId: '1',
				region: 'US',
				cronExpression: '0 6 1 * ? 2027',
			},
		},
		'body.cronExpression',
	],
	[
		'tollFree.requestVerification',
		{
			body: {
				businessAddress: {
					name: 'Acme',
					addr1: '2230 Bandmate Way',
					city: 'Raleigh',
					state: 'NC',
					zip: '27607',
					url: 'https://example.org',
				},
				businessContact: {
					firstName: 'Sam',
					lastName: 'Rivera',
					email: 'sam@example.org',
					phoneNumber: '+19195551234',
				},
				messageVolume: 1000,
				useCase: 'Appointments',
				useCaseSummary: 'Reminders for appointments people booked.',
				productionMessageContent: 'Your visit is tomorrow at 9.',
				optInWorkflow: {
					description: 'People tick a box when they book.',
					imageUrls: ['https://example.org/opt-in.png'],
				},
				businessEntityType: 'PRIVATE_PROFIT',
				businessRegistrationType: 'EIN',
				businessRegistrationIssuingCountry: 'USA',
				privacyPolicyUrl: 'https://example.org/privacy',
				termsAndConditionsUrl: 'https://example.org/terms',
				phoneNumbers: ['+19195551234'],
			},
		},
		'body.businessRegistrationNumber',
	],
	[
		'tollFree.requestVerification',
		{
			body: {
				businessAddress: {
					name: 'Acme',
					addr1: '2230 Bandmate Way',
					city: 'Raleigh',
					state: 'NC',
					zip: '27607',
					url: 'https://example.org',
				},
				businessContact: {
					firstName: 'Sam',
					lastName: 'Rivera',
					email: 'sam@example.org',
					phoneNumber: '+19195551234',
				},
				messageVolume: 1000,
				useCase: 'Appointments',
				useCaseSummary: 'Reminders for appointments people booked.',
				productionMessageContent: 'Your visit is tomorrow at 9.',
				optInWorkflow: {
					description: 'People tick a box when they book.',
					imageUrls: ['https://example.org/opt-in.png'],
				},
				businessEntityType: 'SOLE_PROPRIETOR',
				businessRegistrationNumber: '12-3456789',
				businessRegistrationType: 'EIN',
				businessRegistrationIssuingCountry: 'USA',
				privacyPolicyUrl: 'https://example.org/privacy',
				termsAndConditionsUrl: 'https://example.org/terms',
				phoneNumbers: ['+19195551234'],
			},
		},
		'body.businessRegistrationNumber',
	],
	[
		'tollFree.updateVerification',
		{
			phoneNumber: '+18005551234',
			body: {
				submission: {
					businessAddress: {
						name: 'Acme',
						addr1: '2230 Bandmate Way',
						city: 'Raleigh',
						state: 'NC',
						zip: '27607',
						url: 'https://example.org',
					},
					businessContact: {
						firstName: 'Sam',
						lastName: 'Rivera',
						email: 'sam@example.org',
						phoneNumber: '+19195551234',
					},
					messageVolume: 1000,
					useCase: 'Appointments',
					useCaseSummary: 'Reminders for appointments people booked.',
					productionMessageContent: 'Your visit is tomorrow at 9.',
					optInWorkflow: {
						description: 'People tick a box when they book.',
						imageUrls: ['https://example.org/opt-in.png'],
					},
					businessEntityType: 'PRIVATE_PROFIT',
					businessRegistrationNumber: '12-3456789',
					businessRegistrationIssuingCountry: 'USA',
					privacyPolicyUrl: 'https://example.org/privacy',
					termsAndConditionsUrl: 'https://example.org/terms',
				},
			},
		},
		'body.submission.businessRegistrationNumber',
	],
	[
		'messages.send',
		{
			body: {
				applicationId: 'a',
				to: ['+19195551234'],
				from: '+19195554321',
				text: '',
			},
		},
		'body.text',
	],
	[
		'messages.send',
		{
			body: {
				applicationId: 'a',
				to: [
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
					'+19195551234',
				],
				from: '+19195554321',
				text: 'a',
			},
		},
		'body.to',
	],
	[
		'disconnects.create',
		{ body: { customerOrderId: 'a' } },
		'body.disconnectOrderType',
	],
	[
		'disconnects.create',
		{
			body: {
				disconnectOrderType: { phoneNumbers: [], protected: 'UNCHANGED' },
			},
		},
		'body.disconnectOrderType.phoneNumbers',
	],
	[
		'disconnects.create',
		{
			body: {
				disconnectOrderType: {
					phoneNumbers: ['+19195551234'],
					disconnectMode: 'PURGE',
				},
			},
		},
		'body.disconnectOrderType',
	],
	['availableNumbers.search', { areaCode: '919' }, 'quantity'],
	[
		'tags.update',
		{
			tagName: 'a b',
			tagValue: 'c',
			body: { action: 'MOVE', phoneNumbers: ['+19195551234'] },
		},
		'tagName',
	],
	[
		'reputation.setNumbers',
		{ body: { action: 'ADD', phoneNumbers: ['+19195551234'] } },
		'body.groupId',
	],
	[
		'lineOptions.create',
		{ body: { tnOptionGroups: [{ phoneNumbers: ['+19195551234'] }] } },
		'body.tnOptionGroups.0',
	],
	[
		'lineOptions.create',
		{
			body: {
				tnOptionGroups: [
					{
						phoneNumbers: ['+19195551234'],
						a2pSettings: { action: 'AS_SPECIFIED' },
					},
				],
			},
		},
		'body.tnOptionGroups.0.a2pSettings.campaignId',
	],
	[
		'lineOptions.create',
		{
			body: {
				tnOptionGroups: [
					{ phoneNumbers: ['+19195551234'], portOutPasscode: '1' },
				],
			},
		},
		'body.tnOptionGroups.0',
	],
	[
		'applications.create',
		{ body: { applicationName: 'a' } },
		'body.serviceType',
	],
	['applications.update', { applicationId: 'a', body: {} }, 'body'],
	[
		'applications.update',
		{
			applicationId: 'a',
			body: { callbackCreds: { userId: 'a', password: 'b' } },
		},
		'body',
	],
	['portIns.activate', { orderId: 'o1', body: {} }, 'body'],
	[
		'tollFree.updateVerification',
		{ phoneNumber: '+18005551234', body: {} },
		'body',
	],
	[
		'portIns.activate',
		{
			orderId: '<order ID>',
			body: { autoActivationDate: '<a day and time from portIns.listDates>' },
		},
		'orderId',
	],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
});

it('takes a blank answer where the reply says nothing', async () => {
	const change = cases.find((c) => byId[c.id]!.empty && !c.before)!;
	for (const body of ['', ' ', '{}', 'true', 'null']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect(await call(change.id, change.args)).toBeNull();
	}
	for (const body of [
		'false',
		'0',
		'"Failed"',
		'{"id":1}',
		'{"status":"rejected"}',
	]) {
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
// The payload of a token is not signed over here. Only one field of it is read.
const buildKey =
	'a.' +
	Buffer.from(JSON.stringify({ express: true })).toString('base64url') +
	'.c';
it('sends texts of a Bandwidth Build account to its own address', async () => {
	jest
		.spyOn(jest.requireMock('./auth'), 'accessToken')
		.mockResolvedValue(buildKey);
	const text = {
		applicationId: 'a',
		to: ['+19195551234'],
		from: '+19195554321',
		text: 'Hi',
	};
	const spy = mock().mockImplementation(async () =>
		Response.json({ id: 'm1' }, { status: 202 }),
	);
	await call('messages.send', { body: text });
	expect(String(spy.mock.calls[0]![0])).toBe(
		'https://api.bandwidth.com/v1/build/accounts/9900000/messages',
	);
	expect(JSON.parse(String(spy.mock.calls[0]![1]?.body))).toEqual(text);
	for (const [id, args, wanted] of [
		[
			'messages.send',
			{ body: { ...text, media: ['https://example.org/a.png'] } },
			'text only',
		],
		[
			'messages.sendMultiChannel',
			cases.find((c) => c.id === 'messages.sendMultiChannel')!.args,
			'does not have this',
		],
		[
			'numberOrders.create',
			cases.find((c) => c.id === 'numberOrders.create')!.args,
			'does not have this',
		],
	] as [string, Json, string][]) {
		const error = await call(id, args).catch((e) => e);
		expect(error).toMatchObject({ status: 400 });
		expect(error.body.message).toContain('Bandwidth Build account');
		expect(error.message).toContain(wanted);
		expect(error.message).toContain('Nothing was sent');
	}
	expect(spy).toHaveBeenCalledTimes(1);
	spy.mockResolvedValueOnce(
		Response.json({ type: 'forbidden' }, { status: 403 }),
	);
	await expect(call('phoneNumbers.countInService', {})).rejects.toThrow(
		'can need a full account',
	);
});
it('returns the ID of a held number from the header', async () => {
	const hold = { body: { phoneNumber: '+19195551234' } };
	const at = (Location?: string, body: string | null = null) =>
		mock().mockResolvedValueOnce(
			new Response(body, {
				status: 201,
				...(Location ? { headers: { Location } } : {}),
			}),
		);
	at(
		'https://api.bandwidth.com/api/accounts/1/TnReservation/8da0f39c-043c-4806-9f0f-497b2d197bc5',
	);
	expect(await call('reservations.create', hold)).toEqual({
		reservation_id: '8da0f39c-043c-4806-9f0f-497b2d197bc5',
	});
	for (const [header, body] of [
		[undefined, null],
		['https://api.bandwidth.com/', null],
		['https://api.bandwidth.com/x/8da0f39c-043c', '"Failed"'],
	] as const) {
		at(header, body);
		await expect(call('reservations.create', hold)).rejects.toThrow(
			'Check the outcome',
		);
	}
});
it('takes an order that failed for a failure', async () => {
	for (const [id, field] of [
		['numberOrders.create', 'orderStatus'],
		['disconnects.create', 'orderStatus'],
		['moves.create', 'orderStatus'],
		['lineOptions.create', 'processingStatus'],
		['assignments.create', 'processingStatus'],
	] as const) {
		const c = cases.find((x) => x.id === id)!;
		mock().mockResolvedValueOnce(
			Response.json(
				{ ...(c.response as Json), [field]: 'FAILED' },
				{ status: 201 },
			),
		);
		const error = await refusal(c);
		expect(error.message).toContain(
			id + ' did not work. Bandwidth took the order and failed it',
		);
		expect(error.message).toMatch(
			/Do not order again .* Its ID is [\w-]{8,}\.$/,
		);
		// With a 4xx the SDK would give the approval back for a second order.
		expect(error.status).toBeUndefined();
	}
	const c = cases.find((x) => x.id === 'activation.createOrder')!;
	mock().mockResolvedValueOnce(
		Response.json(
			{ data: { orderId: 'o1', orderStatus: 'FAILED' } },
			{ status: 201 },
		),
	);
	expect((await refusal(c)).message).toContain('failed it');
});
it('does not take links without a record for done', async () => {
	for (const id of [
		'lookups.startBulk',
		'messages.sendMultiChannel',
		'reports.create',
		'campaigns.deactivate',
	]) {
		mock().mockResolvedValueOnce(
			Response.json({
				links: [{ href: '/a', rel: 'self' }],
				data: {},
				errors: [],
			}),
		);
		await expect(
			refusal(cases.find((x) => x.id === id)!),
		).resolves.toMatchObject({
			message: expect.stringContaining('Check the outcome'),
		});
	}
});
it('needs the ID of a new call or move, not only the account', async () => {
	for (const id of ['calls.create', 'moves.create']) {
		mock().mockResolvedValueOnce(
			Response.json({ accountId: '9900000' }, { status: 201 }),
		);
		await expect(
			refusal(cases.find((x) => x.id === id)!),
		).resolves.toMatchObject({
			message: expect.stringContaining('Check the outcome'),
		});
	}
});
it('never calls or texts an emergency number', async () => {
	const spy = mock();
	const ring = {
		from: '+19195554321',
		applicationId: 'a',
		answerUrl: 'https://example.org/a',
	};
	const transfer = (inside: string) =>
		'<Bxml><Transfer>' + inside + '</Transfer></Bxml>';
	for (const to of [
		'911',
		'+911',
		'+1911',
		'112',
		'+44999',
		'999',
		'000',
		'933',
		'+1933',
		'+19115551234',
		'+19005551234',
		'+1919555123',
		'sip:911@example.org',
		'sip:+1911@example.org',
		'sip:112@pbx.example.org',
		'9195551234',
	])
		await expect(
			call('calls.create', { body: { ...ring, to } }),
		).rejects.toThrow('input at body.to');
	for (const inside of [
		'<PhoneNumber>911</PhoneNumber>',
		'<PhoneNumber> +1911 </PhoneNumber>',
		'<PhoneNumber>&#57;11</PhoneNumber>',
		'<PhoneNumber><![CDATA[911]]></PhoneNumber>',
		'<PhoneNumber transferAnswerUrl="/a">112</PhoneNumber >',
		'<phonenumber>999</phonenumber>',
		'<SipUri>sip:911@example.org</SipUri>',
	])
		await expect(
			call('calls.runBxml', { callId: 'c-1', bxml: transfer(inside) }),
		).rejects.toThrow('input at bxml');
	await expect(
		call('messages.send', {
			body: {
				applicationId: 'a',
				to: ['+1911'],
				from: '+19195554321',
				text: 'a',
			},
		}),
	).rejects.toThrow('input at body.to.0');
	expect(spy).not.toHaveBeenCalled();
	spy.mockImplementation(async () =>
		Response.json({ callId: 'c1', accountId: '1' }, { status: 201 }),
	);
	for (const to of [
		'+19195551234',
		'+442071838750',
		'+4930901820',
		'sip:sam@example.org',
		'sip:1001@pbx.example.org',
	])
		await call('calls.create', { body: { ...ring, to } }).catch((error) =>
			expect(String(error)).not.toContain('input at'),
		);
	expect(spy).toHaveBeenCalledTimes(5);
	spy.mockImplementation(async () => new Response(null, { status: 204 }));
	await call('calls.runBxml', {
		callId: 'c-1',
		bxml: transfer(
			'<PhoneNumber>+19195551234</PhoneNumber><SipUri>sip:sam@example.org</SipUri>',
		),
	});
});
it('sends a file and an XML document as they are', async () => {
	const spy = mock().mockImplementation(
		async () => new Response(null, { status: 204 }),
	);
	await call('media.upload', {
		mediaId: 'menu.png',
		file: {
			base64: 'iVBORw0KGgo=',
			filename: 'other.png',
			contentType: 'image/png',
		},
	});
	const bxml =
		'<?xml version="1.0"?>\n<Bxml><SpeakSentence>Fish &amp; chips</SpeakSentence></Bxml>';
	await call('calls.runBxml', { callId: 'c-1', bxml });
	const [upload, xml] = spy.mock.calls;
	expect(String(upload![0])).toBe(
		'https://messaging.bandwidth.com/api/v2/users/9900000/media/menu.png',
	);
	expect(
		Buffer.from(await new Response(upload![1]?.body).arrayBuffer()).toString(
			'base64',
		),
	).toBe('iVBORw0KGgo=');
	expect(xml![1]?.body).toBe(bxml);
	await call('calls.runBxml', {
		callId: 'c-1',
		bxml: '\n<Bxml><Hangup/></Bxml>\n',
	});
	expect(spy.mock.calls[2]![1]?.body).toBe('\n<Bxml><Hangup/></Bxml>\n');
	for (const bad of ['Hello', '<Response></Response>', '<Bxml><Hangup/>'])
		await expect(
			call('calls.runBxml', { callId: 'c-1', bxml: bad }),
		).rejects.toThrow('input at bxml');
	expect(spy).toHaveBeenCalledTimes(3);
});
it('finds the next page in the headers', async () => {
	const link =
		'<https://voice.bandwidth.com/api/v2/accounts/9900000/calls?pageSize=1&pageToken=first>; rel="first", <https://voice.bandwidth.com/api/v2/accounts/9900000/calls?pageSize=1&pageToken=a%2Bb%3D>; rel="next"';
	const spy = mock()
		.mockResolvedValueOnce(Response.json([], { headers: { Link: link } }))
		.mockResolvedValueOnce(Response.json([]))
		.mockResolvedValueOnce(
			Response.json([], { headers: { 'Continuation-Token': 'x/y=' } }),
		)
		.mockResolvedValueOnce(Response.json([]));
	const calls = (await call('calls.list', { pageSize: 1 })) as Json;
	expect(calls).toEqual({ items: [], next_page_token: 'a+b=' });
	expect(
		await call('calls.list', {
			pageSize: 1,
			page_token: calls.next_page_token!,
		}),
	).toEqual({ items: [] });
	expect(String(spy.mock.calls[1]![0])).toMatch(
		/calls\?pageSize=1&pageToken=a%2Bb%3D$/,
	);
	const media = (await call('media.list', {})) as Json;
	await call('media.list', { page_token: media.next_page_token! });
	expect(
		new Headers(spy.mock.calls[3]![1]?.headers).get('Continuation-Token'),
	).toBe('x/y=');
});
it('leaves logins and paths of your own servers out', async () => {
	const url = 'https://hooks.example.org/in/private';
	const creds = { userId: 'private', password: 'private' };
	const application = {
		applicationId: 'a1',
		applicationName: 'Texts',
		msgCallbackUrl: url,
		callbackCreds: creds,
		inboundCallbackCreds: creds,
		inboundCallbackUrl: 'https://hooks.example.org/private/..',
	};
	mock()
		.mockResolvedValueOnce(Response.json(application))
		.mockResolvedValueOnce(Response.json({ applications: [application] }))
		.mockResolvedValueOnce(
			Response.json(
				{
					applicationId: 'a',
					accountId: '1',
					callId: 'c1',
					to: '+19195551234',
					from: '+19195554321',
					callUrl: 'https://voice.bandwidth.com/api/v2/accounts/1/calls/c1',
					answerUrl: url,
					answerMethod: 'POST',
					disconnectMethod: 'POST',
					username: 'private',
					password: 'private',
				},
				{ status: 201 },
			),
		);
	const create = cases.find((x) => x.id === 'calls.create')!;
	const seen = JSON.stringify([
		await call('applications.get', { applicationId: 'a1' }),
		await call('applications.list', {}),
		await call('calls.create', create.args),
	]);
	expect(seen).toContain('https://hooks.example.org/***');
	expect(seen).not.toContain('private');
	for (const bad of [
		'https://hooks.example.org/***',
		'https://bob:pw@example.org/x',
		'https:////bob:pw@example.org/x',
		'hooks.example.org',
	])
		await expect(
			call('applications.update', {
				applicationId: 'a1',
				body: { msgCallbackUrl: bad },
			}),
		).rejects.toThrow('msgCallbackUrl');
});
it('leaves out what lets somebody move a number away', async () => {
	const options = { portOutPasscode: 'private', sms: 'ON' };
	mock()
		.mockResolvedValueOnce(
			Response.json({
				phoneNumber: '+19195551234',
				phoneNumberOptions: options,
				hostedPhoneNumberDetails: [{ phoneNumberOptions: options }],
			}),
		)
		.mockResolvedValueOnce(
			Response.json({ orders: [{ tnOptionGroups: [options] }] }),
		)
		.mockResolvedValueOnce(
			Response.json({
				subscriber: { businessName: 'Acme', pinNumber: 'private' },
				wirelessInfo: { pinNumber: 'private' },
			}),
		);
	const seen = JSON.stringify([
		await call('phoneNumbers.getDetails', { tn: '+19195551234' }),
		await call('lineOptions.list', {}),
		await call('portIns.get', { orderId: 'o1' }),
	]);
	expect(seen).toContain('Acme');
	expect(seen).not.toContain('private');
});
it('takes ZIP codes with a leading zero and with four more digits', async () => {
	const spy = mock();
	const found = cases.find((x) => x.id === 'availableNumbers.search')!.response;
	for (const zip of ['02108', '27607-1234', 27607]) {
		spy.mockResolvedValueOnce(Response.json(found));
		await call('availableNumbers.search', { quantity: 10, zip });
		expect(String(spy.mock.lastCall![0])).toMatch(
			new RegExp('zip=' + zip + '$'),
		);
	}
	await expect(
		call('availableNumbers.search', { quantity: 10, zip: 2108 }),
	).rejects.toThrow('input at zip');
});
it('names what Bandwidth refuses, and nothing else of its answer', async () => {
	const change = { applicationId: 'a1', body: { applicationName: 'b' } };
	for (const [body, status, wanted] of [
		[
			{
				type: 'request-validation',
				description: 'private',
				fieldErrors: [{ fieldName: 'from', description: 'private' }],
			},
			400,
			'(request-validation). Fields: from.',
		],
		[{ errorCode: 13629, description: 'private' }, 404, '(13629)'],
		[
			{
				links: [],
				data: null,
				errors: [{ type: 'forbidden', description: 'private', code: 50002 }],
			},
			403,
			'(50002)',
		],
		[
			{
				links: [],
				data: null,
				errors: [{ type: 'forbidden', description: 'private' }],
			},
			200,
			'(forbidden)',
		],
	] as const) {
		mock().mockResolvedValueOnce(Response.json(body, { status }));
		const error = await call('applications.update', change).catch((e) => e);
		expect(error.message).toContain(wanted);
		expect(error.message).not.toContain('private');
	}
});
