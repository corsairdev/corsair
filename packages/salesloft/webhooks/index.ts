import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import { withoutCredentialFields } from '../client';
import type { SalesloftContext } from '../index';

// Salesloft webhooks (developers.salesloft.com/docs/platform/webhooks):
// - a webhook subscription is made for a team and one event type; each delivery is an HTTP POST
//   whose body is the record itself ("When a person is created, receive the new person object"),
//   with the event in `x-salesloft-event` (webhooks/delivery-headers);
// - `x-salesloft-signature` is "The HMAC hex digest of the response body", made "using the sha1
//   hash function and the callback_token as the HMAC key". The plugin sets every subscription's
//   callback_token from the tenant's stored `webhook_signature` (webhookSubscriptions.create), so
//   one secret checks all of a tenant's deliveries;
// - the body names no team, so each tenant's subscription URL carries `?tenantId=<tenant>`
//   (BATCH-X X55);
// - "A failing webhook is retried three additional times, spaced 15 seconds apart";
// - `link_swap` is left out: Salesloft waits for that delivery's answer to replace the links in an
//   email, and a Corsair webhook answers without links.
// Hub keeps headers that don't look like credentials on a retry: `x-salesloft-event` stays,
// `x-salesloft-signature` goes, so every per-event match reads the event header alone.

const SIGNATURE_HEADER = 'x-salesloft-signature';
const EVENT_HEADER = 'x-salesloft-event';

/** The events Corsair receives, by record and action (webhooks/event-types). */
export const SALESLOFT_WEBHOOK_EVENTS = {
	account: ['created', 'deleted', 'updated'],
	bulkJob: ['completed'],
	cadence: ['created', 'deleted', 'updated'],
	cadenceMembership: ['created', 'updated'],
	call: ['created', 'updated'],
	callDataRecord: ['created', 'updated'],
	conversation: ['created'],
	conversationRecording: ['created'],
	conversationTranscript: ['created'],
	email: ['updated'],
	emailWithBodyAndSubject: ['updated'],
	meeting: ['booked', 'updated'],
	note: ['created', 'deleted', 'updated'],
	person: ['created', 'deleted', 'updated'],
	step: ['created', 'deleted', 'updated'],
	success: ['created'],
	task: ['completed', 'created', 'deleted', 'updated'],
	user: ['created', 'updated'],
} as const;

type Resource = keyof typeof SALESLOFT_WEBHOOK_EVENTS;

/** Salesloft's name of each record, as `x-salesloft-event` writes it (`<record>_<action>`). */
const EVENT_PREFIX: Record<Resource, string> = {
	account: 'account',
	bulkJob: 'bulk_job',
	cadence: 'cadence',
	cadenceMembership: 'cadence_membership',
	call: 'call',
	callDataRecord: 'call_data_record',
	conversation: 'conversation',
	conversationRecording: 'conversation_recording',
	conversationTranscript: 'conversation_transcript',
	email: 'email',
	emailWithBodyAndSubject: 'email_with_body_and_subject',
	meeting: 'meeting',
	note: 'note',
	person: 'person',
	step: 'step',
	success: 'success',
	task: 'task',
	user: 'user',
};

/**
 * The fields a delivery loses, by record (Y44: the same mask as the reads of the same record):
 * call recording links (call audio; `calls.getRecordingLinks` and
 * `callDataRecords.getRecordingLink` return them with approval) and the signed URL of a
 * conversation's recording or transcript (`conversations.getRecording`,
 * `transcriptions.getArtifact`).
 */
const CREDENTIAL_ROUTES: Partial<Record<Resource, string>> = {
	call: '/activities/calls',
	callDataRecord: '/call_data_records',
};
const SIGNED_URL_RECORDS: ReadonlySet<Resource> = new Set([
	'conversationRecording',
	'conversationTranscript',
]);

/** One delivery: the record the event names, as its own read answers it. */
export const SalesloftWebhookEventSchema = z
	.looseObject({
		id: z.union([z.number(), z.string()]).nullish(),
	})
	.describe('The record the event names, as its read route answers it.');

export type SalesloftWebhookEvent = z.output<
	typeof SalesloftWebhookEventSchema
>;

const KNOWN_EVENTS = new Set<string>(
	Object.entries(SALESLOFT_WEBHOOK_EVENTS).flatMap(([resource, actions]) =>
		actions.map((action) => `${EVENT_PREFIX[resource as Resource]}_${action}`),
	),
);

// `unknown` because a webhook body is untrusted text or JSON until parsed.
function parseBody(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	for (const [field, value] of Object.entries(headers)) {
		if (field.toLowerCase() !== name) continue;
		if (typeof value === 'string') return value.trim();
		if (Array.isArray(value) && typeof value[0] === 'string') {
			return value[0].trim();
		}
	}
	return undefined;
}

/**
 * Checks `x-salesloft-signature` against the raw body: the hex HMAC-SHA1 of the body keyed with
 * the subscription's callback_token.
 */
export function verifySalesloftSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
): boolean {
	const signature = header(request.headers, SIGNATURE_HEADER);
	if (!secret || !signature || request.rawBody === undefined) return false;
	if (!/^[0-9a-f]{40}$/i.test(signature)) return false;
	const digest = createHmac('sha1', secret).update(request.rawBody).digest();
	return timingSafeEqual(digest, Buffer.from(signature, 'hex'));
}

/** A delivery's record less the fields its reads leave out. */
function masked(
	resource: Resource,
	record: SalesloftWebhookEvent,
): SalesloftWebhookEvent {
	const route = CREDENTIAL_ROUTES[resource];
	let result = route
		? (withoutCredentialFields(route, record) as SalesloftWebhookEvent)
		: record;
	if (SIGNED_URL_RECORDS.has(resource)) {
		result = SalesloftWebhookEventSchema.parse(
			Object.fromEntries(
				Object.entries(result).filter(([field]) => field !== 'url'),
			),
		);
	}
	return result;
}

type SalesloftWebhook = CorsairWebhook<
	SalesloftContext,
	unknown,
	SalesloftWebhookEvent
>;

/** The handler for one event, matched on `x-salesloft-event`. */
function event(resource: Resource, action: string): SalesloftWebhook {
	const name = `${EVENT_PREFIX[resource]}_${action}`;
	return {
		match: (request) => header(request.headers, EVENT_HEADER) === name,
		handler: async (ctx, request) => {
			// Hub checked the signature before delivering (rule: hubVerified).
			if (request.hubVerified !== true) {
				// ctx.key is the tenant's webhook secret (the key builder's webhook source).
				if (!ctx.key || !verifySalesloftSignature(request, ctx.key)) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid x-salesloft-signature',
					};
				}
			}
			const parsed = SalesloftWebhookEventSchema.safeParse(
				parseBody(request.rawBody ?? request.payload),
			);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid Salesloft ${name} delivery`,
				};
			}
			return { success: true, data: masked(resource, parsed.data) };
		},
	};
}

export const salesloftWebhooksNested = {
	account: {
		created: event('account', 'created'),
		deleted: event('account', 'deleted'),
		updated: event('account', 'updated'),
	},
	bulkJob: {
		completed: event('bulkJob', 'completed'),
	},
	cadence: {
		created: event('cadence', 'created'),
		deleted: event('cadence', 'deleted'),
		updated: event('cadence', 'updated'),
	},
	cadenceMembership: {
		created: event('cadenceMembership', 'created'),
		updated: event('cadenceMembership', 'updated'),
	},
	call: {
		created: event('call', 'created'),
		updated: event('call', 'updated'),
	},
	callDataRecord: {
		created: event('callDataRecord', 'created'),
		updated: event('callDataRecord', 'updated'),
	},
	conversation: {
		created: event('conversation', 'created'),
	},
	conversationRecording: {
		created: event('conversationRecording', 'created'),
	},
	conversationTranscript: {
		created: event('conversationTranscript', 'created'),
	},
	email: {
		updated: event('email', 'updated'),
	},
	emailWithBodyAndSubject: {
		updated: event('emailWithBodyAndSubject', 'updated'),
	},
	meeting: {
		booked: event('meeting', 'booked'),
		updated: event('meeting', 'updated'),
	},
	note: {
		created: event('note', 'created'),
		deleted: event('note', 'deleted'),
		updated: event('note', 'updated'),
	},
	person: {
		created: event('person', 'created'),
		deleted: event('person', 'deleted'),
		updated: event('person', 'updated'),
	},
	step: {
		created: event('step', 'created'),
		deleted: event('step', 'deleted'),
		updated: event('step', 'updated'),
	},
	success: {
		created: event('success', 'created'),
	},
	task: {
		completed: event('task', 'completed'),
		created: event('task', 'created'),
		deleted: event('task', 'deleted'),
		updated: event('task', 'updated'),
	},
	user: {
		created: event('user', 'created'),
		updated: event('user', 'updated'),
	},
} satisfies {
	[R in Resource]: Record<
		(typeof SALESLOFT_WEBHOOK_EVENTS)[R][number],
		SalesloftWebhook
	>;
};

const RECORD_TEXT: Record<Resource, string> = {
	account: 'An account',
	bulkJob: 'A bulk job',
	cadence: 'A cadence',
	cadenceMembership: "A cadence membership (a person's place on a cadence)",
	call: 'A call (its recording links left out)',
	callDataRecord: 'A call data record (its recording link left out)',
	conversation: 'A conversation (a recorded call or meeting)',
	conversationRecording:
		"A conversation's recording (its signed URL left out; conversations.getRecording returns it)",
	conversationTranscript:
		"A conversation's transcript (its signed URL left out; transcriptions.getArtifact returns it)",
	email: 'An email',
	emailWithBodyAndSubject: 'An email, with its subject and body',
	meeting: 'A meeting',
	note: 'A note',
	person: 'A person',
	step: 'A cadence step',
	success: 'A success (a positive outcome recorded for a person)',
	task: 'A task',
	user: 'A user',
};

const ACTION_TEXT: Record<string, string> = {
	created: 'was created; the body is the new record.',
	updated: 'was updated; the body is the updated record.',
	deleted: 'was deleted; the body is the deleted record.',
	completed: 'was completed; the body is the completed record.',
	booked: 'was booked; the body is the new meeting.',
};

export const salesloftWebhookSchemas = Object.fromEntries(
	Object.entries(SALESLOFT_WEBHOOK_EVENTS).flatMap(([resource, actions]) =>
		actions.map((action) => [
			`${resource}.${action}`,
			{
				description: `${RECORD_TEXT[resource as Resource]} ${ACTION_TEXT[action]}`,
				payload: SalesloftWebhookEventSchema,
			},
		]),
	),
);

/**
 * A Salesloft delivery: its signature header, or an `x-salesloft-event` Corsair receives. Hub
 * names the plugin, so its retries (which keep the event header and drop the signature) skip this.
 */
export function matchSalesloftWebhook(request: RawWebhookRequest): boolean {
	if (header(request.headers, SIGNATURE_HEADER)) return true;
	const name = header(request.headers, EVENT_HEADER);
	return name !== undefined && KNOWN_EVENTS.has(name);
}
