import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { rebrandly } from './index';

// Read with require: a JSON import is outside the package's tsconfig file list (TS6307).
const documented = require('./webhook-examples.json') as Record<
	string,
	unknown
>;

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so a retry carries
// no secret header and has to route by the body alone.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'x-webhook-secret': 'clickstream-secret-6b1d',
	authorization: 'Bearer clickstream-secret-6b1d',
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

it('routes a Hub retry of clicks.stream that carries no secret', async () => {
	expect(retryHeaders).not.toHaveProperty('x-webhook-secret');
	expect(retryHeaders).not.toHaveProperty('authorization');
	const result = await processWebhook(
		createCorsair({ plugins: [rebrandly()] }),
		retryHeaders,
		JSON.stringify(documented),
		undefined,
		{ plugin: 'rebrandly', hubVerified: true },
	);
	expect(result).toMatchObject({
		plugin: 'rebrandly',
		action: 'clicks.stream',
		response: { success: true },
	});
});
