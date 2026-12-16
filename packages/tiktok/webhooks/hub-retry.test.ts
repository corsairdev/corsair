import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { tiktok } from '../index';
import type { TikTokWebhookEvent } from './index';
import { TIKTOK_WEBHOOK_EVENTS } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so a retry has to
// route and succeed without the signature, and with no key resolved.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'tiktok-signature': `t=1615338610,s=${'a'.repeat(64)}`,
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

const contents: Record<TikTokWebhookEvent, Record<string, unknown>> = {
	'authorization.removed': { reason: 1 },
	'post.publish.failed': {
		publish_id: 'v_pub_file~v2-1.123456789',
		reason: 'file_format_check_failed',
	},
	'post.publish.complete': { publish_id: 'v_pub_file~v2-1.123456789' },
	'post.publish.inbox_delivered': {
		publish_id: 'v_inbox_file~v2-1.123456789',
		publish_type: 'INBOX_SHARE',
	},
	'post.publish.publicly_available': {
		publish_id: 'v_pub_file~v2-1.123456789',
		post_id: '7362543510921318698',
	},
	'post.publish.no_longer_publicaly_available': {
		publish_id: 'v_pub_file~v2-1.123456789',
		post_id: '7362543510921318698',
	},
};

it.each(Object.keys(contents) as TikTokWebhookEvent[])(
	'routes a Hub retry of %s that carries no signature header',
	async (event) => {
		const payload = {
			client_key: 'bwo2m45353a6k85',
			event,
			create_time: 1615338610,
			user_openid: 'act.example12345Example12345Example',
			content: JSON.stringify(contents[event]),
		};
		const result = await processWebhook(
			createCorsair({ plugins: [tiktok()] }),
			retryHeaders,
			JSON.stringify(payload),
			undefined,
			{ plugin: 'tiktok', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'tiktok',
			action: TIKTOK_WEBHOOK_EVENTS[event],
			response: { success: true },
		});
	},
);
