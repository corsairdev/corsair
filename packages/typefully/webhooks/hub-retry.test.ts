import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { typefully } from '../index';
import type { TypefullyWebhookEvent } from './index';
import { TYPEFULLY_WEBHOOK_EVENTS } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so a retry has to
// route and succeed without the signature, and with no key resolved.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'x-typefully-event': 'draft.published',
	'x-typefully-timestamp': '1765209600',
	'x-typefully-signature': `sha256=${'a'.repeat(64)}`,
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

const draft = {
	id: 12345,
	social_set_id: 67890,
	status: 'draft',
	created_at: '2025-01-15T10:30:00Z',
	preview: 'Just shipped a new feature!',
	private_url: 'https://typefully.com/?d=12345&a=67890',
	platforms: {
		x: { enabled: true, posts: [{ text: 'Just shipped a new feature!' }] },
	},
};

it('keeps no signature header on a Hub retry', () => {
	expect(Object.keys(retryHeaders)).toEqual([
		'content-type',
		'x-typefully-event',
		'x-typefully-timestamp',
	]);
});

it.each(Object.keys(TYPEFULLY_WEBHOOK_EVENTS) as TypefullyWebhookEvent[])(
	'routes a Hub retry of %s that carries no signature header',
	async (event) => {
		const result = await processWebhook(
			createCorsair({ plugins: [typefully()] }),
			retryHeaders,
			JSON.stringify({ event, data: draft }),
			undefined,
			{ plugin: 'typefully', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'typefully',
			action: TYPEFULLY_WEBHOOK_EVENTS[event],
			response: { success: true },
		});
	},
);
