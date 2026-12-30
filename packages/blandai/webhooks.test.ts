import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { blandai } from './index';
import {
	blandaiWebhookSchemas,
	matchBlandaiWebhook,
	verifyBlandaiWebhookSignature,
} from './webhooks';

const SECRET = 'whsec_bland_test_0001';
const CALL = 'c5f6b7e8-1a2b-4c3d-9e8f-0a1b2c3d4e5f';

// https://docs.bland.ai/tutorials/post-call-webhooks: the call record (trimmed).
const completed = {
	call_id: CALL,
	c_id: CALL,
	completed: true,
	status: 'completed',
	queue_status: 'complete',
	to: '+14155550100',
	from: '+14155550199',
	inbound: false,
	call_length: 0.8,
	price: 0.112,
	summary: 'The caller confirmed the appointment.',
	concatenated_transcript: 'assistant: Hello\n user: Hi',
	transcripts: [{ id: 1, text: 'Hello', user: 'assistant' }],
	variables: { now: 'Monday' },
	recording_url: null,
	error_message: null,
};
// An in-call event picked with `webhook_events`.
const liveEvent = {
	call_id: CALL,
	category: 'call',
	message: 'Call started',
	log_level: 'info',
};
// A follow-up delivery after the call webhook.
const followUp = {
	call_id: CALL,
	event_type: 'dispositions',
	timestamp: '2026-12-08T10:02:00Z',
	agent_dispositions: [{ disposition_id: 'd1', value: 'booked' }],
};

function sign(body: string, secret = SECRET): string {
	return createHmac('sha256', secret).update(body, 'utf8').digest('hex');
}

function delivery(
	payload: unknown,
	options: { secret?: string; raw?: string } = {},
) {
	const rawBody = options.raw ?? JSON.stringify(payload);
	return {
		headers: {
			'content-type': 'application/json',
			'x-webhook-signature': sign(rawBody, options.secret),
		} as Record<string, string>,
		rawBody,
	};
}

describe('verifyBlandaiWebhookSignature', () => {
	it('accepts the HMAC of the raw body', () => {
		expect(verifyBlandaiWebhookSignature(delivery(completed), SECRET)).toEqual({
			valid: true,
		});
	});

	// Bland's example signs JSON.stringify(req.body): a pretty-printed delivery
	// still matches its compact form.
	it('accepts the HMAC of the compact JSON', () => {
		const raw = JSON.stringify(completed, null, 2);
		const request = {
			headers: { 'X-Webhook-Signature': sign(JSON.stringify(completed)) },
			rawBody: raw,
		};
		expect(verifyBlandaiWebhookSignature(request, SECRET)).toEqual({
			valid: true,
		});
	});

	it('refuses a wrong secret, a changed body and a missing or malformed header', () => {
		expect(
			verifyBlandaiWebhookSignature(
				delivery(completed, { secret: 'other' }),
				SECRET,
			),
		).toEqual({ valid: false, error: 'Invalid Bland webhook signature' });
		const changed = delivery(completed);
		changed.rawBody = JSON.stringify({ ...completed, price: 0 });
		expect(verifyBlandaiWebhookSignature(changed, SECRET).valid).toBe(false);
		expect(
			verifyBlandaiWebhookSignature({ headers: {}, rawBody: '{}' }, SECRET),
		).toEqual({ valid: false, error: 'Missing X-Webhook-Signature header' });
		expect(
			verifyBlandaiWebhookSignature(
				{ headers: { 'x-webhook-signature': 'sha256=abc' }, rawBody: '{}' },
				SECRET,
			),
		).toEqual({
			valid: false,
			error: 'Bland webhook signature is not hex SHA-256',
		});
	});

	it('fails closed without a secret, and trusts a Hub-verified delivery', () => {
		expect(
			verifyBlandaiWebhookSignature(delivery(completed), undefined),
		).toMatchObject({
			valid: false,
			error: expect.stringContaining('No Bland webhook signing secret'),
		});
		expect(
			verifyBlandaiWebhookSignature(
				{ headers: {}, hubVerified: true },
				undefined,
			),
		).toEqual({ valid: true });
	});
});

describe('matchBlandaiWebhook', () => {
	it('needs the signature header and a Bland body', () => {
		const request = delivery(completed);
		expect(
			matchBlandaiWebhook({ headers: request.headers, body: request.rawBody }),
		).toBe(true);
		expect(matchBlandaiWebhook({ headers: {}, body: request.rawBody })).toBe(
			false,
		);
		expect(
			matchBlandaiWebhook({
				headers: request.headers,
				body: JSON.stringify({ id: 'evt_1', type: 'other' }),
			}),
		).toBe(false);
	});
});

describe('processWebhook', () => {
	const corsair = () =>
		createCorsair({ plugins: [blandai({ webhookSecret: SECRET })] });

	it.each([
		['calls.completed', completed],
		['calls.liveEvent', liveEvent],
		['calls.followUp', followUp],
	])('routes a signed %s delivery', async (action, payload) => {
		const request = delivery(payload);
		const result = await processWebhook(
			corsair(),
			request.headers,
			request.rawBody,
		);
		expect(result).toMatchObject({
			plugin: 'blandai',
			action,
			response: { success: true },
		});
	});

	it('answers 401 for a delivery signed with another secret', async () => {
		const request = delivery(completed, { secret: 'someone-else' });
		const result = await processWebhook(
			corsair(),
			request.headers,
			request.rawBody,
		);
		expect(result.response).toMatchObject({ success: false, statusCode: 401 });
	});

	it('answers 401 when no secret is set', async () => {
		const request = delivery(completed);
		const result = await processWebhook(
			createCorsair({ plugins: [blandai()] }),
			request.headers,
			request.rawBody,
		);
		expect(result.response).toMatchObject({
			success: false,
			statusCode: 401,
			error: expect.stringContaining('No Bland webhook signing secret'),
		});
	});

	it('documents each event', () => {
		expect(Object.keys(blandaiWebhookSchemas).sort()).toEqual([
			'calls.completed',
			'calls.followUp',
			'calls.liveEvent',
		]);
	});
});

// Rule 21: Hub stores a delivery's headers for retries without those matching this
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER) and names the plugin when it
// replays one, so a retry has to route on the body alone.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

describe('Hub retries', () => {
	it.each([
		['calls.completed', completed],
		['calls.liveEvent', liveEvent],
		['calls.followUp', followUp],
	])(
		'routes a Hub retry of %s without the signature header',
		async (action, payload) => {
			const request = delivery(payload);
			const retry = Object.fromEntries(
				Object.entries(request.headers).filter(
					([name]) => !HUB_UNSTORED_HEADER.test(name),
				),
			);
			expect(Object.keys(retry)).toEqual(['content-type']);
			const result = await processWebhook(
				createCorsair({ plugins: [blandai()] }),
				retry,
				request.rawBody,
				undefined,
				{ plugin: 'blandai', hubVerified: true },
			);
			expect(result).toMatchObject({
				plugin: 'blandai',
				action,
				response: { success: true },
			});
		},
	);
});
