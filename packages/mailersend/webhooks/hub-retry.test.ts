import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { mailersend } from '../index';
import { mailersendDeliveryFor } from './fixtures';
import type { MailerSendWebhookEvent } from './index';
import { MAILERSEND_WEBHOOK_EVENTS } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so a retry has to
// route and succeed without the signature, and with no key resolved.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'user-agent': 'MailerSend-Webhook',
	signature: 'a'.repeat(64),
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

it('keeps no signature header on a Hub retry', () => {
	expect(Object.keys(retryHeaders)).toEqual(['content-type', 'user-agent']);
});

it.each(Object.keys(MAILERSEND_WEBHOOK_EVENTS) as MailerSendWebhookEvent[])(
	'routes a Hub retry of %s that carries no signature header',
	async (event) => {
		const result = await processWebhook(
			createCorsair({ plugins: [mailersend()] }),
			retryHeaders,
			JSON.stringify(mailersendDeliveryFor(event)),
			undefined,
			{ plugin: 'mailersend', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'mailersend',
			action: MAILERSEND_WEBHOOK_EVENTS[event],
			response: { success: true },
		});
	},
);
