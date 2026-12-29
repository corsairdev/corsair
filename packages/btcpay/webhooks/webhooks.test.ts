import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { btcpay } from '../index';
import {
	BTCPAY_WEBHOOK_EVENTS,
	btcpayWebhookSchemas,
	btcpayWebhooks,
	matchBtcpayTenantWebhook,
	matchBtcpayWebhook,
	verifyBtcpaySignature,
} from './index';

// Deliveries shaped like BTCPay Server's (Greenfield API webhook payloads, BTCPay Server 2.4):
// the delivery fields, the store, and each event's own fields. Values are made up.
const SECRET = 'n7Qd2vK9rX4mLp8sT1wZ6bYc';
const STORE = '9CiNzKoANXxmk5ayZngSXrHTiVvvgCrwrpFQd4m2K776';

// `unknown` because each event adds its own fields.
const OWN: Record<string, Record<string, unknown>> = {
	Invoice: {
		invoiceId: 'Bt8hZyTyVNr7oWyuN9bm6a',
		metadata: { orderId: 'RC-1042', itemDesc: 'Ethiopia Guji, 340 g' },
	},
	PaymentRequest: { paymentRequestId: 'Pr4mQ8vL2nX7kR1sT9wY3b' },
	Payout: {
		payoutId: 'Po2kW9mQ4vX8nL1rT7sY3b',
		pullPaymentId: 'TxWsC8AhwfRwKfyt7EqwXWSJiXx',
		payoutState: 'AwaitingApproval',
	},
	Subscriber: {},
};

function bodyOf(type: string, extra: Record<string, unknown> = {}) {
	const own = Object.entries(OWN).find(([prefix]) =>
		type.startsWith(prefix),
	)?.[1];
	return {
		deliveryId: 'Dl6nR2kQ9vX4mL8sT1wZ7b',
		webhookId: 'Fy9b1VS5WKnmGu5xpT67pL',
		originalDeliveryId: 'Dl6nR2kQ9vX4mL8sT1wZ7b',
		isRedelivery: false,
		type,
		timestamp: 1796660000,
		storeId: STORE,
		...(own ?? {}),
		...extra,
	};
}

function signed(body: string, secret = SECRET) {
	return {
		'content-type': 'application/json',
		'btcpay-sig': `sha256=${createHmac('sha256', secret).update(body).digest('hex')}`,
	};
}

// `unknown` because the handler reads only the webhook secret from its context.
const ctx = { key: SECRET } as unknown as Parameters<
	typeof btcpayWebhooks.invoices.settled.handler
>[0];

function handlerFor(path: readonly string[]) {
	const [group, action] = path as [keyof typeof btcpayWebhooks, string];
	return (
		btcpayWebhooks[group] as Record<
			string,
			typeof btcpayWebhooks.invoices.settled
		>
	)[action] as typeof btcpayWebhooks.invoices.settled;
}

const corsair = () =>
	createCorsair({ plugins: [btcpay({ webhookSecret: SECRET })] });

describe('BTCPay Server webhooks', () => {
	it('lists all 23 events, each with a schema', () => {
		expect(Object.keys(BTCPAY_WEBHOOK_EVENTS)).toHaveLength(23);
		expect(Object.keys(btcpayWebhookSchemas)).toHaveLength(23);
		for (const entry of Object.values(btcpayWebhookSchemas)) {
			expect(entry.payload).toBeDefined();
		}
	});

	it.each(Object.entries(BTCPAY_WEBHOOK_EVENTS))(
		'routes a signed %s delivery',
		async (type, event) => {
			const payload = bodyOf(type);
			const body = JSON.stringify(payload);
			const result = await processWebhook(corsair(), signed(body), body);
			expect(result).toMatchObject({
				plugin: 'btcpay',
				action: event.path.join('.'),
				response: { success: true },
			});
			await expect(
				handlerFor(event.path).handler(ctx, {
					headers: signed(body),
					payload,
					rawBody: body,
				}),
			).resolves.toEqual({ success: true, data: payload });
		},
	);

	it('keeps the invoice metadata and event fields', async () => {
		const payload = bodyOf('InvoiceSettled', {
			manuallyMarked: false,
			overPaid: true,
		});
		const body = JSON.stringify(payload);
		const result = await handlerFor(['invoices', 'settled']).handler(ctx, {
			headers: signed(body),
			payload,
			rawBody: body,
		});
		expect(result).toMatchObject({
			success: true,
			data: {
				invoiceId: 'Bt8hZyTyVNr7oWyuN9bm6a',
				metadata: { orderId: 'RC-1042' },
				overPaid: true,
			},
		});
	});

	it('refuses a delivery signed with another secret, or not signed', async () => {
		const body = JSON.stringify(bodyOf('InvoiceSettled'));
		await expect(
			processWebhook(corsair(), signed(body, 'another-secret'), body),
		).resolves.toMatchObject({
			plugin: 'btcpay',
			response: { success: false, statusCode: 401 },
		});
		// A body changed after signing fails too.
		const headers = signed(body);
		const changed = body.replace('RC-1042', 'RC-9999');
		await expect(
			processWebhook(corsair(), headers, changed),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	});

	it('accepts any of several stored secrets, each compared whole', () => {
		const body = JSON.stringify(bodyOf('PayoutApproved'));
		const request = {
			headers: signed(body, 'second secret'),
			rawBody: body,
			payload: {},
		};
		expect(
			verifyBtcpaySignature(request as never, `old-one,\nsecond secret`),
		).toBe(true);
		// Split on spaces, "second secret" would never verify; neither half does alone.
		expect(verifyBtcpaySignature(request as never, 'second')).toBe(false);
		expect(verifyBtcpaySignature(request as never, '')).toBe(false);
		// Upper-case hex is the same signature.
		const upper = {
			...request,
			headers: {
				'btcpay-sig': request.headers['btcpay-sig']
					.toUpperCase()
					.replace('SHA256=', 'sha256='),
			},
		};
		expect(verifyBtcpaySignature(upper as never, 'second secret')).toBe(true);
	});

	it('answers 400 to a signed delivery that is not a valid event', async () => {
		const body = JSON.stringify(bodyOf('InvoiceSettled', { deliveryId: 42 }));
		expect(matchBtcpayWebhook({ headers: signed(body), body })).toBe(false);
		const valid = JSON.stringify({
			...bodyOf('InvoiceSettled'),
			timestamp: 'yesterday',
		});
		await expect(
			processWebhook(corsair(), signed(valid), valid),
		).resolves.toMatchObject({ response: { success: false, statusCode: 400 } });
	});

	it("matches BTCPay Server's deliveries only", () => {
		const body = JSON.stringify(bodyOf('InvoiceCreated'));
		expect(matchBtcpayWebhook({ headers: signed(body), body })).toBe(true);
		expect(matchBtcpayWebhook({ headers: {}, body })).toBe(false);
		const other = JSON.stringify(bodyOf('SomethingElse'));
		expect(matchBtcpayWebhook({ headers: signed(other), body: other })).toBe(
			false,
		);
	});

	it('routes a delivery to the account that stores its store', () => {
		const body = JSON.stringify(bodyOf('PaymentRequestCreated'));
		expect(matchBtcpayTenantWebhook({ headers: {}, body })).toEqual({
			linkType: 'store_id',
			externalId: STORE,
		});
		const odd = JSON.stringify(
			bodyOf('PaymentRequestCreated', { storeId: '../x' }),
		);
		expect(matchBtcpayTenantWebhook({ headers: {}, body: odd })).toBeNull();
	});

	it('routes a Hub retry that carries no signature header', async () => {
		const body = JSON.stringify(bodyOf('InvoiceExpired'));
		await expect(
			processWebhook(
				createCorsair({ plugins: [btcpay()] }),
				{ 'content-type': 'application/json' },
				body,
				undefined,
				{ plugin: 'btcpay', hubVerified: true },
			),
		).resolves.toMatchObject({
			plugin: 'btcpay',
			action: 'invoices.expired',
			response: { success: true },
		});
	});

	it('runs a before hook only for a verified delivery', async () => {
		const before = jest.fn((ctx: unknown, args: unknown) => ({
			ctx,
			args,
			continue: true,
		}));
		const plugin = btcpay({
			webhookSecret: SECRET,
			webhookHooks: { invoices: { settled: { before } } } as never,
		});
		const body = JSON.stringify(bodyOf('InvoiceSettled'));
		await processWebhook(
			createCorsair({ plugins: [plugin] }),
			signed(body, 'forged'),
			body,
		);
		expect(before).not.toHaveBeenCalled();
		await processWebhook(
			createCorsair({ plugins: [plugin] }),
			signed(body),
			body,
		);
		expect(before).toHaveBeenCalledTimes(1);
	});
});
