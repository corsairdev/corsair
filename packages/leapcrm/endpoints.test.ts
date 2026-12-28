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
// The order of different fields means nothing.
const inOrder = (pairs: Iterable<(string | File)[]>) =>
	[...pairs].map(([name, value]) => name + '=' + value).sort();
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
		init?.body instanceof FormData || init?.body instanceof URLSearchParams
			? inOrder([...init.body])
			: init?.body && JSON.parse(String(init.body));
	// A form's fixture is a list of names and values, which the JSON type can't say.
	expect(sent ?? undefined).toEqual(
		byId[c.id]!.form ? inOrder(c.body as string[][]) : c.body,
	);
	expect(init?.body instanceof FormData).toBe(byId[c.id]!.form === 'multipart');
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
				'jobFiles.uploadPhoto',
				{
					job_id: 5451833,
					file_name: 'Roof',
					file_note: 'North side',
					directory: 'Job_costs',
					file: 'https://example.org/photo.jpg',
				},
				'/jobs/{job_id}/photos/upload',
			],
			[
				'jobFiles.uploadMeasurement',
				{
					job_id: 5451833,
					file_name: 'Roof',
					file: 'https://example.org/photo.jpg',
				},
				'/jobs/{job_id}/measurements/upload',
			],
			[
				'jobFiles.uploadEstimate',
				{
					job_id: 5451833,
					file_name: 'Roof',
					file: 'https://example.org/photo.jpg',
				},
				'/jobs/{job_id}/estimates/upload',
			],
			[
				'jobFiles.uploadContract',
				{
					job_id: 5451833,
					file_name: 'Roof',
					file: 'https://example.org/photo.jpg',
				},
				'/jobs/{job_id}/contracts/upload',
			],
			[
				'jobFiles.uploadProposal',
				{
					job_id: 5451833,
					file_name: 'Roof',
					file: 'https://example.org/photo.jpg',
				},
				'/jobs/{job_id}/proposals/upload',
			],
			[
				'jobFiles.uploadMaterialList',
				{
					job_id: 5451833,
					file_name: 'Roof',
					file: 'https://example.org/photo.jpg',
				},
				'/jobs/{job_id}/materials/upload',
			],
			[
				'jobFiles.uploadWorkOrder',
				{
					job_id: 5451833,
					file_name: 'Roof',
					file: 'https://example.org/photo.jpg',
				},
				'/jobs/{job_id}/work_orders/upload',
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
		'Invalid Leap CRM',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ error: { status_code: 429, message: 'Too many requests by private' } },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('failed with 429');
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
			{
				error: {
					status_code: 412,
					validation: { 'phones.0.number': ['private'], 'a b': [] },
				},
			},
			{ status: 412 },
		),
	);
	const { message } = await refusal(byRisk('destructive'));
	expect(message).toContain('Fields: phones.0.number.');
	expect(message).not.toContain('private');
});
it('does not take an empty answer or a refused token for a working sign-in', async () => {
	const check = cases.find((c) => c.id === 'trades.list')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json(
				{ error: { status_code: 401, message: 'Unauthenticated.' } },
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
		expect(message).toContain('Leap CRM accepted ' + change.id);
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
			[{ error: { status_code: 412, message: 'private' } }, 412],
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
	const changes = cases.filter((c) => byId[c.id]!.riskLevel !== 'read');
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
	'customers.update',
	'jobs.update',
	'jobs.moveToStage',
	'jobs.setPrice',
	'payments.record',
	'appointments.createWithGuests',
	'appointments.update',
	'schedules.createWithCrew',
	'schedules.update',
	'schedules.delete',
	'tasks.createAndNotify',
	'tasks.setNotifiedUsers',
	'tasks.complete',
	'tasks.delete',
	'proposals.revealSheetLinks',
	'items.update',
	'items.delete',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'customers.create',
		{
			body: {
				first_name: 'a',
				phones: [{ label: 'cell', number: '2125550123' }],
			},
		},
		'body',
	],
	[
		'customers.create',
		{
			body: {
				first_name: 'a',
				last_name: 'b',
				phones: [{ label: 'cell', number: '555 0100' }],
			},
		},
		'body.phones.0.number',
	],
	[
		'customers.create',
		{
			body: {
				is_commercial: true,
				first_name: 'a',
				last_name: 'b',
				phones: [{ label: 'cell', number: '2125550123' }],
			},
		},
		'body',
	],
	[
		'customers.create',
		{
			body: {
				first_name: 'a',
				last_name: 'b',
				phones: [{ label: 'cell', number: '2125550123' }],
				referred_by_type: 'customer',
			},
		},
		'body.referred_by_type',
	],
	[
		'customers.create',
		{
			body: {
				first_name: 'a',
				last_name: 'b',
				phones: [{ label: 'cell', number: '2125550123' }],
				canvasser_type: 'user',
			},
		},
		'body.canvasser_id',
	],
	['customers.update', { customer_id: 1, body: { note: 'a' } }, 'body.phones'],
	[
		'jobs.create',
		{ body: { customer_id: 1, description: 'a', trades: [] } },
		'body.trades',
	],
	[
		'jobs.create',
		{
			body: {
				customer_id: 1,
				description: 'a',
				trades: [1],
				same_as_customer_address: false,
				city: 'b',
			},
		},
		'body',
	],
	[
		'jobs.setPrice',
		{ job_id: 1, body: { amount: 10, taxable: true } },
		'body.taxable',
	],
	[
		'jobs.setPrice',
		{
			job_id: 1,
			body: { amount: 10, taxable: true, tax_rate: 5, tax_amount: 1 },
		},
		'body.taxable',
	],
	['jobs.setPrice', { job_id: 1, body: { amount: 1.234 } }, 'body.amount'],
	[
		'payments.record',
		{ job_id: 1, body: { payment: 0, payment_method_id: 1 } },
		'body.payment',
	],
	[
		'payments.record',
		{
			job_id: 1,
			body: { payment: 5, payment_method_id: 1, date: '2027-02-30' },
		},
		'body.date',
	],
	[
		'appointments.create',
		{
			body: {
				title: 'a',
				start_date_time: '2027-02-01 09:00:00',
				end_date_time: '2027-02-01 08:00:00',
			},
		},
		'body',
	],
	[
		'appointments.create',
		{ body: { title: 'a', full_day: true, date: '2027-02-01', job_ids: [1] } },
		'body',
	],
	[
		'appointments.update',
		{
			appointment_id: 1,
			body: {
				title: 'a',
				full_day: true,
				date: '2027-02-01',
				job_ids: [2],
				customer_id: null,
			},
		},
		'body',
	],
	[
		'appointments.createWithGuests',
		{ body: { title: 'a', full_day: true, date: '2027-02-01' } },
		'body.attendees',
	],
	[
		'appointments.setResult',
		{
			appointment_id: 1,
			body: {
				result_option_id: 1,
				result: [
					{
						name: 'a',
						type: 'text',
						value:
							'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
					},
				],
			},
		},
		'body.result.0.value',
	],
	[
		'schedules.create',
		{ body: { title: 'a', job_id: 1, start_date_time: '2027-02-01' } },
		'body.start_date_time',
	],
	[
		'schedules.createWithCrew',
		{ body: { title: 'a', job_id: 1, full_day: true, date: '2027-02-01' } },
		'body.suppress_notifications',
	],
	[
		'schedules.create',
		{
			body: {
				title: 'a',
				job_id: 1,
				full_day: true,
				date: '2027-02-01',
				occurence: 3,
			},
		},
		'body.repeat',
	],
	[
		'schedules.update',
		{
			schedule_id: 1,
			body: {
				title: 'a',
				full_day: true,
				date: '2027-02-01',
				suppress_notifications: 1,
			},
		},
		'body.description',
	],
	[
		'schedules.update',
		{
			schedule_id: 1,
			body: {
				title: 'a',
				full_day: true,
				date: '2027-02-01',
				description: null,
				suppress_notifications: 1,
			},
		},
		'body.rep_ids',
	],
	[
		'customers.update',
		{
			customer_id: 1,
			body: {
				first_name: 'a',
				last_name: 'b',
				phones: [{ label: 'cell', number: '2125550123', ext: '12' }],
			},
		},
		'body.phones.0.ext',
	],
	['tasks.create', { body: { title: 'a', origin: 'b' } }, 'body.users'],
	[
		'tasks.createAndNotify',
		{
			body: {
				title: 'a',
				origin: 'b',
				email_notification: true,
				message_notification: false,
			},
		},
		'body.users',
	],
	['tasks.update', { task_id: 1, body: {} }, 'body'],
	[
		'items.create',
		{ body: { category_id: 1, unit: 'a', unit_cost: 1 } },
		'body.name',
	],
	[
		'measurements.create',
		{
			body: {
				job_id: 1,
				title: 'a',
				values: [
					{
						trade_id: 1,
						attributes: [
							{
								attribute_id: 1,
								value: 1,
								sub_attributes: [{ attribute_id: 2 }],
							},
						],
					},
				],
			},
		},
		'body.values.0.attributes.0',
	],
	[
		'jobFiles.createFolder',
		{ job_id: 1, body: { directory: '../a' } },
		'body.directory',
	],
	[
		'worksheets.createEstimate',
		{
			job_id: 1,
			body: {
				worksheet_data: {
					estimate: {
						addedItems: [
							{
								isActive: false,
								quantity: 1,
								measureSheetItem: { name: 'a', measurementType: 'b' },
								selectedOption: { name: 'c' },
							},
						],
					},
				},
			},
		},
		'body.worksheet_data.estimate.addedItems',
	],
	['customers.list', { limit: 101 }, 'limit'],
	['flags.list', {}, 'flag_for'],
	['customers.list', { includes: ['a b'] }, 'includes.0'],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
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

it.each([
	[
		{
			error: {
				status_code: 403,
				message: 'This token is read-only and cannot perform write operations.',
			},
		},
		'This token can only read. Make one in Leap that can also write',
	],
	[
		{
			error: {
				status_code: 403,
				message: 'You do not have permission to view financials.',
			},
		},
		'The person behind this token may not see financials',
	],
	[
		{
			error: {
				status_code: 412,
				message: 'This task is already marked as completed',
			},
		},
		'This task is done already',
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
