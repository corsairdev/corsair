import { generateKeyPairSync, sign } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { bolcom } from './index';
import { webhookContract as contract } from './webhooks';
import { subscribe, unsubscribe } from './webhooks/subscribe';

const { publicKey, privateKey } = generateKeyPairSync('rsa', {
	modulusLength: 2048,
});
const keys = {
	signatureKeys: [
		{
			id: '0',
			type: 'RSA',
			publicKey: publicKey
				.export({ format: 'der', type: 'spki' })
				.toString('base64'),
		},
	],
};
const retailer = { retailerId: 1234567 };
const secret = JSON.stringify({ ...retailer, ...keys });
const target = 'https://example.org/notify/bol';
const context = { key: 'seller' };
const request = { target, resource: 'orders', secret: '' };
const order = {
	...retailer,
	timestamp: '2020-02-02T23:23:23+01:00',
	event: { resource: 'ORDER', type: 'ORDER_CREATED', resourceId: 'A123456789' },
};
// The v11 event example, Java SHA256withRSA wire format and Signature header from bol's subscription guide.
function delivery(body: typeof order) {
	const rawBody = JSON.stringify(body);
	const signature = sign('sha256', Buffer.from(rawBody), privateKey).toString(
		'base64',
	);
	return {
		headers: {
			Signature: 'keyId=0, algorithm="rsa-sha256", signature=' + signature,
		},
		rawBody,
		query: {},
		url: target,
	};
}
it.each([
	['ORDER', 'ORDER_CREATED', 'orders.created'],
	['ORDER', 'ORDER_ITEM_CANCELLATION_REQUEST', 'orders.cancellationRequested'],
	['SHIPMENT', 'UPDATE_TRANSPORT_EVENT', 'shipments.transportUpdated'],
	['PROCESS_STATUS', 'SUCCESS', 'processes.succeeded'],
	['PROCESS_STATUS', 'FAILURE', 'processes.failed'],
	['PROCESS_STATUS', 'TIMEOUT', 'processes.timedOut'],
	['TEST', 'NEW', 'subscriptions.test'],
])('routes %s %s', async (resource, type, action) => {
	const req = delivery({ ...order, event: { ...order.event, resource, type } });
	expect(await contract.verify(req, secret)).toBe(true);
	expect(contract.eventName(req)).toBe(action);
	const client = createCorsair({
		plugins: [bolcom({ webhookSecret: secret })],
	});
	expect(await processWebhook(client, req.headers, req.rawBody)).toMatchObject({
		action,
		response: { success: true },
		body: { event: { resourceId: 'A123456789' } },
	});
});
it('only calls hooks after signature and seller verification', async () => {
	const before = jest.fn(async (ctx: object, args: object) => ({
		ctx,
		args,
		continue: true as const,
	}));
	const client = createCorsair({
		plugins: [
			bolcom({
				webhookSecret: secret,
				webhookHooks: { orders: { created: { before } } } as never,
			}),
		],
	});
	const req = delivery(order);
	await processWebhook(client, req.headers, req.rawBody + ' ');
	expect(
		await contract.verify(delivery({ ...order, retailerId: 555 }), secret),
	).toBe(false);
	expect(before).not.toHaveBeenCalled();
	expect(await processWebhook(client, req.headers, req.rawBody)).toMatchObject({
		response: { success: true },
	});
	expect(before).toHaveBeenCalledTimes(1);
});
afterEach(() => jest.restoreAllMocks());
it('recovers an interrupted subscription and only deletes a matching destination', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('offline'));
	const ours = {
		eventDestination: target,
		id: '567',
		enabled: true,
		resources: ['ORDER', 'SHIPMENT', 'PROCESS_STATUS'],
		subscriptionType: 'WEBHOOK',
	};
	const other = { ...ours, eventDestination: target + '/other' };
	function setup(subscriptions: (typeof ours)[]) {
		wire
			.mockResolvedValueOnce(Response.json(retailer))
			.mockResolvedValueOnce(Response.json(keys))
			.mockResolvedValueOnce(Response.json({ subscriptions }));
	}
	setup([other]);
	wire.mockResolvedValueOnce(
		Response.json({ ...ours, removalToken: 'unused' }, { status: 201 }),
	);
	const created = await subscribe(context, request);
	expect(JSON.parse(created.secret!)).toEqual(JSON.parse(secret));
	expect(JSON.parse(String(wire.mock.calls[3]![1]?.body))).toMatchObject({
		eventDestination: target,
		resources: ours.resources,
	});
	setup([ours]);
	expect(await subscribe(context, request)).toEqual(created);
	expect(wire).toHaveBeenCalledTimes(7);
	setup([{ ...ours, enabled: false }]);
	wire.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await subscribe(context, request);
	expect(wire.mock.calls.at(-1)?.[1]?.method).toBe('PATCH');
	wire.mockResolvedValueOnce(Response.json({ subscriptions: [other] }));
	await unsubscribe(context, created);
	expect(wire.mock.calls.at(-1)?.[1]?.method).toBe('GET');
	wire
		.mockResolvedValueOnce(Response.json({ subscriptions: [ours] }))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await unsubscribe(context, created);
	expect(wire.mock.calls.at(-1)?.[1]?.method).toBe('DELETE');
});
it('signals missing subscription permission', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(retailer))
		.mockResolvedValueOnce(new Response(null, { status: 403 }));
	await expect(subscribe(context, request)).rejects.toMatchObject({
		code: 'missing_scope',
	});
});
it('creates the first subscription and tolerates an already removed subscription', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('offline'))
		.mockResolvedValueOnce(Response.json(retailer))
		.mockResolvedValueOnce(Response.json(keys))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(Response.json({ id: 123 }, { status: 201 }))
		.mockResolvedValueOnce(Response.json({}));
	const created = await subscribe(context, request);
	expect(wire.mock.calls[3]?.[1]?.method).toBe('POST');
	await unsubscribe(context, created);
	expect(wire.mock.calls.at(-1)?.[1]?.method).toBe('GET');
	expect(wire).toHaveBeenCalledTimes(5);
});
