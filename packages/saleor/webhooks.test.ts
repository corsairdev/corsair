import { createHmac } from 'node:crypto';
import type { RawWebhookRequest } from 'corsair/core';
import { saleor } from './index';
import { subscription } from './webhooks';

const options = { baseUrl: 'https://shop.example.org', key: 'fixture' };
const plugin = saleor(options);
const contract = plugin.webhookContract!;
const schemas = plugin.webhookSchemas!;
const secret = 'a-long-random-secret';
const sign = (body: string, by = secret) =>
	createHmac('sha256', by).update(body).digest('hex');
const delivery = (event: string, value: object, by = secret) => {
	const rawBody = JSON.stringify(value);
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		// The headers of src/saleor/webhook/transport/utils.py
		headers: {
			'content-type': 'application/json',
			'saleor-event': event,
			'saleor-domain': 'shop.example.org',
			'saleor-signature': sign(rawBody, by),
			'saleor-api-url': 'https://shop.example.org/graphql/',
		} as Record<string, string>,
	};
};
// The tree is walked by the names in the contract.
const tree: Record<
	string,
	Record<
		string,
		{
			match(request: RawWebhookRequest): boolean;
			handler(
				ctx: never,
				request: never,
			): Promise<{ success: boolean; data?: object }>;
		}
	>
> = plugin.webhooks!;
const handle = (path: string, event: string, value: object, by = secret) => {
	const [group, name] = path.split('.');
	const request = { ...delivery(event, value, by), payload: value };
	return tree[group!]![name!]!.handler(
		{ key: secret } as never,
		request as never,
	);
};
const id = 'T3JkZXI6MTIz';
// As generate_order_payload in src/saleor/webhook/payloads.py makes it, shortened.
const order = {
	type: 'Order',
	id,
	number: '42',
	status: 'unfulfilled',
	user_email: 'emily@example.com',
	total_gross_amount: '24.50',
	channel: { type: 'Channel', id: 'Q2hhbm5lbDox', slug: 'default' },
};

it('accepts a signed order and hands over ids', async () => {
	const request = delivery('order_created', [order]);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe('order.created');
	const reply = await handle('order.created', 'order_created', [order]);
	expect(reply).toEqual({
		success: true,
		data: {
			event: 'order_created',
			id,
			type: 'Order',
			status: 'unfulfilled',
			number: '42',
			channelId: 'Q2hhbm5lbDox',
		},
	});
	expect(schemas['order.created']!.payload!.safeParse(reply.data).success).toBe(
		true,
	);
});

it('reads what a subscription query sends', async () => {
	for (const [event, body, data] of [
		['order_paid', { order: { id, status: 'UNFULFILLED' } }, { id }],
		[
			'fulfillment_created',
			{ order: { id }, fulfillment: { id: 'Rg==', status: 'FULFILLED' } },
			{ id: 'Rg==', orderId: id, status: 'FULFILLED' },
		],
		[
			'product_variant_out_of_stock',
			{ productVariant: { id: 'Vg==' }, warehouse: { id: 'Vw==' } },
			{ id: 'Vg==', warehouseId: 'Vw==' },
		],
		[
			'product_variant_back_in_stock_in_channel',
			{ sure_productVariant: { id: 'Vg==' }, sure_channel: { id: 'Qw==' } },
			{ id: 'Vg==', channelId: 'Qw==' },
		],
		[
			'staff_created',
			{ recipient: { id: 'QQ==' }, user: { id: 'VQ==' } },
			{ id: 'VQ==' },
		],
		[
			'order_bulk_created',
			{ orders: [{ id: 'MQ==' }, { id: 'Mg==' }] },
			{ id: undefined, ids: ['MQ==', 'Mg=='] },
		],
		// A record on its own, as the metadata events send it.
		['warehouse_metadata_updated', { id: 'Vw==', meta: {} }, { id: 'Vw==' }],
		// Another query, which asks for no id.
		[
			'order_updated',
			{ issuedAt: '2026-12-01', order: null },
			{ id: undefined },
		],
	] as const) {
		const path = contract.eventName(delivery(event, body))!;
		const reply = await handle(path, event, body);
		expect(reply).toMatchObject({ success: true, data: { event, ...data } });
		expect(schemas[path]!.payload!.safeParse(reply.data).success).toBe(true);
	}
});

it('knows every event it lists', async () => {
	const names = Object.keys(schemas);
	expect(names.length).toBeGreaterThan(130);
	const seen = new Set<string>();
	for (const [, type, body] of subscription(
		// Every payload schema names its event.
		names.map((path) => Object(schemas[path]!.payload).shape.event.value),
	).matchAll(/\.\.\. on (\w+) { (\w+)(?:: \w+)? {(?! __typename \.)/g)) {
		const event = type!.replace(/(?!^)([A-Z])/g, '_$1').toLowerCase();
		const value = { [body!]: { id, __typename: type } };
		const path = contract.eventName(delivery(event, value))!;
		seen.add(path);
		await expect(handle(path, event, value)).resolves.toMatchObject({
			data: { event, id },
		});
	}
	expect(names.filter((name) => !seen.has(name))).toEqual([
		'translation.created',
		'translation.updated',
	]);
});

it('refuses a changed body, another secret, and a missing or doubled signature', async () => {
	const good = delivery('order_created', [order]);
	const signature = good.headers['saleor-signature']!;
	for (const [request, by] of [
		[{ ...good, rawBody: `${good.rawBody} ` }, secret],
		[good, 'another'],
		[good, ''],
		[{ ...good, headers: {} }, secret],
		[
			{ ...good, headers: { ...good.headers, 'Saleor-Signature': signature } },
			secret,
		],
		// Without a secretKey Saleor signs with a key of its own.
		[
			{ ...good, headers: { ...good.headers, 'saleor-signature': 'eyJ..x' } },
			secret,
		],
	] as const)
		expect(await contract.verify(request, by)).toBe(false);
	await expect(
		handle('order.created', 'order_created', [order], 'another'),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

it('leaves alone what is not an event of Saleor it knows', () => {
	const matches = (request: { headers: object; rawBody: string }) =>
		plugin.pluginWebhookMatcher!({
			headers: request.headers,
			body: JSON.parse(request.rawBody),
		} as never);
	const good = delivery('order_created', [order]);
	expect(matches(good)).toBe(true);
	for (const event of ['account_set_password_requested', 'toString', '']) {
		const other = delivery(event, [order]);
		expect(contract.eventName(other)).toBeNull();
		expect(matches(other)).toBe(false);
	}
	const { 'saleor-signature': _, ...unsigned } = good.headers;
	expect(matches({ ...good, headers: unsigned })).toBe(false);
	expect(matches(delivery('order_created', ['x']))).toBe(false);
	expect(
		tree.order!.updated!.match({ headers: good.headers, body: [order] }),
	).toBe(false);
});

it('runs a before hook only on a signed delivery, with the ids', async () => {
	const seen: object[] = [];
	const guarded = saleor({
		webhookHooks: {
			order: {
				created: {
					before: (ctx, args) => {
						seen.push(args.payload);
						return { ctx, args, continue: true };
					},
				},
			},
		},
	});
	const before = guarded.webhookHooks!.order!.created!.before!;
	const args = { ...delivery('order_created', [order]), payload: [order] };
	await before({ key: secret } as never, args as never);
	await before({ key: 'another' } as never, args as never);
	expect(seen).toHaveLength(1);
	expect(seen[0]).toMatchObject({ id });
	expect(JSON.stringify(seen)).not.toMatch(/emily|24\.50/i);
});

describe('setting itself up', () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	beforeEach(() => {
		mock.mockReset().mockRejectedValue(new Error('offline'));
	});
	afterAll(() => {
		mock.mockRestore();
	});
	const ctx = { key: JSON.stringify(options) };
	const request = {
		target: 'https://hub.example.org/in/1',
		secret,
		resource: '',
	};
	const has = (...webhooks: object[]) =>
		mock.mockResolvedValueOnce(
			Response.json({ data: { app: { id: 'QQ==', webhooks } } }),
		);
	const saved = (field: string, webhook: object) =>
		mock.mockResolvedValueOnce(
			Response.json({ data: { [field]: { webhook, errors: [] } } }),
		);
	const sent = (call: number) =>
		JSON.parse(String(mock.mock.calls[call]![1]?.body));

	it('creates one webhook that asks for ids only', async () => {
		has({ id: 'Wx==', name: 'Someone else' });
		saved('webhookCreate', { id: 'V2Vi' });
		await expect(contract.subscribe!(ctx, request)).resolves.toEqual({
			vendorId: 'V2Vi',
		});
		const { input } = sent(1).variables;
		expect(input).toMatchObject({
			targetUrl: request.target,
			secretKey: secret,
			isActive: true,
		});
		expect(input.asyncEvents).toHaveLength(Object.keys(schemas).length);
		expect(input.query).toContain(
			'... on OrderCreated { order { __typename id number status } }',
		);
		expect(input.query).not.toMatch(/ (user)?(email|name|token|amount)\b/i);
		expect(mock).toHaveBeenCalledTimes(2);
	});

	it('keeps the webhook it made and deletes only its own spare ones', async () => {
		has();
		saved('webhookCreate', { id: 'MQ==' });
		await contract.subscribe!(ctx, request);
		const { name } = sent(1).variables.input;
		has(
			{ id: 'MQ==', name },
			{ id: 'Mg==', name },
			{ id: 'Mw==', name: 'Someone else' },
		);
		saved('webhookUpdate', { id: 'Mg==' });
		saved('webhookDelete', { id: 'MQ==' });
		await expect(
			contract.subscribe!(ctx, { ...request, current: { vendorId: 'Mg==' } }),
		).resolves.toEqual({ vendorId: 'Mg==' });
		expect(sent(3).variables.id).toBe('Mg==');
		expect(sent(4).variables).toEqual({ id: 'MQ==' });
		expect(mock).toHaveBeenCalledTimes(5);
	});

	it('leaves out the events an older Saleor does not know', async () => {
		has();
		const refused = () =>
			mock.mockResolvedValueOnce(
				Response.json(
					{ errors: [{ message: 'Variable "$input" got invalid value' }] },
					{ status: 400 },
				),
			);
		for (let i = 0; i < 4; i++) refused();
		saved('webhookCreate', { id: 'MQ==' });
		await contract.subscribe!(ctx, request);
		const events = (call: number) => sent(call).variables.input.asyncEvents;
		expect(events(1)).toContain('PRODUCT_TYPE_CREATED');
		expect(events(2)).not.toContain('PRODUCT_TYPE_CREATED');
		expect(events(2)).toContain('CUSTOMER_TYPE_CREATED');
		expect(events(3)).not.toContain('CUSTOMER_TYPE_CREATED');
		// Later releases of 3.21 have the second of these, the first ones neither.
		expect(events(3)).toContain('PRODUCT_VARIANT_DISCOUNTED_PRICE_UPDATED');
		expect(events(4)).not.toContain('PRODUCT_VARIANT_DISCOUNTED_PRICE_UPDATED');
		expect(events(4)).toContain('CHECKOUT_FULLY_AUTHORIZED');
		expect(events(5)).not.toContain('CHECKOUT_FULLY_AUTHORIZED');
		expect(sent(3).variables.input.query).not.toContain('CustomerType');
	});

	it('stops after the last try, and says when a person has to help', async () => {
		has();
		for (let i = 0; i < 5; i++)
			mock.mockResolvedValueOnce(
				Response.json({ errors: [{ message: 'x' }] }, { status: 400 }),
			);
		await expect(contract.subscribe!(ctx, request)).rejects.toThrow('400');
		expect(mock).toHaveBeenCalledTimes(6);
		has();
		mock.mockResolvedValueOnce(new Response('{}', { status: 403 }));
		await expect(contract.subscribe!(ctx, request)).rejects.toMatchObject({
			code: 'needs_admin',
		});
	});

	it('deletes its webhook, and is content when it is gone', async () => {
		const mine = { vendorId: 'MQ==', resource: '' };
		has();
		await contract.unsubscribe!(ctx, mine);
		expect(mock).toHaveBeenCalledTimes(1);
		has({ id: 'MQ==' });
		saved('webhookDelete', { id: 'MQ==' });
		await contract.unsubscribe!(ctx, mine);
		expect(sent(2).variables).toEqual({ id: 'MQ==' });
		has({ id: 'MQ==' });
		mock.mockResolvedValueOnce(
			Response.json({
				data: {
					webhookDelete: {
						webhook: null,
						errors: [{ field: 'id', code: 'NOT_FOUND' }],
					},
				},
			}),
		);
		await contract.unsubscribe!(ctx, mine);
	});
});
