import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { hotmart } from './index';
import { webhookContract, webhookSchemas } from './webhooks';

// The version 2.0.0 examples in Hotmart's webhook reference, one per kind of payload.
const samples: { event: string }[] = JSON.parse(
	readFileSync(join(__dirname, 'webhooks', 'examples.json'), 'utf8'),
);
const sample = (event: string) => samples.find((e) => e.event === event)!;
// The reference shows one payload for all purchase events. Only the name differs.
const purchase = (event: string) => ({ ...sample('PURCHASE_APPROVED'), event });
const events: [name: string, path: string, body: object][] = [
	['PURCHASE_APPROVED', 'purchase.approved', sample('PURCHASE_APPROVED')],
	['PURCHASE_COMPLETE', 'purchase.completed', purchase('PURCHASE_COMPLETE')],
	['PURCHASE_CANCELED', 'purchase.canceled', purchase('PURCHASE_CANCELED')],
	['PURCHASE_REFUNDED', 'purchase.refunded', purchase('PURCHASE_REFUNDED')],
	[
		'PURCHASE_CHARGEBACK',
		'purchase.chargeback',
		purchase('PURCHASE_CHARGEBACK'),
	],
	[
		'PURCHASE_PROTEST',
		'purchase.refundRequested',
		purchase('PURCHASE_PROTEST'),
	],
	['PURCHASE_DELAYED', 'purchase.delayed', purchase('PURCHASE_DELAYED')],
	['PURCHASE_EXPIRED', 'purchase.expired', purchase('PURCHASE_EXPIRED')],
	[
		'PURCHASE_BILLET_PRINTED',
		'purchase.bankSlipCreated',
		purchase('PURCHASE_BILLET_PRINTED'),
	],
	[
		'PURCHASE_OUT_OF_SHOPPING_CART',
		'purchase.cartAbandoned',
		sample('PURCHASE_OUT_OF_SHOPPING_CART'),
	],
	[
		'SUBSCRIPTION_CANCELLATION',
		'subscription.canceled',
		sample('SUBSCRIPTION_CANCELLATION'),
	],
	['SWITCH_PLAN', 'subscription.planSwitched', sample('SWITCH_PLAN')],
	[
		'UPDATE_SUBSCRIPTION_CHARGE_DATE',
		'subscription.chargeDateChanged',
		sample('UPDATE_SUBSCRIPTION_CHARGE_DATE'),
	],
	['CLUB_FIRST_ACCESS', 'club.firstAccess', sample('CLUB_FIRST_ACCESS')],
	[
		'CLUB_MODULE_COMPLETED',
		'club.moduleCompleted',
		sample('CLUB_MODULE_COMPLETED'),
	],
	[
		'ORDER_FULFILLMENT',
		'order.fulfillmentRequested',
		sample('ORDER_FULFILLMENT'),
	],
];
const hottok = 'a1b2c3d4e5f6-hottok';
const request = (body: object, token: string | undefined = hottok) => ({
	headers: token ? { 'X-HOTMART-HOTTOK': token } : {},
	rawBody: JSON.stringify(body),
	url: 'https://example.org/hook',
	query: {},
});

it.each(events)('accepts %s as %s', async (name, path, body) => {
	expect(body).toMatchObject({ event: name });
	expect(await webhookContract.verify(request(body), hottok)).toBe(true);
	expect(webhookContract.eventName(request(body))).toBe(path);
	const after = jest.fn();
	const [group = '', leaf = ''] = path.split('.');
	const app = createCorsair({
		plugins: [
			hotmart({
				webhookSecret: hottok,
				webhookHooks: { [group]: { [leaf]: { after } } },
			}),
		],
	});
	const { headers, rawBody } = request(body);
	const { response } = await processWebhook(app, headers, rawBody);
	expect(response).toMatchObject({ success: true });
	expect(after).toHaveBeenCalledTimes(1);
	expect(after.mock.calls[0]?.[1]).toMatchObject({ data: { event: name } });
});

it('tests every event the plugin has', () => {
	expect(events.map(([, path]) => path).sort()).toEqual(
		Object.keys(webhookSchemas).sort(),
	);
});

it('refuses a wrong, missing or empty hottok', async () => {
	const body = sample('PURCHASE_APPROVED');
	expect(await webhookContract.verify(request(body, 'wrong'), hottok)).toBe(
		false,
	);
	expect(await webhookContract.verify(request(body, ''), hottok)).toBe(false);
	expect(await webhookContract.verify(request(body), '')).toBe(false);
});

it('gives hooks codes and IDs, not buyer details, and only after checking the hottok', async () => {
	const before = jest.fn((ctx, args) => ({ ctx, args, continue: true }));
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			hotmart({
				webhookSecret: hottok,
				webhookHooks: { purchase: { approved: { before, after } } },
			}),
		],
	});
	const body = sample('PURCHASE_APPROVED');
	const forged = request(body, 'wrong');
	await processWebhook(app, forged.headers, forged.rawBody);
	expect(before).not.toHaveBeenCalled();

	const real = request(body);
	const { response } = await processWebhook(app, real.headers, real.rawBody);
	expect(response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		data: {
			event: 'PURCHASE_APPROVED',
			eventId: '1234567890123456789',
			transaction: 'HP02316330308193',
			productId: 213344,
			offerCode: 'n82b9jqz',
			subscriberCode: '12133421',
			planId: 711459,
		},
	});
	expect(after).toHaveBeenCalledTimes(1);
	expect(JSON.stringify(after.mock.calls[0]?.[1])).not.toContain(
		'buyer@email.com',
	);
	expect(before).toHaveBeenCalledTimes(1);
	const seen = before.mock.calls[0]?.[1] as { headers: object };
	expect(Object.keys(seen.headers)).not.toContain('X-HOTMART-HOTTOK');
	expect(JSON.stringify(seen)).not.toMatch(/hottok/i);
});

it('leaves an event it does not know unnamed', () => {
	expect(
		webhookContract.eventName(
			request({ id: '1', event: 'SOMETHING_NEW', data: {} }),
		),
	).toBeNull();
});
