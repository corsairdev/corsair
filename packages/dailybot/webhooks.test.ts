import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { dailybot } from './index';
import {
	matchDailybotTenantWebhook,
	matchDailybotWebhook,
	verifyDailybotSignature,
} from './webhooks';

// Dailybot's "Interactive callback URLs" section (dailybot.com/developers/api/messaging):
// X-Dailybot-Signature is `t=<unix>, v1=<hex>`, the HMAC-SHA256 of `<t>.<raw body>` keyed
// with the organization's callback signing secret decoded from base64url; a timestamp more
// than 300 seconds off is refused.
const SECRET = 'q8V2mLx4Tn0bR7sYc1Wk3HfJ9pZd6GeA5uNiOvXy-_E';
const NOW = 1_796_660_000;
const KEY = 'dbk_live_6f2a9c1e7b3d4a8f0e5c2b9d';
const ORG_UUID = 'ba2371a9-81c7-4132-b9c4-a338561ec3a0';

// The "Callback POST body" example, filled in.
const CLICK = JSON.stringify({
	event: 'button_click',
	bot_message_id: '$db/ae007b43-dde2-4fa9-bce3-71fb0975a249',
	button: { id: '$btn/7c1f0e2a', value: 'approve' },
	user: {
		id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
		email: 'juan@acme.example',
		display_name: 'Juan Perez',
		external_id: 'U01ABCDEFG',
	},
	organization: { id: ORG_UUID, name: 'Acme Corp' },
	platform: 'slack',
	channel: { id: 'D0123456', type: 'im' },
	modal_fields: null,
	metadata: { campaign: 'coffee-approvals' },
	sent_at: '2026-12-08T14:30:00Z',
	clicked_at: '2026-12-08T14:31:12Z',
});

// The "Modal-submit POST body" example, filled in.
const SUBMIT = JSON.stringify({
	...JSON.parse(CLICK),
	event: 'modal_submit',
	button: { id: '$btn/2d9e4b1c', value: 'feedback' },
	channel: { id: 'C04RETRO', type: 'channel' },
	modal_fields: {
		sentiment_note: 'Retro was great, ship-per-day cadence is working.',
	},
	metadata: {},
});

function signed(
	body: string,
	secret = SECRET,
	timestamp = String(NOW),
	event = (JSON.parse(body) as { event?: string }).event ?? 'button_click',
): Record<string, string> {
	const v1 = createHmac('sha256', Buffer.from(secret, 'base64url'))
		.update(`${timestamp}.${body}`)
		.digest('hex');
	return {
		'content-type': 'application/json',
		'user-agent': 'Dailybot-Chatbot/1.0',
		'x-dailybot-event': event,
		'x-dailybot-delivery': '5e2d8a41-3c7b-4f19-9e0d-6b2a1c4f8e73',
		'x-dailybot-timestamp': timestamp,
		'x-dailybot-signature': `t=${timestamp}, v1=${v1}`,
	};
}

beforeEach(() => {
	jest.spyOn(Date, 'now').mockReturnValue(NOW * 1000);
});
afterEach(() => jest.restoreAllMocks());

describe('verifyDailybotSignature', () => {
	it('accepts the documented signature over t.body', () => {
		expect(
			verifyDailybotSignature(
				{ headers: signed(CLICK), rawBody: CLICK },
				SECRET,
			),
		).toBe(true);
	});

	it('matches the Node.js sample on the messaging page (secret decoded from base64url)', () => {
		// The page's verify(rawBody, sigHeader, secretB64), step by step.
		const header = signed(CLICK)['x-dailybot-signature'] ?? '';
		const parts = Object.fromEntries(
			header.split(',').map((s) => s.trim().split('=')),
		);
		const ts = Number.parseInt(parts.t ?? '', 10);
		const expected = createHmac('sha256', Buffer.from(SECRET, 'base64url'))
			.update(`${ts}.${CLICK}`)
			.digest('hex');
		expect(parts.v1).toBe(expected);
		// The Python sample's urlsafe_b64decode(secret + '==') is the same key.
		expect(Buffer.from(`${SECRET}==`, 'base64url')).toEqual(
			Buffer.from(SECRET, 'base64url'),
		);
		// Keyed with the secret's text instead of its bytes, the check fails.
		const wrong = createHmac('sha256', SECRET)
			.update(`${ts}.${CLICK}`)
			.digest('hex');
		const headers = {
			...signed(CLICK),
			'x-dailybot-signature': `t=${ts}, v1=${wrong}`,
		};
		expect(verifyDailybotSignature({ headers, rawBody: CLICK }, SECRET)).toBe(
			false,
		);
	});

	it('rejects a changed body, another secret and a missing header', () => {
		const headers = signed(CLICK);
		expect(
			verifyDailybotSignature(
				{ headers, rawBody: CLICK.replace('approve', 'deny') },
				SECRET,
			),
		).toBe(false);
		expect(
			verifyDailybotSignature(
				{ headers, rawBody: CLICK },
				'b3RoZXItb3JnLXNlY3JldA',
			),
		).toBe(false);
		const { 'x-dailybot-signature': _dropped, ...unsigned } = headers;
		expect(
			verifyDailybotSignature({ headers: unsigned, rawBody: CLICK }, SECRET),
		).toBe(false);
		expect(
			verifyDailybotSignature({ headers, rawBody: undefined }, SECRET),
		).toBe(false);
		expect(verifyDailybotSignature({ headers, rawBody: CLICK }, '')).toBe(
			false,
		);
	});

	it('rejects a timestamp more than five minutes off, either way', () => {
		for (const offset of [-301, 301]) {
			const timestamp = String(NOW + offset);
			expect(
				verifyDailybotSignature(
					{ headers: signed(CLICK, SECRET, timestamp), rawBody: CLICK },
					SECRET,
				),
			).toBe(false);
		}
		const edge = String(NOW - 300);
		expect(
			verifyDailybotSignature(
				{ headers: signed(CLICK, SECRET, edge), rawBody: CLICK },
				SECRET,
			),
		).toBe(true);
	});

	it('rejects a v1 that is not 64 hex digits and a t that is not a number', () => {
		const good = signed(CLICK);
		for (const value of [
			`t=${NOW}, v1=abc`,
			`t=soon, v1=${'0'.repeat(64)}`,
			`v1=${'0'.repeat(64)}`,
		]) {
			expect(
				verifyDailybotSignature(
					{
						headers: { ...good, 'x-dailybot-signature': value },
						rawBody: CLICK,
					},
					SECRET,
				),
			).toBe(false);
		}
	});
});

// Hub stores a delivery's headers for retries without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER).
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

function hubRetryHeaders(body: string): Record<string, string> {
	return Object.fromEntries(
		Object.entries(signed(body)).filter(
			([name]) => !HUB_UNSTORED_HEADER.test(name),
		),
	);
}

describe('matchers', () => {
	it('claims signed Dailybot callbacks only when no plugin is named', () => {
		expect(matchDailybotWebhook({ headers: signed(CLICK), body: CLICK })).toBe(
			true,
		);
		expect(
			matchDailybotWebhook({ headers: signed(SUBMIT), body: SUBMIT }),
		).toBe(true);
		expect(
			matchDailybotWebhook({ headers: hubRetryHeaders(CLICK), body: CLICK }),
		).toBe(false);
		const other = JSON.stringify({ event: 'checkin.completed' });
		expect(matchDailybotWebhook({ headers: signed(other), body: other })).toBe(
			false,
		);
	});

	it('refuses a body that relabels the event named in X-Dailybot-Event', () => {
		const headers = { ...signed(CLICK), 'x-dailybot-event': 'modal_submit' };
		expect(matchDailybotWebhook({ headers, body: CLICK })).toBe(false);
	});

	it("routes by the body's organization.id", () => {
		expect(matchDailybotTenantWebhook({ headers: {}, body: CLICK })).toEqual({
			linkType: 'organization_id',
			externalId: ORG_UUID,
		});
		const noOrg = JSON.stringify({ event: 'button_click', organization: null });
		expect(matchDailybotTenantWebhook({ headers: {}, body: noOrg })).toBeNull();
		expect(
			matchDailybotTenantWebhook({
				headers: {},
				body: { event: 'other', organization: { id: ORG_UUID } },
			}),
		).toBeNull();
	});
});

describe('callbacks through processWebhook', () => {
	function corsair(secret = SECRET) {
		return createCorsair({
			plugins: [dailybot({ key: KEY, webhookSecret: secret })],
		});
	}

	it('routes a signed button click to buttons.clicked', async () => {
		const result = await processWebhook(corsair(), signed(CLICK), CLICK);
		expect(result).toMatchObject({
			plugin: 'dailybot',
			action: 'buttons.clicked',
			response: { success: true },
		});
	});

	it('routes a signed modal submit to modals.submitted', async () => {
		const result = await processWebhook(corsair(), signed(SUBMIT), SUBMIT);
		expect(result).toMatchObject({
			plugin: 'dailybot',
			action: 'modals.submitted',
			response: { success: true },
		});
	});

	it('refuses a callback signed with another secret', async () => {
		const result = await processWebhook(
			corsair(),
			signed(CLICK, 'b3RoZXItb3JnLXNlY3JldA'),
			CLICK,
		);
		expect(result.response).toMatchObject({ success: false, statusCode: 401 });
	});

	it('refuses an unsigned callback unless Hub verified it, and returns the fields', async () => {
		const { webhooks } = corsair().dailybot;
		const headers = hubRetryHeaders(CLICK);
		await expect(
			webhooks.buttons.clicked.handler({
				headers,
				rawBody: CLICK,
				payload: {},
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		await expect(
			webhooks.modals.submitted.handler({
				headers: hubRetryHeaders(SUBMIT),
				rawBody: SUBMIT,
				payload: {},
				hubVerified: true,
			}),
		).resolves.toMatchObject({
			success: true,
			data: {
				event: 'modal_submit',
				button: { value: 'feedback' },
				modal_fields: { sentiment_note: expect.stringContaining('Retro') },
			},
		});
	});

	it('routes a Hub retry that carries no signature headers, with the plugin named', async () => {
		const headers = hubRetryHeaders(CLICK);
		expect(Object.keys(headers)).not.toContain('x-dailybot-signature');
		const result = await processWebhook(corsair(), headers, CLICK, undefined, {
			plugin: 'dailybot',
			hubVerified: true,
		});
		expect(result).toMatchObject({
			plugin: 'dailybot',
			action: 'buttons.clicked',
			response: { success: true },
		});
	});

	it('refuses the same unsigned request when Hub did not verify it', async () => {
		const result = await processWebhook(
			corsair(),
			hubRetryHeaders(CLICK),
			CLICK,
			undefined,
			{
				plugin: 'dailybot',
			},
		);
		expect(result).toMatchObject({
			plugin: 'dailybot',
			response: { success: false, statusCode: 401 },
		});
	});

	it('refuses a signed body that is not a callback', async () => {
		const body = JSON.stringify({ event: 'button_click', button: 'approve' });
		const result = await processWebhook(corsair(), signed(body), body);
		expect(result.response).toMatchObject({ success: false, statusCode: 400 });
	});
});
