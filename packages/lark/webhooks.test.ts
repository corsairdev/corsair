import { createCipheriv, createHash } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import type { LarkContext } from './index';
import { lark } from './index';
import {
	decryptLarkEvent,
	larkWebhookSchemas,
	larkWebhookSecrets,
	larkWebhooksNested,
	matchLarkTenant,
	matchLarkWebhook,
	verifyLarkSignature,
	verifyLarkToken,
} from './webhooks';
import type { LarkEventType } from './webhooks/events';
import { LARK_EVENTS } from './webhooks/events';

// Event subscriptions (server-docs/event-subscription-guide) and the Node
// SDK's EventDispatcher: the Verification Token rides in `header.token`; with
// an Encrypt Key the body is `{ encrypt }` (AES-256-CBC, key = SHA-256 of the
// Encrypt Key, IV = the first 16 bytes) and `X-Lark-Signature` is the SHA-256
// of timestamp + nonce + Encrypt Key + body.

const VERIFICATION_TOKEN = 'vt-7Qm2Xc9Lk4Rb8Hd1Zp6Wn3Tf5Ys0Ga';
const ENCRYPT_KEY = 'ek-3Jd8Kw1Pz5Ln9Vq2Mx6Hc4Rt7Bs0Fy';
const SECRET = `${VERIFICATION_TOKEN}\n${ENCRYPT_KEY}`;

// The documented example of every event this plugin types (webhooks/event-examples.json).
const examples = require('./webhooks/event-examples.json') as Record<
	string,
	Record<string, unknown> & { header: Record<string, unknown> }
>;

function withToken(
	delivery: Record<string, unknown> & { header: Record<string, unknown> },
	token = VERIFICATION_TOKEN,
) {
	return { ...delivery, header: { ...delivery.header, token } };
}

function encrypt(value: unknown, key = ENCRYPT_KEY): string {
	const iv = Buffer.from('0f1e2d3c4b5a69788796a5b4c3d2e1f0', 'hex');
	const cipher = createCipheriv(
		'aes-256-cbc',
		createHash('sha256').update(key).digest(),
		iv,
	);
	return Buffer.concat([
		iv,
		cipher.update(JSON.stringify(value), 'utf8'),
		cipher.final(),
	]).toString('base64');
}

function signed(body: string, key = ENCRYPT_KEY) {
	const timestamp = '1733803200';
	const nonce = '1736245189';
	return {
		'content-type': 'application/json',
		'x-lark-request-timestamp': timestamp,
		'x-lark-request-nonce': nonce,
		'x-lark-signature': createHash('sha256')
			.update(timestamp + nonce + key + body)
			.digest('hex'),
	};
}

const JSON_HEADERS = { 'content-type': 'application/json' };

function corsair() {
	return createCorsair({ plugins: [lark({ webhookSecret: SECRET })] });
}

function context(key = SECRET): LarkContext {
	// `unknown` because a handler reads only the key from its context.
	return { key } as unknown as LarkContext;
}

// `unknown` because a handler takes any delivery body.
function request(
	body: unknown,
	headers: Record<string, string> = JSON_HEADERS,
) {
	const raw = typeof body === 'string' ? body : JSON.stringify(body);
	return { payload: JSON.parse(raw), rawBody: raw, headers };
}

const RECEIVED = withToken(examples['im.message.receive_v1'] ?? { header: {} });

describe('typed events', () => {
	it('has a documented example for every typed event', () => {
		expect(Object.keys(examples).sort()).toEqual(
			Object.keys(LARK_EVENTS).sort(),
		);
	});

	it.each(Object.keys(LARK_EVENTS) as LarkEventType[])(
		'routes and parses the documented %s example',
		async (type) => {
			const example = examples[type];
			if (!example) throw new Error(`no example for ${type}`);
			await expect(
				processWebhook(
					corsair(),
					JSON_HEADERS,
					JSON.stringify(withToken(example)),
				),
			).resolves.toMatchObject({
				plugin: 'lark',
				action: LARK_EVENTS[type].name,
				response: { success: true },
			});
		},
	);

	it('returns the delivery without its Verification Token', async () => {
		const result = await larkWebhooksNested.messages.received.handler(
			context(),
			request(RECEIVED),
		);
		expect(result.success).toBe(true);
		expect(JSON.stringify(result.data)).not.toContain(VERIFICATION_TOKEN);
		expect(result.data?.header.event_type).toBe('im.message.receive_v1');
	});

	it('refuses a wrong or missing Verification Token', async () => {
		for (const body of [
			withToken(RECEIVED, 'vt-somebody-else'),
			withToken(RECEIVED, ''),
			{ ...RECEIVED, header: { ...RECEIVED.header, token: undefined } },
		]) {
			await expect(
				processWebhook(corsair(), JSON_HEADERS, JSON.stringify(body)),
			).resolves.toMatchObject({
				action: 'messages.received',
				response: { success: false, statusCode: 401 },
			});
		}
	});

	it('refuses everything when no secret is stored', async () => {
		const result = await larkWebhooksNested.messages.received.handler(
			context(''),
			request(RECEIVED),
		);
		expect(result).toMatchObject({ success: false, statusCode: 401 });
	});

	it('takes a delivery the Hub already verified', async () => {
		await expect(
			processWebhook(
				createCorsair({ plugins: [lark()] }),
				JSON_HEADERS,
				JSON.stringify(withToken(RECEIVED, 'not-checked-here')),
				undefined,
				{ plugin: 'lark', hubVerified: true },
			),
		).resolves.toMatchObject({
			action: 'messages.received',
			response: { success: true },
		});
	});

	it('delivers a verified typed event whose fields drifted as events.other, with a 2xx (Y96)', async () => {
		// `content` as a number: Lark changed a field the typed schema checks.
		const drifted = JSON.parse(JSON.stringify(RECEIVED)) as {
			event: { message: Record<string, unknown> };
		};
		drifted.event.message.content = 42;
		await expect(
			processWebhook(corsair(), JSON_HEADERS, JSON.stringify(drifted)),
		).resolves.toMatchObject({
			action: 'events.other',
			response: { success: true },
		});
	});

	it("answers 400 only for a body that isn't Lark's event envelope", async () => {
		await expect(
			processWebhook(
				corsair(),
				JSON_HEADERS,
				JSON.stringify({ ...RECEIVED, event: 'not an object' }),
			),
		).resolves.toMatchObject({
			action: 'events.other',
			response: { success: false, statusCode: 400 },
		});
	});

	it('describes every typed webhook with its payload schema', () => {
		for (const entry of Object.values(LARK_EVENTS)) {
			expect(larkWebhookSchemas[entry.name]?.description).toContain(
				'Verification Token',
			);
		}
	});
});

describe('other events', () => {
	it('routes an event type the plugin has no schema for to events.other', async () => {
		const body = withToken({
			schema: '2.0',
			header: {
				event_id: 'f7984f25108f8137722bb63cee927e66',
				event_type: 'vc.meeting.meeting_started_v1',
				create_time: '1733803200000',
				app_id: 'cli_a5f0c2e9d4b81013',
				tenant_key: '736588c9260f175d',
			},
			event: { meeting: { id: '6911188411934433028' } },
		});
		await expect(
			processWebhook(corsair(), JSON_HEADERS, JSON.stringify(body)),
		).resolves.toMatchObject({
			action: 'events.other',
			response: { success: true },
		});
	});

	it('routes a 1.0 event_callback to events.other and checks its token', async () => {
		const body = {
			uuid: '41b5f371157e3a45f7e3d0b4bbc2c3ba',
			token: VERIFICATION_TOKEN,
			ts: '1733803200.123',
			type: 'event_callback',
			event: {
				app_id: 'cli_a5f0c2e9d4b81013',
				type: 'approval_instance',
				instance_code: '81D31358-93AF-92D6-7425-01A5D67C4E71',
			},
		};
		await expect(
			processWebhook(corsair(), JSON_HEADERS, JSON.stringify(body)),
		).resolves.toMatchObject({
			action: 'events.other',
			response: { success: true },
		});
		await expect(
			processWebhook(
				corsair(),
				JSON_HEADERS,
				JSON.stringify({ ...body, token: 'vt-wrong' }),
			),
		).resolves.toMatchObject({
			action: 'events.other',
			response: { success: false, statusCode: 401 },
		});
	});
});

describe('Request URL check', () => {
	it('echoes the challenge', async () => {
		const result = await processWebhook(
			corsair(),
			JSON_HEADERS,
			JSON.stringify({
				challenge: 'ajls384kdjx98XX',
				token: VERIFICATION_TOKEN,
				type: 'url_verification',
			}),
		);
		expect(result).toMatchObject({
			action: 'events.challenge',
			returnToSender: { challenge: 'ajls384kdjx98XX' },
		});
	});

	it('does not echo an oversized challenge', async () => {
		const result = await larkWebhooksNested.events.challenge.handler(
			context(),
			request({ challenge: 'x'.repeat(600), type: 'url_verification' }),
		);
		expect(result).toEqual({ success: true, data: { answered: false } });
	});
});

describe('encrypted deliveries', () => {
	const body = JSON.stringify({ encrypt: encrypt(RECEIVED) });

	it('checks the signature, decrypts and names the typed webhook', async () => {
		const result = await larkWebhooksNested.events.encrypted.handler(
			context(),
			request(body, signed(body)),
		);
		expect(result).toMatchObject({
			success: true,
			data: {
				kind: 'event',
				eventType: 'im.message.receive_v1',
				webhook: 'messages.received',
			},
		});
		expect(JSON.stringify(result.data)).not.toContain(VERIFICATION_TOKEN);
		await expect(
			processWebhook(corsair(), signed(body), body),
		).resolves.toMatchObject({
			action: 'events.encrypted',
			response: { success: true },
		});
	});

	it('refuses a wrong signature, or one made with another key', async () => {
		const headers = { ...signed(body), 'x-lark-signature': 'ab'.repeat(32) };
		await expect(
			processWebhook(corsair(), headers, body),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		await expect(
			processWebhook(corsair(), signed(body, 'ek-someone-else'), body),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	});

	it('refuses an unsigned event, unless the Hub verified it', async () => {
		const headers = {
			'content-type': 'application/json',
			'x-lark-request-timestamp': '1733803200',
		};
		await expect(
			processWebhook(corsair(), headers, body),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		// Hub keeps no signature header for a retry; it checked the original.
		await expect(
			processWebhook(corsair(), JSON_HEADERS, body, undefined, {
				plugin: 'lark',
				hubVerified: true,
			}),
		).resolves.toMatchObject({
			action: 'events.encrypted',
			response: { success: true },
		});
	});

	it('answers an encrypted Request URL check only with the right key', async () => {
		const challenge = JSON.stringify({
			encrypt: encrypt({
				challenge: 'enc-challenge-55',
				token: VERIFICATION_TOKEN,
				type: 'url_verification',
			}),
		});
		const result = await larkWebhooksNested.events.encrypted.handler(
			context(),
			request(challenge),
		);
		expect(result).toMatchObject({
			success: true,
			returnToSender: { challenge: 'enc-challenge-55' },
			data: { kind: 'challenge' },
		});
		const other = JSON.stringify({
			encrypt: encrypt(
				{ challenge: 'enc-challenge-55', type: 'url_verification' },
				'ek-someone-else',
			),
		});
		await expect(
			larkWebhooksNested.events.encrypted.handler(context(), request(other)),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	});

	it('decrypts with the Encrypt Key only', () => {
		const cipher = encrypt({ hello: 'lark' });
		expect(decryptLarkEvent(cipher, ENCRYPT_KEY)).toEqual({ hello: 'lark' });
		expect(decryptLarkEvent(cipher, 'ek-someone-else')).toBeUndefined();
		expect(decryptLarkEvent('bm90IGEgY2lwaGVy', ENCRYPT_KEY)).toBeUndefined();
	});

	it('reads one secret per line and compares each whole, spaces included (Y90)', () => {
		expect(
			larkWebhookSecrets(` ${VERIFICATION_TOKEN}\r\n${ENCRYPT_KEY} \n`),
		).toEqual([VERIFICATION_TOKEN, ENCRYPT_KEY]);
		const spaced = 'vt harbor, north';
		const body = (token: string) => ({ schema: '2.0', header: { token } });
		expect(verifyLarkToken(body(spaced), spaced)).toBe(true);
		for (const part of ['vt', 'harbor,', 'harbor', 'north']) {
			expect(verifyLarkToken(body(part), spaced)).toBe(false);
		}
	});

	it('signs the raw body exactly as sent', () => {
		const raw = `{"encrypt": "${encrypt(RECEIVED)}"}`;
		expect(
			verifyLarkSignature(
				{ headers: signed(raw), payload: JSON.parse(raw), rawBody: raw },
				ENCRYPT_KEY,
			),
		).toBe(true);
		expect(
			verifyLarkSignature(
				{ headers: signed(raw), payload: JSON.parse(raw), rawBody: `${raw} ` },
				ENCRYPT_KEY,
			),
		).toBe(false);
	});
});

describe('matchers', () => {
	it('claims a challenge, a Lark-signed encrypted body, or an event naming a cli_ app', () => {
		expect(
			matchLarkWebhook({
				headers: {},
				body: { type: 'url_verification', challenge: 'c' },
			}),
		).toBe(true);
		expect(
			matchLarkWebhook({
				headers: { 'x-lark-request-timestamp': '1' },
				body: { encrypt: 'abc' },
			}),
		).toBe(true);
		expect(matchLarkWebhook({ headers: {}, body: { encrypt: 'abc' } })).toBe(
			false,
		);
		expect(matchLarkWebhook({ headers: {}, body: RECEIVED })).toBe(true);
		expect(
			matchLarkWebhook({
				headers: {},
				body: { ...RECEIVED, header: { ...RECEIVED.header, app_id: 'x' } },
			}),
		).toBe(false);
		expect(matchLarkWebhook({ headers: {}, body: { type: 'push' } })).toBe(
			false,
		);
	});

	it("links an event to the account that stores the event's App ID", () => {
		expect(matchLarkTenant({ headers: {}, body: RECEIVED })).toEqual({
			linkType: 'app_id',
			externalId: (RECEIVED.header as Record<string, unknown>).app_id,
		});
		expect(
			matchLarkTenant({ headers: {}, body: { encrypt: 'abc' } }),
		).toBeNull();
	});
});
