import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { ebay } from '../index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so the retry has to
// route without them.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'x-ebay-signature': Buffer.from(
		JSON.stringify({
			kid: 'fixture',
			alg: 'ecdsa',
			digest: 'SHA1',
			signature: 'AAAA',
		}),
	).toString('base64'),
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

it('routes a Hub retry of a notification to receive, not to the challenge', async () => {
	const payload = {
		metadata: { topic: 'MARKETPLACE_ACCOUNT_DELETION' },
		notification: {
			notificationId: 'delivery123',
			data: { userId: 'test-ebay-user' },
		},
	};
	const result = await processWebhook(
		createCorsair({ plugins: [ebay()] }),
		retryHeaders,
		JSON.stringify(payload),
		{ ebay_destination_id: 'destination01' },
		{ plugin: 'ebay', hubVerified: true },
	);
	expect(result).toMatchObject({
		plugin: 'ebay',
		action: 'notifications.receive',
		response: { success: true },
	});
});

it('still routes the endpoint challenge to verifyEndpoint', async () => {
	const result = await processWebhook(
		createCorsair({ plugins: [ebay()] }),
		{},
		'',
		{
			challenge_code: 'sample-challenge',
			ebay_destination_id: 'destination01',
		},
		{ plugin: 'ebay', hubVerified: true },
	);
	expect(result).toMatchObject({
		plugin: 'ebay',
		action: 'notifications.verifyEndpoint',
	});
});
