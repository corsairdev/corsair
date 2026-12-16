import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { googlechat } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so the retry has to
// route on the body alone. Pub/Sub's identity token rides in Authorization.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const original = {
	'content-type': 'application/json',
	authorization: 'Bearer eyJhbGciOiJSUzI1NiJ9.eyJhdWQiOiJ4In0.c2ln',
	'user-agent':
		'APIs-Google; (+https://developers.google.com/webmasters/APIs-Google.html)',
};
const retryHeaders = Object.fromEntries(
	Object.entries(original).filter(([name]) => !HUB_UNSTORED_HEADER.test(name)),
);

function delivery(type: string, data: unknown) {
	return {
		message: {
			attributes: {
				'ce-datacontenttype': 'application/json',
				'ce-id': 'spaces/AAAAzmzk7XU/spaceEvents/MTY5NDEyMjI1NjI2MDEyNw',
				'ce-source':
					'//workspaceevents.googleapis.com/subscriptions/chat-spaces-czpBQUFBem16azdYVQ',
				'ce-specversion': '1.0',
				'ce-subject': '//chat.googleapis.com/spaces/AAAAzmzk7XU',
				'ce-time': '2023-09-07T21:37:53.274191Z',
				'ce-type': type,
			},
			data: Buffer.from(JSON.stringify(data)).toString('base64'),
			messageId: '8814962838392614',
			publishTime: '2023-09-07T21:37:53.713Z',
		},
		subscription: 'projects/acme-chat-events/subscriptions/chat-push',
	};
}

it('drops the Pub/Sub token from the stored headers', () => {
	expect(retryHeaders).toEqual({
		'content-type': 'application/json',
		'user-agent': original['user-agent'],
	});
});

it.each([
	[
		'messages.created',
		'google.workspace.chat.message.v1.created',
		{ message: { name: 'spaces/AAAAzmzk7XU/messages/BBBB.BBBB' } },
	],
	[
		'messages.updated',
		'google.workspace.chat.message.v1.batchUpdated',
		{
			messages: [
				{ message: { name: 'spaces/AAAAzmzk7XU/messages/BBBB.BBBB' } },
			],
		},
	],
	[
		'messages.deleted',
		'google.workspace.chat.message.v1.deleted',
		{ message: { name: 'spaces/AAAAzmzk7XU/messages/BBBB.BBBB' } },
	],
	[
		'reactions.created',
		'google.workspace.chat.reaction.v1.created',
		{
			reaction: { name: 'spaces/AAAAzmzk7XU/messages/BBBB.BBBB/reactions/R1' },
		},
	],
	[
		'reactions.deleted',
		'google.workspace.chat.reaction.v1.deleted',
		{
			reaction: { name: 'spaces/AAAAzmzk7XU/messages/BBBB.BBBB/reactions/R1' },
		},
	],
	[
		'memberships.created',
		'google.workspace.chat.membership.v1.created',
		{ membership: { name: 'spaces/AAAAzmzk7XU/members/1075' } },
	],
	[
		'memberships.updated',
		'google.workspace.chat.membership.v1.updated',
		{
			membership: {
				name: 'spaces/AAAAzmzk7XU/members/1075',
				role: 'ROLE_MANAGER',
			},
		},
	],
	[
		'memberships.deleted',
		'google.workspace.chat.membership.v1.deleted',
		{ membership: { name: 'spaces/AAAAzmzk7XU/members/1075' } },
	],
	[
		'spaces.updated',
		'google.workspace.chat.space.v1.updated',
		{ space: { name: 'spaces/AAAAzmzk7XU' } },
	],
	[
		'spaces.deleted',
		'google.workspace.chat.space.v1.deleted',
		{ space: { name: 'spaces/AAAAzmzk7XU' } },
	],
	[
		'readState.spaceUpdated',
		'google.workspace.chat.spaceReadState.v1.updated',
		{
			spaceReadState: { name: 'users/1075/spaces/AAAAzmzk7XU/spaceReadState' },
		},
	],
	[
		'readState.threadUpdated',
		'google.workspace.chat.threadReadState.v1.updated',
		{
			threadReadState: {
				name: 'users/1075/spaces/AAAAzmzk7XU/threads/T1/threadReadState',
			},
		},
	],
	[
		'availability.updated',
		'google.workspace.chat.availability.v1.updated',
		{ availability: { name: 'users/1075/availability', state: 'AWAY' } },
	],
	[
		'subscriptions.expirationReminder',
		'google.workspace.events.subscription.v1.expirationReminder',
		{ subscription: { name: 'subscriptions/s1' } },
	],
	[
		'subscriptions.suspended',
		'google.workspace.events.subscription.v1.suspended',
		{ subscription: { name: 'subscriptions/s1' } },
	],
	[
		'subscriptions.expired',
		'google.workspace.events.subscription.v1.expired',
		{ subscription: { name: 'subscriptions/s1' } },
	],
])(
	'routes a Hub retry of %s with no Authorization header',
	async (action, type, data) => {
		const result = await processWebhook(
			createCorsair({ plugins: [googlechat()] }),
			retryHeaders,
			JSON.stringify(delivery(type, data)),
			undefined,
			{ plugin: 'googlechat', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'googlechat',
			action,
			response: { success: true },
		});
	},
);
