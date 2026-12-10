import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { billcom } from './index';
import {
	billcomSignatureValid,
	matchBillcomTenant,
	matchBillcomWebhook,
} from './webhooks';
import {
	billcomKeysFor,
	parseBillcomSigningKeys,
	withBillcomSigningKey,
	withoutBillcomSigningKey,
} from './webhooks/keys';

// BILL's "Test with BILL webhook security" page: each subscription has a one-time
// securityKey; x-bill-sha-signature is the base64 HMAC-SHA256 of the minified JSON body,
// keyed with it. Payloads below are the "Bill webhook notification payloads" and "Bank
// account webhook notification payloads" samples, trimmed.
const SUB_A = 'f6d06930-e3e2-4509-be37-4dbda29efc6a';
const SUB_B = '9c2e4a1b-7d3f-4e8a-b5c6-0d1e2f3a4b5c';
const KEY_A = 'sk-a-2f8c4e6a1b3d5f7091ce';
const KEY_B = 'sk-b-7d1e3a5c9b2f4e6081ad';
const ORG_ID = '00802DEVKGROHKDIY4zy';

const BILL_CREATED = JSON.stringify({
	metadata: {
		eventId: '625947c4-8e6b-48f0-ae72-ea9c9375ec27',
		subscriptionId: SUB_A,
		organizationId: ORG_ID,
		eventType: 'bill.created',
		version: '1',
	},
	bill: {
		id: '00n01JNHWMHHHZIJ0e27',
		vendorId: '00901ZTKAMYJXLRP3gd4',
		invoice: { invoiceNumber: 'INV-20871', invoiceDate: '2026-11-28' },
		amount: 1250.5,
		archived: false,
	},
});

const BANK_ACCOUNT_CREATED = JSON.stringify({
	metadata: {
		eventId: '7a1c3e5f-9b0d-4f2a-8c4e-6a8b0c2d4e6f',
		subscriptionId: SUB_B,
		organizationId: ORG_ID,
		eventType: 'bank-account.created',
		version: '1',
	},
	'bank-account': {
		id: 'bac01123ABC456DEF789',
		nameOnAccount: 'Harbor Coffee Roasters',
		accountNumber: '*****2333',
		routingNumber: '074000010',
		archived: false,
	},
});

function sign(body: string, key: string): string {
	return createHmac('sha256', key).update(body).digest('base64');
}

function signed(body: string, key: string): Record<string, string> {
	return {
		'content-type': 'application/json',
		'x-bill-sha-signature': sign(body, key),
	};
}

/** What a Hub retry keeps: it drops headers that look like credentials or signatures. */
function hubRetryHeaders(body: string, key: string): Record<string, string> {
	return Object.fromEntries(
		Object.entries(signed(body, key)).filter(
			([name]) =>
				!/authorization|cookie|signature|secret|token|key/i.test(name),
		),
	);
}

const STORED = withBillcomSigningKey(
	withBillcomSigningKey('', SUB_A, KEY_A),
	SUB_B,
	KEY_B,
);

function corsair(secret = STORED) {
	return createCorsair({ plugins: [billcom({ webhookSecret: secret })] });
}

describe('billcomSignatureValid', () => {
	it('accepts the base64 HMAC-SHA256 of the body', () => {
		expect(
			billcomSignatureValid(BILL_CREATED, sign(BILL_CREATED, KEY_A), [KEY_A]),
		).toBe(true);
	});

	it('accepts a body a proxy re-formatted, by its minified form', () => {
		const pretty = JSON.stringify(JSON.parse(BILL_CREATED), null, 2);
		expect(
			billcomSignatureValid(pretty, sign(BILL_CREATED, KEY_A), [KEY_A]),
		).toBe(true);
	});

	it('rejects another key, a changed body and a missing header', () => {
		const signature = sign(BILL_CREATED, KEY_A);
		expect(billcomSignatureValid(BILL_CREATED, signature, [KEY_B])).toBe(false);
		expect(
			billcomSignatureValid(
				BILL_CREATED.replace('1250.5', '9250.5'),
				signature,
				[KEY_A],
			),
		).toBe(false);
		expect(billcomSignatureValid(BILL_CREATED, undefined, [KEY_A])).toBe(false);
		expect(billcomSignatureValid(BILL_CREATED, 'not-base64', [KEY_A])).toBe(
			false,
		);
	});
});

describe('matching', () => {
	it('matches on the body, which Hub keeps, and routes by organization', () => {
		const request = { headers: {}, body: BILL_CREATED };
		expect(matchBillcomWebhook(request)).toBe(true);
		expect(matchBillcomTenant(request)).toEqual({
			linkType: 'organization_id',
			externalId: ORG_ID,
		});
		expect(matchBillcomWebhook({ headers: {}, body: '{"type":"ping"}' })).toBe(
			false,
		);
	});

	it('routes Spend & Expense events by their company', () => {
		const body = JSON.stringify({
			metadata: {
				eventId: '625947c4-8e6b-48f0-ae72-ea9c9375ec27',
				subscriptionId: SUB_A,
				spendCompanyUuid: '9ddf9db2-210c-45cc-a5b8-c25f3f741721',
				eventType: 'spend.transaction.updated',
				version: '1',
			},
			transaction: { uuid: '3b8f2c1e-7d4a-4c9e-9f3b-5a8e1d2c4b70' },
		});
		expect(matchBillcomTenant({ headers: {}, body })).toEqual({
			linkType: 'spend_company_id',
			externalId: '9ddf9db2-210c-45cc-a5b8-c25f3f741721',
		});
	});
});

describe('notifications through processWebhook', () => {
	it('verifies each subscription with its own key', async () => {
		const bill = await processWebhook(
			corsair(),
			signed(BILL_CREATED, KEY_A),
			BILL_CREATED,
		);
		expect(bill).toMatchObject({
			plugin: 'billcom',
			action: 'bill.created',
			response: { success: true },
		});
		const bank = await processWebhook(
			corsair(),
			signed(BANK_ACCOUNT_CREATED, KEY_B),
			BANK_ACCOUNT_CREATED,
		);
		expect(bank).toMatchObject({
			action: 'bankAccount.created',
			response: { success: true },
		});
	});

	it('hands the handler the event with bank numbers masked', async () => {
		const { webhooks } = corsair().billcom;
		await expect(
			webhooks.bankAccount.created.handler({
				headers: signed(BANK_ACCOUNT_CREATED, KEY_B),
				rawBody: BANK_ACCOUNT_CREATED,
				payload: {},
			}),
		).resolves.toMatchObject({
			success: true,
			data: {
				metadata: { eventType: 'bank-account.created' },
				'bank-account': {
					accountNumber: '****2333',
					routingNumber: '****0010',
					nameOnAccount: 'Harbor Coffee Roasters',
				},
			},
		});
	});

	it("refuses a notification signed with another subscription's key", async () => {
		const result = await processWebhook(
			corsair(),
			signed(BILL_CREATED, KEY_B),
			BILL_CREATED,
		);
		expect(result.response).toMatchObject({ success: false, statusCode: 401 });
	});

	it('routes a Hub retry that carries no signature header, with the plugin named', async () => {
		const result = await processWebhook(
			corsair(),
			hubRetryHeaders(BILL_CREATED, KEY_A),
			BILL_CREATED,
			undefined,
			{ plugin: 'billcom', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'billcom',
			action: 'bill.created',
			response: { success: true },
		});
	});

	it('refuses the same unsigned request when Hub did not verify it', async () => {
		const result = await processWebhook(
			corsair(),
			hubRetryHeaders(BILL_CREATED, KEY_A),
			BILL_CREATED,
			undefined,
			{ plugin: 'billcom' },
		);
		expect(result.response).toMatchObject({ success: false, statusCode: 401 });
	});

	it("accepts sendTest's test notification, whose ids are made up, with any stored key", async () => {
		const body = JSON.stringify({
			metadata: {
				eventId: '963507c4-8e6b-48f0-ae72-ea9c9371ab36',
				subscriptionId: 'y2c96930-e3e2-4509-be37-4dbda29ews9q',
				organizationId: ORG_ID,
				eventType: 'test',
				version: '1',
			},
			payload: { createdDate: '2026-12-15T23:15:27.127+00:00' },
		});
		const result = await processWebhook(corsair(), signed(body, KEY_B), body);
		expect(result).toMatchObject({
			action: 'subscription.test',
			response: { success: true },
		});
	});
});

describe('answers BILL can act on (Y96)', () => {
	const STORED_ONE = withBillcomSigningKey('', SUB_A, KEY_A);

	// BILL retries any answer but a 200, then disables the subscription.
	it('answers 5xx when no key is stored, so BILL retries', async () => {
		// Nothing stored: core refuses before the handler runs.
		const none = await processWebhook(
			corsair(''),
			signed(BILL_CREATED, KEY_A),
			BILL_CREATED,
		);
		expect(none.response).toMatchObject({ success: false, statusCode: 500 });
		// A key set left empty once its last subscription was deleted.
		const emptied = withoutBillcomSigningKey(STORED_ONE, SUB_A);
		expect(billcomKeysFor(parseBillcomSigningKeys(emptied), SUB_A)).toEqual([]);
		const result = await processWebhook(
			corsair(emptied),
			signed(BILL_CREATED, KEY_A),
			BILL_CREATED,
		);
		expect(result.response).toMatchObject({ success: false, statusCode: 503 });
	});

	it('answers 401 when a key is stored and the signature does not match it', async () => {
		const result = await processWebhook(
			corsair(),
			signed(BILL_CREATED, 'not-the-key'),
			BILL_CREATED,
		);
		expect(result.response).toMatchObject({ success: false, statusCode: 401 });
	});
});

describe('stored keys are used whole (Y90)', () => {
	// A key set by hand that holds a space or a comma is one key, never split.
	const HAND_SET = 'sk-hand set, 4e6a1b3d';

	it('verifies with a hand-set key that holds a space and a comma', async () => {
		const result = await processWebhook(
			corsair(HAND_SET),
			signed(BILL_CREATED, HAND_SET),
			BILL_CREATED,
		);
		expect(result).toMatchObject({
			action: 'bill.created',
			response: { success: true },
		});
	});

	it('refuses a signature made with one piece of that key', async () => {
		for (const piece of ['sk-hand', 'set,', '4e6a1b3d']) {
			const result = await processWebhook(
				corsair(HAND_SET),
				signed(BILL_CREATED, piece),
				BILL_CREATED,
			);
			expect(result.response).toMatchObject({
				success: false,
				statusCode: 401,
			});
		}
	});

	it('keeps a stored securityKey with a space whole', () => {
		const stored = withBillcomSigningKey(HAND_SET, SUB_A, 'sk a b');
		expect(parseBillcomSigningKeys(stored)).toEqual({
			bySubscription: new Map([[SUB_A, 'sk a b']]),
			any: [HAND_SET],
		});
	});
});
