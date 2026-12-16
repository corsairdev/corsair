import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { aweber } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so a retry has to
// route without AWeber-Signature. Routing reads only the body.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

type Example = { headers: Record<string, string>; body: string };
const examples = require('./webhook-examples.json') as Record<
	| 'empty'
	| 'subscriber.added'
	| 'subscriber.subscribed'
	| 'subscriber.unsubscribed',
	Example
>;

it.each([
	'empty',
	'subscriber.added',
	'subscriber.subscribed',
	'subscriber.unsubscribed',
] as const)(
	'routes a Hub retry of the documented %s delivery that carries no signature',
	async (name) => {
		const { headers, body } = examples[name] as {
			headers: Record<string, string>;
			body: string;
		};
		const retryHeaders = Object.fromEntries(
			Object.entries(headers)
				.map(([field, value]) => [field.toLowerCase(), value])
				.filter(([field]) => !HUB_UNSTORED_HEADER.test(field as string)),
		);
		expect(retryHeaders).not.toHaveProperty('aweber-signature');
		const result = await processWebhook(
			createCorsair({ plugins: [aweber()] }),
			retryHeaders,
			body,
			undefined,
			{ plugin: 'aweber', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'aweber',
			action: 'subscribers.events',
			response: { success: true },
		});
	},
);
