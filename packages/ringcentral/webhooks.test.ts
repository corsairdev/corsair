import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { ringcentral } from './index';
import {
	matchRingCentralTenant,
	matchRingCentralWebhook,
	ringcentralWebhookSecrets,
	verifyRingCentralToken,
} from './webhooks';

// RingCentral's webhook guides ("Creating webhooks", "Receiving webhooks"): the
// validation request carries `Validation-Token`, which must come back as a response
// header; every notification carries the subscription's `verificationToken` as the
// `Verification-Token` header. Bodies are the documented notification envelope with the
// event bodies from the API reference (InstantMessageEvent, TelephonySessionsEvent, ...).
const TOKEN = 'rc-verify-7f3a9c2e5b1d4086';
const OTHER_TOKEN = 'rc-verify-other-1b2c3d4e';
const ACCESS_TOKEN = 'U1BCMDFUMDRKV1MwMXxzLFSvXdw5PHMsVLEn_MrtcyxUsw';

const SMS = {
	uuid: '1925586916443766542',
	event:
		'/restapi/v1.0/account/37439510/extension/256440016/message-store/instant?type=SMS',
	timestamp: '2026-12-09T18:40:12.351Z',
	subscriptionId: 'a2f8c1d4-7e3b-4a9c-b1d0-5e6f7a8b9c0d',
	ownerId: '256440016',
	body: {
		id: '1724099032020',
		to: [{ phoneNumber: '+16505550100', name: 'Maria Lopez' }],
		from: { phoneNumber: '+14155550123' },
		type: 'SMS',
		creationTime: '2026-12-09T18:40:11.000Z',
		lastModifiedTime: '2026-12-09T18:40:11.000Z',
		readStatus: 'Unread',
		priority: 'Normal',
		attachments: [
			{ id: '1724099032020', type: 'Text', contentType: 'text/plain' },
		],
		direction: 'Inbound',
		availability: 'Alive',
		subject: 'Is the 3 PM slot still free?',
		messageStatus: 'Received',
		conversationId: '5578984350117917661',
		ownerId: '256440016',
	},
};

const CALL = {
	uuid: '2711359874361290874',
	event:
		'/restapi/v1.0/account/37439510/extension/256440016/telephony/sessions',
	timestamp: '2026-12-09T18:41:02.114Z',
	subscriptionId: 'a2f8c1d4-7e3b-4a9c-b1d0-5e6f7a8b9c0d',
	ownerId: '256440016',
	body: {
		sequence: 7,
		sessionId: '4503991004',
		telephonySessionId: 's-a0d7f8e1c2b3d4e5f6a7b8c9',
		serverId: '10.13.123.70.TAM',
		eventTime: '2026-12-09T18:41:01.948Z',
		origin: { type: 'Call' },
		parties: [
			{
				accountId: '37439510',
				extensionId: '256440016',
				id: 'p-a0d7f8e1c2b3d4e5f6a7b8c9-2',
				direction: 'Inbound',
				to: { phoneNumber: '+16505550100', extensionId: '256440016' },
				from: { phoneNumber: '+14155550123' },
				status: { code: 'Answered' },
			},
		],
	},
};

const POST = {
	uuid: '3355093122045126411',
	event: '/team-messaging/v1/posts',
	timestamp: '2026-12-09T18:42:30.501Z',
	subscriptionId: 'a2f8c1d4-7e3b-4a9c-b1d0-5e6f7a8b9c0d',
	ownerId: '256440016',
	body: {
		id: '5852045316',
		groupId: '1474117638',
		type: 'TextMessage',
		text: 'Deploy finished: all checks passed.',
		creatorId: '256440016',
		eventType: 'PostAdded',
	},
};

function headersFor(token?: string): Record<string, string> {
	return {
		'content-type': 'application/json; charset=UTF-8',
		'user-agent': 'RingCentral-Webhook/8.3',
		...(token ? { 'verification-token': token } : {}),
	};
}

function corsair(secret = TOKEN) {
	return createCorsair({
		plugins: [ringcentral({ key: ACCESS_TOKEN, webhookSecret: secret })],
	});
}

describe('subscriptions.validation', () => {
	it('echoes Validation-Token as a response header', async () => {
		const result = await processWebhook(
			corsair(),
			{ 'validation-token': '7c5b9a1e-2f3d-4e6a-8b0c-1d2e3f4a5b6c' },
			'',
		);
		expect(result).toMatchObject({
			plugin: 'ringcentral',
			action: 'subscriptions.validation',
			response: { success: true },
			responseHeaders: {
				'Validation-Token': '7c5b9a1e-2f3d-4e6a-8b0c-1d2e3f4a5b6c',
			},
		});
	});

	it('echoes it without any stored secret, as Hub forwards it (hubVerified)', async () => {
		const result = await processWebhook(
			createCorsair({ plugins: [ringcentral({ key: ACCESS_TOKEN })] }),
			{ 'validation-token': 'abc-123' },
			'',
			undefined,
			{ plugin: 'ringcentral', hubVerified: true },
		);
		expect(result).toMatchObject({
			action: 'subscriptions.validation',
			response: { success: true },
			responseHeaders: { 'Validation-Token': 'abc-123' },
		});
	});

	it('does not echo a value that would break the response headers', async () => {
		const { webhooks } = corsair().ringcentral;
		const answer = await webhooks.subscriptions.validation.handler({
			headers: { 'validation-token': 'x'.repeat(600) },
			rawBody: '',
			payload: {},
		});
		expect(answer).toEqual({ success: true, data: { validated: false } });
	});
});

describe('verifyRingCentralToken', () => {
	it('accepts the subscription token and any of several stored (one per subscription)', () => {
		expect(verifyRingCentralToken({ headers: headersFor(TOKEN) }, TOKEN)).toBe(
			true,
		);
		expect(
			verifyRingCentralToken(
				{ headers: headersFor(TOKEN) },
				`${OTHER_TOKEN}\n${TOKEN}`,
			),
		).toBe(true);
		expect(ringcentralWebhookSecrets(` ${OTHER_TOKEN}\r\n${TOKEN} \n`)).toEqual(
			[OTHER_TOKEN, TOKEN],
		);
	});

	it('compares a token with spaces or commas whole, never its parts (Y90)', () => {
		const spaced = 'hello world, again';
		expect(
			verifyRingCentralToken({ headers: headersFor(spaced) }, spaced),
		).toBe(true);
		for (const part of ['hello', 'world,', 'again', 'world']) {
			expect(
				verifyRingCentralToken({ headers: headersFor(part) }, spaced),
			).toBe(false);
		}
	});

	it('rejects another token, a missing header and an empty secret', () => {
		expect(
			verifyRingCentralToken({ headers: headersFor(OTHER_TOKEN) }, TOKEN),
		).toBe(false);
		expect(verifyRingCentralToken({ headers: headersFor() }, TOKEN)).toBe(
			false,
		);
		expect(verifyRingCentralToken({ headers: headersFor(TOKEN) }, '')).toBe(
			false,
		);
	});
});

describe('notifications through processWebhook', () => {
	it.each([
		['messages.instant', SMS],
		['telephony.sessionChanged', CALL],
		['notifications.other', POST],
	])('routes %s and returns the notification', async (action, body) => {
		const result = await processWebhook(
			corsair(),
			headersFor(TOKEN),
			JSON.stringify(body),
		);
		expect(result).toMatchObject({
			plugin: 'ringcentral',
			action,
			response: { success: true },
		});
	});

	it('routes the message store, voicemail, presence and extension filters', async () => {
		const cases: Array<[string, string, Record<string, unknown>]> = [
			[
				'messages.storeChanged',
				'/restapi/v1.0/account/37439510/extension/256440016/message-store?type=Fax',
				{
					extensionId: '256440016',
					lastUpdated: '2026-12-09T18:45:00.000Z',
					changes: [{ type: 'Fax', newCount: 1, updatedCount: 0 }],
				},
			],
			[
				'voicemail.received',
				'/restapi/v1.0/account/37439510/extension/256440016/voicemail',
				{
					id: 1724099032090,
					type: 'VoiceMail',
					vmTranscriptionStatus: 'Completed',
				},
			],
			[
				'presence.changed',
				'/restapi/v1.0/account/37439510/extension/256440016/presence?detailedTelephonyState=true',
				{
					extensionId: '256440016',
					presenceStatus: 'Busy',
					telephonyStatus: 'OnHold',
				},
			],
			[
				'extensions.changed',
				'/restapi/v1.0/account/37439510/extension',
				{ extensionId: '256440099', eventType: 'Create' },
			],
		];
		for (const [action, event, body] of cases) {
			const result = await processWebhook(
				corsair(),
				headersFor(TOKEN),
				JSON.stringify({ ...SMS, event, body }),
			);
			expect(result).toMatchObject({ action, response: { success: true } });
		}
	});

	it('refuses a notification with another token or none', async () => {
		for (const headers of [headersFor(OTHER_TOKEN), headersFor()]) {
			const result = await processWebhook(
				corsair(),
				headers,
				JSON.stringify(SMS),
				undefined,
				{ plugin: 'ringcentral' },
			);
			expect(result.response).toMatchObject({
				success: false,
				statusCode: 401,
			});
		}
	});

	it('refuses everything when no token is stored', async () => {
		const result = await processWebhook(
			createCorsair({ plugins: [ringcentral({ key: ACCESS_TOKEN })] }),
			headersFor(TOKEN),
			JSON.stringify(SMS),
		);
		expect(result.response).toMatchObject({ success: false, statusCode: 401 });
	});

	it('skips the token check when Hub verified the delivery, and returns the body', async () => {
		const { webhooks } = createCorsair({
			plugins: [ringcentral({ key: ACCESS_TOKEN })],
		}).ringcentral;
		await expect(
			webhooks.messages.instant.handler({
				headers: headersFor(),
				rawBody: JSON.stringify(SMS),
				payload: {},
				hubVerified: true,
			}),
		).resolves.toMatchObject({
			success: true,
			data: {
				ownerId: '256440016',
				body: { subject: 'Is the 3 PM slot still free?' },
			},
		});
	});
});

describe('matchers', () => {
	it('claims validation requests and notifications sent with Verification-Token', () => {
		expect(
			matchRingCentralWebhook({
				headers: { 'validation-token': 'abc' },
				body: '',
			}),
		).toBe(true);
		expect(
			matchRingCentralWebhook({
				headers: headersFor(TOKEN),
				body: JSON.stringify(SMS),
			}),
		).toBe(true);
		expect(
			matchRingCentralWebhook({
				headers: headersFor(),
				body: JSON.stringify(SMS),
			}),
		).toBe(false);
		expect(
			matchRingCentralWebhook({
				headers: headersFor(TOKEN),
				body: JSON.stringify({ hello: 'world' }),
			}),
		).toBe(false);
	});

	it("routes each tenant by the subscription owner's extension id", () => {
		expect(
			matchRingCentralTenant({ headers: {}, body: JSON.stringify(SMS) }),
		).toEqual({ linkType: 'owner_id', externalId: '256440016' });
		expect(
			matchRingCentralTenant({
				headers: {},
				body: JSON.stringify({ ...SMS, ownerId: '3920014' }),
			}),
		).toEqual({ linkType: 'owner_id', externalId: '3920014' });
		expect(
			matchRingCentralTenant({
				headers: { 'validation-token': 'abc' },
				body: '',
			}),
		).toBeNull();
	});
});
