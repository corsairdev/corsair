import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { smartsheet } from './index';
import {
	matchSmartsheetTenantWebhook,
	matchSmartsheetWebhook,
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
