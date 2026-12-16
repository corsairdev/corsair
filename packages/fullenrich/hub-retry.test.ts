import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { fullenrich } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so the retry has to
// route without them.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'x-signature-sha1': 'a'.repeat(40),
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

const result = {
	id: '2db5ea61-1752-42cf-8ea1-ab1da060cd0a',
	name: 'Sales Operations in London',
	cost: { credits: 1 },
	data: [
		{
			input: { first_name: 'John', last_name: 'Snow' },
			custom: {},
			contact_info: { work_emails: [] },
		},
	],
};

it('drops the signature header from a Hub retry', () => {
	expect(retryHeaders).toEqual({ 'content-type': 'application/json' });
});

it.each([
	['enrichments.finished', { ...result, status: 'FINISHED' }],
	['enrichments.contactFinished', { ...result, status: 'IN_PROGRESS' }],
])(
	'routes a Hub retry of %s that carries no signature headers',
	async (action, body) => {
		const routed = await processWebhook(
			createCorsair({ plugins: [fullenrich()] }),
			retryHeaders,
			JSON.stringify(body),
			undefined,
			{ plugin: 'fullenrich', hubVerified: true },
		);
		expect(routed).toMatchObject({
			plugin: 'fullenrich',
			action,
			response: { success: true },
		});
	},
);
