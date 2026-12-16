import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import type { ReadaiContext } from './index';
import { readai } from './index';
import {
	matchReadaiWebhook,
	readaiWebhooksNested,
	secretsOf,
	verifyReadaiSignature,
} from './webhooks';

// Two signing keys, as two Read AI webhooks would have (base64 of 32 bytes).
const KEY_A = Buffer.alloc(32, 'a').toString('base64');
const KEY_B = Buffer.alloc(32, 'b').toString('base64');
const OTHER = Buffer.alloc(32, 'z').toString('base64');

/** The example payload of "Getting Started with Webhooks", as the docs print it. */
const docsExample = `{
  "session_id": "SESSIONID",
  "trigger": "meeting_end",
  "title": "Meeting Title",
  "start_time": "2026-01-01T00:00:00Z",
  "end_time": "2026-01-01T01:00:00Z",
  "participants": [
    {
      "name": "Participant One",
      "first_name": "Participant",
      "last_name": "One",
      "email": "participant_one@company.com"
    },
    {
      "name": "Participant Two",
      "first_name": "Participant",
      "last_name": "Two",
      "email": null
    }
  ],
  "owner": {
    "name": "Participant One",
    "first_name": "Participant",
    "last_name": "One",
    "email": "participant_one@company.com"
  },
  "summary": "Meeting summary goes here...",
  "action_items": [
    {
      "text": "Action item one"
    },
    {
      "text": "Action item two"
    }
  ],
  "key_questions": [
    {
      "text": "Key question one?"
    },
    {
      "text": "Key question two?"
    }
  ],
  "topics": [
    {
      "text": "Topic one"
    },
    {
      "text": "Topic two"
    }
  ],
  "report_url": "https://app.read.ai/analytics/meetings/SESSIONID",
  "chapter_summaries": [
    {
      "title": "Chapter one",
      "description": "First chapter description",
      "topics": [
        {
          "text": "Topic one"
        }
      ]
    },
    {
      "title": "Chapter two",
      "description": "Second chapter description",
      "topics": [
        {
          "text": "Topic two"
        }
      ]
    }
  ],
  "transcript": {
    "speaker_blocks": [
      {
        "start_time": "1719514000000",
        "end_time": "1719514001000",
        "speaker": {
          "name": "Speaker 1"
        },
        "words": "Good morning everyone!"
      },
      {
        "start_time": "1719514002000",
        "end_time": "1719514003000",
        "speaker": {
          "name": "Speaker 2"
        },
        "words": "Hi!"
      }
    ],
    "speakers": [
      {
        "name": "Speaker 1"
      },
      {
        "name": "Speaker 2"
      }
    ]
  },
  "platform_meeting_id": "abc-defg-hij",
  "platform": "meet",
  "request_id": "01KKVQZ19X57NMNFTS8YXJNZE4"
}`;

/** A `meeting_start` delivery: the docs' list of the fields it carries. */
const meetingStart = JSON.stringify({
	session_id: 'SESSIONID',
	trigger: 'meeting_start',
	title: 'Meeting Title',
	start_time: '2026-01-01T00:00:00Z',
	owner: {
		name: 'Participant One',
		first_name: 'Participant',
		last_name: 'One',
		email: 'participant_one@company.com',
	},
	platform: 'meet',
	platform_meeting_id: 'abc-defg-hij',
	request_id: '01KKVQZ19X57NMNFTS8YXJNZE5',
});

function sign(rawBody: string, key: string): string {
	return createHmac('sha256', Buffer.from(key, 'base64'))
		.update(rawBody, 'utf8')
		.digest('hex');
}

/** A delivery as Read AI sends it: the raw body and its signature header. */
function delivery(rawBody: string, key: string, name = 'Corsair test') {
	const trigger = (JSON.parse(rawBody) as { trigger: string }).trigger;
	return {
		headers: {
			'content-type': 'application/json',
			'x-read-trigger': trigger,
			'x-read-webhook-name': name,
			'x-read-signature': sign(rawBody, key),
		} as Record<string, string>,
		body: rawBody,
		rawBody,
		payload: JSON.parse(rawBody) as unknown,
	};
}

function ctx(key: string): ReadaiContext {
	// `unknown` because a webhook handler reads only `key` from its context.
	return { key } as unknown as ReadaiContext;
}

const liveTestCalls = JSON.parse(
	readFileSync(join(__dirname, '__fixtures__', 'live-test-calls.json'), 'utf8'),
) as { deliveries: { rawBody: string }[] };

// Re-signed with the test keys: the bytes are what Read AI sent, the keys are not.
const [liveA, liveB] = liveTestCalls.deliveries.map((d) => d.rawBody);

describe('signature', () => {
	it('verifies the docs example signed with a key, in either hex case', () => {
		const request = delivery(docsExample, KEY_A);
		expect(verifyReadaiSignature(request, KEY_A)).toBe(true);
		const { 'x-read-signature': signature, ...rest } = request.headers;
		const upper = {
			...request,
			headers: { ...rest, 'X-Read-Signature': signature!.toUpperCase() },
		};
		expect(verifyReadaiSignature(upper, KEY_A)).toBe(true);
	});

	it('tries every stored key: each live test call verifies with its own webhook key only', () => {
		const a = delivery(liveA!, KEY_A, 'Corsair plugin test A');
		const b = delivery(liveB!, KEY_B, 'Corsair plugin test B');
		for (const stored of [
			`${KEY_A},${KEY_B}`,
			`${KEY_B} ${KEY_A}`,
			` ${KEY_A}\n${KEY_B} `,
		]) {
			expect(verifyReadaiSignature(a, stored)).toBe(true);
			expect(verifyReadaiSignature(b, stored)).toBe(true);
		}
		expect(verifyReadaiSignature(a, KEY_B)).toBe(false);
		expect(verifyReadaiSignature(b, KEY_A)).toBe(false);
		expect(secretsOf(`${KEY_A}, ,${KEY_B}`)).toEqual([KEY_A, KEY_B]);
	});

	it('refuses a changed body, a bad header, no header, no key and a key that is not base64', () => {
		const request = delivery(docsExample, KEY_A);
		expect(
			verifyReadaiSignature(
				{ ...request, rawBody: request.rawBody.replace('Hi!', 'Bye!') },
				KEY_A,
			),
		).toBe(false);
		for (const signature of [
			'',
			'zz',
			`${request.headers['x-read-signature']}00`,
		]) {
			expect(
				verifyReadaiSignature(
					{
						...request,
						headers: { ...request.headers, 'x-read-signature': signature },
					},
					KEY_A,
				),
			).toBe(false);
		}
		const { 'x-read-signature': _gone, ...unsigned } = request.headers;
		expect(
			verifyReadaiSignature({ ...request, headers: unsigned }, KEY_A),
		).toBe(false);
		expect(verifyReadaiSignature(request, '')).toBe(false);
		expect(verifyReadaiSignature(request, undefined)).toBe(false);
		expect(verifyReadaiSignature(request, 'not base64!')).toBe(false);
		expect(
			verifyReadaiSignature({ ...request, rawBody: undefined }, KEY_A),
		).toBe(false);
	});
});

describe('matching', () => {
	it('matches a signed delivery by its trigger', () => {
		const ended = delivery(docsExample, KEY_A);
		const started = delivery(meetingStart, KEY_A);
		expect(matchReadaiWebhook(ended)).toBe(true);
		expect(readaiWebhooksNested.meetings.ended.match(ended)).toBe(true);
		expect(readaiWebhooksNested.meetings.started.match(ended)).toBe(false);
		expect(readaiWebhooksNested.meetings.started.match(started)).toBe(true);
		expect(readaiWebhooksNested.meetings.ended.match(started)).toBe(false);
	});

	it('matches each event by its body alone, since Hub drops the signature header', () => {
		const signed = delivery(docsExample, KEY_A);
		const { 'x-read-signature': _gone, ...unsigned } = signed.headers;
		const hubRetry = { ...signed, headers: unsigned };
		expect(readaiWebhooksNested.meetings.ended.match(hubRetry)).toBe(true);
		expect(readaiWebhooksNested.meetings.started.match(hubRetry)).toBe(false);
		// The plugin-level matcher (no plugin named) still wants a signed delivery.
		expect(matchReadaiWebhook(hubRetry)).toBe(false);
	});

	it('leaves alone a delivery without a session id or a known trigger', () => {
		const signed = delivery(docsExample, KEY_A);
		const noSession = JSON.stringify({ trigger: 'meeting_end' });
		expect(matchReadaiWebhook(delivery(noSession, KEY_A))).toBe(false);
		const otherTrigger = JSON.stringify({
			session_id: 'SESSIONID',
			trigger: 'meeting_paused',
		});
		expect(matchReadaiWebhook(delivery(otherTrigger, KEY_A))).toBe(false);
		expect(
			matchReadaiWebhook({ headers: signed.headers, body: 'not json' }),
		).toBe(false);
	});
});

describe('handlers', () => {
	it('parses the docs example: objects for list items, millisecond strings for times', async () => {
		const result = await readaiWebhooksNested.meetings.ended.handler(
			ctx(KEY_A),
			delivery(docsExample, KEY_A),
		);
		expect(result).toMatchObject({
			success: true,
			data: {
				session_id: 'SESSIONID',
				trigger: 'meeting_end',
				participants: [
					{ email: 'participant_one@company.com' },
					{ email: null },
				],
				action_items: [
					{ text: 'Action item one' },
					{ text: 'Action item two' },
				],
				transcript: {
					speaker_blocks: [{ start_time: '1719514000000' }, {}],
				},
				request_id: '01KKVQZ19X57NMNFTS8YXJNZE4',
			},
		});
	});

	it('parses both live test calls: undocumented trigger_source, times as numbers in seconds', async () => {
		for (const [body, key] of [
			[liveA!, KEY_A],
			[liveB!, KEY_B],
		] as const) {
			const result = await readaiWebhooksNested.meetings.ended.handler(
				ctx(`${KEY_A},${KEY_B}`),
				delivery(body, key),
			);
			expect(result.success).toBe(true);
			expect(result.data).toMatchObject({
				trigger: 'meeting_end',
				trigger_source: 'manual',
				transcript: {
					speaker_blocks: expect.arrayContaining([
						expect.objectContaining({ start_time: expect.any(Number) }),
					]),
				},
			});
		}
	});

	it('parses a meeting_start delivery', async () => {
		const result = await readaiWebhooksNested.meetings.started.handler(
			ctx(KEY_B),
			delivery(meetingStart, KEY_B),
		);
		expect(result).toMatchObject({
			success: true,
			data: { trigger: 'meeting_start', session_id: 'SESSIONID' },
		});
	});

	it('answers 401 for a wrong key and 400 for a signed body of the wrong shape', async () => {
		await expect(
			readaiWebhooksNested.meetings.ended.handler(
				ctx(`${KEY_A},${KEY_B}`),
				delivery(docsExample, OTHER),
			),
		).resolves.toEqual({
			success: false,
			statusCode: 401,
			error: 'Invalid Read AI webhook signature',
		});
		const wrongShape = JSON.stringify({
			session_id: 'SESSIONID',
			trigger: 'meeting_end',
			participants: 'everyone',
		});
		await expect(
			readaiWebhooksNested.meetings.ended.handler(
				ctx(KEY_A),
				delivery(wrongShape, KEY_A),
			),
		).resolves.toEqual({
			success: false,
			statusCode: 400,
			error: 'Invalid Read AI meeting_end payload',
		});
	});

	it('routes by ?tenantId=: each tenant accepts only its own keys (X55)', async () => {
		// The body names no Read AI account, so each tenant's webhook URL carries
		// `?tenantId=<tenant>`; the key builder then gives the handler that
		// tenant's stored keys. The plugin's webhookSecret option is the default
		// tenant's only.
		const keyBuilder = readai({ webhookSecret: OTHER })
			.keyBuilder as unknown as (
			ctx: unknown,
			source: 'webhook',
		) => Promise<string>;
		const keysOf = (tenantId: string, stored: string) =>
			keyBuilder(
				{
					tenantId,
					keys: { get_webhook_signature: () => Promise.resolve(stored) },
				},
				'webhook',
			);
		const acme = await keysOf('acme', KEY_A);
		const globex = await keysOf('globex', KEY_B);
		expect([acme, globex]).toEqual([KEY_A, KEY_B]);
		const toAcme = delivery(docsExample, KEY_A);
		await expect(
			readaiWebhooksNested.meetings.ended.handler(ctx(acme), toAcme),
		).resolves.toMatchObject({ success: true });
		await expect(
			readaiWebhooksNested.meetings.ended.handler(ctx(globex), toAcme),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		// The default tenant gets the option, not a stored key.
		await expect(keysOf('default', KEY_A)).resolves.toBe(OTHER);
	});

	it('takes a delivery Hub already verified without a key', async () => {
		const request = { ...delivery(docsExample, OTHER), hubVerified: true };
		await expect(
			readaiWebhooksNested.meetings.ended.handler(ctx(''), request),
		).resolves.toMatchObject({ success: true });
	});
});

describe('processWebhook', () => {
	function corsair() {
		return createCorsair({
			plugins: [readai({ webhookSecret: [KEY_A, KEY_B] })],
		});
	}

	it('routes each signed delivery to its event with no plugin named', async () => {
		for (const [body, key, action] of [
			[liveA!, KEY_A, 'meetings.ended'],
			[liveB!, KEY_B, 'meetings.ended'],
			[meetingStart, KEY_B, 'meetings.started'],
		] as const) {
			const request = delivery(body, key);
			const result = await processWebhook(
				corsair(),
				request.headers,
				request.body,
			);
			expect(result.plugin).toBe('readai');
			expect(result.action).toBe(action);
			expect(result.response?.statusCode ?? 200).toBe(200);
		}
	});

	it('takes a Hub delivery (plugin named, signature header dropped, hubVerified) with no key', async () => {
		for (const [body, action] of [
			[docsExample, 'meetings.ended'],
			[meetingStart, 'meetings.started'],
		] as const) {
			const { 'x-read-signature': _gone, ...headers } = delivery(
				body,
				OTHER,
			).headers;
			const result = await processWebhook(
				createCorsair({ plugins: [readai()] }),
				headers,
				body,
				undefined,
				{ plugin: 'readai', hubVerified: true },
			);
			expect(result).toMatchObject({
				plugin: 'readai',
				action,
				response: { success: true },
			});
		}
	});

	it('refuses an unsigned delivery for the named plugin that Hub did not verify', async () => {
		const { 'x-read-signature': _gone, ...headers } = delivery(
			docsExample,
			KEY_A,
		).headers;
		const result = await processWebhook(
			corsair(),
			headers,
			docsExample,
			undefined,
			{ plugin: 'readai' },
		);
		expect(result.action).toBe('meetings.ended');
		expect(result.response?.statusCode).toBe(401);
	});

	it('refuses a delivery signed with neither key', async () => {
		const request = delivery(docsExample, OTHER);
		const result = await processWebhook(
			corsair(),
			request.headers,
			request.body,
		);
		expect(result.plugin).toBe('readai');
		expect(result.response?.statusCode).toBe(401);
	});
});
