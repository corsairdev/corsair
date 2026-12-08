import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import type { SmartsheetContext } from './index';
import { smartsheet } from './index';
import {
	clearSmartsheetWebhookSecrets,
	matchSmartsheetTenantWebhook,
	matchSmartsheetWebhook,
	smartsheetWebhooksNested,
	verifySmartsheetSignature,
} from './webhooks';

// Smartsheet signs each callback with the hex HMAC-SHA256 of the raw body,
// keyed with the webhook's sharedSecret (guides/webhooks/webhook-callbacks).
// Smartsheet publishes no test vector, so the sample is signed here with the
// sharedSecret from the Webhook object example.
const SECRET = '216ejjzdnq17mq1q8xs7d4hu8b';

const sheetCallback = JSON.stringify({
	nonce: '4b2ed20d-6f00-4b0c-8fac-082182aa9aac',
	timestamp: '2026-04-09T10:00:00.000+00:00',
	webhookId: 8444254503626628,
	scope: 'sheet',
	scopeObjectId: 4583173393803140,
	events: [
		{
			objectType: 'sheet',
			eventType: 'updated',
			id: 4583173393803140,
			userId: 48569348493401200,
			timestamp: '2026-04-09T09:59:30.000+00:00',
		},
		{
			objectType: 'row',
			eventType: 'created',
			id: 7670198317672324,
			userId: 48569348493401200,
			timestamp: '2026-04-09T09:59:30.000+00:00',
		},
		{
			objectType: 'cell',
			eventType: 'updated',
			rowId: 7670198317672324,
			columnId: 7960873114331012,
			userId: 48569348493401200,
			timestamp: '2026-04-09T09:59:30.000+00:00',
		},
	],
});

const statusCallback = JSON.stringify({
	nonce: '5ef1a4a5-8c8f-4b34-9e2d-1f7c0a1d2c3b',
	timestamp: '2026-04-09T10:05:00.000+00:00',
	webhookId: 8444254503626628,
	scope: 'sheet',
	scopeObjectId: 4583173393803140,
	newWebhookStatus: 'DISABLED_SCOPE_INACCESSIBLE',
});

const verification = JSON.stringify({
	challenge: 'd78dd1d3-01b0-4d4b-8d43-2a8b1c6f1e8d',
	webhookId: 8444254503626628,
});

function sign(body: string, secret = SECRET) {
	return createHmac('sha256', secret).update(body).digest('hex');
}

function deliver(
	body: string,
	headers: Record<string, string>,
	options: { hubVerified?: boolean; webhookSecret?: string } = {},
) {
	return processWebhook(
		createCorsair({
			plugins: [
				smartsheet({
					webhookSecret: options.webhookSecret ?? SECRET,
				}),
			],
		}),
		{ 'content-type': 'application/json', ...headers },
		body,
		undefined,
		{
			plugin: 'smartsheet',
			...(options.hubVerified ? { hubVerified: true } : {}),
		},
	);
}

describe('signature', () => {
	it('accepts the hex HMAC-SHA256 of the raw body', () => {
		expect(
			verifySmartsheetSignature(
				{
					headers: { 'Smartsheet-Hmac-SHA256': sign(sheetCallback) },
					rawBody: sheetCallback,
				},
				SECRET,
			),
		).toBe(true);
	});

	it('refuses a changed body, another secret or no header', () => {
		expect(
			verifySmartsheetSignature(
				{
					headers: { 'smartsheet-hmac-sha256': sign(sheetCallback) },
					rawBody: sheetCallback.replace('created', 'deleted'),
				},
				SECRET,
			),
		).toBe(false);
		expect(
			verifySmartsheetSignature(
				{
					headers: { 'smartsheet-hmac-sha256': sign(sheetCallback, 'other') },
					rawBody: sheetCallback,
				},
				SECRET,
			),
		).toBe(false);
		expect(
			verifySmartsheetSignature(
				{ headers: {}, rawBody: sheetCallback },
				SECRET,
			),
		).toBe(false);
	});
});

describe('deliveries', () => {
	it('returns the full sheet callback when signed', async () => {
		const result = await deliver(sheetCallback, {
			'smartsheet-hmac-sha256': sign(sheetCallback),
		});
		expect(result).toMatchObject({
			plugin: 'smartsheet',
			action: 'sheet.events',
		});
		expect(result.response).toMatchObject({ success: true });
		expect(JSON.stringify(result)).toContain('7960873114331012');
	});

	it('refuses an unsigned sheet callback with 401', async () => {
		const result = await deliver(sheetCallback, {
			'smartsheet-hmac-sha256': sign(sheetCallback, 'wrong-secret'),
		});
		expect(result.response).toEqual({
			success: false,
			error: 'Invalid Smartsheet-Hmac-SHA256 signature',
			statusCode: 401,
		});
	});

	it('routes a status change callback', async () => {
		const result = await deliver(statusCallback, {
			'smartsheet-hmac-sha256': sign(statusCallback),
		});
		expect(result).toMatchObject({ action: 'webhook.statusChanged' });
		expect(result.response).toMatchObject({ success: true });
	});

	it('answers the verification challenge in the header and the body', async () => {
		const result = await deliver(verification, {
			'smartsheet-hook-challenge': 'd78dd1d3-01b0-4d4b-8d43-2a8b1c6f1e8d',
		});
		expect(result).toMatchObject({
			action: 'webhook.verification',
			response: {
				smartsheetHookResponse: 'd78dd1d3-01b0-4d4b-8d43-2a8b1c6f1e8d',
				success: true,
			},
		});
		expect(result.responseHeaders).toEqual({
			'Smartsheet-Hook-Response': 'd78dd1d3-01b0-4d4b-8d43-2a8b1c6f1e8d',
		});
	});

	it('skips its own signature check for a Hub-verified delivery, with no secret', async () => {
		const result = await processWebhook(
			createCorsair({ plugins: [smartsheet()] }),
			{ 'content-type': 'application/json' },
			sheetCallback,
			undefined,
			{ plugin: 'smartsheet', hubVerified: true },
		);
		expect(result).toMatchObject({
			action: 'sheet.events',
			response: { success: true },
		});
		const challenge = await processWebhook(
			createCorsair({ plugins: [smartsheet()] }),
			{ 'content-type': 'application/json' },
			verification,
			undefined,
			{ plugin: 'smartsheet', hubVerified: true },
		);
		expect(challenge).toMatchObject({ action: 'webhook.verification' });
	});
});

describe('matching', () => {
	it('recognises Smartsheet requests by header or body', () => {
		expect(
			matchSmartsheetWebhook({
				headers: { 'smartsheet-hook-challenge': 'x' },
				body: '{}',
			}),
		).toBe(true);
		expect(matchSmartsheetWebhook({ headers: {}, body: sheetCallback })).toBe(
			true,
		);
		expect(
			matchSmartsheetWebhook({ headers: {}, body: '{"event":"push"}' }),
		).toBe(false);
	});

	it('routes each delivery to the tenant that owns the webhook id', () => {
		expect(
			matchSmartsheetTenantWebhook({ headers: {}, body: sheetCallback }),
		).toEqual({ linkType: 'webhook_id', externalId: '8444254503626628' });
		// A 64-bit id above 2^53 keeps every digit.
		expect(
			matchSmartsheetTenantWebhook({
				headers: {},
				body: '{"challenge":"c","webhookId":9223372036854775807}',
			}),
		).toEqual({ linkType: 'webhook_id', externalId: '9223372036854775807' });
	});
});

describe('several webhooks per tenant', () => {
	// Two sheets, two webhooks, two secrets. The secrets come from
	// GET /webhooks/{webhookId} (the Webhook object carries `sharedSecret`).
	const secrets: Record<string, string> = {
		'8444254503626628': '216ejjzdnq17mq1q8xs7d4hu8b',
		'1234567890123456': 'a7c1d2b49f3e8d6c5b4a3f2e1d',
	};
	let calls: Array<{ url: string; auth: string | null }> = [];

	beforeEach(() => {
		clearSmartsheetWebhookSecrets();
		calls = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
			const url = String(input);
			calls.push({
				url,
				auth: new Headers(init?.headers).get('authorization'),
			});
			const id = /\/webhooks\/(\d+)$/.exec(url)?.[1] ?? '';
			const secret = secrets[id];
			return secret
				? new Response(
						JSON.stringify({
							id: Number(id),
							name: 'Webhook #1',
							scope: 'sheet',
							scopeObjectId: 4583173393803140,
							events: ['*.*'],
							callbackUrl: 'https://hooks.acme-corp.com/smartsheet',
							sharedSecret: secret,
							enabled: true,
							status: 'ENABLED',
							version: 1,
						}),
						{ status: 200, headers: { 'content-type': 'application/json' } },
					)
				: new Response(
						JSON.stringify({ errorCode: 1006, message: 'Not Found' }),
						{ status: 404, headers: { 'content-type': 'application/json' } },
					);
		});
	});

	afterEach(() => {
		jest.restoreAllMocks();
	});

	function callbackFor(webhookId: string) {
		return sheetCallback.replace(
			'"webhookId":8444254503626628',
			`"webhookId":${webhookId}`,
		);
	}

	function deliverWithToken(body: string, secret: string) {
		return processWebhook(
			createCorsair({ plugins: [smartsheet({ key: 'ss-token-123' })] }),
			{
				'content-type': 'application/json',
				'smartsheet-hmac-sha256': sign(body, secret),
			},
			body,
			undefined,
			{ plugin: 'smartsheet' },
		);
	}

	it('verifies each webhook with its own secret, read once with the account token', async () => {
		const first = callbackFor('8444254503626628');
		const second = callbackFor('1234567890123456');
		expect(
			(await deliverWithToken(first, '216ejjzdnq17mq1q8xs7d4hu8b')).response,
		).toMatchObject({ success: true });
		expect(
			(await deliverWithToken(second, 'a7c1d2b49f3e8d6c5b4a3f2e1d')).response,
		).toMatchObject({ success: true });
		// A second delivery reuses the secret already read.
		expect(
			(await deliverWithToken(first, '216ejjzdnq17mq1q8xs7d4hu8b')).response,
		).toMatchObject({ success: true });
		expect(calls).toEqual([
			{
				url: 'https://api.smartsheet.com/2.0/webhooks/8444254503626628',
				auth: 'Bearer ss-token-123',
			},
			{
				url: 'https://api.smartsheet.com/2.0/webhooks/1234567890123456',
				auth: 'Bearer ss-token-123',
			},
		]);
	});

	it("refuses a callback signed with another webhook's secret", async () => {
		const second = callbackFor('1234567890123456');
		const result = await deliverWithToken(second, '216ejjzdnq17mq1q8xs7d4hu8b');
		expect(result.response).toEqual({
			success: false,
			error: 'Invalid Smartsheet-Hmac-SHA256 signature',
			statusCode: 401,
		});
	});

	it('refuses a webhook the account cannot read, and does not ask again at once', async () => {
		const unknown = callbackFor('9999999999999999');
		for (let i = 0; i < 2; i++) {
			const result = await deliverWithToken(unknown, 'anything');
			expect(result.response).toMatchObject({
				success: false,
				statusCode: 401,
			});
		}
		expect(calls).toHaveLength(1);
	});

	it('looks up at most 10 unknown webhook ids a minute per tenant', async () => {
		// Forged callbacks naming random webhook ids, each a different id.
		for (let i = 0; i < 12; i++) {
			const forged = callbackFor(String(5000000000000000 + i));
			const result = await deliverWithToken(forged, 'anything');
			expect(result.response).toMatchObject({
				success: false,
				statusCode: 401,
			});
		}
		expect(calls).toHaveLength(10);
		// A cached secret still verifies after the cap is reached.
		clearSmartsheetWebhookSecrets();
		calls = [];
		const first = callbackFor('8444254503626628');
		await deliverWithToken(first, '216ejjzdnq17mq1q8xs7d4hu8b');
		for (let i = 0; i < 10; i++) {
			await deliverWithToken(callbackFor(String(6000000000000000 + i)), 'x');
		}
		expect(
			(await deliverWithToken(first, '216ejjzdnq17mq1q8xs7d4hu8b')).response,
		).toMatchObject({ success: true });
		expect(calls).toHaveLength(10);
	});

	it("reads a tenant's webhook with that tenant's stored token, not the default key", async () => {
		const body = callbackFor('1234567890123456');
		const ctx = {
			key: '',
			tenantId: 'acme',
			options: { key: 'default-tenant-token' },
			keys: {
				get_api_key: () => Promise.resolve('acme-token'),
				get_region: () => Promise.resolve('eu'),
				get_webhook_signature: () => Promise.resolve(null),
			},
		} as unknown as SmartsheetContext;
		const result = await smartsheetWebhooksNested.sheet.events.handler(ctx, {
			payload: JSON.parse(body),
			rawBody: body,
			headers: {
				'smartsheet-hmac-sha256': sign(body, 'a7c1d2b49f3e8d6c5b4a3f2e1d'),
			},
		});
		expect(result).toMatchObject({ success: true });
		expect(calls).toEqual([
			{
				url: 'https://api.smartsheet.eu/2.0/webhooks/1234567890123456',
				auth: 'Bearer acme-token',
			},
		]);
	});
});
