import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { pipedream } from './index';
import {
	matchPipedreamTenantWebhook,
	matchPipedreamWebhook,
	parsePipedreamSignature,
	pipedreamWebhooks,
	verifyPipedreamSignature,
} from './webhooks';

// Trigger deliveries as Pipedream documents them
// (https://pipedream.com/docs/connect/webhooks): the body is the event the
// trigger emitted, and `x-pd-signature: t=<unix seconds>,v1=<hex>` is the
// HMAC-SHA256 of `<t>.<raw body>` keyed with the webhook's signing key,
// checked against a five-minute window. Signatures here are computed.

const KEY = 'pd-signing-key 7Qe2 Lm9x';
const PROJECT = 'proj_BgsRyvp';
const now = () => Math.floor(Date.now() / 1000);

const EVENT = {
	id: 'row-1765180800-42',
	sheetId: '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms',
	row: ['2026-12-08', 'Acme Ltd', '1200.00'],
	rowNumber: 42,
};

function sign(body: string, key = KEY, t = now()) {
	const hex = createHmac('sha256', key).update(`${t}.${body}`).digest('hex');
	return `t=${t},v1=${hex}`;
}

function delivery(payload: unknown = EVENT, key = KEY, t = now()) {
	const body = JSON.stringify(payload);
	return {
		body,
		headers: {
			'content-type': 'application/json',
			'x-pd-signature': sign(body, key, t),
		},
	};
}

describe('signature', () => {
	it('accepts the HMAC of `t.body` under the whole signing key', () => {
		const body = JSON.stringify(EVENT);
		expect(verifyPipedreamSignature(body, sign(body), KEY)).toBe(true);
		// The key is used whole, spaces and all (Y90).
		expect(
			verifyPipedreamSignature(body, sign(body, 'pd-signing-key'), KEY),
		).toBe(false);
		expect(verifyPipedreamSignature(body, sign(body), 'pd-signing-key')).toBe(
			false,
		);
		expect(verifyPipedreamSignature(`${body} `, sign(body), KEY)).toBe(false);
	});

	it('refuses a signature older or newer than five minutes', () => {
		const body = JSON.stringify(EVENT);
		expect(
			verifyPipedreamSignature(body, sign(body, KEY, now() - 290), KEY),
		).toBe(true);
		expect(
			verifyPipedreamSignature(body, sign(body, KEY, now() - 310), KEY),
		).toBe(false);
		expect(
			verifyPipedreamSignature(body, sign(body, KEY, now() + 310), KEY),
		).toBe(false);
	});

	it('accepts any v1 in the header, as while a key is being replaced', () => {
		const body = JSON.stringify(EVENT);
		const t = now();
		const old = createHmac('sha256', 'pd-old-key')
			.update(`${t}.${body}`)
			.digest('hex');
		const current = createHmac('sha256', KEY)
			.update(`${t}.${body}`)
			.digest('hex');
		expect(
			verifyPipedreamSignature(body, `t=${t},v1=${old},v1=${current}`, KEY),
		).toBe(true);
		expect(parsePipedreamSignature(`t=${t},v1=${old},v1=${current}`)).toEqual({
			timestamp: t,
			signatures: [old, current],
		});
	});

	it('refuses a header without a timestamp or a v1 signature', () => {
		const body = JSON.stringify(EVENT);
		const hex = createHmac('sha256', KEY).update(body).digest('hex');
		expect(verifyPipedreamSignature(body, `v1=${hex}`, KEY)).toBe(false);
		expect(verifyPipedreamSignature(body, `t=${now()}`, KEY)).toBe(false);
		expect(verifyPipedreamSignature(body, undefined, KEY)).toBe(false);
		expect(verifyPipedreamSignature(body, sign(body), '')).toBe(false);
	});
});

describe('matching', () => {
	it('knows a Pipedream delivery by its signature header or its project query', () => {
		const { headers, body } = delivery();
		expect(matchPipedreamWebhook({ headers, body } as never)).toBe(true);
		expect(
			matchPipedreamWebhook({
				headers: { 'content-type': 'application/json' },
				body,
				query: { project_id: PROJECT },
			} as never),
		).toBe(true);
		expect(
			matchPipedreamWebhook({
				headers: { 'content-type': 'application/json' },
				body,
			} as never),
		).toBe(false);
	});

	it('routes a delivery by the project its webhook URL names', () => {
		expect(
			matchPipedreamTenantWebhook({
				headers: {},
				body: EVENT,
				query: { project_id: PROJECT },
			} as never),
		).toEqual({ linkType: 'project_id', externalId: PROJECT });
		// Anything but a Pipedream project id routes nowhere.
		for (const project of ['', 'proj_', 'proj_a/../b', 'acme']) {
			expect(
				matchPipedreamTenantWebhook({
					headers: {},
					body: EVENT,
					query: { project_id: project },
				} as never),
			).toBeNull();
		}
	});
});

describe('processWebhook', () => {
	const corsair = () =>
		createCorsair({ plugins: [pipedream({ webhookSecret: KEY })] });

	it('accepts a signed trigger event and keeps every field', async () => {
		const { headers, body } = delivery();
		await expect(
			processWebhook(corsair(), headers, body, { project_id: PROJECT }),
		).resolves.toMatchObject({
			plugin: 'pipedream',
			action: 'triggers.event',
			response: { success: true },
		});
		const parsed = await pipedreamWebhooks.triggers.event.handler(
			{ key: KEY } as never,
			{ headers, body, rawBody: body } as never,
		);
		expect(parsed).toMatchObject({ success: true, data: EVENT });
	});

	it('accepts an event that is a list', async () => {
		const parsed = await pipedreamWebhooks.triggers.event.handler(
			{ key: KEY } as never,
			{ ...delivery([1, 2]), rawBody: JSON.stringify([1, 2]) } as never,
		);
		expect(parsed).toMatchObject({ success: true, data: [1, 2] });
	});

	it('refuses a delivery signed with another key (401)', async () => {
		const { headers, body } = delivery(EVENT, 'pd-other-key');
		await expect(
			processWebhook(corsair(), headers, body, { project_id: PROJECT }),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	});

	it('answers 503 when no signing key is stored, so the failure is ours (Y96)', async () => {
		const { headers, body } = delivery();
		await expect(
			pipedreamWebhooks.triggers.event.handler(
				{ key: '' } as never,
				{
					headers,
					body,
					rawBody: body,
				} as never,
			),
		).resolves.toMatchObject({ success: false, statusCode: 503 });
	});

	it('refuses a signed body that is not a JSON event (400)', async () => {
		const body = 'not json';
		await expect(
			pipedreamWebhooks.triggers.event.handler(
				{ key: KEY } as never,
				{
					headers: { 'x-pd-signature': sign(body) },
					body,
					rawBody: body,
				} as never,
			),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	});

	it('takes a delivery Hub verified, and refuses the same unsigned body otherwise', async () => {
		const body = JSON.stringify(EVENT);
		const hook = pipedreamWebhooks.triggers.event;
		await expect(
			hook.handler(
				{ key: '' } as never,
				{
					headers: {},
					body,
					rawBody: body,
					hubVerified: true,
				} as never,
			),
		).resolves.toMatchObject({ success: true });
		await expect(
			hook.handler(
				{ key: KEY } as never,
				{
					headers: {},
					body,
					rawBody: body,
				} as never,
			),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	});
});
