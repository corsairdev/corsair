import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { threads } from '../index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so a retry has to
// route and succeed without the signature, and with no key resolved.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	'x-hub-signature-256': `sha256=${'a'.repeat(64)}`,
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

const bodies = {
	replies: {
		value: {
			id: '8901234',
			text: 'Reply',
			root_post: { id: '123456', owner_id: '123456' },
		},
	},
	mentions: { value: { id: '8901234', media_type: 'TEXT_POST' } },
	publish: { value: { id: '8901234', media_type: 'TEXT_POST' } },
	delete: {
		value: {
			id: '8901234',
			owner: { owner_id: '78901' },
			deleted_at: '2024-08-07T10:33:16+0000',
		},
	},
};

it.each(Object.keys(bodies) as (keyof typeof bodies)[])(
	'routes a Hub retry of %s that carries no signature header',
	async (field) => {
		const payload = {
			app_id: '123456',
			topic:
				field === 'replies' || field === 'delete' ? 'moderate' : 'interaction',
			target_id: '78901',
			time: 1723226877,
			subscription_id: '234567',
			values: { ...bodies[field], field },
		};
		const result = await processWebhook(
			createCorsair({ plugins: [threads()] }),
			retryHeaders,
			JSON.stringify(payload),
			undefined,
			{ plugin: 'threads', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'threads',
			action: field,
			response: { success: true },
		});
	},
);

it('answers a Hub-delivered subscription check without a local verify token', async () => {
	const result = await processWebhook(
		createCorsair({ plugins: [threads()] }),
		{},
		'',
		{
			'hub.mode': 'subscribe',
			'hub.challenge': '1158201444',
			'hub.verify_token': 'northwind-verify-2026',
		},
		{ plugin: 'threads', hubVerified: true },
	);
	expect(result).toMatchObject({
		plugin: 'threads',
		action: 'verification',
		response: { success: true },
		returnToSender: { validationToken: '1158201444' },
	});
	expect(result?.response?.statusCode ?? 200).toBe(200);
});
