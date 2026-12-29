import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { smartsheet } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so the retry has to
// route on the body alone. (Smartsheet's own header names match none of these,
// so the test also replays with no Smartsheet header at all.)
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'smartsheet-hmac-sha256': 'a'.repeat(64),
	'smartsheet-hook-challenge': 'd78dd1d3-01b0-4d4b-8d43-2a8b1c6f1e8d',
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

it.each([
	[
		'sheet.events',
		{
			nonce: '4b2ed20d-6f00-4b0c-8fac-082182aa9aac',
			timestamp: '2026-04-09T10:00:00.000+00:00',
			webhookId: 8444254503626628,
			scope: 'sheet',
			scopeObjectId: 4583173393803140,
			events: [
				{
					objectType: 'row',
					eventType: 'created',
					id: 7670198317672324,
					userId: 48569348493401200,
					timestamp: '2026-04-09T09:59:30.000+00:00',
				},
			],
		},
	],
	[
		'plan.events',
		{
			nonce: '9a1b2c3d-6f00-4b0c-8fac-082182aa9aac',
			timestamp: '2026-04-09T10:00:00.000+00:00',
			webhookId: 8444254503626628,
			scope: 'plan',
			scopeObjectId: 3285357287499652,
			events: [
				{
					objectType: 'user.seatType',
					eventType: 'updated',
					planId: 3285357287499652,
					userId: 8846083322341252,
					seatType: 'MEMBER',
					timestamp: '2026-04-09T09:59:30.000+00:00',
				},
			],
		},
	],
	[
		'webhook.statusChanged',
		{
			nonce: '5ef1a4a5-8c8f-4b34-9e2d-1f7c0a1d2c3b',
			timestamp: '2026-04-09T10:05:00.000+00:00',
			webhookId: 8444254503626628,
			scope: 'sheet',
			scopeObjectId: 4583173393803140,
			newWebhookStatus: 'ENABLED',
		},
	],
	[
		'webhook.verification',
		{
			challenge: 'd78dd1d3-01b0-4d4b-8d43-2a8b1c6f1e8d',
			webhookId: 8444254503626628,
		},
	],
])(
	'routes a Hub retry of %s that carries no signature headers',
	async (action, body) => {
		for (const headers of [
			retryHeaders,
			{ 'content-type': 'application/json' },
		]) {
			const result = await processWebhook(
				createCorsair({ plugins: [smartsheet()] }),
				headers,
				JSON.stringify(body),
				undefined,
				{ plugin: 'smartsheet', hubVerified: true },
			);
			expect(result).toMatchObject({
				plugin: 'smartsheet',
				action,
				response: { success: true },
			});
		}
	},
);
