import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { clio } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER): X-Hook-Signature goes.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'x-hook-signature': 'a'.repeat(64),
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

it('drops the signature header like Hub does', () => {
	expect(retryHeaders).toEqual({ 'content-type': 'application/json' });
});

it.each([['created'], ['updated'], ['matter_closed']])(
	'routes a Hub retry of a %s delivery that carries no signature',
	async (event) => {
		const body = JSON.stringify({
			data: { id: 152, etag: '"9a10"' },
			meta: { event, webhook_id: 1234 },
		});
		const result = await processWebhook(
			createCorsair({ plugins: [clio()] }),
			retryHeaders,
			body,
			undefined,
			{
				plugin: 'clio',
				hubVerified: true,
			},
		);
		expect(result).toMatchObject({
			plugin: 'clio',
			action: 'events.received',
			response: { success: true },
		});
	},
);
