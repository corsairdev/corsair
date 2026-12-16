import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import type { FellowContext } from './index';
import { fellow } from './index';
import {
	fellowWebhooksNested,
	matchFellowWebhook,
	secretsOf,
	verifyFellowSignature,
} from './webhooks';

// Payloads from developers.fellow.ai/reference/webhooks ("Event Types"), in the
// user shape and the workspace shape. Fellow signs with Svix's header names.

// The Standard Webhooks reference test vector (github.com/standard-webhooks).
const VECTOR = {
	secret: 'whsec_MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSw',
	id: 'msg_p5jXN8AQM9LWM0D4loKWxJek',
	timestamp: '1614265330',
	body: '{"test": 2432232314}',
	signature: 'v1,g0hM9SsE+OTPJTGt/tmIKtSyZlE3uFJELVlNIOLJ1OE=',
};

// Two webhooks on one account, each with its own secret (X13).
const SECRET_A = VECTOR.secret;
const SECRET_B = `whsec_${Buffer.from('a second fellow webhook secret').toString('base64')}`;
const OTHER = `whsec_${Buffer.from('somebody else entirely').toString('base64')}`;
const STORED = `${SECRET_A},${SECRET_B}`;

function sign(id: string, timestamp: string, body: string, secret: string) {
	const key = Buffer.from(secret.slice('whsec_'.length), 'base64');
	return `v1,${createHmac('sha256', key).update(`${id}.${timestamp}.${body}`).digest('base64')}`;
}

function delivery(
	payload: object,
	options: { secret?: string; timestamp?: string; signature?: string } = {},
) {
	const body = JSON.stringify(payload);
	const id = 'msg_2pK7Yq3bLm9Vx';
	const timestamp = options.timestamp ?? String(Math.floor(Date.now() / 1000));
	return {
		headers: {
			'content-type': 'application/json',
			'svix-id': id,
			'svix-timestamp': timestamp,
			'svix-signature':
				options.signature ??
				sign(id, timestamp, body, options.secret ?? SECRET_A),
		},
		body,
		rawBody: body,
		payload: JSON.parse(body) as never,
	};
}

const aiNoteGenerated = {
	event_type: 'ai_note.generated',
	id: 'uEOyq4Bg6Sp8YzVT',
	event_id: 'abc123-def456-ghi789',
	event_title: 'Engineering Sync',
	event_start: '2025-01-05T10:00:00Z',
	event_end: '2025-01-05T11:00:00Z',
	recording_start: '2025-01-05T10:02:15Z',
	recording_end: '2025-01-05T10:58:30Z',
	recap_url: 'https://yourcompany.fellow.app/meetings/abc123',
	organizer_email: 'user@example.com',
	ai_notes: '# Summary\n\nDiscussed Q1 roadmap...',
	agenda_notes: '## Agenda\n\n- Review Q1 plans',
	has_external_attendees: false,
	transcript: "Speaker 1: Let's start with...",
	is_user_who_started_recording: true,
	attendees: [{ name: 'Jane Doe', email: 'jane@example.com' }],
};

const aiNoteShared = {
	...aiNoteGenerated,
	event_type: 'ai_note.shared_to_channel',
	channel_id: 'mnU0liwDdHXLajZr',
};

/** "Workspace payload: identical, minus is_user_who_started_recording, plus scope". */
function workspaceShape<T extends { is_user_who_started_recording?: boolean }>(
	payload: T,
) {
	const { is_user_who_started_recording: _, ...rest } = payload;
	return { ...rest, scope: 'workspace' };
}

const actionItemAssigned = {
	event_type: 'action_item.assigned',
	id: 'fxNhobJIRcMvKt3G',
	text: 'Update documentation for webhooks API',
	assignees: [
		{
			id: '7QAe51FCsPW92uEO',
			full_name: 'Jane Doe',
			email: 'jane@example.com',
		},
	],
	completion_type: 'any',
	status: 'Incomplete',
	due_date: '2025-01-10',
	note_id: 'uEOyq4Bg6Sp8YzVT',
	ai_generated: false,
	created_at: '2025-01-05T10:30:00Z',
	updated_at: '2025-01-05T10:30:00Z',
};

const actionItemCompletedUser = {
	event_type: 'action_item.completed',
	id: 'fxNhobJIRcMvKt3G',
	text: 'Update documentation for webhooks API',
	assignee_id: '7QAe51FCsPW92uEO',
	assignee_name: 'Jane Doe',
	assignee_email: 'jane@example.com',
	note_id: 'uEOyq4Bg6Sp8YzVT',
	stream_id: 'yq4Bg6Sp8YzVTmnU',
	stream_title: 'Engineering Team',
	due_date: '2025-01-10',
	done: true,
	wont_do: false,
	event_id: 'abc123-def456-ghi789',
	event_title: 'Engineering Sync',
	event_start: '2025-01-05T10:00:00Z',
	event_end: '2025-01-05T11:00:00Z',
	ai_generated: false,
};

const actionItemCompletedWorkspace = {
	event_type: 'action_item.completed',
	scope: 'workspace',
	id: 'fxNhobJIRcMvKt3G',
	text: 'Update documentation for webhooks API',
	assignees: [
		{
			id: '7QAe51FCsPW92uEO',
			full_name: 'Jane Doe',
			email: 'jane@example.com',
		},
		{
			id: '51FCsPW92uEO7QAe',
			full_name: 'John Smith',
			email: 'john@example.com',
		},
	],
	note_id: 'uEOyq4Bg6Sp8YzVT',
	stream_id: 'yq4Bg6Sp8YzVTmnU',
	stream_title: 'Engineering Team',
	due_date: '2025-01-10',
	done: true,
	wont_do: false,
	event_id: 'abc123-def456-ghi789',
	event_title: 'Engineering Sync',
	event_start: '2025-01-05T10:00:00Z',
	event_end: '2025-01-05T11:00:00Z',
	ai_generated: false,
};

// The handlers read only `key` (the stored secrets) from their context.
const ctx = { key: STORED } as unknown as FellowContext;

describe('fellow webhook signatures', () => {
	it('accepts the Standard Webhooks reference vector under Svix header names', () => {
		const headers = {
			'svix-id': VECTOR.id,
			'svix-timestamp': VECTOR.timestamp,
			'svix-signature': VECTOR.signature,
		};
		expect(
			verifyFellowSignature(
				{ headers, rawBody: VECTOR.body },
				VECTOR.secret,
				Number(VECTOR.timestamp) * 1000,
			),
		).toBe(true);
	});

	it("accepts either of an account's two webhook secrets, and nobody else's", () => {
		for (const secret of [SECRET_A, SECRET_B]) {
			expect(
				verifyFellowSignature(delivery(aiNoteGenerated, { secret }), STORED),
			).toBe(true);
		}
		expect(
			verifyFellowSignature(
				delivery(aiNoteGenerated, { secret: OTHER }),
				STORED,
			),
		).toBe(false);
		// Each secret alone checks only its own webhook's deliveries.
		expect(
			verifyFellowSignature(
				delivery(aiNoteGenerated, { secret: SECRET_B }),
				SECRET_A,
			),
		).toBe(false);
	});

	it('splits stored secrets on commas and spaces', () => {
		expect(secretsOf(` ${SECRET_A}, ${SECRET_B}\n`)).toEqual([
			SECRET_A,
			SECRET_B,
		]);
		expect(secretsOf(undefined)).toEqual([]);
	});

	it('refuses a changed body, a replayed timestamp and a missing header', () => {
		const signed = delivery(aiNoteGenerated);
		expect(
			verifyFellowSignature(
				{ ...signed, rawBody: signed.rawBody.replace('Engineering', 'Sales') },
				STORED,
			),
		).toBe(false);
		const old = String(Math.floor(Date.now() / 1000) - 6 * 60);
		expect(
			verifyFellowSignature(
				delivery(aiNoteGenerated, { timestamp: old }),
				STORED,
			),
		).toBe(false);
		const { 'svix-id': _, ...headers } = signed.headers;
		expect(verifyFellowSignature({ ...signed, headers }, STORED)).toBe(false);
		expect(verifyFellowSignature(signed, '')).toBe(false);
		expect(verifyFellowSignature(signed, 'whsec_')).toBe(false);
	});
});

describe('fellow webhook events', () => {
	it.each([
		[
			'aiNotes.generated',
			fellowWebhooksNested.aiNotes.generated,
			aiNoteGenerated,
		],
		[
			'aiNotes.generated (workspace)',
			fellowWebhooksNested.aiNotes.generated,
			workspaceShape(aiNoteGenerated),
		],
		[
			'aiNotes.sharedToChannel',
			fellowWebhooksNested.aiNotes.sharedToChannel,
			aiNoteShared,
		],
		[
			'aiNotes.sharedToChannel (workspace)',
			fellowWebhooksNested.aiNotes.sharedToChannel,
			workspaceShape(aiNoteShared),
		],
		[
			'actionItems.assigned',
			fellowWebhooksNested.actionItems.assigned,
			actionItemAssigned,
		],
		[
			'actionItems.assigned (workspace)',
			fellowWebhooksNested.actionItems.assigned,
			{ ...actionItemAssigned, scope: 'workspace' },
		],
		[
			'actionItems.completed',
			fellowWebhooksNested.actionItems.completed,
			actionItemCompletedUser,
		],
		[
			'actionItems.completed (workspace)',
			fellowWebhooksNested.actionItems.completed,
			actionItemCompletedWorkspace,
		],
	] as const)(
		'%s: matches its event and returns the documented payload',
		async (_, webhook, payload) => {
			const request = delivery(payload, { secret: SECRET_B });
			expect(matchFellowWebhook(request)).toBe(true);
			expect(webhook.match(request)).toBe(true);
			const result = await webhook.handler(ctx, request);
			expect(result).toEqual({ success: true, data: payload });
		},
	);

	it('only the webhook for its own event type matches', () => {
		const request = delivery(actionItemAssigned);
		expect(fellowWebhooksNested.actionItems.completed.match(request)).toBe(
			false,
		);
		expect(fellowWebhooksNested.aiNotes.generated.match(request)).toBe(false);
	});

	it('refuses a bad signature with 401 before reading the payload', async () => {
		const result = await fellowWebhooksNested.aiNotes.generated.handler(
			ctx,
			delivery(aiNoteGenerated, { secret: OTHER }),
		);
		expect(result).toEqual({
			success: false,
			statusCode: 401,
			error: 'Invalid Fellow webhook signature',
		});
	});

	it('matches each event without the signature header, which Hub drops; the plugin matcher still needs it', () => {
		const signed = delivery(aiNoteGenerated);
		const { 'svix-signature': _, ...unsigned } = signed.headers;
		const hubRetry = { ...signed, headers: unsigned };
		expect(fellowWebhooksNested.aiNotes.generated.match(hubRetry)).toBe(true);
		expect(fellowWebhooksNested.actionItems.assigned.match(hubRetry)).toBe(
			false,
		);
		// With no plugin named, an unsigned body is not claimed as Fellow's.
		expect(matchFellowWebhook(hubRetry)).toBe(false);
		const { 'svix-id': _id, ...noId } = signed.headers;
		expect(
			fellowWebhooksNested.aiNotes.generated.match({
				...signed,
				headers: noId,
			}),
		).toBe(false);
	});

	it('does not match other Standard Webhooks senders', () => {
		// Granola signs with the Standard Webhooks names and its own events.
		expect(
			matchFellowWebhook({
				headers: {
					'webhook-signature': 'v1,x',
					'webhook-id': 'e',
					'webhook-timestamp': '1',
				},
				body: { event_type: 'note.generated', note_id: 'n' },
			}),
		).toBe(false);
	});
});

describe('fellow URL verification', () => {
	const check = {
		type: 'url_verification',
		challenge: '3eZbrw1aBm2rZgRNFdxV2595E9CY3gmdALWMmHkvFXO7tYXAYM8P',
	};

	it('echoes the challenge as plain text', async () => {
		const request = {
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify(check),
			rawBody: JSON.stringify(check),
			payload: check as never,
		};
		expect(fellowWebhooksNested.challenge.match(request)).toBe(true);
		await expect(
			fellowWebhooksNested.challenge.handler(ctx, request),
		).resolves.toEqual({
			success: true,
			statusCode: 200,
			returnToSender: { challenge: check.challenge },
			responseHeaders: { 'content-type': 'text/plain; charset=utf-8' },
			data: { challenge: check.challenge },
		});
	});

	it("leaves Slack's and Monday's challenges alone and refuses markup", async () => {
		// Slack's has a token and Slack's signature headers.
		expect(
			matchFellowWebhook({
				headers: {
					'x-slack-signature': 'v0=x',
					'x-slack-request-timestamp': '1',
				},
				body: { ...check, token: 'Jhj5dZrVaK7ZwHHjRyZWjbDl' },
			}),
		).toBe(false);
		expect(
			matchFellowWebhook({ headers: {}, body: { ...check, token: 't' } }),
		).toBe(false);
		// Monday's is `{ challenge }` alone.
		expect(
			matchFellowWebhook({ headers: {}, body: { challenge: check.challenge } }),
		).toBe(false);
		const markup = {
			type: 'url_verification',
			challenge: '<script>x</script>',
		};
		await expect(
			fellowWebhooksNested.challenge.handler(ctx, {
				headers: {},
				rawBody: JSON.stringify(markup),
				payload: markup as never,
			}),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	});
});

describe('processWebhook', () => {
	function corsair() {
		return createCorsair({
			plugins: [fellow({ webhookSecret: [SECRET_A, SECRET_B] })],
		});
	}

	it('routes a signed delivery to its event with no plugin named', async () => {
		const request = delivery(actionItemCompletedWorkspace, {
			secret: SECRET_B,
		});
		const result = await processWebhook(
			corsair(),
			request.headers,
			request.body,
		);
		expect(result.plugin).toBe('fellow');
		expect(result.action).toBe('actionItems.completed');
		expect(result.response?.statusCode ?? 200).toBe(200);
	});

	it('answers the URL check with the challenge to write as the body', async () => {
		const check = { type: 'url_verification', challenge: 'c4a1Xk9Lm2Pq7Rt' };
		const result = await processWebhook(
			corsair(),
			{ 'content-type': 'application/json' },
			JSON.stringify(check),
		);
		expect(result.plugin).toBe('fellow');
		expect(result.action).toBe('challenge');
		expect(result.returnToSender).toEqual({ challenge: 'c4a1Xk9Lm2Pq7Rt' });
		expect(result.responseHeaders).toEqual({
			'content-type': 'text/plain; charset=utf-8',
		});
	});

	it('takes Hub deliveries (plugin named, signature header dropped, hubVerified) with no secret', async () => {
		const hub = () => createCorsair({ plugins: [fellow()] });
		for (const [payload, action] of [
			[aiNoteGenerated, 'aiNotes.generated'],
			[actionItemCompletedWorkspace, 'actionItems.completed'],
		] as const) {
			const request = delivery(payload, { secret: OTHER });
			const { 'svix-signature': _, ...headers } = request.headers;
			const result = await processWebhook(
				hub(),
				headers,
				request.body,
				undefined,
				{
					plugin: 'fellow',
					hubVerified: true,
				},
			);
			expect(result).toMatchObject({
				plugin: 'fellow',
				action,
				response: { success: true },
			});
		}
		const check = { type: 'url_verification', challenge: 'c4a1Xk9Lm2Pq7Rt' };
		const result = await processWebhook(
			hub(),
			{ 'content-type': 'application/json' },
			JSON.stringify(check),
			undefined,
			{ plugin: 'fellow', hubVerified: true },
		);
		expect(result).toMatchObject({
			action: 'challenge',
			returnToSender: { challenge: 'c4a1Xk9Lm2Pq7Rt' },
		});
	});

	it('refuses an unsigned delivery for the named plugin that Hub did not verify', async () => {
		const request = delivery(aiNoteGenerated);
		const { 'svix-signature': _, ...headers } = request.headers;
		const result = await processWebhook(
			corsair(),
			headers,
			request.body,
			undefined,
			{ plugin: 'fellow' },
		);
		expect(result.action).toBe('aiNotes.generated');
		expect(result.response?.statusCode).toBe(401);
	});

	it('refuses a delivery signed with neither secret', async () => {
		const request = delivery(aiNoteGenerated, { secret: OTHER });
		const result = await processWebhook(
			corsair(),
			request.headers,
			request.body,
		);
		expect(result.plugin).toBe('fellow');
		expect(result.response?.statusCode).toBe(401);
	});
});
