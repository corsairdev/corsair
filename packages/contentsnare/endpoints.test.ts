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
		'Invalid Content Snare',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{
				errors: ['private'],
				error_code: 'rate_limited',
				message: 'private',
				retryable: true,
			},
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
				{ errors: ['The access token is invalid'] },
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
		expect(message).toContain('Content Snare accepted ' + change.id);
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
	'requests.setOwner',
	'clients.setCompanies',
	'requests.publish',
	'requests.setClients',
	'requests.setLinkAccess',
	'requests.setSchedule',
	'comments.reply',
	'review.setFieldStatus',
	'requestFields.setAnswers',
	'requestFields.setAccess',
	'requestFields.changeOptions',
	'requestTemplates.share',
	'clients.changeEmail',
	'teamMembers.invite',
	'webhooks.create',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'webhooks.update',
		{
			webhook_id: 'whk_1',
			body: { webhook: { url: 'https://example.org/x' } },
		},
		'body.webhook.include_confidential_content',
	],
	['requests.list', { q_by: [] }, 'q_by'],
	[
		'requests.create',
		{
			body: {
				name: 'a',
				client_assignments: [{ account_id: 'acc_1' }],
				pages_data: [
					{
						name: 'p',
						sections_data: [
							{ name: 's', questions_data: [{ name: 'Logo', type: 'file' }] },
						],
					},
				],
			},
		},
		'body.pages_data.0.sections_data.0.questions_data.0.question',
	],
	[
		'requests.create',
		{
			body: {
				name: 'a',
				client_assignments: [{ account_id: 'acc_1' }],
				pages_data: [
					{
						name: 'p',
						sections_data: [
							{
								name: 's',
								questions_data: [
									{ question: 'a', data_type: 'dropdown', question_number: 1 },
								],
							},
						],
					},
				],
			},
		},
		'body.pages_data.0.sections_data.0.questions_data.0.options',
	],
	['requests.runIntegrations', { request_id: 'req_1', body: {} }, 'body.force'],
	['requests.runIntegrations', { request_id: 'req_1' }, 'body'],
	[
		'requests.update',
		{ request_id: 'req_1', body: { owner_id: 'acc_1' } },
		'body',
	],
	[
		'clients.update',
		{ client_id: 'acc_1', body: { company_name: 'X' } },
		'body',
	],
	[
		'clients.setCompanies',
		{
			client_id: 'acc_1',
			body: { client_companies: [{ name: 'a' }, { name: 'b', remove: true }] },
		},
		'body.client_companies',
	],
	[
		'requestFields.create',
		{
			request_id: 'req_1',
			section_id: 'sec_1',
			body: { type: 'table', name: 'a' },
		},
		'body.columns',
	],
	[
		'requests.create',
		{ body: { name: 'a', client_assignments: [{ account_id: 'acc_1' }] } },
		'body.request_template_id',
	],
	[
		'requests.create',
		{
			body: {
				name: 'Onboarding',
				client_assignments: [
					{ account_id: 'acc_e7EVAXvJfxZ9zb', primary: true },
				],
				request_template_id: 'rtp_nRlwLZ1BiYvjWB',
				due: '2027-01-31',
				status: 'published',
			},
		},
		'body',
	],
	[
		'requests.update',
		{ request_id: 'req_1', body: { status: 'published' } },
		'body',
	],
	['requests.update', { request_id: 'req_1', body: {} }, 'body'],
	[
		'requests.setClients',
		{ request_id: 'req_1', body: { client_assignments: [] } },
		'body.client_assignments',
	],
	[
		'requests.setSchedule',
		{ request_id: 'req_1', body: { due: '2027-02-30' } },
		'body.due',
	],
	[
		'requestFields.update',
		{ request_id: 'req_1', field_id: 'fld_1', body: { internal: false } },
		'body',
	],
	[
		'requestFields.changeOptions',
		{ request_id: 'req_1', field_id: 'fld_1', body: { options: [] } },
		'body.options',
	],
	[
		'comments.addNote',
		{
			request_id: 'req_1',
			field_id: 'fld_1',
			body: { comment: { text: 'a', internal: false } },
		},
		'body.comment.internal',
	],
	['comments.markRead', { body: { comment_ids: [] } }, 'body.comment_ids'],
	[
		'clients.update',
		{ client_id: 'acc_1', body: { email: 'a@example.org' } },
		'body',
	],
	[
		'webhooks.create',
		{
			body: {
				webhook: {
					url: 'https://example.org',
					subscriptions: ['client_created'],
				},
			},
		},
		'body.webhook.include_confidential_content',
	],
	[
		'webhooks.update',
		{
			webhook_id: 'whk_1',
			body: { webhook: { url: 'https://example.org/***' } },
		},
		'body.webhook.url',
	],
	[
		'comments.reply',
		{
			request_id: 'req_1',
			field_id: 'fld_1',
			body: { comment: { text: 'a', internal: true } },
		},
		'body.comment.internal',
	],
	[
		'webhooks.create',
		{
			body: {
				webhook: {
					url: 'https://example.org',
					subscriptions: ['client_created'],
					include_confidential_content: true,
				},
			},
		},
		'body.webhook',
	],
	[
		'review.setFieldStatus',
		{
			request_id: 'req_1',
			field_id: 'fld_1',
			body: { status: 'approved', rejection_comment: 'x' },
		},
		'body.rejection_comment',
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
it('leaves out the links that open a request as the client', async () => {
	const url = 'https://app.contentsnare.com/r/private';
	const request = {
		id: 'req_1',
		name: 'Onboarding',
		share_link: url,
		clients: [{ id: 'acc_1', url }],
	};
	mock().mockResolvedValueOnce(Response.json(request));
	expect(await call('requests.get', { request_id: 'req_1' })).toEqual({
		id: 'req_1',
		name: 'Onboarding',
		clients: [{ id: 'acc_1' }],
	});
	const shown = JSON.stringify(cases.map((c) => c.result ?? c.response));
	expect(shown).not.toContain('share_link');
});
it('shows only the host of a webhook address in the examples of a failed delivery', async () => {
	const failed = {
		event_name: 'webhook_delivery_failed',
		webhook_url: 'https://bob:pw123@example.org/hook/private?key=private',
	};
	mock().mockResolvedValueOnce(Response.json([failed]));
	expect(
		await call('webhooks.getExamples', {
			body: { event: 'webhook_delivery_failed' },
		}),
	).toEqual([{ ...failed, webhook_url: 'https://example.org/***' }]);
});
it('hides a key after the # of a webhook address', async () => {
	const webhook = { id: 'whk_1', url: 'https://example.org/#private' };
	mock().mockResolvedValueOnce(Response.json(webhook));
	expect(await call('webhooks.get', { webhook_id: 'whk_1' })).toMatchObject({
		url: 'https://example.org/***',
	});
});
