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
	expect(headers.get('Accept')).toBe('application/vnd.api+json');
	expect(headers.get('Content-Type')).toBe(
		c.method === 'GET' ? null : 'application/vnd.api+json',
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
				'invoices.downloadPdf',
				{ invoice_id: '411f2702c500049ef4dc94229517631b' },
				'/invoices/{invoice_id}.pdf',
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
		'Invalid Cobot',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{
				errors: [{ title: 'private', detail: 'private' }],
				error: 'rate_limited',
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
				{
					errors: [
						{
							title: 'Invalid or missing access token',
							detail:
								'A valid access token must be passed using the Authorization header.',
						},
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
		expect(message).toContain('Cobot accepted ' + change.id);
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
	'bookings.updateText',
	'events.create',
	'visitorBookings.updateNotes',
	'bookings.create',
	'bookings.update',
	'bookings.updateSeries',
	'bookings.deleteSeries',
	'resources.update',
	'events.publish',
	'events.delete',
	'charges.create',
	'refunds.create',
	'invoices.charge',
	'invoices.sendReminder',
	'checkIns.create',
	'eventMessages.create',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'bookings.create',
		{
			body: {
				from: '2027-01-04T12:00',
				to: '2027-01-04T14:00:00Z',
				resource_id: 'r1',
			},
		},
		'body.from',
	],
	[
		'bookings.create',
		{
			body: {
				from: '2027-01-04T14:00:00Z',
				to: '2027-01-04T12:00:00Z',
				resource_id: 'r1',
			},
		},
		'body.to',
	],
	[
		'bookings.create',
		{
			body: {
				from: '2027-01-04T12:00:00Z',
				to: '2027-01-04T14:00:00Z',
				resource_id: 'r1',
				recurrence: { rule: { frequency: 'daily' } },
			},
		},
		'body.recurrence.rule.count',
	],
	['refunds.create', { body: { amount: '', invoice_id: 'i1' } }, 'body.amount'],
	[
		'refunds.create',
		{ body: { amount: '0', invoice_id: 'i1' } },
		'body.amount',
	],
	[
		'refunds.create',
		{ body: { amount: '20,00 EUR', invoice_id: 'i1' } },
		'body.amount',
	],
	['invoices.create', { body: { space_id: 's1', items: [] } }, 'body.items'],
	[
		'invoices.create',
		{
			body: {
				space_id: 's1',
				items: [{ description: 'Room', amount: { net: 'free' } }],
			},
		},
		'body.items.0.amount.net',
	],
	[
		'invoices.create',
		{
			body: {
				space_id: 's1',
				items: [{ description: 'Room', amount: { net: '20.0' } }],
				team_id: 't1',
				membership_id: 'm1',
			},
		},
		'body.team_id',
	],
	[
		'issues.create',
		{ body: { space_id: 's1', subject: 'a', message: 'b' } },
		'body.private',
	],
	['invoices.search', { space_id: 's1', query: '' }, 'query'],
	[
		'resources.create',
		{ body: { name: 'a', space_id: 's1', hidden: true, priceCaps: [] } },
		'body',
	],
	[
		'bookings.updateText',
		{ booking_id: 'b1', body: { from: '2027-01-04T12:00:00Z' } },
		'body',
	],
	['bookings.update', { booking_id: 'b1', body: {} }, 'body'],
	[
		'bookings.create',
		{
			body: {
				from: '2027-02-30T12:00:00Z',
				to: '2027-03-01T12:00:00Z',
				resource_id: 'r1',
			},
		},
		'body.from',
	],
	[
		'bookings.create',
		{ body: { from: '2027-01-04T12:00:00Z', to: '2027-01-04T13:00:00Z' } },
		'body.resource_id',
	],
	[
		'resources.create',
		{ body: { name: 'a', space_id: 's1', hidden: false } },
		'body.hidden',
	],
	[
		'memberProfiles.update',
		{ membership_profile_id: 'p1', body: { published: true } },
		'body',
	],
	['invoices.charge', { body: { invoice_ids: [] } }, 'body.invoice_ids'],
	[
		'invoices.sendReminder',
		{
			body: {
				to: 'j***@example.org',
				subject: 'a',
				body: 'b',
				invoice_id: 'i1',
			},
		},
		'body.to',
	],
	['bookings.list', { space_id: 's1' }, 'from'],
	['invoices.search', { space_id: 's1' }, 'query'],
	[
		'visitorResources.getAvailability',
		{
			external_resource_id: 'r1',
			time_unit: 'day',
			from: '2027-01-04T09:00:00Z',
			to: '2027-01-04T17:00:00Z',
		},
		'from',
	],
	[
		'visitorResources.getAvailability',
		{ external_resource_id: 'r1', from: '2027-01-04', to: '2027-01-04' },
		'from',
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
it('names the fields Cobot refused', async () => {
	mock().mockResolvedValueOnce(
		Response.json(
			{
				errors: [
					{ source: { pointer: '/data/attributes/from' }, detail: 'private' },
					{ source: {}, detail: 'private' },
				],
			},
			{ status: 422 },
		),
	);
	const { message } = await refusal(byRisk('destructive'));
	expect(message).toContain('Fields: from.');
	expect(message).not.toContain('private');
});
it('asks for whole days with dates, and for events without tags', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ data: [] }),
	);
	const days = { time_unit: 'day', from: '2027-01-04', to: '2027-01-04' };
	await call('visitorResources.listAvailable', { space_id: 's1', ...days });
	const { args } = cases.find((c) => c.id === 'events.list')!;
	await call('events.list', {
		...args,
		tags: [''],
		resource_ids: ['r1', '', 'r2'],
	});
	const [first, second] = spy.mock.calls.map(
		([url]) => new URL(String(url)).searchParams,
	);
	expect(first!.get('filter[from]')).toBe('2027-01-04');
	expect(first!.get('filter[timeUnit]')).toBe('day');
	expect(second!.get('filter[tags]')).toBe('');
	expect(second!.get('filter[resourceIds]')).toBe('r1,,r2');
});
it('checks a long address list quickly', async () => {
	const to = 'a@' + '.'.repeat(100_000) + ' ';
	const started = Date.now();
	await expect(
		call('invoices.sendReminder', {
			body: { to, subject: 'a', body: 'b', invoice_id: 'i1' },
		}),
	).rejects.toThrow('body.to');
	expect(Date.now() - started).toBeLessThan(1000);
});
it('leaves the links that open an invoice out of every reply', async () => {
	const link = 'https://demo.cobot.me/invoices/1?token=abc123';
	const attributes = { number: '1', publicUrl: link, pdf: { url: link } };
	mock().mockResolvedValueOnce(
		Response.json({
			data: { id: '1', type: 'dropInPasses', attributes: {} },
			included: [{ id: '2', type: 'invoices', attributes }],
		}),
	);
	const { args } = cases.find((c) => c.id === 'dropInPasses.get')!;
	const shown = JSON.stringify(await call('dropInPasses.get', args));
	expect(shown).toContain('"number":"1"');
	expect(shown).not.toContain('token=');
	expect(JSON.stringify(cases.map((c) => c.response))).toContain(
		'invoices/14c12f62ac8df98d29de357180d673e1?token=',
	);
	expect(JSON.stringify(cases.map((c) => c.result ?? c.response))).not.toMatch(
		/invoices\/[^"]*token=/,
	);
});
it('charges a team as well as a member', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json({ data: { id: '1', type: 'charges' } }, { status: 201 }),
	);
	const body = {
		description: 'Coffee',
		amount: { net: '2.5' },
		space_id: 's1',
	};
	await call('charges.create', { body: { ...body, team_id: 't1' } });
	expect(JSON.parse(String(spy.mock.calls[0]![1]?.body))).toEqual({
		data: {
			type: 'charges',
			attributes: { description: 'Coffee', amount: { net: '2.5' } },
			relationships: {
				billable: { data: { type: 'teams', id: 't1' } },
				space: { data: { type: 'spaces', id: 's1' } },
			},
		},
	});
	const wrong: Json[] = [{}, { team_id: 't1', membership_id: 'm1' }];
	for (const both of wrong)
		await expect(
			call('charges.create', { body: { ...body, ...both } }),
		).rejects.toThrow('input at body.membership_id.');
	expect(spy).toHaveBeenCalledTimes(1);
});
