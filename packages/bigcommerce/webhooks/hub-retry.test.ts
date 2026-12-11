import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { bigcommerce } from '../index';
import examples from './examples.json';
import { scopes } from './scopes';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so the retry has to
// route without them.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'webhook-id': 'fixture-delivery',
	'webhook-timestamp': '1796660000',
	'webhook-signature': `v1,${'A'.repeat(43)}=`,
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

it.each(Object.keys(scopes) as (keyof typeof scopes)[])(
	'routes a Hub retry of events.%s that carries no signature headers',
	async (name) => {
		const payload = {
			scope: scopes[name].replace('{channel_id}', '42'),
			store_id: '123',
			data: examples[name],
			hash: 'fixture-hash',
			created_at: 1796660000,
			producer: 'stores/test123',
		};
		const result = await processWebhook(
			createCorsair({ plugins: [bigcommerce()] }),
			retryHeaders,
			JSON.stringify(payload),
			undefined,
			{ plugin: 'bigcommerce', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'bigcommerce',
			action: `events.${name}`,
			response: { success: true },
		});
	},
);
