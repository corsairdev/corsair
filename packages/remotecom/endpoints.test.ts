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

// A file comes back as base64 with its type and size.
function file(value: Value) {
	const { base64, contentType } = value as {
		base64: string;
		contentType: string;
	};
	return new Response(Buffer.from(base64, 'base64'), {
		headers: { 'Content-Type': contentType },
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
		byId[c.id]!.binary
			? file(c.response)
			: reply(c.response, c.status ? { status: c.status } : undefined),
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
it('sends a sandbox token to the sandbox', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ data: { company: {}, user: {} } }),
	);
	await call('account.get', {}, { key: 'ra_test_mock' });
	await call('account.get', {}, { key: 'ra_live_mock' });
	expect(spy.mock.calls.map(([url]) => new URL(String(url)).host)).toEqual([
		'gateway.remote-sandbox.com',
		'gateway.remote.com',
	]);
});
it('takes Forbidden for a bad token on the check only', async () => {
	mock().mockImplementation(async () =>
		Response.json({ message: 'Forbidden' }, { status: 403 }),
	);
	const status = (id: string, args: Json) =>
		call(id, args).catch((e: ApiError) => e.status);
	expect(await status('account.get', {})).toBe(401);
	expect(await status('timeOff.get', { id: '1' })).toBe(403);
});
it('waits as long as the reset header says', async () => {
	mock().mockResolvedValueOnce(
		Response.json(
			{ message: 'Too many requests' },
			{ status: 429, headers: { 'x-ratelimit-reset': '12043' } },
		),
	);
	expect(await refusal(byRisk('read'))).toMatchObject({
		status: 429,
		retryAfter: 12043,
	});
});
it('keeps salary, bank and ID data out of the plain reads', async () => {
	const employment = {
		id: 'e1',
		full_name: 'Sam Rivera',
		personal_email: 'private',
		login_email: 'private',
		personal_details: { passport: 'private' },
		bank_account_details: [{ iban: 'private' }],
		contract_details: { annual_gross_salary: 'private' },
		administrative_details: { tax_id: 'private' },
		address_details: { address: 'private' },
		basic_information: { nationality: 'private' },
		contractor_rate: { slug: 'private' },
	};
	// Remote shows both envelopes in its examples.
	for (const body of [{ data: { employment } }, { employment }])
		for (const [id, args] of [
			['employments.get', { employment_id: 'e1' }],
			[
				'employments.update',
				{ employment_id: 'e1', body: { external_id: 'x' } },
			],
			[
				'employments.create',
				{
					body: {
						country_code: 'PRT',
						type: 'employee',
						basic_information: {},
					},
				},
			],
		] as const) {
			mock().mockResolvedValueOnce(Response.json(body));
			const reply = JSON.stringify(await call(id, args));
			expect(reply).toContain('Sam Rivera');
			expect(reply).not.toContain('private');
		}
	mock().mockResolvedValueOnce(Response.json({ data: { employment } }));
	expect(await call('employments.reveal', { employment_id: 'e1' })).toEqual({
		data: { employment },
	});
});
it('sends the number of months as text, and leaves an open end out', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ data: {} }, { status: 201 }),
	);
	const c = cases.find((x) => x.id === 'recurringIncentives.create')!;
	const send = async (duration_in_months: Value) => {
		await call(c.id, {
			body: { ...(c.args.body as Json), duration_in_months },
		});
		return JSON.parse(String(spy.mock.calls.at(-1)![1]?.body));
	};
	expect(await send(3)).toMatchObject({ duration_in_months: '3' });
	expect(await send('3')).toMatchObject({ duration_in_months: '3' });
	expect(await send(null)).not.toHaveProperty('duration_in_months');
});
it('leaves sensitive reasons out of an offboarding', async () => {
	const c = cases.find((x) => x.id === 'offboardings.create')!;
	const offboarding = {
		id: '1',
		status: 'submitted',
		risk_assessment_reasons: ['pregnant_or_breastfeeding'],
		will_challenge_termination_description: 'private',
	};
	for (const body of [{ data: { offboarding } }, { offboarding }]) {
		mock().mockResolvedValueOnce(Response.json(body, { status: 201 }));
		const reply = JSON.stringify(await call(c.id, c.args));
		expect(reply).toContain('submitted');
		expect(reply).not.toMatch(/pregnant|private/);
	}
});
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid Remote',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ message: 'private', code: 'too_many_requests' },
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('too_many_requests');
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
			Response.json({ message: 'Forbidden' }, { status: 401 }),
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
		expect(message).toContain('Remote accepted ' + change.id);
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
it('does not take an empty download for a file', async () => {
	for (const c of cases.filter((x) => byId[x.id]!.binary)) {
		mock().mockResolvedValueOnce(new Response(''));
		await expect(call(c.id, c.args)).rejects.toThrow('unreadable reply');
	}
});
// Each of these publishes, shares, or replaces or removes something saved.
it.each([
	'employments.reveal',
	'employments.create',
	'employments.invite',
	'employments.update',
	'timeOff.create',
	'timeOff.update',
	'timeOff.approve',
	'timesheets.approve',
	'expenses.create',
	'expenses.approve',
	'incentives.create',
	'recurringIncentives.create',
	'payItems.createMany',
	'payItems.update',
	'invoiceSchedules.create',
	'contractAmendments.create',
	'offboardings.create',
	'resignations.answer',
	'contractorTerminations.create',
	'managers.invite',
	'workAuthorizations.approve',
	'projects.update',
	'webhookEndpoints.create',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'timeOff.create',
		{
			body: {
				employment_id: 'e1',
				timeoff_type: 'paid_time_off',
				start_date: '2027-07-01',
				end_date: '2027-07-01',
				timeoff_days: [{ day: '2027-07-01' }],
				timezone: 'Etc/UTC',
				status: 'requested',
				approver_id: 'u1',
				approved_at: '2027-06-01T10:00:00Z',
			},
		},
		'body.status',
	],
	[
		'timeOff.create',
		{
			body: {
				employment_id: 'e1',
				timeoff_type: 'paid_time_off',
				start_date: '2027-07-01',
				end_date: '2027-07-01',
				timeoff_days: [],
				timezone: 'Etc/UTC',
				status: 'approved',
				approver_id: 'u1',
				approved_at: '2027-06-01T10:00:00Z',
			},
		},
		'body.timeoff_days',
	],
	[
		'timeOff.create',
		{
			body: {
				employment_id: 'e1',
				timeoff_type: 'paid_time_off',
				start_date: '2027-07-01',
				end_date: '2027-06-30',
				timeoff_days: [{ day: '2027-07-01' }],
				timezone: 'Etc/UTC',
				status: 'approved',
				approver_id: 'u1',
				approved_at: '2027-06-01T10:00:00Z',
			},
		},
		'body.end_date',
	],
	[
		'timeOff.create',
		{
			body: {
				employment_id: 'e1',
				timeoff_type: 'paid_time_off',
				start_date: '2027-07-01',
				end_date: '2027-07-01',
				timeoff_days: [{ day: '2027-07-01' }],
				timezone: 'Etc/UTC',
				status: 'approved',
				approver_id: 'u1',
				approved_at: '2027-06-01T10:00:00Z',
				leave_policy_variant_id: 'p1',
			},
		},
		'body.timeoff_type',
	],
	['timeOff.update', { id: 't1', body: { edit_reason: 'a' } }, 'body'],
	[
		'timeOff.update',
		{ id: 't1', body: { edit_reason: 'a', status: 'cancelled', notes: 'b' } },
		'body',
	],
	[
		'expenses.approve',
		{ id: 'x1', body: { status: 'declined' } },
		'body.status',
	],
	[
		'expenses.decline',
		{ id: 'x1', body: { status: 'declined' } },
		'body.reason',
	],
	[
		'expenses.create',
		{
			body: {
				employment_id: 'e1',
				title: 'a',
				amount: 0,
				currency: 'EUR',
				expense_date: '2026-12-01',
				expense_category_slug: 'meals',
			},
		},
		'body.amount',
	],
	[
		'incentives.create',
		{
			body: {
				employment_id: 'e1',
				amount: -5,
				amount_tax_type: 'gross',
				effective_date: '2027-02-01',
				type: 'bonus',
			},
		},
		'body.amount',
	],
	[
		'incentives.create',
		{
			body: {
				employment_id: 'e1',
				amount: 100,
				effective_date: '2027-02-01',
				type: 'bonus',
			},
		},
		'body.amount_tax_type',
	],
	['incentives.update', { id: 'i1', body: {} }, 'body'],
	[
		'recurringIncentives.create',
		{
			body: {
				employment_id: 'e1',
				amount: 100,
				amount_tax_type: 'gross',
				effective_date: '2027-02-01',
				type: 'internet_allowance',
			},
		},
		'body.duration_in_months',
	],
	['payItems.createMany', { body: { pay_items: [] } }, 'body.pay_items'],
	[
		'payItems.createMany',
		{
			body: {
				pay_items: [
					{
						employment_id: 'e1',
						effective_date: '2027-01-15',
						code: 'overtime',
						amount: 0,
					},
				],
			},
		},
		'body.pay_items',
	],
	[
		'payItems.createMany',
		{
			body: {
				pay_items: [
					{
						employment_id: 'e1',
						effective_date: '2027-01-15',
						code: 'overtime',
						amount: 100,
						external_import_code: 'x',
					},
				],
			},
		},
		'body.pay_items',
	],
	['payItems.update', { id: 'i1', body: { amount: 0 } }, 'body.amount'],
	['employments.update', { employment_id: 'e1', body: {} }, 'body'],
	[
		'employments.update',
		{ employment_id: 'e1', body: { bank_account_details: { iban: 'x' } } },
		'body',
	],
	[
		'employments.create',
		{ body: { country_code: 'PRT', basic_information: {} } },
		'body.type',
	],
	[
		'offboardings.create',
		{
			body: {
				employment_id: 'e1',
				type: 'termination',
				termination_details: {
					proposed_termination_date: '2027-04-30',
					reason_description: 'a',
					risk_assessment_reasons: ['none_of_these'],
					termination_reason: 'workforce_reduction',
					will_challenge_termination: false,
				},
			},
		},
		'body.termination_details.confidential',
	],
	[
		'offboardings.create',
		{
			body: {
				employment_id: 'e1',
				type: 'termination',
				termination_details: {
					confidential: false,
					proposed_termination_date: '2027-02-30',
					reason_description: 'a',
					risk_assessment_reasons: ['none_of_these'],
					termination_reason: 'workforce_reduction',
					will_challenge_termination: false,
				},
			},
		},
		'body.termination_details.proposed_termination_date',
	],
	[
		'resignations.answer',
		{
			offboarding_request_id: 'r1',
			body: {
				accepts_proposed_notice: false,
				agrees_to_pto_amount: true,
				agrees_to_resignation_reason: true,
				has_additional_information: false,
				has_more_salary_info: false,
				is_owed_outstanding_reimbursements: false,
				will_take_more_pto: false,
			},
		},
		'body.proposed_last_date',
	],
	[
		'resignations.answerBeforeStart',
		{
			offboarding_request_id: 'r1',
			body: { proposed_resignation_accepted: false },
		},
		'body.proposed_resignation_accepted_notes',
	],
	[
		'invoiceSchedules.create',
		{
			body: {
				contractor_invoice_schedules: [
					{
						employment_id: 'e1',
						currency: 'EUR',
						periodicity: 'monthly',
						start_date: '2027-02-01',
						items: [{ amount: 1, description: 'a' }],
					},
				],
			},
		},
		'body.contractor_invoice_schedules.0.nr_occurrences',
	],
	[
		'contractorTerminations.create',
		{ employment_id: 'e1', body: {} },
		'body.termination_date',
	],
	['invoiceSchedules.update', { id: 's1', body: { items: [] } }, 'body.items'],
	[
		'managers.invite',
		{ body: { email: 'a***@example.org', name: 'a', role: 'admin' } },
		'body.email',
	],
	[
		'webhookEndpoints.create',
		{ body: { url: 'https://example.org', subscribed_events: [] } },
		'body.subscribed_events',
	],
	[
		'webhookEndpoints.create',
		{
			body: {
				url: 'http://example.org',
				subscribed_events: ['timeoff.requested'],
			},
		},
		'body.url',
	],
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
