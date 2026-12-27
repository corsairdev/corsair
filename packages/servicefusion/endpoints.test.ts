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
	/** The least that a finished change answers. */
	plain?: Json;
	status?: number;
	headers?: Record<string, string>;
	body?: Value;
	/** What the operation looks up before its change. */
	before?: { method: string; url: string; response: Value }[];
	/** What it reads again after its change. */
	after?: { method: string; url: string; response: Value }[];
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
	cases.find((c) => byId[c.id]!.riskLevel === risk && !c.before)!;
// Lets every look-up before a change succeed, then answers the change itself.
function answer(c: Case, response: Response) {
	// A refused change reads nothing afterwards. Its answers would stay in the queue.
	const spy = mock().mockReset();
	for (const look of c.before ?? [])
		spy.mockResolvedValueOnce(reply(look.response));
	spy.mockResolvedValueOnce(response);
	for (const look of c.after ?? [])
		spy.mockResolvedValueOnce(reply(look.response));
	return spy;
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
		reply(c.response, c.status ? { status: c.status } : undefined),
	);
	expect(await call(c.id, c.args)).toEqual(
		byId[c.id]!.empty ? null : (c.result ?? c.response),
	);
	const calls = spy.mock.calls.map(([url, init]) => [
		init?.method,
		String(url),
	]);
	const own = c.before?.length ?? 0;
	expect(calls.slice(0, own)).toEqual(
		(c.before ?? []).map((look) => [look.method, look.url]),
	);
	expect(calls.slice(own + 1)).toEqual(
		(c.after ?? []).map((look) => [look.method, look.url]),
	);
	const [url, init] = spy.mock.calls[own]!;
	expect(String(url)).toBe(c.url);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(headers.get('Accept')).toBe(
		byId[c.id]!.binary ? '*/*' : 'application/json',
	);
	expect(headers.get('Content-Type')).toBe(
		c.method === 'GET' || byId[c.id]!.form ? null : 'application/json',
	);
	for (const [name, value] of Object.entries(c.headers ?? {}))
		expect(headers.get(name)).toBe(value);
	const sent =
		init?.body instanceof FormData
			? Object.fromEntries(init.body)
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
it('waits until the minute starts again', async () => {
	jest.spyOn(Date, 'now').mockReturnValue(1_800_000_000_000);
	mock().mockResolvedValueOnce(
		Response.json(
			{},
			{ status: 429, headers: { 'X-Rate-Limit-Reset': '1800000012' } },
		),
	);
	expect(await refusal(byRisk('read'))).toMatchObject({
		status: 429,
		retryAfter: 12_000,
	});
});
it('names the fields of a refused create', async () => {
	mock().mockResolvedValueOnce(
		Response.json([{ field: 'customer_name', message: 'private' }], {
			status: 422,
		}),
	);
	const { message } = await refusal(cases.find((c) => c.id === 'jobs.create')!);
	expect(message).toContain(
		'Check the supplied values. Fields: customer_name.',
	);
	expect(message).not.toContain('private');
});
it('writes filters and lists the way the reference shows', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ items: [], _meta: {} }),
	);
	const asked = async (id: string, args: Json) => {
		await call(id, args);
		return decodeURIComponent(
			new URL(String(spy.mock.calls.at(-1)![0])).search,
		);
	};
	expect(
		await asked('jobs.list', {
			expand: ['agents', 'visits.techs_assigned'],
			sort: ['-start_date'],
			per_page: 50,
			start_date_gte: '2026-10-02',
			status: 'Job Closed, Cancelled',
		}),
	).toBe(
		'?per-page=50&expand=agents,visits.techs_assigned&sort=-start_date&filters[status]=Job+Closed,+Cancelled&filters[start_date][gte]=2026-10-02',
	);
	expect(
		await asked('availability.list', {
			period_start_date: '2026-03-18',
			period_end_date: '2026-03-22',
			departments: ['HVAC', 'Plumbing'],
		}),
	).toBe(
		'?filters[period][start_date]=2026-03-18&filters[period][end_date]=2026-03-22&filters[departments][]=HVAC&filters[departments][]=Plumbing',
	);
});
it('types the technicians that come with a crew', async () => {
	const crew = {
		id: 1,
		name: 'First Crew',
		techs: [{ id: 1472289, first_name: 'Justin', is_field_worker: true }],
	};
	for (const [id, args, body] of [
		['crews.get', { crew_id: 1, expand: ['techs'] }, crew],
		['crews.list', { expand: ['techs'] }, { items: [crew], _meta: {} }],
	] as [string, Json, Json][]) {
		mock().mockResolvedValueOnce(Response.json(body));
		expect(await call(id, args)).toEqual(body);
		const { output } = endpointSchemas[id as 'crews.get' | 'crews.list'];
		const wrong = JSON.parse(JSON.stringify(body).replace('true', '"yes"'));
		expect(output.safeParse(wrong).success).toBe(false);
	}
});
it('takes an account without records', async () => {
	mock().mockResolvedValueOnce(
		Response.json({
			items: [],
			_expandable: [],
			_meta: { totalCount: 0, pageCount: 0, currentPage: 1, perPage: 10 },
		}),
	);
	expect(await call('customers.list', {})).toMatchObject({ items: [] });
});
it('keeps links and payment tokens out of a job', async () => {
	const job = {
		id: 13,
		payments: [
			{
				amount: 10,
				transaction_token: 'private',
				authorization_code: 'private',
			},
		],
		invoices: [{ id: 1, pay_online_url: 'private' }],
		printable_work_order: [{ name: 'Print With Rates', url: 'private' }],
	};
	for (const [id, args, body] of [
		['jobs.get', { job_id: 13 }, job],
		['jobs.list', {}, { items: [job], _meta: {} }],
		['estimates.get', { estimate_id: 13 }, { ...job, invoices: [] }],
	] as [string, Json, Json][]) {
		mock().mockResolvedValueOnce(Response.json(body));
		const reply = JSON.stringify(await call(id, args));
		expect(reply).toContain('Print With Rates');
		expect(reply).not.toContain('private');
	}
	const spy = mock().mockResolvedValueOnce(Response.json(job));
	const reply = await call('jobs.revealWorkOrderUrls', { job_id: 13 });
	expect(reply).toMatchObject({ printable_work_order: [{ url: 'private' }] });
	expect(String(spy.mock.calls.at(-1)![0])).toContain(
		'/v1/jobs/13?expand=printable_work_order',
	);
});
it('takes a reply with only the fields that were asked for', async () => {
	const customer = { customer_name: 'Max Paltsev' };
	const link = { invoice_id: 13 };
	for (const [id, args, body] of [
		[
			'customers.create',
			{ body: customer, fields: ['account_number'] },
			{ account_number: null },
		],
		[
			'jobs.create',
			{ body: customer, fields: ['description'] },
			{ description: 'Fix it' },
		],
		['estimates.create', { body: customer, fields: ['total'] }, { total: 0 }],
		[
			'invoices.revealPayUrl',
			{ ...link, fields: ['pay_online_url'] },
			{ pay_online_url: 'https://example.org/pay' },
		],
		['calendarTasks.get', { calendar_task_id: 1, fields: ['id'] }, { id: 1 }],
	] as [string, Json, Json][]) {
		mock().mockResolvedValueOnce(Response.json(body));
		expect([id, await call(id, args)]).toEqual([id, body]);
	}
	mock().mockResolvedValueOnce(
		Response.json({ description: 'Fix it', message: 'Not saved' }),
	);
	await expect(call('estimates.create', { body: customer })).rejects.toThrow(
		'Check the outcome before retrying',
	);
	mock().mockResolvedValueOnce(Response.json({ message: 'Not saved' }));
	await expect(
		call('customers.create', { body: customer, fields: ['account_number'] }),
	).rejects.toThrow('Check the outcome before retrying');
});
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid Service Fusion',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ code: 429, name: 'Too Many Requests.', message: 'private' },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	// Our own sentence, never the words of the vendor.
	expect(error.body).toEqual({ message: error.message });
	expect(error.message).toContain('429');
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
					code: 401,
					name: 'Unauthorized',
					message: 'Your request was made with invalid credentials.',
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
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty && !c.before,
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
		expect(message).toContain('Service Fusion accepted ' + change.id);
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
it('takes only the documented answer to a change for done', async () => {
	const changes = cases.filter((c) => byId[c.id]!.riskLevel !== 'read');
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes) {
		const { empty, mayBeEmpty } = byId[c.id]!;
		const words = [
			'{"status":"rejected"}',
			'{"message":"Not saved"}',
			'{"status":"error","message":"private"}',
		];
		if (empty) words.push('false', '0', '"Failed"', '["x"]');
		else if (!mayBeEmpty) words.push('{}');
		for (const body of words) {
			answer(c, new Response(body));
			const { message } = await refusal(c);
			expect(message).toContain(c.id);
			expect(message).toContain('Check the outcome before retrying');
			expect(message).not.toContain('private');
		}
	}
});
it('takes a reply with only the ID or another proof for done, and no empty record', async () => {
	const saved = cases.filter((c) => byId[c.id]!.tells);
	expect(saved.length).toBeGreaterThan(0);
	for (const c of saved) {
		answer(c, Response.json(c.plain!));
		await expect(call(c.id, c.args)).resolves.toBeTruthy();
		const fields = byId[c.id]!.tells!.map((path) => path.split('.')[0]!);
		for (const body of [
			Object.fromEntries(fields.map((name) => [name, {}])),
			{
				errorMessage: 'private',
				workflowError: 'private',
				failureReason: 'private',
			},
		]) {
			answer(c, Response.json(body));
			const { message } = await refusal(c);
			// A documented field for errors has a sentence of its own.
			if (!byId[c.id]!.fault)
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
	'jobs.create',
	'invoices.revealPayUrl',
	'jobs.revealWorkOrderUrls',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	['customers.create', { body: {} }, 'body.customer_name'],
	[
		'jobs.create',
		{ body: { customer_name: 'a', start_date: '2027-02-30' } },
		'body.start_date',
	],
	[
		'jobs.create',
		{ body: { customer_name: 'a', priority: 'Urgent' } },
		'body.priority',
	],
	[
		'jobs.create',
		{ body: { customer_name: 'a', time_frame_promised_start: '99:99' } },
		'body.time_frame_promised_start',
	],
	[
		'estimates.create',
		{ body: { customer_name: 'a', time_frame_promised_end: '24:00' } },
		'body.time_frame_promised_end',
	],
	[
		'customers.create',
		{
			body: {
				customer_name: 'a',
				contacts: [
					{
						fname: 'Jane',
						lname: 'Doe',
						emails: [{ email: 'jane@example.com', types_accepted: 'ALL' }],
					},
				],
			},
		},
		'body.contacts.0.emails.0.types_accepted',
	],
	['invoices.get', { invoice_id: 13, fields: ['pay_online_url'] }, 'fields.0'],
	['invoices.list', { fields: ['id', 'pay_online_url'] }, 'fields.1'],
	['customers.list', { per_page: 51 }, 'per_page'],
	['jobs.list', { expand: [] }, 'expand'],
	['jobs.list', { start_date_gte: '2026-13-01' }, 'start_date_gte'],
	['availability.list', { period_start_date: '2026-03-18' }, 'period_end_date'],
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
