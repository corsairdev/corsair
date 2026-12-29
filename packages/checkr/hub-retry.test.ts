import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { checkr } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER): X-Checkr-Signature goes.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;
const retryHeaders = Object.fromEntries(
	Object.entries({
		'content-type': 'application/json',
		'x-checkr-signature': 'a'.repeat(64),
	}).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

it.each([
	['candidate.created'],
	['report.completed'],
	['invitation.completed'],
])(
	'routes a Hub retry of a %s event that carries no signature',
	async (type) => {
		const body = JSON.stringify({
			id: '1002d6bc',
			object: 'event',
			type,
			data: { object: { id: 'x1', object: 'report' } },
		});
		const result = await processWebhook(
			createCorsair({ plugins: [checkr()] }),
			retryHeaders,
			body,
			undefined,
			{
				plugin: 'checkr',
				hubVerified: true,
			},
		);
		expect(result).toMatchObject({
			plugin: 'checkr',
			action: 'events.received',
			response: { success: true },
		});
	},
);
