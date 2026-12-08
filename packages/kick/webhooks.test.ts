import { generateKeyPairSync, sign } from 'node:crypto';
import type { KickContext } from './index';
import { kickWebhooksNested, matchKickTenant } from './webhooks';

const payload = {
	broadcaster: {
		user_id: 123456789,
		username: 'broadcaster',
		channel_slug: 'broadcaster',
	},
	follower: { user_id: 987654321, username: 'follower' },
};
const rawBody = JSON.stringify(payload);
const id = '01JBPWBS1CM7DQ1F1T4G6T37SF';
const timestamp = '2025-01-15T00:00:00Z';
const event = {
	'Kick-Event-Type': 'channel.followed',
	'Kick-Event-Version': '1',
};
const context = { options: { broadcasterId: 123456789 } } as KickContext;
const handler = kickWebhooksNested.events.channelFollowed.handler;

afterEach(() => jest.restoreAllMocks());

it('routes the signed broadcaster identifier and accepts the Hub envelope without a key', async () => {
	expect(matchKickTenant({ body: payload, headers: event })).toEqual({
		linkType: 'kick_broadcaster_id',
		externalId: '123456789',
	});
	await expect(
		handler(context, { payload, headers: event, hubVerified: true }),
	).resolves.toEqual({
		success: true,
		statusCode: 200,
		data: payload,
	});
});

it('uses Kick’s RSA message format and rejects changes to the raw event body', async () => {
	const { publicKey, privateKey } = generateKeyPairSync('rsa', {
		modulusLength: 2048,
	});
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected Kick key request'))
		.mockResolvedValueOnce(
			Response.json({
				data: {
					public_key: publicKey
						.export({ type: 'spki', format: 'pem' })
						.toString(),
				},
			}),
		);
	const signature = sign(
		'RSA-SHA256',
		Buffer.from(`${id}.${timestamp}.${rawBody}`),
		privateKey,
	).toString('base64');
	const headers = {
		...event,
		'Kick-Event-Message-Id': id,
		'Kick-Event-Message-Timestamp': timestamp,
		'Kick-Event-Signature': signature,
	};
	await expect(
		handler(context, { payload, headers, rawBody }),
	).resolves.toMatchObject({ statusCode: 200, data: payload });
	await expect(
		handler(context, { payload, headers, rawBody: rawBody + ' ' }),
	).resolves.toMatchObject({ statusCode: 401 });
	await expect(
		handler({ options: {}, tenantId: 'other-tenant' } as KickContext, {
			payload,
			headers,
			rawBody,
		}),
	).resolves.toMatchObject({ statusCode: 403 });
	expect(fetchMock.mock.calls[0]?.[0]).toBe(
		'https://api.kick.com/public/v1/public-key',
	);
});
