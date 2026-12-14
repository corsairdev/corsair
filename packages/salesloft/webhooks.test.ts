import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import type { SalesloftContext } from './index';
import { salesloft } from './index';
import {
	matchSalesloftWebhook,
	SALESLOFT_WEBHOOK_EVENTS,
	salesloftWebhookSchemas,
	salesloftWebhooksNested,
	verifySalesloftSignature,
} from './webhooks';

// Salesloft names the event in `x-salesloft-event` and signs the delivery with
// `x-salesloft-signature`, "The HMAC hex digest of the response body ... generated using the sha1
// hash function and the callback_token as the HMAC key" (webhooks/delivery-headers). The body is
// the record itself ("receive the new person object", webhooks/event-types). Salesloft publishes
// no test vector, so the samples are signed here; the records are the reference's examples.
const SECRET = 'whsec-salesloft-acme-6b21';
const OTHER = 'whsec-salesloft-globex-90fd';

// GET /v2/people/{id}, example values.
const personCreated = JSON.stringify({
	id: 1,
	created_at: '2026-01-01T00:00:00.000000+00:00',
	updated_at: '2026-01-01T00:00:00.000000+00:00',
	first_name: 'Pat',
	last_name: 'Johnson',
	display_name: 'Pat Johnson',
	title: 'Sales Development Representative',
	city: 'Atlanta',
});

// GET /v2/tasks/{id}, example values.
const taskCompleted = JSON.stringify({
	id: 1,
	subject: 'Call John Wick',
	current_state: 'completed',
	task_type: 'call',
	completed_at: '2026-01-01T00:00:00.000000+00:00',
	person: { id: 1, _href: 'https://api.salesloft.com/v2/people/1' },
});

// GET /v2/activities/calls/{id}, example values.
const callUpdated = JSON.stringify({
	id: 1,
	to: '7705551234',
	duration: 60,
	disposition: 'Connected',
	recordings: [
		{
			url: 'https://example.com/recording1',
			recording_status: 'completed',
			status: 'completed',
		},
	],
});

// GET /v2/call_data_records/{id}, example values.
const callDataRecordCreated = JSON.stringify({
	id: 1,
	to: '7705551234',
	from: '7705551234',
	status: 'completed',
	duration: 60,
	recording: {
		url: 'http://example.com/recording/1',
		status: 'completed',
		recording_status: 'processing',
	},
});

// GET /v2/conversations/{id}/recording fields: `url` is a "Signed Url to Conversation Recording".
const recordingCreated = JSON.stringify({
	id: '0fd7a3f8-5a39-4c16-8e8a-6a3b1c1e2f40',
	duration: 1830000,
	content_type: 'audio/wav',
	url: 'https://media.salesloft.example/recordings/0fd7.wav?X-Amz-Signature=3a9f',
	created_at: '2026-01-01T00:00:00.000000+00:00',
});

function sign(body: string, secret = SECRET) {
	return createHmac('sha1', secret).update(body).digest('hex');
}

function deliver(
	body: string,
	headers: Record<string, string>,
	options: { hubVerified?: boolean; webhookSecret?: string } = {},
) {
	return processWebhook(
		createCorsair({
			plugins: [salesloft({ webhookSecret: options.webhookSecret ?? SECRET })],
		}),
		{ 'content-type': 'application/json', ...headers },
		body,
		undefined,
		{
			plugin: 'salesloft',
			...(options.hubVerified ? { hubVerified: true } : {}),
		},
	);
}

function request(body: string, event: string, secret: string) {
	return {
		headers: {
			'content-type': 'application/json',
			'x-salesloft-event': event,
			'x-salesloft-signature': sign(body, secret),
		} as Record<string, string>,
		body,
		rawBody: body,
		payload: JSON.parse(body) as unknown,
	};
}

function ctx(key: string): SalesloftContext {
	// `unknown` because a webhook handler reads only `key` from its context.
	return { key } as unknown as SalesloftContext;
}

describe('signature', () => {
	it('accepts the hex HMAC-SHA1 of the raw body, in either hex case', () => {
		expect(sign(personCreated)).toMatch(/^[0-9a-f]{40}$/);
		expect(
			verifySalesloftSignature(
				{
					headers: { 'X-Salesloft-Signature': sign(personCreated) },
					rawBody: personCreated,
				},
				SECRET,
			),
		).toBe(true);
		expect(
			verifySalesloftSignature(
				{
					headers: {
						'x-salesloft-signature': sign(personCreated).toUpperCase(),
					},
					rawBody: personCreated,
				},
				SECRET,
			),
		).toBe(true);
	});

	it('refuses a changed body, another secret, a SHA-256 digest, no header or no secret', () => {
		const signature = sign(personCreated);
		const checks = [
			[
				{ 'x-salesloft-signature': signature },
				personCreated.replace('Pat', 'Sam'),
				SECRET,
			],
			[{ 'x-salesloft-signature': signature }, personCreated, OTHER],
			[
				{
					'x-salesloft-signature': createHmac('sha256', SECRET)
						.update(personCreated)
						.digest('hex'),
				},
				personCreated,
				SECRET,
			],
			[{}, personCreated, SECRET],
			[{ 'x-salesloft-signature': signature }, personCreated, ''],
		] as const;
		for (const [headers, rawBody, secret] of checks) {
			expect(verifySalesloftSignature({ headers, rawBody }, secret)).toBe(
				false,
			);
		}
	});
});

describe('deliveries', () => {
	it('routes a signed person_created delivery by its event header', async () => {
		const result = await deliver(personCreated, {
			'x-salesloft-event': 'person_created',
			'x-salesloft-signature': sign(personCreated),
		});
		expect(result).toMatchObject({
			plugin: 'salesloft',
			action: 'person.created',
			response: { success: true },
		});
		// processWebhook answers Salesloft with the status only; the record is the handler's data.
		const handled = await salesloftWebhooksNested.person.created.handler(
			ctx(SECRET),
			request(personCreated, 'person_created', SECRET),
		);
		expect(handled).toMatchObject({
			success: true,
			data: { id: 1, first_name: 'Pat', last_name: 'Johnson' },
		});
	});

	it('routes task_completed to task.completed, not task.updated', async () => {
		const result = await deliver(taskCompleted, {
			'x-salesloft-event': 'task_completed',
			'x-salesloft-signature': sign(taskCompleted),
		});
		expect(result).toMatchObject({
			action: 'task.completed',
			response: { success: true },
		});
		const handled = await salesloftWebhooksNested.task.completed.handler(
			ctx(SECRET),
			request(taskCompleted, 'task_completed', SECRET),
		);
		expect(handled).toMatchObject({
			success: true,
			data: { current_state: 'completed' },
		});
	});

	it('drops call recording links, as calls.get does (Y44)', async () => {
		const call = await salesloftWebhooksNested.call.updated.handler(
			ctx(SECRET),
			request(callUpdated, 'call_updated', SECRET),
		);
		expect(call).toEqual({
			success: true,
			data: {
				id: 1,
				to: '7705551234',
				duration: 60,
				disposition: 'Connected',
				recordings: [{ recording_status: 'completed', status: 'completed' }],
			},
		});
		const record = await salesloftWebhooksNested.callDataRecord.created.handler(
			ctx(SECRET),
			request(callDataRecordCreated, 'call_data_record_created', SECRET),
		);
		expect(record).toMatchObject({
			success: true,
			data: {
				recording: { status: 'completed', recording_status: 'processing' },
			},
		});
		expect(JSON.stringify([call, record])).not.toContain(
			'example.com/recording',
		);
	});

	it("drops a conversation recording's signed URL (Y50)", async () => {
		const handled =
			await salesloftWebhooksNested.conversationRecording.created.handler(
				ctx(SECRET),
				request(recordingCreated, 'conversation_recording_created', SECRET),
			);
		expect(handled).toMatchObject({
			success: true,
			data: { content_type: 'audio/wav', duration: 1830000 },
		});
		expect(JSON.stringify(handled)).not.toContain('X-Amz-Signature');
	});

	it('refuses an unsigned or wrongly signed delivery with 401', async () => {
		const unsigned: Array<Record<string, string>> = [
			{ 'x-salesloft-event': 'person_created' },
			{
				'x-salesloft-event': 'person_created',
				'x-salesloft-signature': sign(personCreated, OTHER),
			},
		];
		for (const headers of unsigned) {
			const result = await deliver(personCreated, headers);
			expect(result.response).toEqual({
				success: false,
				statusCode: 401,
				error: 'Invalid x-salesloft-signature',
			});
		}
	});

	it('refuses every delivery when no webhook secret is set', async () => {
		const handled = await salesloftWebhooksNested.person.created.handler(
			ctx(''),
			request(personCreated, 'person_created', SECRET),
		);
		expect(handled).toEqual({
			success: false,
			statusCode: 401,
			error: 'Invalid x-salesloft-signature',
		});
	});

	it('refuses a body that is not a record with 400', async () => {
		const body = '"not a record"';
		const handled = await salesloftWebhooksNested.person.created.handler(
			ctx(SECRET),
			request(body, 'person_created', SECRET),
		);
		expect(handled).toEqual({
			success: false,
			statusCode: 400,
			error: 'Invalid Salesloft person_created delivery',
		});
	});

	it('skips its own signature check for a Hub-verified delivery, with no secret', async () => {
		const result = await processWebhook(
			createCorsair({ plugins: [salesloft()] }),
			{
				'content-type': 'application/json',
				'x-salesloft-event': 'person_created',
			},
			personCreated,
			undefined,
			{ plugin: 'salesloft', hubVerified: true },
		);
		expect(result).toMatchObject({
			action: 'person.created',
			response: { success: true },
		});
	});
});

describe('matching', () => {
	it('has one webhook and one schema per event Corsair receives (36: all but link_swap)', () => {
		const names = Object.entries(SALESLOFT_WEBHOOK_EVENTS).flatMap(
			([resource, actions]) => actions.map((action) => `${resource}.${action}`),
		);
		expect(names).toHaveLength(36);
		expect(Object.keys(salesloftWebhookSchemas).sort()).toEqual(
			[...names].sort(),
		);
		// `unknown` because the walk reads the nested webhooks by name.
		const nested = salesloftWebhooksNested as unknown as Record<
			string,
			Record<string, unknown>
		>;
		for (const name of names) {
			const [resource, action] = name.split('.') as [string, string];
			expect([name, typeof nested[resource]?.[action]]).toEqual([
				name,
				'object',
			]);
		}
	});

	it('matches each event on its own x-salesloft-event value only', () => {
		const completed = {
			headers: { 'x-salesloft-event': 'task_completed' },
			body: taskCompleted,
		};
		expect(salesloftWebhooksNested.task.completed.match(completed)).toBe(true);
		expect(salesloftWebhooksNested.task.updated.match(completed)).toBe(false);
		const withBody = {
			headers: { 'x-salesloft-event': 'email_with_body_and_subject_updated' },
			body: '{}',
		};
		expect(
			salesloftWebhooksNested.emailWithBodyAndSubject.updated.match(withBody),
		).toBe(true);
		expect(salesloftWebhooksNested.email.updated.match(withBody)).toBe(false);
	});

	it('claims a delivery by its signature header or an event Corsair receives', () => {
		expect(
			matchSalesloftWebhook({
				headers: { 'x-salesloft-event': 'meeting_booked' },
				body: '{}',
			}),
		).toBe(true);
		expect(
			matchSalesloftWebhook({
				headers: { 'x-salesloft-signature': 'a'.repeat(40) },
				body: '{}',
			}),
		).toBe(true);
		// link_swap waits for new links in its answer; Corsair never receives it.
		expect(
			matchSalesloftWebhook({
				headers: { 'x-salesloft-event': 'link_swap' },
				body: '{}',
			}),
		).toBe(false);
		expect(matchSalesloftWebhook({ headers: {}, body: personCreated })).toBe(
			false,
		);
	});
});
