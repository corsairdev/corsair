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
				'receipts.upload',
				{
					company_id: 1000001,
					description: 'Taxi to the fair',
					file: 'https://example.org/photo.jpg',
				},
				'/api/1/receipts',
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
it('names the code of a refusal and waits until the count starts again', async () => {
	jest
		.spyOn(Date, 'now')
		.mockReturnValue(Date.parse('2023-01-13T10:22:19+09:00'));
	mock()
		.mockResolvedValueOnce(
			Response.json(
				{
					status_code: 401,
					errors: [
						{
							type: 'status',
							messages: ['private'],
							codes: ['company_not_found'],
						},
					],
				},
				{ status: 401 },
			),
		)
		.mockResolvedValueOnce(
			Response.json(
				{ status_code: 429 },
				{
					status: 429,
					headers: { 'x-ratelimit-reset': '2023-01-13T10:22:29+09:00' },
				},
			),
		);
	const c = byRisk('read');
	const { message } = await refusal(c);
	expect(message).toContain('company_not_found');
	expect(message).not.toContain('private');
	expect(await refusal(c)).toMatchObject({ status: 429, retryAfter: 10_000 });
});
it('leaves bank accounts of partners out', async () => {
	const partner = {
		id: 1,
		name: 'ABC',
		partner_bank_account_attributes: { account_number: 'private' },
	};
	mock()
		.mockResolvedValueOnce(Response.json({ partner }))
		.mockResolvedValueOnce(Response.json({ partners: [partner] }));
	for (const [id, args] of [
		['partners.get', { id: 1, company_id: 1 }],
		['partners.list', { company_id: 1 }],
	] as const)
		expect(JSON.stringify(await call(id, args))).not.toContain('private');
});
it('has English texts only', () => {
	// The vendor writes in Japanese. Three titles after a name are values, not texts.
	const texts = JSON.stringify(
		Object.values(endpointMeta).map((m) => m.description),
	);
	expect(texts.replace('+更新', '')).not.toMatch(
		/[\u3040-\u30ff\u3400-\u9fff]/,
	);
});
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid freee',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{
				status_code: 429,
				errors: [
					{
						type: 'status',
						messages: ['private'],
						codes: ['too_many_requests'],
					},
				],
			},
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
			Response.json(
				{
					message:
						'\u30a2\u30af\u30bb\u30b9\u3059\u308b\u6a29\u9650\u304c\u3042\u308a\u307e\u305b\u3093',
					code: 'expired_access_token',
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
		expect(message).toContain('freee accepted ' + change.id);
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
	'deals.create',
	'deals.update',
	'dealPayments.create',
	'dealChanges.create',
	'manualJournals.create',
	'manualJournals.update',
	'transfers.create',
	'bankLines.create',
	'bankLines.settle',
	'bankLines.createDeal',
	'bankLines.bookAsPrivate',
	'bankLines.delete',
	'expenses.decide',
	'paymentRequests.decide',
	'approvalRequests.decide',
	'purchaseRequests.decide',
	'receipts.delete',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'deals.create',
		{
			body: {
				company_id: 1,
				issue_date: '2027-02-30',
				type: 'income',
				details: [{ account_item_id: 1, tax_code: 1, amount: 100 }],
			},
		},
		'body.issue_date',
	],
	[
		'deals.create',
		{
			body: {
				company_id: 1,
				issue_date: '2027-01-15',
				type: 'income',
				details: [],
			},
		},
		'body.details',
	],
	[
		'deals.create',
		{
			body: {
				company_id: 1,
				issue_date: '2027-01-15',
				type: 'income',
				details: [{ tax_code: 1, amount: 1 }],
			},
		},
		'body.details.0.account_item_id',
	],
	[
		'deals.create',
		{
			body: {
				company_id: 1,
				issue_date: '2027-01-15',
				type: 'income',
				details: [{ account_item_id: 1, tax_code: 1, amount: 100 }],
				payments: [
					{
						amount: 0,
						date: '2027-01-15',
						from_walletable_id: 1,
						from_walletable_type: 'wallet',
					},
				],
			},
		},
		'body.payments.0.amount',
	],
	[
		'deals.create',
		{
			body: {
				company_id: 1,
				issue_date: '2027-01-15',
				type: 'income',
				details: [
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
					{ account_item_id: 1, tax_code: 1, amount: 100 },
				],
			},
		},
		'body.details',
	],
	[
		'deals.update',
		{
			id: 1,
			body: {
				company_id: 1,
				issue_date: '2027-01-15',
				type: 'income',
				details: [{ account_item_id: 1, tax_code: 1, amount: 100 }],
				payments: [],
			},
		},
		'body',
	],
	[
		'manualJournals.create',
		{
			body: {
				company_id: 1,
				issue_date: '2027-01-15',
				adjustment: false,
				details: [
					{ account_item_id: 1, tax_code: 1, amount: 100, entry_side: 'debit' },
					{ account_item_id: 1, tax_code: 1, amount: 90, entry_side: 'credit' },
				],
			},
		},
		'body.details',
	],
	[
		'manualJournals.update',
		{
			id: 1,
			body: {
				company_id: 1,
				issue_date: '2027-01-15',
				details: [
					{ account_item_id: 1, tax_code: 1, amount: 100, entry_side: 'debit' },
					{
						account_item_id: 1,
						tax_code: 1,
						amount: 100,
						entry_side: 'credit',
					},
				],
			},
		},
		'body.adjustment',
	],
	['journals.search', { body: { company_id: 1 } }, 'body.start_issue_date'],
	[
		'partners.create',
		{
			body: {
				company_id: 1,
				name: 'a',
				partner_bank_account_attributes: { account_number: '1' },
			},
		},
		'body',
	],
	[
		'partners.update',
		{ id: 1, body: { company_id: 1, name: 'a', country_code: 'JP' } },
		'body.transfer_fee_handling_side',
	],
	[
		'items.update',
		{ id: 1, body: { company_id: 1, name: 'a' } },
		'body.shortcut1',
	],
	[
		'sections.update',
		{
			id: 1,
			body: { company_id: 1, name: 'a', shortcut1: null, shortcut2: null },
		},
		'body.code',
	],
	[
		'tags.update',
		{ id: 1, body: { company_id: 1, name: 'a', shortcut1: null } },
		'body.shortcut2',
	],
	[
		'transfers.create',
		{
			body: {
				company_id: 1,
				date: '2027-01-15',
				from_walletable_type: 'wallet',
				from_walletable_id: 1,
				to_walletables: [],
			},
		},
		'body.to_walletables',
	],
	[
		'bankLines.settle',
		{ id: 1, body: { company_id: 1, deals: [] } },
		'body.deals',
	],
	[
		'bankLines.createDeal',
		{
			id: 1,
			body: { company_id: 1, deal_lines: [{ account_item_id: 1, amount: 0 }] },
		},
		'body.deal_lines.0.amount',
	],
	['receipts.update', { id: 1, body: { company_id: 1 } }, 'body.description'],
	[
		'expenses.createDraft',
		{
			body: {
				company_id: 1,
				title: 'a',
				draft: false,
				purchase_lines: [
					{
						transaction_date: '2027-01-12',
						expense_application_lines: [
							{ amount: 1, expense_application_line_template_id: 1 },
						],
					},
				],
			},
		},
		'body.draft',
	],
	[
		'expenses.decide',
		{
			id: 1,
			body: {
				company_id: 1,
				approval_action: 'force_approve',
				target_step_id: 1,
				target_round: 1,
			},
		},
		'body.approval_action',
	],
	['formOptions.get', { company_id: 1 }, 'includes'],
	[
		'reports.getBalanceSheet',
		{ company_id: 1, start_date: '2026-04-01' },
		'start_date',
	],
	[
		'reports.getProfitAndLoss',
		{
			company_id: 1,
			start_date: '2026-04-01',
			end_date: '2026-04-30',
			start_month: 4,
		},
		'start_month',
	],
	['segmentTags.list', { segment_id: 4, company_id: 1 }, 'segment_id'],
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
