import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { polar } from '../index';
import examples from './examples.json';
import { POLAR_WEBHOOK_EVENTS } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so the retry has to
// route without them.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'webhook-id': 'msg_2nV8Jq4wLt7Xc1Rb9Hd3Kf6Ye0',
	'webhook-timestamp': '1796660000',
	'webhook-signature': `v1,${'A'.repeat(43)}=`,
	'webhook-api-version': '2026-10',
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);
const bodies = examples as Record<string, object>;

it('drops the signature header from what Hub replays', () => {
	expect(retryHeaders).not.toHaveProperty('webhook-signature');
});

it.each(Object.entries(POLAR_WEBHOOK_EVENTS))(
	'routes a Hub retry of %s that carries no signature headers',
	async (path, type) => {
		const result = await processWebhook(
			createCorsair({ plugins: [polar()] }),
			retryHeaders,
			JSON.stringify(bodies[type]),
			undefined,
			{ plugin: 'polar', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'polar',
			action: path,
			response: { success: true },
		});
	},
);
