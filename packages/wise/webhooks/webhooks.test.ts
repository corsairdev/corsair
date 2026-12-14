import { generateKeyPairSync, sign } from 'node:crypto';
import type { WiseContext } from '../index';
import {
	matchWiseTenantWebhook,
	verifyWiseSignature,
	wiseWebhooks,
} from './index';

const payload = {
	subscription_id: '6f1c0a74-f020-40eb-9bbb-01e7c965b18a',
	event_type: 'transfers#state-change' as const,
	schema_version: '4.0.0',
	data: {
		resource: { id: 111, profile_id: 22016766, type: 'transfer' },
		current_state: 'outgoing_payment_sent',
	},
};

it('verifies the original bytes of a Wise-format event with RSA SHA-256', async () => {
	const raw = JSON.stringify(payload, null, 2);
	const { publicKey, privateKey } = generateKeyPairSync('rsa', {
		modulusLength: 2048,
	});
	const signed = sign('RSA-SHA256', Buffer.from(raw), privateKey);
	expect(
		verifyWiseSignature(
			raw,
			signed,
			publicKey.export({ type: 'spki', format: 'pem' }).toString(),
		),
	).toBe(true);
	expect(
		verifyWiseSignature(
			raw + ' ',
			signed,
			publicKey.export({ type: 'spki', format: 'pem' }).toString(),
		),
	).toBe(false);
	const headers = { 'X-Signature-SHA256': signed.toString('base64') };
	expect(matchWiseTenantWebhook({ body: raw, headers })).toEqual({
		linkType: 'subscription_id',
		externalId: payload.subscription_id,
	});
	const ctx = { options: {} } as WiseContext;
	await expect(
		wiseWebhooks.events.receive.handler(ctx, {
			headers,
			payload,
			rawBody: raw,
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
	await expect(
		wiseWebhooks.events.receive.handler(ctx, {
			headers,
			payload,
			rawBody: raw,
			hubVerified: true,
		}),
	).resolves.toEqual({ success: true, data: payload });
});
