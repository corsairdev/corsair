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
	/** What the operation looks up before its change. */
	before?: { method: string; url: string; response: Value }[];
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
		reply(c.response, c.status ? { status: c.status } : undefined),
	);
	expect(await call(c.id, c.args)).toEqual(
		byId[c.id]!.empty ? null : (c.result ?? c.response),
	);
	expect(
		spy.mock.calls
			.slice(0, -1)
			.map(([url, init]) => [init?.method, String(url)]),
	).toEqual((c.before ?? []).map((look) => [look.method, look.url]));
	// fetch refuses what a mock takes, such as a GET with a body.
	for (const [sentTo, options] of spy.mock.calls)
		expect(() => new Request(sentTo, options)).not.toThrow();
	const [url, init] = spy.mock.calls.at(-1)!;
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
it('takes arguments again that a framework has parsed already', () => {
	const all = [
		...examples.requests,
		...cases.map((c): [string, Json] => [c.id, c.args]),
	];
	for (const [id, args] of all) {
		const { input } = endpointSchemas[id as keyof typeof endpointSchemas];
		expect([id, input.safeParse(input.parse(args)).error?.issues]).toEqual([
			id,
			undefined,
		]);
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
		'Invalid Aryeo',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ status: 'error', message: 'private', code: 429 },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('(429)');
	expect(error.message).not.toContain('private');
	expect(error.body).toEqual({ message: error.message });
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
	const check = cases.find((c) => c.id === 'orders.list')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json(
				{
					status: 'error',
					timestamp: '2026-12-27T21:44:45Z',
					message: 'Unauthorized',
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
	const replies: [string, string][] = [
		['{"id":', "but its reply couldn't be read"],
		['<html>', "but its reply couldn't be read"],
	];
	for (const [body, text] of replies) {
		mock().mockResolvedValueOnce(new Response(body));
		const { message } = await refusal(change);
		expect(message).toContain('Aryeo accepted ' + change.id);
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
			[{ status: 'error', message: 'private' }, 400],
			[{ status: 'failed' }, 400],
			[{ success: true, status: 'failed' }, 400],
		] as const) {
			mock().mockResolvedValueOnce(Response.json(body));
			const error = await refusal(c);
			expect(error).toMatchObject({ status });
			expect(error.message).toContain(c.id + ' failed with ' + status);
			expect(error.message).not.toContain('private');
		}
});
it('takes only the documented answer to a change for done', async () => {
	// links.test.ts covers the status fail and error, which are refusals here.
	const changes = cases.filter(
		(c) => byId[c.id]!.riskLevel !== 'read' && c.method !== 'GET',
	);
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes) {
		const { empty, mayBeEmpty, open, tells, anyAnswer } = byId[c.id]!;
		if (anyAnswer) continue;
		const words = [
			'{"status":"rejected"}',
			'{"message":"Not saved"}',
			'{"id":0}',
			'{"data":{}}',
			'{"data":{"id":0}}',
			'{"data":{"message":"Not saved"}}',
		];
		if (empty) words.push('false', '0', '"Failed"', '["x"]');
		else if (!mayBeEmpty && (!open || tells)) words.push('{}');
		// Without the fields that prove it, nobody says that the change was accepted.
		if (tells && !empty) words.push('', 'null', 'true', '7', '"text"');
		for (const body of words) {
			answer(c, new Response(body));
			const { message } = await refusal(c);
			expect(message).toContain(c.id);
			expect(message).toContain('Check the outcome before retrying');
			expect(message).not.toContain('private');
			if (!body.startsWith('{')) expect(message).not.toContain('accepted');
		}
	}
});
// Puts a value on a path such as data.id. Every step on it is an object here.
function put(node: Value, path: string, value: Value) {
	const names = path.split('.');
	const last = names.pop()!;
	const parent = names.reduce(
		(item, name) => (item as Json)[name]!,
		node,
	) as Json;
	parent[last] = value;
}
it('says so when the reply shows something else than was asked for', async () => {
	let checked = 0;
	for (const c of cases) {
		const { repeats = {}, becomes = {}, fixed } = byId[c.id]!;
		// The body of these changes is an object.
		const asked: Json = { ...fixed, ...(c.args.body as Json | undefined) };
		const paths = [
			...Object.entries(repeats).flatMap(([name, path]) =>
				name
					.split('.')
					.reduce<Value | undefined>(
						(item, key) => (item as Json | undefined)?.[key],
						asked,
					) == null
					? []
					: [path],
			),
			...Object.keys(becomes),
		];
		for (const path of paths) {
			checked++;
			const body = structuredClone(c.response);
			put(body, path, 'other');
			answer(c, Response.json(body));
			const { message } = await refusal(c);
			expect(message).toContain('in its reply ' + path + ' is ');
		}
	}
	expect(checked).toBeGreaterThan(0);
});

it('keeps a saved record whose own status is a failure', async () => {
	const saved = cases.filter(
		(c) => byId[c.id]!.tells && !byId[c.id]!.open && !Array.isArray(c.response),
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
	'orders.revealLinks',
	'orders.create',
	'orders.setBillingAddress',
	'orders.recordPayment',
	'orders.refundPayment',
	'orders.addDiscount',
	'orders.removeDiscount',
	'orders.redeemPromotionCode',
	'orders.addTax',
	'orders.removeTax',
	'orders.setTags',
	'orderItems.create',
	'orderItems.update',
	'orderItems.delete',
	'appointments.create',
	'appointments.schedule',
	'appointments.reschedule',
	'appointments.update',
	'appointments.setItems',
	'appointments.postpone',
	'appointments.cancel',
	'appointments.accept',
	'appointments.decline',
	'appointments.deleteDraft',
	'scheduling.deleteBlock',
	'listings.update',
	'listings.updateStatus',
	'videos.rename',
	'videos.delete',
	'addresses.update',
	'customers.create',
	'customers.createUser',
	'customers.addCredit',
	'customerTeams.addAffiliateMember',
	'customerTeams.setTags',
	'products.setTags',
	'orderForms.createSession',
	'tasks.delete',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'appointments.create',
		{
			body: {
				order_id: 'a',
				start_at: '2027-06-30T20:30:00Z',
				end_at: '2027-06-30T21:30:00Z',
				notifyCompany: true,
				notifyCustomer: true,
				waive_fee: true,
			},
		},
		'body',
	],
	[
		'appointments.reschedule',
		{
			appointment_id: 'a',
			body: {
				start_at: '2027-06-30T20:30:00Z',
				end_at: '2027-06-30T21:30:00Z',
				notify: true,
				waive_fee: true,
			},
		},
		'body',
	],
	[
		'appointments.cancel',
		{
			appointment_id: 'a',
			body: { notify: true, start_at: '2027-06-30T20:30:00Z' },
		},
		'body',
	],
	[
		'appointments.postpone',
		{
			appointment_id: 'a',
			body: {
				notify: true,
				waive_fee: false,
				start_at: '2027-06-30T20:30:00Z',
			},
		},
		'body',
	],
	['orders.create', { body: { customer_id: 'a' } }, 'body.notify'],
	['appointments.cancel', { appointment_id: 'a', body: {} }, 'body.notify'],
	[
		'appointments.postpone',
		{ appointment_id: 'a', body: { notify: true } },
		'body.waive_fee',
	],
	[
		'appointments.reschedule',
		{
			appointment_id: 'a',
			body: {
				start_at: '2027-06-30T21:30:00Z',
				end_at: '2027-06-30T20:30:00Z',
				notify: true,
			},
		},
		'body.end_at',
	],
	[
		'appointments.reschedule',
		{
			appointment_id: 'a',
			body: {
				start_at: '2027-06-30T20:30:00',
				end_at: '2027-06-30T21:30:00Z',
				notify: true,
			},
		},
		'body.start_at',
	],
	[
		'appointments.create',
		{
			body: {
				order_id: 'a',
				start_at: '2027-06-30T20:30:00Z',
				end_at: '2027-06-30T21:30:00Z',
				notifyCustomer: true,
			},
		},
		'body.notifyCompany',
	],
	[
		'orders.refundPayment',
		{
			payment_id: 'a',
			body: {
				date: '2027-01-04T17:03:26',
				reason: 'duplicate',
				amount: 0,
				tip_amount: 0,
			},
		},
		'body.amount',
	],
	[
		'orders.addDiscount',
		{ body: { order_id: 'a', coupon_data: { percent_off: 50 } } },
		'body.coupon_data.percent_off',
	],
	['orders.addDiscount', { body: { order_id: 'a' } }, 'body.coupon_id'],
	[
		'orders.addDiscount',
		{
			body: {
				order_id: 'a',
				coupon_data: { percent_off: 0.5, amount_off: 100 },
			},
		},
		'body.coupon_data',
	],
	['listings.update', { listing_id: 'a', body: { status: 'SOLD' } }, 'body'],
	[
		'orders.create',
		{
			body: {
				customer_id: 'a',
				notify: false,
				fulfillment_status: 'FULFILLED',
			},
		},
		'body',
	],
	['orders.addTag', { order_id: 'a', body: {} }, 'body.tag_id'],
	[
		'orderItems.create',
		{ body: { order_id: 'a', quantity: 1 } },
		'body.product_variant_id',
	],
	[
		'orderItems.create',
		{ body: { order_id: 'a', product_variant_id: 'b', quantity: 0 } },
		'body.quantity',
	],
	[
		'customers.createUser',
		{
			body: {
				first_name: 'a',
				last_name: 'b',
				email: 'a@example.org',
				add_to_customer_team: true,
			},
		},
		'body.add_to_customer_team',
	],
	[
		'orders.recordPayment',
		{
			order_id: 'a',
			body: { amount: 0, collection_source: 'CASH', date: '2027-01-04' },
		},
		'body.amount',
	],
	[
		'orderForms.createSession',
		{ body: { order_form_id: 'a', customer_data: { sso_id: 'x' } } },
		'body.customer_data',
	],
	[
		'orders.recordPayment',
		{
			order_id: 'a',
			body: { amount: 500, collection_source: 'CASH', date: '2027-01-04' },
		},
		'body.currency',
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

// Sentences that name the change and deny it.
const no = [
	...[
		"wasn't deleted",
		'wasn’t deleted',
		"couldn't be updated",
		'could not be updated',
	],
	...[
		'nothing deleted',
		'request rejected: zero alerts deleted',
		'unsuccessfully created',
	],
];
it('reads a reply the reference does not show', async () => {
	const change = cases.find(
		(c) => byId[c.id]!.open && !byId[c.id]!.tells && !c.before,
	)!;
	const good = [
		...[
			'',
			'{}',
			'true',
			'{"id":7}',
			'{"message":"Successfully updated"}',
			'{"detail":"Successfully updated"}',
			'{"id":9,"name":"Error"}',
		],
		...[
			'{"success":true}',
			'{"success":true,"data":null}',
			'{"data":{"id":7}}',
		],
	];
	for (const body of good) {
		mock().mockResolvedValueOnce(new Response(body));
		await expect(call(change.id, change.args)).resolves.toBeDefined();
	}
	for (const body of [
		...[
			'false',
			'0',
			'"Failed"',
			'["Failed"]',
			'["x"]',
			'[{}]',
			'[{"success":false,"id":1}]',
		],
		...[
			'{"status":"pending"}',
			'{"result":"error"}',
			'{"code":400,"message":"Saved"}',
			'{"id":7,"error":"private"}',
			'{"data":null}',
		],
		...no.map((message) => JSON.stringify({ message })),
		...no.map((message) => JSON.stringify({ data: { message } })),
		...no.map((message) => JSON.stringify([{ id: 7, message }])),
	]) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			'in a way it does not document. Check the outcome before retrying',
		);
	}
	mock().mockResolvedValueOnce(
		Response.json({ message: 'Saved', status: 'error', success: true }),
	);
	await expect(call(change.id, change.args)).rejects.toThrow(change.id);
	// The record that was asked for has a status of its own, another one doesn't count.
	const own = cases.find(
		(c) =>
			byId[c.id]!.open &&
			!byId[c.id]!.tells &&
			!c.before &&
			byId[c.id]!.path.includes('{'),
	)!;
	const [, field] = /\{(\w+)\}/.exec(byId[own.id]!.path)!;
	const failed = {
		id: own.args[field!]!,
		status: 'FAILED',
		message: 'Not delivered',
	};
	for (const body of [{ data: failed }]) {
		mock().mockResolvedValueOnce(Response.json(body));
		expect(await call(own.id, own.args)).toEqual(body);
	}
	for (const body of [
		...[
			failed,
			{ ...failed, id: 'x9' },
			{ ...failed, success: false },
			{ ...failed, error: 'private' },
		],
		...['result', 'state', 'outcome'].map((name) => ({
			...failed,
			[name]: 'rejected',
		})),
	]) {
		mock().mockResolvedValueOnce(Response.json(body));
		await expect(call(own.id, own.args)).rejects.toThrow(own.id);
	}
	mock().mockResolvedValueOnce(new Response('Successfully created'));
	expect(await call(change.id, change.args)).toEqual({
		message: 'Successfully created',
	});
	for (const body of [...no, '<p>Successfully created</p>']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			"but its reply couldn't be read",
		);
	}
});
it('takes only the documented yes for done', async () => {
	const some = cases.filter(
		(c) => byId[c.id]!.open && byId[c.id]!.tells && !c.before,
	);
	expect(some.length).toBeGreaterThan(0);
	for (const c of some) {
		const yes = [c.response].flat()[0] as Json;
		mock().mockResolvedValueOnce(
			Response.json({ message: 'Saved', status: 'error', success: true }),
		);
		await expect(call(c.id, c.args)).rejects.toThrow(c.id);
		for (const body of [
			'',
			'[]',
			...no,
			...no.map((message) => JSON.stringify({ ...yes, message })),
		]) {
			mock().mockResolvedValueOnce(new Response(body));
			expect((await refusal(c)).message).toContain(
				'Check the outcome before retrying',
			);
		}
	}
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
