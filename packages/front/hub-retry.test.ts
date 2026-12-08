import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { front } from './index';
import { frontEvents } from './webhooks';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so the retry has to
// route without them.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'x-front-signature': `${'A'.repeat(43)}=`,
	'x-front-request-timestamp': '1796660000000',
};
const retryHeaders = (extra: Record<string, string> = {}) =>
	Object.fromEntries(
		Object.entries({ ...original, ...extra }).filter(
			([name]) => !HUB_UNSTORED_HEADER.test(name),
		),
	);

it.each(Object.entries(frontEvents))(
	'routes a Hub retry of events.%s that carries no signature headers',
	async (name, type) => {
		const result = await processWebhook(
			createCorsair({ plugins: [front()] }),
			retryHeaders(),
			JSON.stringify({
				type,
				authorization: { id: 'cmp_abc' },
				payload: { id: 'msg_3qhl' },
			}),
			undefined,
			{ plugin: 'front', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'front',
			action: `events.${name}`,
			response: { success: true },
		});
	},
);

it('routes a Hub-delivered registration challenge without the signature header', async () => {
	const result = await processWebhook(
		createCorsair({ plugins: [front()] }),
		retryHeaders({ 'x-front-challenge': 'registration-7632' }),
		JSON.stringify({ type: 'sync', authorization: { id: 'cmp_abc' } }),
		undefined,
		{ plugin: 'front', hubVerified: true },
	);
	expect(result).toMatchObject({
		plugin: 'front',
		action: 'registration.challenge',
		response: { success: true, challenge: 'registration-7632' },
	});
});
