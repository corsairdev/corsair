import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { deel } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so the retry has to
// route on the body alone.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'x-deel-signature': 'a'.repeat(64),
	'x-deel-hmac-label': 'default',
	'x-deel-webhook-version': 'v2',
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

it('drops the signature header like Hub does', () => {
	expect(retryHeaders).toEqual({
		'content-type': 'application/json',
		'x-deel-hmac-label': 'default',
		'x-deel-webhook-version': 'v2',
	});
});

it.each([
	'contract.created',
	'contract.status.updated',
	'eor.payslips.available',
	'timesheet.created',
])(
	'routes a Hub retry of %s that carries no signature header',
	async (eventType) => {
		const body = JSON.stringify({
			data: {
				meta: {
					event_type: eventType,
					organization_id: '2b9e6c1a-4d3f-4a8b-9c7e-1f0a2b3c4d5e',
				},
				resource: [{ id: '3kx9m2p' }],
			},
			timestamp: '2025-02-05T15:39:38.070Z',
		});
		const result = await processWebhook(
			createCorsair({ plugins: [deel()] }),
			retryHeaders,
			body,
			undefined,
			{ plugin: 'deel', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'deel',
			action: 'events.event',
			response: { success: true },
		});
	},
);
