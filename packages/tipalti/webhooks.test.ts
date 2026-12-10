import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { tipalti } from './index';
import {
	matchTipaltiWebhook,
	parseTipaltiSecrets,
	tipaltiSignatureValid,
} from './webhooks';

// Tipalti's "Setup > Validate webhooks" page: `Tipalti-Signature: t=<unix seconds>,v1=<hex>`,
// where v1 is the hex HMAC-SHA256 of `<t>-<payload>` keyed with the webhook secret; during a
// secret's 24-hour grace period a second v1 (the previous secret) is added; the timestamp must be
// 5 minutes or less old. Envelopes are the "Event payload" page's; eventData is the
// "paymentCompleted" and "payeeDetailsChanged" samples, trimmed.
const SECRET = 'whsec-tipalti-4c8e2a6f1b3d5079';
const PREVIOUS = 'whsec-tipalti-prev-9d1f3b5e7a2c';

const PAYMENT_COMPLETED = JSON.stringify({
	id: 'WH-9826213830902278428590000-e65e9222359d4a68859f6ff383dd8451',
	type: 'paymentCompleted',
	createdDate: '2024-01-28T08:20:58.546Z',
	isTest: false,
	version: '2.0',
	traceId: 'bf2bd97c958ad8e4012ef40617accc2c',
	eventData: {
		refCode: 'RefCode',
		payeeId: 'PayeeId',
		submissionDate: '2024-01-28T13:24:46.778Z',
		amountSubmitted: 10.5,
		amountSubmittedCurrency: 'USD',
		paymentMethodType: 'ACH',
		paymentMethodToken: 'PaymentMethodToken',
		intermediaryBankSwift: 'Swift',
		intermediaryBankAccountNumber: '000123456789',
		accountName: 'AccountName',
		accountNumber: '987654321',
		iban: 'GB33BUKB20201555555555',
		swift: 'BUKBGB22',
		routingNumber: '074000010',
		achAccountType: 'Checking',
		bankName: 'BankName',
		relatedBills: [
			{
				refCode: 'RefCode1',
				paidAmount: 10.0,
				apAccountName: 'ApAccountName1',
				apAccountNumber: 'ApAccountNumber1',
			},
		],
	},
});

const SYNC_PAYEE_INVOICES = JSON.stringify({
	id: 'WH-9826213830902278428590001-a1b2c3d4e5f60718293a4b5c6d7e8f90',
	type: 'syncPayeeInvoices',
	createdDate: '2024-01-28T08:21:03.112Z',
	isTest: false,
	version: '2.0',
	traceId: 'cf3ce08d069be9f5123fa51728bddd3d',
});

const now = () => Math.floor(Date.now() / 1000);

function signature(body: string, secret: string, t: number): string {
	return createHmac('sha256', secret).update(`${t}-${body}`).digest('hex');
}

function signed(
	body: string,
	secrets: string[] = [SECRET],
	t = now(),
): Record<string, string> {
	return {
		'content-type': 'application/json',
		'tipalti-signature': [
			`t=${t}`,
			...secrets.map((secret) => `v1=${signature(body, secret, t)}`),
		].join(','),
	};
}

/** What a Hub retry keeps: it drops headers that look like credentials or signatures. */
function hubRetryHeaders(body: string): Record<string, string> {
	return Object.fromEntries(
		Object.entries(signed(body)).filter(
			([name]) =>
				!/authorization|cookie|signature|secret|token|key/i.test(name),
		),
	);
}

function corsair(secret = SECRET) {
	return createCorsair({ plugins: [tipalti({ webhookSecret: secret })] });
}

describe('tipaltiSignatureValid', () => {
	const t = 1_706_430_058;
	const at = t * 1000;

	it('accepts the hex HMAC-SHA256 of "t-body", quoted or not', () => {
		const header = `t=${t},v1=${signature(PAYMENT_COMPLETED, SECRET, t)}`;
		expect(tipaltiSignatureValid(PAYMENT_COMPLETED, header, [SECRET], at)).toBe(
			true,
		);
		expect(
			tipaltiSignatureValid(PAYMENT_COMPLETED, `"${header}"`, [SECRET], at),
		).toBe(true);
	});

	it('accepts either signature during a secret rotation', () => {
		const header = `t=${t},v1=${signature(PAYMENT_COMPLETED, SECRET, t)},v1=${signature(PAYMENT_COMPLETED, PREVIOUS, t)}`;
		expect(tipaltiSignatureValid(PAYMENT_COMPLETED, header, [SECRET], at)).toBe(
			true,
		);
		expect(
			tipaltiSignatureValid(PAYMENT_COMPLETED, header, [PREVIOUS], at),
		).toBe(true);
	});

	it('refuses a timestamp more than 5 minutes away, a changed body, another secret, no header', () => {
		const header = `t=${t},v1=${signature(PAYMENT_COMPLETED, SECRET, t)}`;
		expect(
			tipaltiSignatureValid(PAYMENT_COMPLETED, header, [SECRET], at + 301_000),
		).toBe(false);
		expect(
			tipaltiSignatureValid(PAYMENT_COMPLETED, header, [SECRET], at - 301_000),
		).toBe(false);
		expect(
			tipaltiSignatureValid(`${PAYMENT_COMPLETED} `, header, [SECRET], at),
		).toBe(false);
		expect(
			tipaltiSignatureValid(PAYMENT_COMPLETED, header, [PREVIOUS], at),
		).toBe(false);
		expect(
			tipaltiSignatureValid(PAYMENT_COMPLETED, undefined, [SECRET], at),
		).toBe(false);
		// The timestamp is signed: moving it breaks the signature.
		const moved = header.replace(`t=${t}`, `t=${t + 1}`);
		expect(tipaltiSignatureValid(PAYMENT_COMPLETED, moved, [SECRET], at)).toBe(
			false,
		);
	});

	it('reads the stored secret whole (Y90)', () => {
		expect(parseTipaltiSecrets(` ${SECRET} `)).toEqual([SECRET]);
		expect(parseTipaltiSecrets('whsec a,b')).toEqual(['whsec a,b']);
		expect(parseTipaltiSecrets(null)).toEqual([]);
		expect(parseTipaltiSecrets('  ')).toEqual([]);
	});

	it('verifies with a secret that holds a space and a comma, never with a piece of it', () => {
		const whole = 'whsec a,b';
		const t = Math.floor(Date.now() / 1000);
		const v1 = createHmac('sha256', whole)
			.update(`${t}-${PAYMENT_COMPLETED}`)
			.digest('hex');
		const header = `t=${t},v1=${v1}`;
		const secrets = parseTipaltiSecrets(whole);
		expect(tipaltiSignatureValid(PAYMENT_COMPLETED, header, secrets)).toBe(
			true,
		);
		for (const piece of ['whsec', 'a', 'b']) {
			const forged = createHmac('sha256', piece)
				.update(`${t}-${PAYMENT_COMPLETED}`)
				.digest('hex');
			expect(
				tipaltiSignatureValid(
					PAYMENT_COMPLETED,
					`t=${t},v1=${forged}`,
					secrets,
				),
			).toBe(false);
		}
	});
});

describe('matching', () => {
	it('matches on the body, which Hub keeps', () => {
		expect(matchTipaltiWebhook({ headers: {}, body: PAYMENT_COMPLETED })).toBe(
			true,
		);
		expect(
			matchTipaltiWebhook({ headers: {}, body: SYNC_PAYEE_INVOICES }),
		).toBe(true);
		expect(
			matchTipaltiWebhook({
				headers: {},
				body: JSON.stringify({
					id: 'evt_1',
					type: 'paymentCompleted',
					createdDate: 'x',
				}),
			}),
		).toBe(false);
		expect(
			matchTipaltiWebhook({
				headers: {},
				body: PAYMENT_COMPLETED.replace('paymentCompleted', 'paymentRefunded'),
			}),
		).toBe(false);
	});
});

describe('events through processWebhook', () => {
	it('verifies an event and hands it over with bank numbers masked and the token dropped', async () => {
		const result = await processWebhook(
			corsair(),
			signed(PAYMENT_COMPLETED),
			PAYMENT_COMPLETED,
		);
		expect(result).toMatchObject({
			plugin: 'tipalti',
			action: 'payment.completed',
			response: { success: true },
		});
		const { webhooks } = corsair().tipalti;
		const handled = await webhooks.payment.completed.handler({
			headers: signed(PAYMENT_COMPLETED),
			rawBody: PAYMENT_COMPLETED,
			payload: {},
		});
		expect(handled).toMatchObject({
			success: true,
			data: {
				type: 'paymentCompleted',
				eventData: {
					accountNumber: '****4321',
					iban: '****5555',
					routingNumber: '****0010',
					intermediaryBankAccountNumber: '****6789',
					swift: 'BUKBGB22',
					relatedBills: [{ apAccountNumber: 'ApAccountNumber1' }],
				},
			},
		});
		expect(JSON.stringify(handled)).not.toContain('PaymentMethodToken');
	});

	it('takes syncPayeeInvoices, which has no event data', async () => {
		const result = await processWebhook(
			corsair(),
			signed(SYNC_PAYEE_INVOICES),
			SYNC_PAYEE_INVOICES,
		);
		expect(result).toMatchObject({
			action: 'bill.syncRequested',
			response: { success: true },
		});
	});

	it('accepts a rotation, where Tipalti signs with the new and the previous secret', async () => {
		// Only the new secret is stored; the header carries a v1 for each secret.
		const result = await processWebhook(
			corsair(SECRET),
			signed(PAYMENT_COMPLETED, [PREVIOUS, SECRET]),
			PAYMENT_COMPLETED,
		);
		expect(result.response).toMatchObject({ success: true });
	});

	it('refuses an event signed with another secret, or too old', async () => {
		const wrong = await processWebhook(
			corsair(),
			signed(PAYMENT_COMPLETED, [PREVIOUS]),
			PAYMENT_COMPLETED,
		);
		expect(wrong.response).toMatchObject({ success: false, statusCode: 401 });
		const old = await processWebhook(
			corsair(),
			signed(PAYMENT_COMPLETED, [SECRET], now() - 600),
			PAYMENT_COMPLETED,
		);
		expect(old.response).toMatchObject({ success: false, statusCode: 401 });
	});

	it('answers 500 before a secret is stored, so Tipalti retries (Y96)', async () => {
		// Nothing stored: core logs the refusal; keep the test output clean.
		const logged = jest.spyOn(console, 'error').mockImplementation(() => {});
		const result = await processWebhook(
			corsair(''),
			signed(PAYMENT_COMPLETED),
			PAYMENT_COMPLETED,
		);
		expect(result.response).toMatchObject({ success: false, statusCode: 500 });
		expect(logged).toHaveBeenCalled();
		logged.mockRestore();
	});

	it('routes a Hub retry that carries no signature header, with the plugin named', async () => {
		const result = await processWebhook(
			corsair(),
			hubRetryHeaders(PAYMENT_COMPLETED),
			PAYMENT_COMPLETED,
			undefined,
			{ plugin: 'tipalti', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'tipalti',
			action: 'payment.completed',
			response: { success: true },
		});
	});

	it('refuses the same unsigned request when Hub did not verify it', async () => {
		const result = await processWebhook(
			corsair(),
			hubRetryHeaders(PAYMENT_COMPLETED),
			PAYMENT_COMPLETED,
			undefined,
			{ plugin: 'tipalti' },
		);
		expect(result.response).toMatchObject({ success: false, statusCode: 401 });
	});
});
