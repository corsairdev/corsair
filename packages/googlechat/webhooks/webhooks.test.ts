import { generateKeyPairSync, sign } from 'node:crypto';
import {
	pluginTenantWebhookMatcher,
	pluginWebhookMatcher,
	webhooks,
} from './index';

const { privateKey, publicKey } = generateKeyPairSync('rsa', {
	modulusLength: 2048,
});
const pubsub = {
	audience: 'https://hooks.acme.test/googlechat',
	serviceAccountEmail: 'chat-push@acme-chat-events.iam.gserviceaccount.com',
	subscription: 'projects/acme-chat-events/subscriptions/chat-push',
};
const other = {
	audience: 'https://hooks.acme.test/other-googlechat',
	serviceAccountEmail: 'other-push@other-project.iam.gserviceaccount.com',
	subscription: 'projects/other-project/subscriptions/chat-push',
};
const encode = (value: unknown) =>
	Buffer.from(JSON.stringify(value)).toString('base64url');

function token(
	kid = 'google-key-1',
	claimOverrides: Record<string, unknown> = {},
) {
	const now = Math.floor(Date.now() / 1000);
	const claims = encode({
		iss: 'https://accounts.google.com',
		aud: pubsub.audience,
		email: pubsub.serviceAccountEmail,
		email_verified: true,
		iat: now - 1,
		exp: now + 600,
		...claimOverrides,
	});
	const text = `${encode({ alg: 'RS256', kid })}.${claims}`;
	return `${text}.${sign('RSA-SHA256', Buffer.from(text), privateKey).toString('base64url')}`;
}

function keys(kid: string) {
	return Response.json(
		{ keys: [{ ...publicKey.export({ format: 'jwk' }), kid }] },
		{ headers: { 'cache-control': 'public, max-age=300' } },
	);
}

// The documented "Hello world" message.created payload, delivered the way
// https://developers.google.com/workspace/events#structure shows a Pub/Sub message.
const messageData = {
	message: {
		name: 'spaces/AAAAzmzk7XU/messages/BBBBkL9Jd2Q.BBBBkL9Jd2Q',
		sender: { name: 'users/107546895523470928410', type: 'HUMAN' },
		createTime: '2023-09-07T21:37:36.260127Z',
		text: 'Hello world',
		thread: { name: 'spaces/AAAAzmzk7XU/threads/BBBBkL9Jd2Q' },
		space: { name: 'spaces/AAAAzmzk7XU' },
		argumentText: 'Hello world',
	},
};

function delivery(
	type: string,
	data: unknown,
	subscription = pubsub.subscription,
) {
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
			orderingKey:
				'//workspaceevents.googleapis.com/subscriptions/chat-spaces-czpBQUFBem16azdYVQ',
			publishTime: '2023-09-07T21:37:53.713Z',
		},
		subscription,
	};
}

type Ctx = Parameters<typeof webhooks.messages.created.handler>[0];
const ctx = {
	tenantId: 'acme',
	options: {
		pubsub: (tenant: string | undefined) =>
			tenant === 'acme' ? pubsub : other,
	},
} as unknown as Ctx;

afterEach(() => jest.restoreAllMocks());

it('accepts an authenticated push, decodes the event data and keeps the CloudEvent attributes', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => keys('google-key-1'));
	const payload = delivery(
		'google.workspace.chat.message.v1.created',
		messageData,
	);
	const headers = { Authorization: `Bearer ${token()}` };
	expect(
		webhooks.messages.created.match({ body: JSON.stringify(payload), headers }),
	).toBe(true);
	expect(
		webhooks.messages.updated.match({ body: JSON.stringify(payload), headers }),
	).toBe(false);
	expect(
		await webhooks.messages.created.handler(ctx, { headers, payload }),
	).toEqual({
		success: true,
		statusCode: 200,
		data: {
			subscription: pubsub.subscription,
			messageId: '8814962838392614',
			publishTime: '2023-09-07T21:37:53.713Z',
			type: 'google.workspace.chat.message.v1.created',
			id: 'spaces/AAAAzmzk7XU/spaceEvents/MTY5NDEyMjI1NjI2MDEyNw',
			source:
				'//workspaceevents.googleapis.com/subscriptions/chat-spaces-czpBQUFBem16azdYVQ',
			subject: '//chat.googleapis.com/spaces/AAAAzmzk7XU',
			time: '2023-09-07T21:37:53.274191Z',
			batch: false,
			data: messageData,
		},
	});
});

it('refuses a bad signature, a foreign subscription and a tenant without a resolver', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => keys('google-key-1'));
	const payload = delivery(
		'google.workspace.chat.message.v1.created',
		messageData,
	);
	const forged = token().replace(/\.[^.]+$/, '.c2lnbmF0dXJl');
	expect(
		await webhooks.messages.created.handler(ctx, {
			headers: { authorization: `Bearer ${forged}` },
			payload,
		}),
	).toEqual({
		success: false,
		statusCode: 401,
		error: 'Invalid Pub/Sub identity',
	});
	expect(
		await webhooks.messages.created.handler(
			{ ...ctx, tenantId: 'other' },
			{ headers: { authorization: `Bearer ${token()}` }, payload },
		),
	).toEqual({
		success: false,
		statusCode: 400,
		error: 'Invalid Google Chat event delivery',
	});
	expect(
		await webhooks.messages.created.handler(
			{ ...ctx, options: {} } as unknown as Ctx,
			{ headers: { authorization: `Bearer ${token()}` }, payload },
		),
	).toMatchObject({ success: false, statusCode: 400 });
});

it('routes the batch variant to the same webhook and marks it as a batch', async () => {
	const data = {
		memberships: [
			{
				membership: {
					name: 'spaces/AAAAzmzk7XU/members/107546895523470928410',
					state: 'JOINED',
					role: 'ROLE_MEMBER',
				},
			},
			{
				membership: {
					name: 'spaces/AAAAzmzk7XU/members/115267985720461384912',
					state: 'JOINED',
					role: 'ROLE_MEMBER',
				},
			},
		],
	};
	const payload = delivery(
		'google.workspace.chat.membership.v1.batchCreated',
		data,
	);
	expect(
		webhooks.memberships.created.match({ body: payload, headers: {} }),
	).toBe(true);
	expect(
		await webhooks.memberships.created.handler(ctx, {
			headers: {},
			payload,
			hubVerified: true,
		}),
	).toMatchObject({
		success: true,
		statusCode: 200,
		data: { batch: true, data },
	});
});

it('matches every documented Chat and subscription lifecycle type and nothing else', () => {
	const types = [
		'google.workspace.chat.message.v1.deleted',
		'google.workspace.chat.reaction.v1.batchDeleted',
		'google.workspace.chat.space.v1.deleted',
		'google.workspace.chat.spaceReadState.v1.updated',
		'google.workspace.chat.threadReadState.v1.batchUpdated',
		'google.workspace.chat.availability.v1.updated',
		'google.workspace.events.subscription.v1.expirationReminder',
	];
	for (const type of types)
		expect(
			pluginWebhookMatcher({ body: delivery(type, {}), headers: {} }),
		).toBe(true);
	expect(
		pluginWebhookMatcher({
			body: delivery('google.workspace.meet.conference.v2.started', {}),
			headers: {},
		}),
	).toBe(false);
	expect(pluginWebhookMatcher({ body: '{"not":"pubsub"}', headers: {} })).toBe(
		false,
	);
});

it('routes each push subscription to its own account link', () => {
	expect(
		pluginTenantWebhookMatcher({
			body: delivery('google.workspace.chat.space.v1.updated', {}),
			headers: {},
		}),
	).toEqual({
		linkType: 'pubsub_subscription',
		externalId: pubsub.subscription,
	});
	expect(
		pluginTenantWebhookMatcher({
			body: JSON.stringify(
				delivery(
					'google.workspace.chat.space.v1.updated',
					{},
					other.subscription,
				),
			),
			headers: {},
		}),
	).toEqual({
		linkType: 'pubsub_subscription',
		externalId: other.subscription,
	});
});

it('accepts a Hub-verified delivery with no local verifier and rejects data that is not base64 JSON', async () => {
	const hubCtx = { options: {}, tenantId: 'acme' } as unknown as Ctx;
	const payload = delivery(
		'google.workspace.events.subscription.v1.expirationReminder',
		{
			subscription: {
				name: 'subscriptions/chat-spaces-czpBQUFBem16azdYVQ',
				expireTime: '2023-09-08T01:37:53Z',
			},
		},
	);
	await expect(
		webhooks.subscriptions.expirationReminder.handler(hubCtx, {
			headers: {},
			payload,
			hubVerified: true,
		}),
	).resolves.toMatchObject({ success: true, statusCode: 200 });
	const broken = {
		...payload,
		message: {
			...payload.message,
			data: Buffer.from('not json').toString('base64'),
		},
	};
	await expect(
		webhooks.subscriptions.expirationReminder.handler(hubCtx, {
			headers: {},
			payload: broken,
			hubVerified: true,
		}),
	).resolves.toEqual({
		success: false,
		statusCode: 400,
		error: 'Google Chat event data is not base64 JSON',
	});
});
