// Clio webhooks (the reference's Webhooks section): a handshake with `X-Hook-Secret`, then deliveries
// signed with `X-Hook-Signature`, the HMAC-SHA256 of the raw body keyed by the webhook's shared secret.
// The delivery body is the reference's own example for a created Activity.
import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { clio } from './index';
import { matchClioWebhook, verifyClioSignature } from './webhooks';

const SECRET = 'b1f0c3e9a2d84d57';
const BODY = JSON.stringify({
	data: { id: 152, etag: '"9a103be2201ae758992733a91f02903f"' },
	meta: { event: 'created', webhook_id: 1234 },
});

function signed(secret = SECRET, encoding: 'hex' | 'base64' = 'hex') {
	return {
		'content-type': 'application/json',
		'x-hook-signature': createHmac('sha256', secret)
			.update(BODY)
			.digest(encoding),
	};
}

describe('Clio webhooks', () => {
	it('accepts a delivery signed with the stored shared secret (hex)', async () => {
		const result = await processWebhook(
			createCorsair({ plugins: [clio({ webhookSecret: SECRET })] }),
			signed(),
			BODY,
		);
		expect(result).toMatchObject({
			plugin: 'clio',
			action: 'events.received',
			response: { success: true },
		});
	});

	it('takes a base64 signature too, and any of several secrets (one per line)', () => {
		const request = { headers: signed(SECRET, 'base64'), rawBody: BODY };
		expect(verifyClioSignature(request, `another-hook-secret\n${SECRET}`)).toBe(
			true,
		);
		expect(verifyClioSignature(request, 'another-hook-secret')).toBe(false);
	});

	it('refuses a wrong signature (401)', async () => {
		const result = await processWebhook(
			createCorsair({ plugins: [clio({ webhookSecret: SECRET })] }),
			signed('not-the-secret'),
			BODY,
		);
		expect(result).toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	});

	it('confirms a handshake whose secret the account keeps, echoing it back', async () => {
		const result = await processWebhook(
			createCorsair({ plugins: [clio({ webhookSecret: `older\n${SECRET}` })] }),
			{ 'content-type': 'application/json', 'x-hook-secret': SECRET },
			'{"data":{"webhook_id":1234}}',
		);
		expect(result).toMatchObject({
			plugin: 'clio',
			action: 'handshake.confirm',
			responseHeaders: { 'X-Hook-Secret': SECRET },
		});
	});

	it('answers 503 to a handshake with a secret the account does not keep, and stores nothing', async () => {
		const result = await processWebhook(
			createCorsair({ plugins: [clio({ webhookSecret: SECRET })] }),
			{
				'content-type': 'application/json',
				'x-hook-secret': 'attacker-chosen-secret',
			},
			'{}',
		);
		expect(result).toMatchObject({
			response: { success: false, statusCode: 503 },
		});
		expect(JSON.stringify(result)).not.toContain('attacker-chosen-secret');
	});

	it('matches a delivery by its body and a handshake by its header', () => {
		expect(
			matchClioWebhook({
				headers: { 'content-type': 'application/json' },
				body: BODY,
			}),
		).toBe(true);
		expect(
			matchClioWebhook({ headers: { 'x-hook-secret': SECRET }, body: '{}' }),
		).toBe(true);
		expect(matchClioWebhook({ headers: {}, body: '{"data":{}}' })).toBe(false);
	});
});
