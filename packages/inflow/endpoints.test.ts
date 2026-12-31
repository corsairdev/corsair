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
const key = 'mock-access';
const companyId = '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c11';
const credential = (key: string) => JSON.stringify({ key, companyId });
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
	cases.find((c) => byId[c.id]!.riskLevel === risk && !byId[c.id]!.exists)!;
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
	jest
		.spyOn(crypto, 'randomUUID')
		.mockReturnValue('11111111-1111-4111-8111-111111111111');
	const spy = mock();
	// An update looks first whether the record is there.
	const looks = byId[c.id]!.exists;
	const stored = {
		[byId[c.id]!.update ?? '']: String(c.args.id).toUpperCase(),
	};
	if (looks)
		spy.mockResolvedValueOnce(
			Response.json(byId[c.id]!.listed ? [stored] : stored),
		);
	spy.mockResolvedValueOnce(
		reply(c.response, c.status ? { status: c.status } : undefined),
	);
	expect(await call(c.id, c.args)).toEqual(
		byId[c.id]!.empty ? null : (c.result ?? c.response),
	);
	expect(spy).toHaveBeenCalledTimes(looks ? 2 : 1);
	const [url, init] = spy.mock.calls.at(-1)!;
	expect(String(url)).toBe(c.url);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	// The mock takes anything. A real fetch refuses a GET with a body, for example.
	for (const [address, options] of spy.mock.calls)
		expect(() => new Request(address, options)).not.toThrow();
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(headers.get('Accept')).toBe('application/json;version=2026-10-14');
	expect(headers.get('Content-Type')).toBe(
		c.body === undefined ? null : 'application/json',
	);
	for (const [name, value] of Object.entries(c.headers ?? {}))
		expect(headers.get(name)).toBe(value);
	expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
		c.body,
	);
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
it('keeps path values inside their segment', async () => {
	const spy = mock();
	const c = cases.find((x) => /\{/.test(byId[x.id]!.path))!;
	const field = /\{(\w+)\}/.exec(byId[c.id]!.path)![1]!;
	for (const bad of [
		'..',
		'a/b',
		'a\\b',
		'',
		'a?b',
		'a#b',
		'a b',
		'%2e%2e',
		'a%2Fb',
		'a%252Fb',
		'abc',
	])
		await expect(call(c.id, { ...c.args, [field]: bad })).rejects.toThrow(
			field,
		);
	expect(spy).not.toHaveBeenCalled();
});
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid inFlow Inventory',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{ errors: [{ id: 'too_many_requests', status: 429, title: 'private' }] },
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
it('does not take an empty answer or a refused token for a working sign-in', async () => {
	const check = cases.find((c) => c.id === 'currencies.list')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json(
				{
					meta: { apiVersion: '2026-10-14' },
					errors: [
						{
							id: 'unauthorized',
							status: 401,
							title: 'You are not authorized.',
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
		expect(message).toContain('inFlow Inventory accepted ' + change.id);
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
			[{ errors: [{ id: 'no_stock', title: 'private' }], meta: {} }, 400],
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
	'productGroups.update',
	'locations.update',
	'categories.update',
	'paymentTerms.update',
	'salesOrders.cancel',
	'products.update',
	'customers.update',
	'salesOrders.create',
	'salesOrders.update',
	'salesOrders.markPaid',
	'stockAdjustments.create',
	'stockCounts.update',
	'taxingSchemes.update',
	'webhooks.create',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'salesOrders.update',
		{
			id: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22',
			body: {
				lines: [
					{
						salesOrderLineId: null,
						productId: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22',
					},
				],
			},
		},
		'body.lines.0',
	],
	[
		'salesOrders.create',
		{
			body: {
				customerId: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22',
				source: 'a',
				lines: [
					{
						productId: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22',
						unitPrice: '5',
						quantity: { standardQuantity: null },
					},
				],
			},
		},
		'body.lines.0.quantity',
	],
	[
		'products.create',
		{
			body: {
				name: 'a',
				defaultPrice: {
					productPriceId: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22',
					unitPrice: '5',
				},
			},
		},
		'body.defaultPrice',
	],
	[
		'products.update',
		{
			id: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22',
			body: {
				itemBoms: [{ childProductId: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22' }],
			},
		},
		'body.itemBoms.0',
	],
	[
		'salesOrders.create',
		{
			body: {
				customerId: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22',
				source: 'a',
				lines: [{}],
			},
		},
		'body.lines.0.productId',
	],
	[
		'salesOrders.create',
		{
			body: {
				customerId: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22',
				source: 'a',
				lines: [
					{ productId: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22', unitPrice: '5' },
				],
			},
		},
		'body.lines.0.quantity',
	],
	[
		'salesOrders.create',
		{
			body: {
				customerId: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22',
				source: 'a',
				lines: [
					{
						productId: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22',
						quantity: { standardQuantity: '2' },
					},
				],
			},
		},
		'body.lines.0.unitPrice',
	],
	[
		'salesOrders.create',
		{
			body: {
				customerId: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22',
				source: 'a',
				lines: [
					{
						productId: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22',
						quantity: {},
						unitPrice: '5',
					},
				],
			},
		},
		'body.lines.0.quantity',
	],
	[
		'salesOrders.update',
		{
			id: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22',
			body: {
				lines: [
					{
						productId: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22',
						quantity: { standardQuantity: '2' },
					},
				],
			},
		},
		'body.lines.0',
	],
	[
		'salesOrders.create',
		{
			body: {
				customerId: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22',
				source: 'a',
				lines: [
					{
						productId: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22',
						quantity: { standardQuantity: '2' },
						unitPrice: '5',
						salesOrderLineId: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22',
					},
				],
			},
		},
		'body.lines.0',
	],
	[
		'stockTransfers.create',
		{
			body: {
				fromLocationId: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22',
				toLocationId: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22',
			},
		},
		'body.lines',
	],
	['pricingSchemes.create', { body: { name: 'a', isDefault: true } }, 'body'],
	['pricingSchemes.create', { body: { name: 'a', productPrices: [] } }, 'body'],
	['taxingSchemes.create', { body: { name: 'a', isDefault: true } }, 'body'],
	[
		'productGroups.create',
		{ body: { name: 'a', productVariants: [] } },
		'body',
	],
	[
		'products.updateDetails',
		{ id: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22', body: { isActive: false } },
		'body',
	],
	[
		'products.updateDetails',
		{ id: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22', body: {} },
		'body',
	],
	[
		'salesOrders.createQuote',
		{
			body: {
				customerId: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22',
				source: 'a',
				paymentLines: [],
			},
		},
		'body',
	],
	[
		'salesOrders.create',
		{ body: { customerId: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22' } },
		'body.source',
	],
	[
		'customers.updateDetails',
		{ id: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22', body: { discount: '5' } },
		'body',
	],
	['products.listSummaries', { body: [] }, 'body'],
	['products.list', { count: 500 }, 'count'],
	[
		'salesOrders.list',
		{ filter: { orderDate: { fromDate: '2027-02-30' } } },
		'filter.orderDate.fromDate',
	],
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
const id = '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c22';
it('refuses to update a record that is not there, which would add one', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json(
			{ errors: [{ id: 'not_found', status: 404 }] },
			{ status: 404 },
		),
	);
	const error = await refusal({
		...cases[0]!,
		id: 'products.updateDetails',
		args: { id, body: { name: 'Shirt' } },
	});
	expect(error).toMatchObject({ status: 404 });
	expect(spy).toHaveBeenCalledTimes(1);
	expect(spy.mock.calls[0]![1]?.method).toBe('GET');
	expect(String(spy.mock.calls[0]![0])).toMatch(
		new RegExp('/products/' + id + '$'),
	);
});
it('looks at the right address before each update', () => {
	const updates = Object.entries(byId).filter(([, route]) => route.update);
	expect(updates.length).toBeGreaterThan(20);
	for (const [name, { exists }] of updates)
		if (name === 'customFields.updateDefinition')
			expect(byId[name]!.listed).toBe(true);
		else {
			const get = Object.values(byId).find((r) => r.path === exists + '/{id}');
			expect([name, get?.method]).toEqual([name, 'GET']);
		}
});
it('gives every new record an ID of its own', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ name: 'A' }),
	);
	const args = { body: { name: 'A' } };
	await call('categories.create', args);
	await call('categories.create', args);
	const ids = spy.mock.calls.map(
		([, init]) => JSON.parse(String(init?.body)).categoryId,
	);
	expect(ids[0]).toMatch(/^[\da-f-]{36}$/);
	expect(ids[0]).not.toBe(ids[1]);
});
it('sends ranges and lists of values as JSON', async () => {
	const spy = mock().mockImplementation(async () => Response.json([]));
	await call('salesOrders.list', {
		filter: {
			orderDate: { fromDate: '2026-12-01', toDate: '2026-12-31' },
			inventoryStatus: ['Unfulfilled', 'Started'],
			smart: '18',
		},
		customFields: { custom1: 'Blue' },
		include: ['lines.product', 'customer'],
	});
	const { searchParams } = new URL(String(spy.mock.calls[0]![0]));
	expect(Object.fromEntries(searchParams)).toEqual({
		'filter[orderDate]': '{"fromDate":"2026-12-01","toDate":"2026-12-31"}',
		'filter[inventoryStatus]': '["Unfulfilled","Started"]',
		'filter[smart]': '18',
		'filter[custom1]': 'Blue',
		include: 'lines.product,customer',
		count: '100',
	});
});
it('takes amounts as numbers or text, and never as a rounded number', async () => {
	const exact = '0.10000000000000001';
	const spy = mock().mockImplementation(async () =>
		Response.json({ customerId: id, discount: exact }),
	);
	for (const [given, sent] of [
		[12.5, '12.5'],
		[exact, exact],
	] as const) {
		await call('customers.update', { id, body: { discount: given } });
		const { body } = spy.mock.calls.at(-1)![1]!;
		expect(JSON.parse(String(body)).discount).toBe(sent);
	}
});
it('shows the signing secret once, to whoever makes the webhook', async () => {
	mock().mockImplementation(async () =>
		Response.json({
			webHookSubscriptionId: id,
			url: 'https://example.org/hook/key-in-path?key=1',
			events: [],
			secret: 'private',
		}),
	);
	const body = { url: 'https://example.org/hook', events: ['product.created'] };
	expect(await call('webhooks.create', { body })).toMatchObject({
		secret: 'private',
	});
	expect(await call('webhooks.get', { id })).not.toHaveProperty('secret');
	expect(await call('webhooks.update', { id, body })).not.toHaveProperty(
		'secret',
	);
});
it('returns remarks and custom fields exactly as they are', async () => {
	const product = {
		remarks: 'code 123456 https://example.com/reset-password/x?token=abc',
		customFields: { secret: 'a', custom1: null },
	};
	mock().mockResolvedValueOnce(Response.json(product));
	expect(await call('products.get', { id })).toEqual(product);
});
it.each([null, {}, [], { productId: 'another' }, 'text'])(
	'does not update after an odd answer: %j',
	async (found) => {
		const spy = mock().mockResolvedValueOnce(Response.json(found));
		await expect(
			call('products.updateDetails', { id, body: { name: 'Shirt' } }),
		).rejects.toThrow('Nothing was changed');
		expect(spy).toHaveBeenCalledTimes(1);
	},
);
it('names the ID of a new record when its answer is lost', async () => {
	const spy = mock()
		.mockRejectedValueOnce(new Error('private'))
		.mockResolvedValueOnce(Response.json({}, { status: 502 }))
		.mockResolvedValueOnce(Response.json({}, { status: 422 }));
	const messages: string[] = [];
	for (let i = 0; i < 3; i++)
		messages.push(
			await call('categories.create', { body: { name: 'A' } }).then(
				() => '',
				(error: Error) => error.message,
			),
		);
	const sent = spy.mock.calls.map(
		([, init]) => JSON.parse(String(init?.body)).categoryId,
	);
	expect(messages[0]).toContain(sent[0]);
	expect(messages[1]).toContain(sent[1]);
	expect(messages[2]).not.toContain(sent[2]);
});
it('shows only the host of a webhook address, and refuses that form back', async () => {
	mock().mockImplementation(async () =>
		Response.json({ url: 'https://example.org/hook/key?token=1', events: [] }),
	);
	expect(await call('webhooks.get', { id })).toMatchObject({
		url: 'https://example.org/***',
	});
	const body = { url: 'https://example.org/***', events: ['product.created'] };
	await expect(call('webhooks.create', { body })).rejects.toThrow(
		'input at body.url',
	);
});
it('looks for a custom field in the list before it changes one', async () => {
	const list = Array.from({ length: 100 }, () => ({
		customFieldDefinitionId: '8f14e45f-ceea-467f-ab4a-1f5f3f6d1c99',
	}));
	const change = { id, body: { label: 'Color' } };
	const spy = mock()
		.mockResolvedValueOnce(Response.json(list))
		.mockResolvedValueOnce(Response.json([{ customFieldDefinitionId: id }]))
		.mockResolvedValueOnce(Response.json({ customFieldDefinitionId: id }));
	await call('customFields.updateDefinition', change);
	expect(spy.mock.calls.map(([, init]) => init?.method)).toEqual([
		'GET',
		'GET',
		'PUT',
	]);
	expect(String(spy.mock.calls[1]![0])).toContain(
		'after=' + list[0]!.customFieldDefinitionId,
	);
	mock().mockReset().mockResolvedValueOnce(Response.json([]));
	await expect(call('customFields.updateDefinition', change)).rejects.toThrow(
		'Nothing was changed',
	);
});
it('gives every new line an ID and leaves the ID of a stored line alone', async () => {
	const spy = mock().mockImplementation(async (_, init) =>
		Response.json({ salesOrderId: id, sent: init?.method }),
	);
	const line = {
		productId: id,
		quantity: { standardQuantity: '2' },
		unitPrice: 5,
	};
	const sent = () => JSON.parse(String(spy.mock.calls.at(-1)![1]?.body));
	await call('salesOrders.create', {
		body: { customerId: id, source: 'Corsair', lines: [line, line] },
	});
	const [one, two] = sent().lines;
	expect(one).toMatchObject({ ...line, unitPrice: '5' });
	expect(one.salesOrderLineId).toMatch(/^[\da-f-]{36}$/);
	expect(two.salesOrderLineId).not.toBe(one.salesOrderLineId);
	await call('salesOrders.update', {
		id,
		body: { lines: [{ salesOrderLineId: id, unitPrice: 6 }, line] },
	});
	const stored = sent().lines;
	expect(stored[0]).toEqual({ salesOrderLineId: id, unitPrice: '6' });
	expect(stored[1].salesOrderLineId).toMatch(/^[\da-f-]{36}$/);
});
it('adds a component to a product, and gives a new default price its ID', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ productId: id }),
	);
	const sent = () => JSON.parse(String(spy.mock.calls.at(-1)![1]?.body));
	const part = { childProductId: id, quantity: { standardQuantity: 0 } };
	await call('products.update', { id, body: { itemBoms: [part] } });
	expect(sent().itemBoms[0].itemBomId).toMatch(/^[\da-f-]{36}$/);
	expect(sent().itemBoms[0].quantity).toEqual({ standardQuantity: '0' });
	await call('products.create', {
		body: { name: 'A', defaultPrice: { unitPrice: 5 } },
	});
	expect(sent().defaultPrice.productPriceId).toMatch(/^[\da-f-]{36}$/);
	// On an update it could be a stored price, so nothing is made up.
	await call('products.update', {
		id,
		body: { defaultPrice: { unitPrice: 6 } },
	});
	expect(sent().defaultPrice).toEqual({ unitPrice: '6' });
});
it('names the ID of a new record when the reply is not what it should be', async () => {
	const spy = mock().mockResolvedValueOnce(Response.json({ events: [] }));
	const error: Error = await call('webhooks.create', {
		body: { url: 'https://example.org/hook', events: ['product.created'] },
	}).then(
		() => new Error('no refusal'),
		(e) => e,
	);
	const made = JSON.parse(String(spy.mock.calls[0]![1]?.body));
	expect(error.message).toContain(made.webHookSubscriptionId);
});
it('cuts the login off a webhook address too', async () => {
	mock().mockResolvedValueOnce(
		Response.json({
			url: 'https://bob:pw123@example.org/hook?token=1',
			events: [],
		}),
	);
	expect(await call('webhooks.get', { id })).toMatchObject({
		url: 'https://example.org/***',
	});
});
