import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { cleverreach } from '../index';
import type { CleverReachWebhookEvent } from './index';
import { CLEVERREACH_WEBHOOK_EVENTS } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so a retry has to
// route and succeed without `x-cr-calltoken`, and with no key resolved.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'x-cr-calltoken': 'c4ll7ok3n-acme-8f2d61',
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

const PAYLOADS: Record<string, Record<string, unknown>> = {
	receiver: { pool_id: '42', group_id: '1939' },
	form: { form_id: '23', group_id: '1939' },
	flow: { id: '9d1d0f4e-21aa-4f17-8d28-2f0c8d46be10', name: 'Example flow' },
	filter: { filter_id: '23', group_id: '1939' },
	group: { group_id: '1939' },
	automation: { collection_id: '123456789' },
};

it('keeps no call token header on a Hub retry', () => {
	expect(Object.keys(retryHeaders)).toEqual(['content-type']);
});

it.each(Object.keys(CLEVERREACH_WEBHOOK_EVENTS) as CleverReachWebhookEvent[])(
	'routes a Hub retry of %s that carries no call token',
	async (event) => {
		const result = await processWebhook(
			createCorsair({ plugins: [cleverreach()] }),
			retryHeaders,
			JSON.stringify({
				event,
				condition: '1939',
				payload: PAYLOADS[event.split('.')[0] as string],
			}),
			undefined,
			{ plugin: 'cleverreach', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'cleverreach',
			action: CLEVERREACH_WEBHOOK_EVENTS[event],
			response: { success: true },
		});
	},
);
