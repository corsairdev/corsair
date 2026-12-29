import { createHmac } from 'node:crypto';
import type { HeyPocketContext } from './index';
import { heypocket } from './index';
import {
	heyPocketEventName,
	heyPocketWebhookSchemas,
	heyPocketWebhooksNested,
	matchHeyPocketWebhook,
	verifyHeyPocketSignature,
} from './webhooks';

// Bodies shaped like real deliveries to a test webhook (12-01): `test` from the
// app's Test button and summary.completed after an upload. Pocket sends
// `summarizations` as a list in both, although the docs show an object keyed
// by summarization id; the schema takes either.

const SECRET =
	'51fad1e0c0ffee00000000000000000000000000000000000000000000000000';
const NOW = 1_796_065_166_399;

const summaryCompleted = JSON.stringify({
	event: 'summary.completed',
	timestamp: '2026-11-30T19:01:40.772Z',
	user: { id: 'user_abc123', email: 'ada@example.com' },
	recording: {
		id: '31096f39-ab79-4ffa-b746-d96aaff39122',
		title: 'Corsair plugin test',
		duration: 8,
		recordingAt: '2026-11-30T19:00:09.078Z',
		createdAt: '2026-11-30 19:00:09.078351',
	},
	summarizations: [
		{
			id: '98d022a8',
			summarizationId: '6cb3065a',
			settings: { modelId: 'gemini3FlashPreview', themeId: 'auto_detect' },
			summary: { markdown: 'The team plans to ship on Friday.' },
			actionItems: [
				{ id: 'write-docs-ada', title: 'Write docs', status: 'TODO' },
			],
		},
	],
	transcript: [
		{ speaker: 'SPEAKER_00', text: 'Hello team.', start: 0, end: 0.88 },
	],
});

function sign(body: string, timestamp = String(NOW), secret = SECRET) {
	return createHmac('sha256', secret)
		.update(`${timestamp}.${body}`)
		.digest('hex');
}

function request(body: string, headers: Record<string, string> = {}) {
	return {
		headers: {
			'content-type': 'application/json',
			'user-agent': 'HeyPocket-Webhook/1.0',
			'x-heypocket-timestamp': String(NOW),
			'x-heypocket-signature': sign(body),
			...headers,
		},
		body: JSON.parse(body),
		payload: JSON.parse(body),
		rawBody: body,
	};
}

function ctx(): HeyPocketContext {
	// `unknown` because the webhook handler reads only the key (the signing secret).
	return { key: SECRET } as unknown as HeyPocketContext;
}

describe('signature', () => {
	it('accepts the documented scheme: HMAC-SHA256 of timestamp.body', () => {
		expect(
			verifyHeyPocketSignature(request(summaryCompleted), SECRET, NOW),
		).toBe(true);
	});

	it('refuses a wrong secret, a changed body, a stale timestamp and no signature', () => {
		expect(
			verifyHeyPocketSignature(request(summaryCompleted), 'other', NOW),
		).toBe(false);
		const changed = request(summaryCompleted);
		changed.rawBody = summaryCompleted.replace('Friday', 'Monday');
		expect(verifyHeyPocketSignature(changed, SECRET, NOW)).toBe(false);
		expect(
			verifyHeyPocketSignature(
				request(summaryCompleted),
				SECRET,
				NOW + 600_000,
			),
		).toBe(false);
		const unsigned = request(summaryCompleted, { 'x-heypocket-signature': '' });
		expect(verifyHeyPocketSignature(unsigned, SECRET, NOW)).toBe(false);
		expect(verifyHeyPocketSignature(request(summaryCompleted), '', NOW)).toBe(
			false,
		);
	});
});

describe('routing', () => {
	it('reads the event from the body of a Pocket delivery', () => {
		expect(heyPocketEventName(request(summaryCompleted))).toBe(
			'summary.completed',
		);
		expect(matchHeyPocketWebhook(request(summaryCompleted))).toBe(true);
		expect(
			heyPocketEventName({
				headers: { 'user-agent': 'HeyPocket-Webhook/1.0' },
				body: summaryCompleted,
			}),
		).toBe('summary.completed');
	});

	it('ignores other senders and unknown events', () => {
		expect(
			matchHeyPocketWebhook({
				headers: { 'user-agent': 'curl/8' },
				body: JSON.parse(summaryCompleted),
			}),
		).toBe(false);
		const unknown = summaryCompleted.replace(
			'summary.completed',
			'billing.updated',
		);
		expect(matchHeyPocketWebhook(request(unknown))).toBe(false);
	});

	it('has one schema per webhook', () => {
		const nested = Object.entries(heyPocketWebhooksNested).flatMap(
			([group, events]) =>
				Object.keys(events).map((name) => `${group}.${name}`),
		);
		expect(nested.sort()).toEqual(Object.keys(heyPocketWebhookSchemas).sort());
		expect(nested).toHaveLength(14);
		expect(heypocket().pluginWebhookMatcher).toBe(matchHeyPocketWebhook);
	});
});

describe('handler', () => {
	jest.useFakeTimers({ now: NOW });
	afterAll(() => jest.useRealTimers());

	it('returns the parsed event for a signed delivery', async () => {
		const result = await heyPocketWebhooksNested.summary.completed.handler(
			ctx(),
			request(summaryCompleted) as never,
		);
		expect(result.success).toBe(true);
		const data = (result as { data: { recording: { id: string } } }).data;
		expect(data.recording.id).toBe('31096f39-ab79-4ffa-b746-d96aaff39122');
	});

	it('answers 401 to a bad signature and 400 to a body that is not an event', async () => {
		const bad = request(summaryCompleted, {
			'x-heypocket-signature': sign(summaryCompleted, String(NOW), 'other'),
		});
		await expect(
			heyPocketWebhooksNested.summary.completed.handler(ctx(), bad as never),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		const notEvent = JSON.stringify({ event: 'summary.completed' });
		await expect(
			heyPocketWebhooksNested.summary.completed.handler(
				ctx(),
				request(notEvent) as never,
			),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	});

	it('parses the Test button sample', async () => {
		const sample = JSON.stringify({
			event: 'test',
			timestamp: '2026-11-30T18:59:26.395Z',
			user: { id: 'user_abc123', email: 'ada@example.com' },
			recording: {
				id: 'test_recording_123',
				title: 'Test Recording',
				duration: 300,
			},
			summarizations: [
				{ id: 'test_sum_123', summary: { title: 'Test Summary' } },
			],
			transcript: [
				{
					speaker: 'Speaker 1',
					text: 'This is a test transcript segment.',
					start: 0,
					end: 5,
				},
			],
		});
		await expect(
			heyPocketWebhooksNested.test.sample.handler(
				ctx(),
				request(sample) as never,
			),
		).resolves.toMatchObject({ success: true });
	});
});
