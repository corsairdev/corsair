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
const credential = (key: string) =>
	JSON.stringify({ key, accountId: 'mock-account' });
const reply = (body: Value, init?: ResponseInit) =>
	body === null
		? new Response(null, { status: 204, ...init })
		: Response.json(body, init);

function call(
	id: string,
	args: Json,
	ctx: object = { key: credential(key) },
): Promise<Value> {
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
	// The mock takes anything. A real fetch refuses a GET with a body, for example.
	for (const [address, options] of spy.mock.calls)
		expect(() => new Request(address, options)).not.toThrow();
	const headers = new Headers(init?.headers);
	expect(headers.get('api-auth-applicationkey')).toBe(key);
	expect(headers.get('api-auth-accountid')).toBe('mock-account');
	expect(headers.get('Authorization')).toBeNull();
	expect(headers.get('Accept')).toBe('application/json');
	expect(headers.get('Content-Type')).toBe(
		c.body === undefined ? null : 'application/json',
	);
	for (const [name, value] of Object.entries(c.headers ?? {}))
		expect(headers.get(name)).toBe(value);
	expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
		c.body,
	);
});

it.each(examples.requests)(
	'%s takes the request in the reference',
	async (id, args) => {
		const spy = mock().mockImplementation(async () => Response.json({}));
		// Only the request counts here. What comes back is not what a real call returns.
		const error = await call(id, args).then(
			() => '',
			(e: Error) => e.message,
		);
		expect(error).not.toContain('Invalid Cin7 Core ' + id + ' input');
		expect(spy).toHaveBeenCalledTimes(1);
	},
);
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
		const error = await call(c.id, c.args, { key: credential(bad) }).catch(
			(e) => e,
		);
		expect(error).toBeInstanceOf(Error);
		if (bad) expect(String(error)).not.toContain(bad);
	}
	expect(spy).not.toHaveBeenCalled();
});
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid Cin7 Core',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json([{ ErrorCode: 429, Exception: 'private' }], {
			status: 429,
			headers: { 'Retry-After': '4' },
		}),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('(429)');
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
it('does not take an empty answer or a refused token for a working sign-in', async () => {
	const check = cases.find((c) => c.id === 'account.get')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json('Incorrect credentials!', { status: 403 }),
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
		expect(message).toContain('Cin7 Core accepted ' + change.id);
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
			[[{ ErrorCode: 400, Exception: 'private' }], 400],
			[{ Success: false }, 400],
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
	'sales.saveOrder',
	'sales.saveInvoice',
	'sales.void',
	'sales.undo',
	'salePayments.create',
	'customers.update',
	'products.update',
	'stockAdjustments.create',
	'bankTransfers.create',
	'crmWorkflows.start',
	'webhooks.create',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'sales.saveOrderDraft',
		{ body: { SaleID: '0bd90aa9-72f9-4f9c-bb0d-9f7cc406b07a', Memo: 'note' } },
		'body.Lines',
	],
	['sales.saveOrderDraft', { body: {} }, 'body.SaleID'],
	['sales.void', { ID: '' }, 'ID'],
	[
		'salePayments.create',
		{ body: { SaleID: '0bd90aa9-72f9-4f9c-bb0d-9f7cc406b07a' } },
		'body.TaskID',
	],
	[
		'webhooks.create',
		{
			body: {
				Type: 'Sale/Created',
				IsActive: true,
				ExternalURL: 'http://example.org/hook',
				ExternalAuthorizationType: 'noauth',
			},
		},
		'body.ExternalURL',
	],
	[
		'webhooks.update',
		{ body: { ID: '0bd90aa9-72f9-4f9c-bb0d-9f7cc406b07a' } },
		'body.Type',
	],
	[
		'productionBoms.create',
		{
			body: {
				ProductID: '0bd90aa9-72f9-4f9c-bb0d-9f7cc406b07a',
				ProductionBOMs: [{ OverwriteExistingProductionBOM: true }],
			},
		},
		'body.ProductionBOMs.0',
	],
	[
		'productionBoms.create',
		{
			body: {
				ProductID: '0bd90aa9-72f9-4f9c-bb0d-9f7cc406b07a',
				OverwriteExistingProductionBOM: true,
				ProductionBOMs: [],
			},
		},
		'body',
	],
	[
		'customers.update',
		{ body: { ID: '0bd90aa9-72f9-4f9c-bb0d-9f7cc406b07a' } },
		'body',
	],
	[
		'advancedPurchases.saveReceiptDraft',
		{
			body: {
				PurchaseID: '0bd90aa9-72f9-4f9c-bb0d-9f7cc406b07a',
				StockReceiving: [{ Status: 'AUTHORISED' }],
			},
		},
		'body (StockReceiving)',
	],
	[
		'stockTransfers.createDraft',
		{ body: { Order: { Status: 'AUTHORISED' } } },
		'body',
	],
	[
		'sales.saveOrderDraft',
		{
			body: {
				SaleID: '0bd90aa9-72f9-4f9c-bb0d-9f7cc406b07a',
				Status: 'AUTHORISED',
			},
		},
		'body',
	],
	['stockAdjustments.createDraft', { body: { Status: 'COMPLETED' } }, 'body'],
	[
		'webhooks.create',
		{
			body: {
				Type: 'Sale/Created',
				IsActive: true,
				ExternalURL: 'https://example.org/***',
				ExternalAuthorizationType: 'noauth',
			},
		},
		'body.ExternalURL',
	],
	['customers.update', { body: { Name: 'A' } }, 'body.ID'],
	[
		'customers.create',
		{ body: { ID: '0bd90aa9-72f9-4f9c-bb0d-9f7cc406b07a' } },
		'body',
	],
	['products.deleteAttachment', {}, 'ID'],
	['sales.list', { Limit: 5000 }, 'Limit'],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
});

it('takes only the answer of a finished change where the reply says nothing', async () => {
	const change = cases.find((c) => byId[c.id]!.empty)!;
	for (const body of ['', ' ', '{}', 'true', '{"id":1}']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect(await call(change.id, change.args)).toBeNull();
	}
	// Readable, but not the answer of a finished change.
	for (const body of ['false', '0', '"Failed"', '[]', '{"status":"error"}']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			'accepted ' + change.id + ', but its reply was unexpected',
		);
	}
	for (const body of ['<html>', '{"id":']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			'accepted ' + change.id + ", but its reply couldn't be read",
		);
	}
	mock().mockResolvedValueOnce(
		Response.json([{ ErrorCode: 400, Exception: 'private' }]),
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
const id = '0bd90aa9-72f9-4f9c-bb0d-9f7cc406b07a';
it('waits a minute after a 429', async () => {
	mock().mockResolvedValueOnce(Response.json([], { status: 429 }));
	expect(await refusal(byRisk('read'))).toMatchObject({ retryAfter: 60_000 });
});
it('keeps other refusals apart from a wrong key', async () => {
	mock().mockResolvedValueOnce(
		Response.json([{ ErrorCode: 403, Exception: 'private' }], { status: 403 }),
	);
	const error = await refusal(byRisk('read'));
	expect(error).toMatchObject({ status: 403 });
	expect(error.message).not.toContain('private');
});
it('always saves a draft as a draft', async () => {
	const drafts = Object.entries(byId).filter(([name]) => /Draft$/.test(name));
	expect(drafts.length).toBeGreaterThan(20);
	for (const [name, route] of drafts) {
		expect([name, route.fixed]).toEqual([name, { Status: 'DRAFT' }]);
		// Manual journals can be replaced even when they are booked.
		expect([name, route.riskLevel]).toEqual([
			name,
			/Journals\.saveDraft$/.test(name) ? 'destructive' : 'write',
		]);
	}
});
it('voids and undoes with different calls', async () => {
	const spy = mock().mockImplementation(async () => Response.json({ ID: id }));
	await call('sales.void', { ID: id });
	await call('sales.undo', { ID: id });
	expect(spy.mock.calls.map(([url]) => new URL(String(url)).search)).toEqual([
		'?Void=true&ID=' + id,
		'?Void=false&ID=' + id,
	]);
});
it('leaves what a webhook signs in with out of every reply', async () => {
	const hook = {
		ID: id,
		Type: 'Sale/Created',
		ExternalURL: 'https://bob:private@example.org/hook/private?key=private',
		ExternalUserName: 'me',
		ExternalPassword: 'private',
		ExternalBearerToken: 'private',
		ExternalHeaders: [{ Key: 'X-Key', Value: 'private' }],
	};
	mock()
		.mockResolvedValueOnce(Response.json({ Webhooks: [hook] }))
		.mockResolvedValueOnce(Response.json({ Webhooks: [hook] }));
	const body = {
		ExternalURL: 'https://example.org/hook',
		Type: 'Sale/Created',
		IsActive: true,
		ExternalAuthorizationType: 'noauth',
	};
	for (const [name, args] of [
		['webhooks.list', {}],
		['webhooks.create', { body }],
	] as const) {
		const text = JSON.stringify(await call(name, args));
		expect(text).toContain('X-Key');
		expect(text).toContain('https://example.org/***');
		expect(text).not.toContain('private');
	}
});
it('returns comments and attributes exactly as they are', async () => {
	const customer = {
		ID: id,
		Comments: 'code 123456 https://example.com/reset-password/x?token=abc',
		AdditionalAttribute1: 'secret: a',
	};
	const page = { Total: 1, Page: 1, CustomerList: [customer] };
	mock().mockResolvedValueOnce(Response.json(page));
	expect(await call('customers.list', {})).toEqual(page);
});
it('reads an empty account', async () => {
	const empty = { Total: 0, Page: 1, SaleList: [] };
	mock().mockResolvedValueOnce(Response.json(empty));
	expect(await call('sales.list', {})).toEqual(empty);
});
it('sends back a record that was read, without what Cin7 Core works out itself', async () => {
	const spy = mock().mockImplementation(async () => Response.json({}));
	const sale = { ID: id, CustomerID: id, Location: 'Main', Customer: 'Acme' };
	await call('sales.update', {
		body: { ...sale, Status: 'ORDERED', Order: { Lines: [] } },
	});
	const sent = () => JSON.parse(String(spy.mock.calls.at(-1)![1]?.body));
	expect(sent()).toEqual(sale);
	// A shipment is read with Boxes and written with Box.
	const line = { Carrier: 'DHL', TrackingNumber: 'T-1' };
	await call('fulfilments.saveShipmentDraft', {
		body: { TaskID: id, Lines: [{ ...line, Boxes: 'Box 1' }] },
	});
	expect(sent().Lines[0]).toMatchObject({ Box: 'Box 1' });
	expect(sent().Lines[0]).not.toHaveProperty('Boxes');
});
it('keeps the box of a shipment inside a whole fulfilment', async () => {
	const spy = mock().mockImplementation(async () => Response.json({}));
	const Fulfilments = [
		{ Ship: { Lines: [{ Carrier: 'DHL', Boxes: 'Box 1' }] } },
	];
	await call('fulfilments.create', { body: { SaleID: id, Fulfilments } });
	const { body } = spy.mock.calls[0]![1]!;
	expect(String(body)).toContain('"Box":"Box 1"');
	expect(String(body)).not.toContain('Boxes');
});
it('takes a customer by name or by ID, and needs one of them', async () => {
	const spy = mock().mockImplementation(async () => Response.json({}));
	const sale = { Location: 'Main' };
	await call('sales.create', { body: { ...sale, Customer: 'Acme' } });
	await call('sales.create', { body: { ...sale, CustomerID: id } });
	await expect(call('sales.create', { body: sale })).rejects.toThrow(
		'body.CustomerID',
	);
	expect(spy).toHaveBeenCalledTimes(2);
});
it("names a refused field of Cin7 Core's, and no other key", async () => {
	const refused = (key: string) =>
		call('categories.update', { body: { ID: id, Name: 'A', [key]: 1 } }).then(
			() => '',
			(error: Error) => error.message,
		);
	expect(await refused('Quantity')).toContain('input at body (Quantity).');
	expect(await refused('+15550100')).toContain('input at body.');
	expect(await refused('+15550100')).not.toContain('15550100');
});
it('takes all ten extra fields of a customer', async () => {
	const spy = mock().mockImplementation(async () => Response.json({}));
	const { args } = cases.find((c) => c.id === 'customers.update')!;
	const body = {
		...(args.body as Json),
		AdditionalAttribute1: 'a',
		AdditionalAttribute10: 'b',
	};
	await call('customers.update', { body });
	expect(JSON.parse(String(spy.mock.calls[0]![1]?.body))).toMatchObject({
		AdditionalAttribute1: 'a',
		AdditionalAttribute10: 'b',
	});
});
