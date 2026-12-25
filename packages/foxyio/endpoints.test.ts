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
// The item record of the reference. Its link table adds fx:cart while the item is in
// an open cart, and fx:transaction once it belongs to a paid order.
const item = cases.find((c) => c.id === 'cartItems.update')!.response as {
	_links: object;
};
const itemOf = (kind: string) => ({
	...item,
	_links: {
		...item._links,
		['fx:' + kind.slice(0, -1)]: {
			href: 'https://api.foxycart.com/' + kind + '/77',
		},
	},
});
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
	const spy = mock();
	const { cartOnly } = byId[c.id]!;
	if (cartOnly) spy.mockResolvedValueOnce(Response.json(itemOf('carts')));
	spy.mockResolvedValueOnce(
		reply(c.response, c.status ? { status: c.status } : undefined),
	);
	expect(await call(c.id, c.args)).toEqual(
		byId[c.id]!.empty ? null : (c.result ?? c.response),
	);
	expect(spy).toHaveBeenCalledTimes(cartOnly ? 2 : 1);
	const [url, init] = spy.mock.calls.at(-1)!;
	expect(String(url)).toBe(c.url);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(headers.get('Accept')).toBe('application/hal+json');
	expect(headers.get('FOXY-API-VERSION')).toBe('1');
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
		'Invalid Foxy',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{
				total: 1,
				_embedded: {
					'fx:errors': [
						{ logref: 'rate_limit_concurrency-3a9f', message: 'private' },
					],
				},
			},
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).toContain('rate_limit_concurrency-3a9f');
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
			Response.json(
				{
					error: 'invalid_token',
					error_description: 'The access token provided is invalid',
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
		expect(message).toContain('Foxy accepted ' + change.id);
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
	'customerAttributes.update',
	'storeAttributes.update',
	'transactions.refund',
	'carts.charge',
	'carts.createLink',
	'subscriptions.update',
	'subscriptions.keep',
	'subscriptions.chargePastDue',
	'cartItems.update',
	'coupons.create',
	'giftCardCodes.create',
	'customers.changeEmail',
	'storeAttributes.createPublic',
	'webhooks.create',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'customers.update',
		{ customer_id: 1, body: { email: 'a@example.org' } },
		'body',
	],
	[
		'customers.create',
		{ store_id: 1, body: { email: 's***@example.org' } },
		'body.email',
	],
	[
		'customers.create',
		{ store_id: 1, body: { email: 'a@example.org', password: 'x' } },
		'body',
	],
	[
		'subscriptions.cancel',
		{ subscription_id: 1, body: { end_date: null } },
		'body.end_date',
	],
	[
		'subscriptions.update',
		{ subscription_id: 1, body: { next_transaction_date: '2027-02-30' } },
		'body.next_transaction_date',
	],
	['subscriptions.update', { subscription_id: 1, body: {} }, 'body'],
	['transactions.refund', { transaction_id: 0 }, 'transaction_id'],
	['customers.delete', { customer_id: '0' }, 'customer_id'],
	[
		'customers.list',
		{ store_id: 1, filter: { limit: '5000' } },
		'filter.limit',
	],
	[
		'transactions.update',
		{ transaction_id: 1, body: { data_is_fed: false } },
		'body.hide_transaction',
	],
	[
		'storeAttributes.create',
		{ store_id: 1, body: { name: 'a', value: 'b' } },
		'body.visibility',
	],
	[
		'storeAttributes.create',
		{ store_id: 1, body: { name: 'a', value: 'b', visibility: 'public' } },
		'body.visibility',
	],
	[
		'customerAttributes.update',
		{ attribute_id: 1, body: { visibility: 'public' } },
		'body',
	],
	[
		'webhooks.update',
		{ webhook_id: 1, body: { url: 'https://example.org/***' } },
		'body.url',
	],
	['stores.get', { store_id: 1, zoom: 'payment_gateways' }, 'request'],
	[
		'coupons.update',
		{ coupon_id: 1, body: { number_of_uses_allowed: -1 } },
		'body.number_of_uses_allowed',
	],
	[
		'coupons.update',
		{ coupon_id: 1, body: { number_of_uses_allowed: 1.5 } },
		'body.number_of_uses_allowed',
	],
	[
		'giftCardCodes.update',
		{ gift_card_code_id: 1, body: { current_balance: -5 } },
		'body.current_balance',
	],
	[
		'giftCardCodes.update',
		{ gift_card_code_id: 1, body: { customer_id: 0 } },
		'body.customer_id',
	],
	[
		'subscriptions.update',
		{ subscription_id: 1, body: { past_due_amount: -10 } },
		'body.past_due_amount',
	],
	['cartItems.update', { item_id: 1, body: { quantity: 0 } }, 'body.quantity'],
	['cartItems.update', { item_id: 1, body: { price: -1 } }, 'body.price'],
	['taxes.update', { tax_id: 1, body: { rate: 0 } }, 'body.rate'],
	[
		'giftCardCodes.create',
		{ gift_card_id: 1, body: { code: '***TSXQ', current_balance: 5 } },
		'body.code',
	],
	[
		'giftCardCodes.update',
		{ gift_card_code_id: 1, body: { end_date: '2026-12-31T99:99:99+99:99' } },
		'body.end_date',
	],
	['customers.update', { customer_id: 1, body: {} }, 'body'],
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
it('leaves out passwords, signing keys and the link that signs a customer in', async () => {
	const shown = JSON.stringify(cases.map((c) => c.result));
	const sent = JSON.stringify(cases.map((c) => c.response));
	for (const name of [
		'password_hash"',
		'encryption_key',
		'webhook_key',
		'sub_token',
		'/receipt?id=',
	])
		expect([name, sent.includes(name), shown.includes(name)]).toEqual([
			name,
			true,
			false,
		]);
});
it.each([
	['cartItems.update', { body: { quantity: 3 } }],
	['cartItems.delete', {}],
	['cartItems.addOption', { body: { name: 'Size', value: 'Large' } }],
])(
	'%s refuses an item of a paid order and an item it cannot read',
	async (id, args) => {
		const spy = mock()
			.mockResolvedValueOnce(Response.json(itemOf('transactions')))
			.mockResolvedValueOnce(Response.json(item))
			.mockResolvedValueOnce(new Response(''))
			.mockResolvedValueOnce(Response.json({}, { status: 500 }));
		await expect(call(id, { item_id: 5, ...args })).rejects.toThrow(
			'it belongs to transaction 77',
		);
		for (let i = 0; i < 2; i++)
			await expect(call(id, { item_id: 5, ...args })).rejects.toThrow(
				'not in an open cart',
			);
		await expect(call(id, { item_id: 5, ...args })).rejects.toThrow('500');
		expect(spy).toHaveBeenCalledTimes(4);
		for (const [url, init] of spy.mock.calls)
			expect([init?.method, String(url)]).toEqual([
				'GET',
				'https://api.foxycart.com/items/5',
			]);
	},
);
it('keeps what a store saves in its own fields', async () => {
	const values = { encryption_key: 'a', nested: { password_hash: 'b' } };
	mock().mockResolvedValueOnce(
		Response.json({ _links: {}, item_option_restrictions: values }),
	);
	expect(await call('coupons.get', { coupon_id: 1 })).toEqual({
		item_option_restrictions: values,
	});
});
it('shows the host of a webhook address only, also inside another record', async () => {
	const url = 'https://name:pass@example.org/hook/private?key=private';
	const webhook = {
		_links: { self: { href: 'https://api.foxycart.com/webhooks/5' } },
		url,
	};
	const store = {
		_links: {},
		webhook_url: 'https://example.org/#private',
		_embedded: { 'fx:webhooks': [webhook] },
	};
	mock()
		.mockResolvedValueOnce(Response.json(webhook))
		.mockResolvedValueOnce(Response.json(store));
	expect(await call('webhooks.get', { webhook_id: 5 })).toEqual({
		id: 5,
		url: 'https://example.org/***',
	});
	expect(await call('stores.get', { store_id: 1 })).toEqual({
		webhook_url: 'https://example.org/***',
		webhooks: [{ id: 5, url: 'https://example.org/***' }],
	});
});
it('shows only the end of a gift card code, also inside another record', async () => {
	const code = {
		_links: {},
		code: '37373-8LX2VW9D-JTSXQ',
		current_balance: 12,
	};
	mock().mockResolvedValueOnce(
		Response.json({
			_embedded: {
				'fx:items': [{ ...item, _embedded: { 'fx:gift_card_codes': [code] } }],
			},
			total_items: 1,
		}),
	);
	const shown = JSON.stringify(await call('cartItems.list', { cart_id: 1 }));
	expect(shown).toContain('"***TSXQ"');
	expect(shown).not.toContain('8LX2VW9D');
	mock().mockResolvedValueOnce(Response.json(code));
	expect(await call('giftCardCodes.get', { gift_card_code_id: 1 })).toEqual({
		code: '***TSXQ',
		current_balance: 12,
	});
});
it('returns the link to a finished report', async () => {
	const href = 'https://example.org/report.csv?signature=abc';
	mock().mockResolvedValueOnce(
		Response.json({ _links: { 'fx:download_url': { href } }, status: 'ready' }),
	);
	expect(await call('reports.get', { report_id: 1 })).toEqual({
		status: 'ready',
		download_url: href,
	});
});
it('reads an empty list, and refuses a reply without a list', async () => {
	mock()
		.mockResolvedValueOnce(
			Response.json({ _embedded: { 'fx:customers': [] }, total_items: '0' }),
		)
		.mockResolvedValueOnce(Response.json({ _links: {} }));
	expect(await call('customers.list', { store_id: 1 })).toEqual({
		items: [],
		total_items: '0',
	});
	await expect(call('customers.list', { store_id: 1 })).rejects.toThrow(
		'Invalid or empty',
	);
});
it('sends each filter as a field of its own', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json({ _embedded: {}, total_items: 0 }),
	);
	await call('transactions.list', {
		store_id: 1,
		order: 'transaction_date desc',
		filter: {
			'total_order:greaterthan': '50',
			'attributes:name[color]': 'red',
		},
	});
	const { searchParams } = new URL(String(spy.mock.calls[0]![0]));
	expect(Object.fromEntries(searchParams)).toEqual({
		order: 'transaction_date desc',
		'total_order:greaterthan': '50',
		'attributes:name[color]': 'red',
	});
});
