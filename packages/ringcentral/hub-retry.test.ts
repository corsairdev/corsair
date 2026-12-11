import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { ringcentral } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so the retry has to
// route without them. RingCentral's `Verification-Token` is one of them.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json; charset=UTF-8',
	'user-agent': 'RingCentral-Webhook/8.3',
	'verification-token': 'rc-verify-7f3a9c2e5b1d4086',
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

const envelope = {
	uuid: '1925586916443766542',
	timestamp: '2026-12-09T18:40:12.351Z',
	subscriptionId: 'a2f8c1d4-7e3b-4a9c-b1d0-5e6f7a8b9c0d',
	ownerId: '256440016',
};

it('drops the Verification-Token header from what Hub stores', () => {
	expect(retryHeaders).not.toHaveProperty('verification-token');
});

it.each([
	[
		'messages.instant',
		'/restapi/v1.0/account/37439510/extension/256440016/message-store/instant?type=SMS',
		{
			id: '1724099032020',
			type: 'SMS',
			subject: 'Is the 3 PM slot still free?',
		},
	],
	[
		'messages.storeChanged',
		'/restapi/v1.0/account/37439510/extension/256440016/message-store',
		{ extensionId: '256440016', changes: [{ type: 'SMS', newCount: 1 }] },
	],
	[
		'voicemail.received',
		'/restapi/v1.0/account/37439510/extension/256440016/voicemail',
		{ id: 1724099032090, type: 'VoiceMail' },
	],
	[
		'telephony.sessionChanged',
		'/restapi/v1.0/account/37439510/telephony/sessions',
		{
			sequence: 3,
			telephonySessionId: 's-a0d7f8e1c2b3d4e5f6a7b8c9',
			parties: [],
		},
	],
	[
		'presence.changed',
		'/restapi/v1.0/account/37439510/extension/256440016/presence',
		{ extensionId: '256440016', presenceStatus: 'Available' },
	],
	[
		'extensions.changed',
		'/restapi/v1.0/account/37439510/extension/256440016',
		{ extensionId: '256440016', eventType: 'Update', hints: ['ContactInfo'] },
	],
	[
		'notifications.other',
		'/team-messaging/v1/posts',
		{ id: '5852045316', groupId: '1474117638', eventType: 'PostAdded' },
	],
])(
	'routes a Hub retry of %s that carries no token header',
	async (action, event, body) => {
		const result = await processWebhook(
			createCorsair({ plugins: [ringcentral()] }),
			retryHeaders,
			JSON.stringify({ ...envelope, event, body }),
			undefined,
			{ plugin: 'ringcentral', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'ringcentral',
			action,
			response: { success: true },
		});
	},
);
