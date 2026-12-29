import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { pylon } from './index';
import {
	matchPylonDelivery,
	matchPylonWebhook,
	pylonWebhookSecrets,
	verifyPylonSignature,
} from './webhooks';

// Pylon's "Verifying webhooks" section (docs.usepylon.com/pylon-docs/developer/webhooks):
// X-Pylon-Signature-V2 is the hex HMAC-SHA256 of `<timestamp>.<raw body>`, keyed with
// the webhook's secret as a string; X-Pylon-Timestamp is Unix seconds, and a request more
// than 5 minutes off is rejected.
const SECRET = 'pylon_whsec_3f9a2c7e1b5d4086a9c2e7f1';
const NOW = 1_796_660_000;

// The payload example on the Webhooks page, filled in.
const BODY = JSON.stringify({
	issue_id: '8a3f6d21-4c7b-4e95-b0d8-1f2e3a4b5c6d',
	number: '1423',
	title: 'Export to CSV fails for large reports',
	tags: 'billing,export',
	requester_email: 'jane@acme.com',
	last_message_id: 'a1c3e5f7-9b0d-4f2a-8c4e-6a8b0c2d4e6f',
	last_message_html: '<p>Any update?</p>',
	last_message_author: 'Jane Doe',
});

function signed(
	body: string,
	secret = SECRET,
	timestamp = String(NOW),
): Record<string, string> {
	return {
		'content-type': 'application/json',
		'x-pylon-timestamp': timestamp,
		'x-pylon-signature-v2': createHmac('sha256', secret)
			.update(`${timestamp}.${body}`)
			.digest('hex'),
		// The legacy body-only signature Pylon still sends alongside.
		'x-pylon-signature': createHmac('sha256', secret)
			.update(body)
			.digest('hex'),
	};
}

beforeEach(() => {
	jest.spyOn(Date, 'now').mockReturnValue(NOW * 1000);
});
afterEach(() => jest.restoreAllMocks());

describe('verifyPylonSignature', () => {
	it('accepts the documented V2 signature over timestamp.body', () => {
		expect(
			verifyPylonSignature({ headers: signed(BODY), rawBody: BODY }, SECRET),
		).toBe(true);
	});

	it('matches the Node.js sample on the Webhooks page byte for byte', () => {
		const timestamp = String(NOW);
		const expected = createHmac('sha256', SECRET)
			.update(`${timestamp}.`)
			.update(Buffer.from(BODY))
			.digest('hex');
		expect(signed(BODY)['x-pylon-signature-v2']).toBe(expected);
	});

	it('rejects a changed body, another secret and a missing header', () => {
		const headers = signed(BODY);
		expect(
			verifyPylonSignature(
				{ headers, rawBody: BODY.replace('1423', '1424') },
				SECRET,
			),
		).toBe(false);
		expect(
			verifyPylonSignature({ headers, rawBody: BODY }, 'pylon_whsec_other'),
		).toBe(false);
		const { 'x-pylon-signature-v2': _dropped, ...legacyOnly } = headers;
		expect(
			verifyPylonSignature({ headers: legacyOnly, rawBody: BODY }, SECRET),
		).toBe(false);
		expect(verifyPylonSignature({ headers, rawBody: undefined }, SECRET)).toBe(
			false,
		);
		expect(verifyPylonSignature({ headers, rawBody: BODY }, '')).toBe(false);
	});

	it('rejects a timestamp more than five minutes off, either way', () => {
		for (const offset of [-301, 301]) {
			const timestamp = String(NOW + offset);
			expect(
				verifyPylonSignature(
					{ headers: signed(BODY, SECRET, timestamp), rawBody: BODY },
					SECRET,
				),
			).toBe(false);
		}
		const edge = String(NOW - 300);
		expect(
			verifyPylonSignature(
				{ headers: signed(BODY, SECRET, edge), rawBody: BODY },
				SECRET,
			),
		).toBe(true);
	});

	it('accepts any of several stored secrets (one per webhook)', () => {
		const second = 'pylon_whsec_9b1d5f3a7c2e4086b8d0f2a4';
		const stored = `${SECRET},\n ${second}`;
		expect(pylonWebhookSecrets(stored)).toEqual([SECRET, second]);
		expect(
			verifyPylonSignature(
				{ headers: signed(BODY, second), rawBody: BODY },
				stored,
			),
		).toBe(true);
	});

	it('rejects a signature that is not 64 hex digits', () => {
		const headers = { ...signed(BODY), 'x-pylon-signature-v2': 'abc' };
		expect(verifyPylonSignature({ headers, rawBody: BODY }, SECRET)).toBe(
			false,
		);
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

describe('matchPylonWebhook', () => {
	it('claims signed Pylon requests only', () => {
		expect(matchPylonWebhook({ headers: signed(BODY), body: BODY })).toBe(true);
		// A test sent while the webhook is still being created is unsigned.
		expect(
			matchPylonWebhook({
				headers: { 'content-type': 'application/json' },
				body: '{}',
			}),
		).toBe(false);
	});
});

describe('matchPylonDelivery', () => {
	it('matches on X-Pylon-Timestamp, which Hub keeps, not on a signature header', () => {
		const headers = hubRetryHeaders(BODY);
		expect(headers).toEqual({
			'content-type': 'application/json',
			'x-pylon-timestamp': String(NOW),
		});
		expect(matchPylonDelivery({ headers, body: BODY })).toBe(true);
		expect(
			matchPylonDelivery({
				headers: { 'content-type': 'application/json' },
				body: '{}',
			}),
		).toBe(false);
	});
});

describe('webhooks.delivery through processWebhook', () => {
	function corsair(secret = SECRET) {
		return createCorsair({
			plugins: [
				pylon({ key: 'pylon_api_8f3c2a91d7e4b6051c9e', webhookSecret: secret }),
			],
		});
	}

	it('returns the payload of a signed delivery', async () => {
		const result = await processWebhook(corsair(), signed(BODY), BODY);
		expect(result.plugin).toBe('pylon');
		expect(result.action).toBe('webhooks.delivery');
		expect(result.response).toMatchObject({ success: true });
	});

	it('refuses a delivery signed with another secret', async () => {
		const result = await processWebhook(
			corsair(),
			signed(BODY, 'pylon_whsec_other'),
			BODY,
		);
		expect(result.response).toMatchObject({ success: false, statusCode: 401 });
	});

	it("accepts the saved webhook's signed test ping", async () => {
		const ping = '{"data":{"type":"ping"}}';
		const result = await processWebhook(corsair(), signed(ping), ping);
		expect(result.response).toMatchObject({ success: true });
	});

	it('refuses an unsigned delivery unless Hub verified it, and keeps the payload as written', async () => {
		const { webhooks } = createCorsair({
			plugins: [
				pylon({ key: 'pylon_api_8f3c2a91d7e4b6051c9e', webhookSecret: SECRET }),
			],
		}).pylon;
		const headers = { 'x-pylon-timestamp': String(NOW) };
		await expect(
			webhooks.webhooks.delivery.handler({
				headers,
				rawBody: BODY,
				payload: {},
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		await expect(
			webhooks.webhooks.delivery.handler({
				headers,
				rawBody: BODY,
				payload: {},
				hubVerified: true,
			}),
		).resolves.toMatchObject({
			success: true,
			data: { number: '1423', tags: 'billing,export' },
		});
	});

	it('routes a Hub retry that carries no signature headers, with the plugin named', async () => {
		const result = await processWebhook(
			corsair(),
			hubRetryHeaders(BODY),
			BODY,
			undefined,
			{ plugin: 'pylon', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'pylon',
			action: 'webhooks.delivery',
			response: { success: true },
		});
	});

	it('refuses the same unsigned request when Hub did not verify it', async () => {
		const result = await processWebhook(
			corsair(),
			hubRetryHeaders(BODY),
			BODY,
			undefined,
			{ plugin: 'pylon' },
		);
		expect(result).toMatchObject({
			plugin: 'pylon',
			response: { success: false, statusCode: 401 },
		});
	});

	it('refuses a signed body that is not a JSON object', async () => {
		const body = '["not","an","object"]';
		const result = await processWebhook(corsair(), signed(body), body);
		expect(result.response).toMatchObject({ success: false, statusCode: 400 });
	});
});
