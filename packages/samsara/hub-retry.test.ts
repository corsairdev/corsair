import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { samsara } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER): the signature goes,
// X-Samsara-Org-Id and X-Samsara-Timestamp stay.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'x-samsara-signature': 'v1=' + 'a'.repeat(64),
	'x-samsara-timestamp': '1587597109',
	'x-samsara-org-id': '53729',
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

it('drops the signature header like Hub does and keeps the org id', () => {
	expect(retryHeaders).toEqual({
		'content-type': 'application/json',
		'x-samsara-timestamp': '1587597109',
		'x-samsara-org-id': '53729',
	});
});

it.each([['Alert'], ['Ping'], ['DriverCreated']])(
	'routes a Hub retry of a %s delivery that carries no signature',
	async (eventType) => {
		const body = JSON.stringify({
			eventId: 'bf72239c-bebd-4c22-b64c-6fc692ef7c46',
			eventMs: 1587597109477,
			eventType,
			event: { text: 'Ping' },
		});
		const result = await processWebhook(
			createCorsair({ plugins: [samsara()] }),
			retryHeaders,
			body,
			undefined,
			{ plugin: 'samsara', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'samsara',
			action: 'events.received',
			response: { success: true },
		});
	},
);
