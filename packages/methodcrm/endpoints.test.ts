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
		// These have a file of their own.
		...([
			[
				'files.download',
				{ fileId: '9a14f324-59df-44b5-af1e-c7689b891b54' },
				'/files/{fileId}/url',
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
const fieldsOf = (...names: string[]) => ({
	name: 'Contacts',
	fields: names.map((name) => ({
		name,
		creatable: true,
		mutable: name !== 'RecordID',
	})),
});
it('sends nothing when a field is misspelled, fixed or not there', async () => {
	const known = {
		...fieldsOf('RecordID', 'FirstName', 'Email'),
		source: 'Method',
	};
	for (const [body, why] of [
		[{ firstname: 'Amy' }, 'Contacts has no field firstname, only FirstName'],
		[{ Subject: 'Hi' }, 'Contacts has no field Subject'],
		[{ RecordID: 3 }, 'Contacts does not let you set RecordID'],
	] as [Json, string][]) {
		const spy = mock().mockResolvedValueOnce(Response.json(known));
		const error = await call('contacts.update', { recordId: 5, body }).catch(
			(e) => e,
		);
		expect(String(error)).toContain(
			'Method CRM contacts.update sent nothing: ' + why + '.',
		);
		expect(spy.mock.calls.at(-1)![1]?.method).toBe('GET');
	}
});
it('sends nothing when the fields of a table can not be read', async () => {
	for (const body of [{}, { fields: [] }, { fields: 'x' }]) {
		const spy = mock().mockResolvedValueOnce(Response.json(body));
		await expect(
			call('records.update', {
				table: 'Contacts',
				recordId: 5,
				body: { Email: 'a@example.org' },
			}),
		).rejects.toThrow(/sent nothing|Invalid/);
		expect(spy.mock.calls.at(-1)![1]?.method).toBe('GET');
	}
});
it('checks the lines too, as new or as changed ones', async () => {
	const invoice = fieldsOf('TxnDate');
	const line = {
		fields: [
			{ name: 'Quantity', creatable: true, mutable: true },
			{ name: 'Item_RecordID', creatable: true, mutable: false },
		],
	};
	const save = async (__InvoiceLine: Json[]) => {
		const spy = mock()
			.mockResolvedValueOnce(Response.json(invoice))
			.mockResolvedValueOnce(Response.json(line))
			.mockResolvedValueOnce(new Response(null, { status: 204 }));
		const body = { TxnDate: '2026-05-26T00:00Z', __InvoiceLine };
		const reply = await call('records.update', {
			table: 'Invoice',
			recordId: 1,
			body,
		}).catch(String);
		const methods = spy.mock.calls.splice(0).map(([, init]) => init?.method);
		spy.mockReset();
		return [reply, methods.length];
	};
	expect(
		await save([
			{ RecordID: 9, Quantity: 2 },
			{ Item_RecordID: 88, Quantity: 1 },
		]),
	).toEqual([null, 3]);
	const [fixed, asked] = await save([{ RecordID: 9, Item_RecordID: 88 }]);
	expect(fixed).toContain('InvoiceLine does not let you set Item_RecordID');
	expect(asked).toBe(2);
	expect((await save([{ Qty: 1 }]))[0]).toContain(
		'InvoiceLine has no field Qty',
	);
});
it('always creates a lead, never a customer', async () => {
	const c = cases.find((x) => x.id === 'leads.create')!;
	const spy = answer(c, reply(22, { status: 201 }));
	expect(await call(c.id, c.args)).toBe(22);
	const [url, init] = spy.mock.calls.at(-1)!;
	expect(String(url)).toBe('https://rest.method.me/api/v1/tables/Customer');
	expect(JSON.parse(String(init?.body))).toMatchObject({
		Name: 'Jane Smith',
		IsLeadStatusOnly: true,
	});
});
it('keeps passwords out of every reply at any depth', async () => {
	const person = {
		FirstName: 'Amy',
		PortalPassword: 'private',
		portalPassword: 'private',
		PasswordHash: 'private',
		PORTAL_PASSWORD2: { old: 'private' },
	};
	mock().mockResolvedValueOnce(
		Response.json({ ...person, Contacts: [person] }),
	);
	expect(
		await call('records.get', {
			table: 'Customer',
			recordId: 5,
			expand: 'Contacts',
		}),
	).toEqual({
		FirstName: 'Amy',
		Contacts: [{ FirstName: 'Amy' }],
	});
	mock().mockResolvedValueOnce(
		Response.json({ userId: 4, password: 'private' }),
	);
	expect(await call('account.get', {})).toEqual({ userId: 4 });
});
it('changes consent and the company of a contact only where approval is asked', async () => {
	const body = { IsOptOutOfMarketing: false, Entity_RecordID: 99 };
	const spy = mock()
		.mockResolvedValueOnce(Response.json(fieldsOf(...Object.keys(body))))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await call('records.update', { table: 'Contacts', recordId: 5, body }),
	).toBeNull();
	expect(JSON.parse(String(spy.mock.calls.at(-1)![1]?.body))).toEqual(body);
	expect(endpointMeta['records.update'].riskLevel).toBe('destructive');
});
it('refuses tables of rights and no table that only sounds like one', () => {
	const { input } = endpointSchemas['records.create'];
	const takes = (table: string, body: Json = { Name: 'a' }) =>
		input.safeParse({ table, body }).success;
	for (const table of [
		'Users',
		'UserRole',
		'UserRoleLink',
		'user_permissions',
		'UserRights',
		'ApiKeys',
	]) {
		expect([table, takes(table)]).toEqual([table, false]);
		expect([
			table,
			takes('Customer', { Name: 'a', ['__' + table]: [{ Name: 'b' }] }),
		]).toEqual([table, false]);
	}
	for (const table of [
		'UserRoleplayEvents',
		'UserRoleRequests',
		'UserRightsReport',
		'Roleplay',
	]) {
		expect([table, takes(table)]).toEqual([table, true]);
		expect([
			table,
			takes('Customer', { Name: 'a', ['__' + table]: [{ Name: 'b' }] }),
		]).toEqual([table, true]);
	}
});
it('looks through a deep record in no time', () => {
	let body: Json = Object.fromEntries(
		Array.from({ length: 15_000 }, (_, i) => ['f' + i, 1]),
	);
	for (let i = 0; i < 600; i++) body = { Name: body };
	// CPU time, because the clock also counts the time other suites take.
	const before = process.cpuUsage();
	expect(
		endpointSchemas['contacts.create'].input.safeParse({ body }).success,
	).toBe(true);
	const { user, system } = process.cpuUsage(before);
	expect(user + system).toBeLessThan(1_000_000);
});
it('wants the RecordID of a new record before it calls it made', async () => {
	const creates = cases.filter((c) => c.id.endsWith('.create'));
	expect(creates.length).toBe(4);
	for (const c of creates)
		for (const body of ['0', '-1', '1.5', 'true', '"22"', '{"RecordID":22}']) {
			answer(c, new Response(body));
			expect((await refusal(c)).message).toContain(
				'Check the outcome before retrying',
			);
		}
});
it('goes on with the token of nextLink', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json({ count: 0, nextLink: null, value: [] }),
	);
	await call('records.query', {
		table: 'Contacts',
		top: 100,
		orderby: 'RecordID asc',
		skiptoken: 'eyJ=',
	});
	const { searchParams } = new URL(String(spy.mock.calls.at(-1)![0]));
	expect(Object.fromEntries(searchParams)).toEqual({
		top: '100',
		orderby: 'RecordID asc',
		skiptoken: 'eyJ=',
	});
});
it('reads a used up day as a limit that is not worth waiting for', async () => {
	mock().mockResolvedValueOnce(
		new Response('API calls quota exceeded! maximum admitted 6000 per 1d.', {
			status: 429,
			headers: { 'Retry-After': '7200' },
		}),
	);
	const error = await refusal(byRisk('read'));
	expect(error).toMatchObject({ status: 429, retryAfter: 7_200_000 });
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toEqual({
		maxRetries: 0,
	});
	for (const headers of [{}, { 'Retry-After': '4' }]) {
		mock().mockResolvedValueOnce(
			new Response('API calls quota exceeded! maximum admitted 6000 per 1d.', {
				status: 429,
				headers,
			}),
		);
		expect(
			await errorHandlers.RATE_LIMIT.handler(await refusal(byRisk('read'))),
		).toEqual({ maxRetries: 0 });
	}
	mock().mockResolvedValueOnce(
		new Response('API calls quota exceeded! maximum admitted 100 per 1m.', {
			status: 429,
			headers: { 'Retry-After': '4' },
		}),
	);
	expect(
		await errorHandlers.RATE_LIMIT.handler(await refusal(byRisk('read'))),
	).toMatchObject({ maxRetries: 3 });
});
it('returns a record that has a field named success', async () => {
	const record = { RecordID: 1, success: false };
	mock().mockResolvedValueOnce(Response.json(record));
	expect(await call('records.get', { table: 'Tests', recordId: 1 })).toEqual(
		record,
	);
});
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid Method CRM',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ message: 'private', code: 'quota_exceeded' },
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
	expect(error.message).toContain('quota_exceeded');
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
		.mockResolvedValueOnce(Response.json({}, { status: 401 }));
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
		answer(change, new Response(body));
		const { message } = await refusal(change);
		expect(message).toContain('Method CRM accepted ' + change.id);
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
			answer(c, Response.json(body));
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

// Each of these publishes, shares, or replaces or removes something saved.
it.each([
	'records.create',
	'records.update',
	'records.delete',
	'records.sync',
	'files.setAttachToEmail',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'records.create',
		{
			table: 'Invoice',
			body: { TxnDate: '2026-05-26', __InvoiceLine: [null] },
		},
		'body',
	],
	[
		'records.create',
		{ table: 'Invoice', body: { TxnDate: '2026-05-26', __InvoiceLine: [[1]] } },
		'body',
	],
	[
		'records.create',
		{ table: 'Customer', body: { Name: 'a', __Users: [{ Name: 'b' }] } },
		'body',
	],
	[
		'records.update',
		{ table: 'Contacts', recordId: 5, body: { PortalPassword: 'x' } },
		'body',
	],
	[
		'records.create',
		{
			table: 'Customer',
			body: { Name: 'a', __Contacts: [{ portalPassword: 'x' }] },
		},
		'body',
	],
	[
		'leads.create',
		{ body: { Name: 'a', __Contacts: [{ PortalUserName: 'x' }] } },
		'body',
	],
	[
		'contacts.create',
		{ body: { Name: 'a', __Contacts: [{ PortalUserName: 'x' }] } },
		'body',
	],
	[
		'activities.create',
		{ body: { Name: 'a', __Contacts: [{ PortalUserName: 'x' }] } },
		'body',
	],
	[
		'activities.update',
		{ recordId: 1, body: { Name: 'a', __Contacts: [{ PortalUserName: 'x' }] } },
		'body',
	],
	['leads.create', { body: { FirstName: 'Jane' } }, 'body'],
	['leads.create', { body: { Name: 'Jane', IsLeadStatusOnly: false } }, 'body'],
	['contacts.create', { body: { PortalPassword: 'x' } }, 'body'],
	['contacts.update', { recordId: 5, body: {} }, 'body'],
	['records.create', { table: 'Users', body: { Name: 'a' } }, 'table'],
	['records.delete', { table: 'users', recordId: 5 }, 'table'],
	[
		'records.update',
		{
			table: 'Invoice',
			recordId: 5,
			body: { __InvoiceLine: [{ Quantity: 1 }] },
		},
		'body',
	],
	[
		'records.create',
		{
			table: 'Invoice',
			body: {
				TxnDate: '2026-05-26',
				__InvoiceLine: [
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
					{ Quantity: 1 },
				],
			},
		},
		'body',
	],
	[
		'records.create',
		{
			table: 'Invoice',
			body: { TxnDate: '2026-05-26', __InvoiceLine: { Quantity: 1 } },
		},
		'body',
	],
	['records.get', { table: 'Contacts', recordId: 0 }, 'recordId'],
	['records.query', { table: 'Contacts', top: 101 }, 'top'],
	[
		'records.query',
		{ table: 'Contacts', select: ['PortalPassword'] },
		'select.0',
	],
	[
		'records.query',
		{ table: 'Contacts', filter: "startswith(portalpassword,'a')" },
		'filter',
	],
	[
		'records.query',
		{ table: 'Contacts', apply: 'groupby((PortalPassword))' },
		'apply',
	],
	[
		'records.query',
		{ table: 'Contacts', skip: 10, skiptoken: 'a' },
		'skiptoken',
	],
	[
		'leads.create',
		{ body: { Name: 'Jane', IsOptOutOfMarketing: false } },
		'body',
	],
	['leads.create', { body: { Name: 'Jane', IsOptOutOfBilling: true } }, 'body'],
	['contacts.create', { body: { IsOptOutOfMarketing: false } }, 'body'],
	['contacts.create', { body: { IsOptOutOfBilling: true } }, 'body'],
	[
		'contacts.update',
		{ recordId: 5, body: { IsOptOutOfMarketing: false } },
		'body',
	],
	[
		'contacts.update',
		{ recordId: 5, body: { IsOptOutOfBilling: true } },
		'body',
	],
	[
		'activities.update',
		{ recordId: 5, body: { IsOptOutOfMarketing: false } },
		'body',
	],
	[
		'activities.update',
		{ recordId: 5, body: { IsOptOutOfBilling: true } },
		'body',
	],
	['contacts.update', { recordId: 5, body: { Entity_RecordID: 99 } }, 'body'],
	[
		'contacts.update',
		{ recordId: 5, body: { Name: { PortalPassword: 'x' } } },
		'body',
	],
	[
		'records.create',
		{ table: 'Contacts', body: { Name: [{ a: { passwordHash: 'x' } }] } },
		'body',
	],
	[
		'records.create',
		{
			table: 'Customer',
			body: { Name: 'a', __Contacts: [{ __UserRoleLink: [{ a: 1 }] }] },
		},
		'body',
	],
	[
		'records.update',
		{ table: 'UserRoleLink', recordId: 3, body: { Name: 'x' } },
		'table',
	],
	[
		'records.update',
		{ table: 'user_permissions', recordId: 3, body: { Name: 'x' } },
		'table',
	],
	[
		'files.setAttachToEmail',
		{ fileId: 'a', body: { tableName: 'Contacts', recordId: 4 } },
		'body.attachToEmail',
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
	const c = cases.find((x) => x.id === 'records.delete')!;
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
