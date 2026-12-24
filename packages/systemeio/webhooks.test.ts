import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { systemeio } from './index';
import { webhookContract as contract, webhookSchemas } from './webhooks';

const secret = randomBytes(24).toString('hex');
it('checks the raw message HMAC and gives hooks only IDs', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			systemeio({
				webhookSecret: secret,
				webhookHooks: { contact: { created: { after } } },
			}),
		],
	});
	const rawBody =
		'{ "contact": { "id": 12345, "email": "email@example.com" } }';
	// https://developer.systeme.io/docs/webhooks specifies lowercase hex over the exact bytes.
	const headers = {
		'X-Webhook-Event': 'CONTACT_CREATED',
		'X-Webhook-Message-Id': '01HV1F3DSF72G1RJWRFBSKY550',
		'X-Webhook-Signature': createHmac('sha256', secret)
			.update(Buffer.from(rawBody))
			.digest('hex'),
	};
	const req = { headers, rawBody, url: 'https://example.org/hook', query: {} };
	expect(await contract.verify(req, secret)).toBe(true);
	expect(
		await contract.verify({ ...req, rawBody: rawBody + ' ' }, secret),
	).toBe(false);
	expect(contract.eventName(req)).toBe('contact.created');
	const result = await processWebhook(app, headers, rawBody);
	expect(result.response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		data: { contactId: 12345, messageId: headers['X-Webhook-Message-Id'] },
	});
	expect(JSON.stringify(result.response)).not.toContain('email');
	expect(after).toHaveBeenCalledTimes(1);
});
/** A signed delivery, the way systeme.io sends it. */
function delivery(event: string, body: object) {
	const rawBody = JSON.stringify(body);
	const headers = {
		'X-Webhook-Event': event,
		'X-Webhook-Message-Id': '01HV1F3DSF72G1RJWRFBSKY550',
		'X-Webhook-Signature': createHmac('sha256', secret)
			.update(rawBody)
			.digest('hex'),
	};
	return { headers, rawBody };
}
const person = { id: 11, email: 'email@example.com', tags: [{ id: 1 }] };
const customer = { id: 12, contactId: 13, email: 'email@example.com' };
const sale = {
	customer,
	funnelStep: { id: 14, name: 'Offer', funnel: { id: 15, name: 'Shop' } },
	order: { id: 16, totalPrice: null },
	orderItem: { id: 17, resources: [] },
	pricePlan: { id: 18, amount: 1234 },
};
const plan = {
	subscriptionId: 19,
	customer,
	items: [
		{
			orderId: 16,
			orderItemId: 17,
			subscriptionItemId: 20,
			pricePlan: { id: 18, amount: 10000 },
		},
	],
};
const sold = {
	contactId: 13,
	customerId: 12,
	funnelStepId: 14,
	funnelId: 15,
	orderId: 16,
	orderItemId: 17,
};
const billed = {
	contactId: 13,
	customerId: 12,
	subscriptionId: 19,
	items: [
		{
			orderId: 16,
			orderItemId: 17,
			subscriptionItemId: 20,
			pricePlan: { id: 18 },
		},
	],
};
// The examples at https://developer.systeme.io/docs/webhooks-events, with a different number for each ID.
const deliveries: [
	event: string,
	path: string,
	body: Record<string, object | number>,
	ids: object,
	needs: string,
][] = [
	[
		'CONTACT_CREATED',
		'contact.created',
		{ contact: person },
		{ contactId: 11 },
		'contact',
	],
	[
		'CONTACT_OPT_IN',
		'contact.optIn',
		{ contact: person },
		{ contactId: 11 },
		'contact',
	],
	[
		'CONTACT_TAG_ADDED',
		'contact.tagAdded',
		{ contact: { contact: person }, tag: { id: 2, name: 'vip' } },
		{ contactId: 11, tagId: 2 },
		'tag',
	],
	[
		'CONTACT_TAG_REMOVED',
		'contact.tagRemoved',
		{ contact: { contact: person }, tag: { id: 2, name: 'vip' } },
		{ contactId: 11, tagId: 2 },
		'tag',
	],
	['SALE_NEW', 'sale.created', sale, sold, 'orderItem'],
	['SALE_CANCELED', 'sale.canceled', sale, sold, 'orderItem'],
	[
		'SUBSCRIPTION_PAYMENT_SUCCESSFUL',
		'subscription.paymentSuccessful',
		{ ...plan, payment: { id: 21, amount: { total: 12000 } } },
		{ ...billed, paymentId: 21 },
		'subscriptionId',
	],
	[
		'SUBSCRIPTION_PAYMENT_FAILED',
		'subscription.paymentFailed',
		plan,
		billed,
		'subscriptionId',
	],
];
/** An app whose hooks listen to one event. */
function listening(path: string, hook: object) {
	const [group = '', action = ''] = path.split('.');
	return createCorsair({
		plugins: [
			systemeio({
				webhookSecret: secret,
				webhookHooks: { [group]: { [action]: hook } },
			}),
		],
	});
}

it.each(deliveries)(
	'gives %s to %s with the IDs of that event',
	async (event, path, body, ids, needs) => {
		const after = jest.fn();
		const app = listening(path, { after });
		const sent = delivery(event, body);
		const { response } = await processWebhook(app, sent.headers, sent.rawBody);
		expect(response).toMatchObject({ success: true });
		expect(after).toHaveBeenCalledTimes(1);
		const { data } = after.mock.calls[0]?.[1];
		expect(data).toEqual({
			kind: event,
			messageId: sent.headers['X-Webhook-Message-Id'],
			...ids,
		});

		// Without the record it is about, a delivery is not this event.
		const { [needs]: _, ...rest } = body;
		const partial = delivery(event, rest);
		await processWebhook(app, partial.headers, partial.rawBody);
		expect(after).toHaveBeenCalledTimes(1);
	},
);

it('covers every event the plugin has', () => {
	expect(deliveries.map(([, path]) => path).sort()).toEqual(
		Object.keys(webhookSchemas).sort(),
	);
});

it('passes on what a before hook changed, and stops when it says so', async () => {
	const after = jest.fn();
	const sent = delivery('SALE_NEW', sale);
	type Request = { payload: { orderId: number } };
	const run = (before: (ctx: object, args: Request) => object) =>
		processWebhook(
			listening('sale.created', { before, after }),
			sent.headers,
			sent.rawBody,
		);
	await run((ctx, args) => {
		expect(JSON.stringify(args.payload)).not.toContain('email');
		return {
			ctx,
			args: { ...args, payload: { ...args.payload, orderId: 99 } },
			continue: true,
		};
	});
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		data: { orderId: 99, orderItemId: 17 },
	});

	after.mockClear();
	await run((ctx, args) => ({ ctx, args, continue: false }));
	expect(after).not.toHaveBeenCalled();

	// A payload that no longer has the documented shape goes nowhere.
	await run((ctx, args) => ({
		ctx,
		args: { ...args, payload: { kind: 'SALE_CANCELED' } },
		continue: true,
	}));
	expect(after).not.toHaveBeenCalled();
});

it('gives a before hook nothing from a delivery with a wrong signature', async () => {
	const before = jest.fn((ctx, args) => ({ ctx, args, continue: true }));
	const sent = delivery('SALE_NEW', sale);
	await processWebhook(
		listening('sale.created', { before }),
		sent.headers,
		sent.rawBody.replace('Shop', 'Shoe'),
	);
	expect(before).not.toHaveBeenCalled();
});
it('keeps one webhook per address, repairs it, and leaves others alone', async () => {
	const target = 'https://example.org/inbox';
	const ctx = { key: JSON.stringify({ key: secret }) };
	const req = { target, secret: 'first', resource: '' };
	type Hook = { id: string; name: string; url: string; secret?: string };
	// A small stand-in for the vendor's webhooks.
	let hooks: Hook[] = [{ id: 'other', name: 'Other', url: target }];
	let next = 1;
	let stuck = '';
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (input, init) => {
			const id = new URL(String(input)).pathname.split('/')[3];
			const body = init?.body ? JSON.parse(String(init.body)) : {};
			if (init?.method === 'GET') return Response.json({ items: hooks });
			if (init?.method === 'POST') {
				hooks.push({ id: `h${next++}`, ...body });
				return Response.json({ id: hooks.at(-1)?.id });
			}
			const known = hooks.find((h) => h.id === id);
			if (!known) return new Response('', { status: 404 });
			if (init?.method === 'DELETE') {
				hooks = hooks.filter((h) => h.id !== id);
				return new Response(null, { status: 204 });
			}
			Object.assign(known, body);
			return Response.json({
				...known,
				subscriptions: [{ disabledAt: id === stuck ? '2026-11-04' : null }],
			});
		});
	try {
		const current = await contract.subscribe!(ctx, req);
		expect(current.vendorId).toBe('h1');
		expect(hooks[1]).toMatchObject({ url: target, secret: 'first' });
		// A new secret is applied, even when nothing else looks different.
		hooks[1]!.name = 'Renamed';
		expect(
			await contract.subscribe!(ctx, { ...req, secret: 'second', current }),
		).toEqual(current);
		expect(hooks).toHaveLength(2);
		expect(hooks[1]?.secret).toBe('second');
		const moved = await contract.subscribe!(ctx, {
			...req,
			target: target + '/new',
			current,
		});
		expect(hooks.map((h) => h.id)).toEqual(['other', moved.vendorId]);
		// An event that stays switched off after a save calls for a new webhook.
		stuck = moved.vendorId;
		const fresh = await contract.subscribe!(ctx, {
			...req,
			target: target + '/new',
			current: moved,
		});
		expect(fresh.vendorId).not.toBe(moved.vendorId);
		expect(hooks.map((h) => h.id)).toEqual(['other', fresh.vendorId]);
		hooks[1]!.name = 'Renamed';
		await contract.unsubscribe!(ctx, { ...fresh, resource: '' });
		await contract.unsubscribe!(ctx, { ...fresh, resource: '' });
		expect(hooks.map((h) => h.id)).toEqual(['other']);
	} finally {
		mock.mockRestore();
	}
});
