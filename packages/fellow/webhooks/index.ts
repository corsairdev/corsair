import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { FellowContext } from '../index';

// Fellow webhooks (developers.fellow.ai/reference/webhooks):
// - made with webhooks.create (one `url` and a list of events each); Fellow
//   first POSTs an unsigned `{ type: 'url_verification', challenge }` to the
//   URL and creates the webhook only when the answer's body is the challenge
//   as plain text (any 2xx but 204/205, within 10 seconds). See `challenge`.
// - every webhook has its own `whsec_...` secret, returned once by
//   webhooks.create. Deliveries are signed the Standard Webhooks way with
//   Svix's header names: `svix-id`, `svix-timestamp` and `svix-signature`
//   (`v1,<base64>` entries, space-separated), an HMAC-SHA256 of
//   `${svix-id}.${svix-timestamp}.${raw body}` keyed with the base64 bytes
//   after `whsec_`. A tenant with several webhooks stores all their secrets
//   (see secretsOf).
// - the body names no workspace or user, so a delivery reaches a tenant
//   through the `?tenantId=` on the webhook's URL.
// - each event comes in two shapes: the user payload (a `user` webhook) and the
//   workspace payload (`scope: 'workspace'`, a Super Admin key's webhook),
//   which drops `is_user_who_started_recording` and, on
//   `action_item.completed`, swaps `assignee_id`/`assignee_name`/
//   `assignee_email` for an `assignees` list.

/** The documented event types, by the plugin's name for each. */
export const fellowWebhookEvents = {
	'aiNotes.generated': 'ai_note.generated',
	'aiNotes.sharedToChannel': 'ai_note.shared_to_channel',
	'actionItems.assigned': 'action_item.assigned',
	'actionItems.completed': 'action_item.completed',
} as const;

type EventName = (typeof fellowWebhookEvents)[keyof typeof fellowWebhookEvents];
const EVENT_TYPES = new Set<string>(Object.values(fellowWebhookEvents));

const scope = z
	.literal('workspace')
	.optional()
	.describe(
		"`workspace` on a workspace webhook's deliveries; absent on a user webhook's.",
	);

const Attendee = z.looseObject({
	name: z
		.string()
		.nullish()
		.describe('The attendee\'s name; "" when Fellow does not know it.'),
	email: z.string().nullish(),
});

const Assignee = z.looseObject({
	id: z.string(),
	full_name: z.string().nullish(),
	email: z
		.string()
		.nullish()
		.describe('"" for an assignee with no email address on file.'),
});

function aiNoteSchema<T extends EventName>(event: T) {
	return z.looseObject({
		event_type: z.literal(event),
		scope,
		id: z.string().describe('The note id. Read it with notes.get.'),
		event_id: z
			.string()
			.nullish()
			.describe(
				'The calendar event GUID; null when the note has no calendar event.',
			),
		event_title: z
			.string()
			.nullish()
			.describe('The event title, else the recording title, else "".'),
		event_start: z.string().nullish(),
		event_end: z.string().nullish(),
		recording_start: z.string().nullish(),
		recording_end: z.string().nullish(),
		recap_url: z
			.string()
			.nullish()
			.describe('The recap page in Fellow; "" when the note has no recording.'),
		organizer_email: z.string().nullish(),
		ai_notes: z
			.string()
			.nullish()
			.describe('The AI notes as Markdown; "" when the note has no recording.'),
		agenda_notes: z.string().nullish(),
		has_external_attendees: z.boolean().nullish(),
		transcript: z
			.string()
			.nullish()
			.describe(
				'The transcript as text; "" without a recording and on zero-day retention workspaces.',
			),
		is_user_who_started_recording: z
			.boolean()
			.nullish()
			.describe(
				"Whether the webhook's user started the recording (user webhooks only).",
			),
		attendees: z.array(Attendee).nullish(),
	});
}

export const FellowAiNoteGeneratedSchema = aiNoteSchema('ai_note.generated');
export const FellowAiNoteSharedToChannelSchema = aiNoteSchema(
	'ai_note.shared_to_channel',
).extend({
	channel_id: z
		.string()
		.nullish()
		.describe('The channel the note was shared to.'),
});

export const FellowActionItemAssignedSchema = z.looseObject({
	event_type: z.literal('action_item.assigned'),
	scope,
	id: z.string().describe('The action item id. Read it with actionItems.get.'),
	text: z.string().nullish(),
	assignees: z
		.array(Assignee)
		.nullish()
		.describe('Every assignee on the item, not only the newly added one.'),
	completion_type: z
		.string()
		.nullish()
		.describe(
			'`any` (any assignee can complete it) or `all` (all must complete it).',
		),
	status: z.string().nullish().describe('`Incomplete`, `Done` or `Archived`.'),
	due_date: z.string().nullish().describe('YYYY-MM-DD, or null.'),
	note_id: z.string().nullish(),
	ai_generated: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});

export const FellowActionItemCompletedSchema = z.looseObject({
	event_type: z.literal('action_item.completed'),
	scope,
	id: z.string().describe('The action item id. Read it with actionItems.get.'),
	text: z.string().nullish(),
	assignee_id: z
		.string()
		.nullish()
		.describe('The assignee this delivery is for (user webhooks only).'),
	assignee_name: z.string().nullish(),
	assignee_email: z.string().nullish(),
	assignees: z
		.array(Assignee)
		.nullish()
		.describe(
			'Every assignee (workspace webhooks only; [] for an item with none).',
		),
	note_id: z.string().nullish(),
	stream_id: z
		.string()
		.nullish()
		.describe("The note's channel; null without a note or channel."),
	stream_title: z.string().nullish(),
	due_date: z.string().nullish(),
	done: z.boolean().nullish(),
	wont_do: z
		.boolean()
		.nullish()
		.describe(
			'The stored archive flag; can be true for an item archived and later marked done.',
		),
	event_id: z.string().nullish(),
	event_title: z.string().nullish(),
	event_start: z.string().nullish(),
	event_end: z.string().nullish(),
	ai_generated: z.boolean().nullish(),
});

const schemas = {
	'aiNotes.generated': FellowAiNoteGeneratedSchema,
	'aiNotes.sharedToChannel': FellowAiNoteSharedToChannelSchema,
	'actionItems.assigned': FellowActionItemAssignedSchema,
	'actionItems.completed': FellowActionItemCompletedSchema,
} as const satisfies Record<keyof typeof fellowWebhookEvents, z.ZodType>;

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return Array.isArray(value) ? value[0] : value;
}

// `unknown` because the body is the raw request body, a string or parsed JSON.
function bodyObject(body: unknown): Record<string, unknown> | undefined {
	let parsed = body;
	if (typeof body === 'string') {
		try {
			parsed = JSON.parse(body);
		} catch {
			return undefined;
		}
	}
	return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
		? // Narrowed to a plain object just above; its fields are still unchecked.
			(parsed as Record<string, unknown>)
		: undefined;
}

/** The secrets a tenant stored: one string, separated by commas or spaces. */
export function secretsOf(stored: string | undefined): string[] {
	return (stored ?? '')
		.split(/[\s,]+/)
		.map((secret) => secret.trim())
		.filter((secret) => secret.length > 0);
}

/** Deliveries older or newer than this are refused, against replays (Fellow's docs use 5 minutes). */
const TOLERANCE_MS = 5 * 60 * 1000;

/** The HMAC key of a `whsec_<base64>` secret; undefined when it isn't one. */
function keyOf(secret: string): Buffer | undefined {
	const encoded = secret.startsWith('whsec_') ? secret.slice(6) : secret;
	if (!encoded || !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) return undefined;
	const key = Buffer.from(encoded, 'base64');
	return key.length > 0 ? key : undefined;
}

/**
 * Whether a delivery is signed with any of the stored secrets: HMAC-SHA256 of
 * `${svix-id}.${svix-timestamp}.${raw body}`, compared in constant time with
 * every `v1,<base64>` entry of `svix-signature`. A timestamp more than five
 * minutes off is refused. Every secret is tried, so the time taken doesn't say
 * which one matched.
 */
export function verifyFellowSignature(
	// `unknown` payload: only the headers and raw bytes are read, before any parse.
	request: Pick<WebhookRequest<unknown>, 'headers' | 'rawBody'>,
	stored: string | undefined,
	now: number = Date.now(),
): boolean {
	const id = header(request.headers, 'svix-id');
	const timestamp = header(request.headers, 'svix-timestamp');
	const signatures = header(request.headers, 'svix-signature');
	if (!id || !timestamp || !signatures || request.rawBody === undefined) {
		return false;
	}
	if (!/^\d{1,12}$/.test(timestamp)) return false;
	if (Math.abs(now - Number(timestamp) * 1000) > TOLERANCE_MS) return false;
	const candidates = signatures
		.split(/\s+/)
		.map((entry) => entry.split(','))
		.filter(([version, signature]) => version === 'v1' && signature)
		.map(([, signature]) => Buffer.from(signature ?? '', 'base64'));
	let found = false;
	for (const secret of secretsOf(stored)) {
		const key = keyOf(secret);
		if (!key) continue;
		const expected = createHmac('sha256', key)
			.update(`${id}.${timestamp}.${request.rawBody}`, 'utf8')
			.digest();
		for (const candidate of candidates) {
			if (
				candidate.length === expected.length &&
				timingSafeEqual(candidate, expected)
			) {
				found = true;
			}
		}
	}
	return found;
}

/**
 * A Fellow delivery's event type, when it is one of the four: Svix's message
 * id header plus the body. Hub drops `svix-signature` when it passes a
 * delivery on, so a per-event match can't ask for it; the handler still
 * refuses an unsigned delivery Hub didn't verify.
 */
function eventTypeOf(request: RawWebhookRequest): EventName | undefined {
	if (!header(request.headers, 'svix-id')) return undefined;
	const body = bodyObject(request.body);
	if (!body || typeof body.id !== 'string') return undefined;
	const type = body.event_type;
	return typeof type === 'string' && EVENT_TYPES.has(type)
		? // Checked against the event set just above.
			(type as EventName)
		: undefined;
}

function eventHandler<K extends keyof typeof schemas>(
	name: K,
): CorsairWebhook<FellowContext, unknown, z.output<(typeof schemas)[K]>> {
	const schema = schemas[name];
	const event = fellowWebhookEvents[name];
	return {
		match: (request) => eventTypeOf(request) === event,
		handler: async (ctx, request) => {
			// Hub checked the delivery before passing it on (hubVerified).
			if (
				request.hubVerified !== true &&
				!verifyFellowSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Fellow webhook signature',
				};
			}
			let raw: unknown = request.payload;
			if (request.rawBody !== undefined) {
				try {
					// Parse the verified bytes when there are any.
					raw = JSON.parse(request.rawBody);
				} catch {
					raw = undefined;
				}
			}
			const parsed = schema.safeParse(raw);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid Fellow ${event} payload`,
				};
			}
			// Safe: `schema` is `schemas[name]`, so its output is this event's type;
			// TypeScript can't follow the generic index.
			return {
				success: true,
				data: parsed.data as z.output<(typeof schemas)[K]>,
			};
		},
	};
}

/**
 * Fellow's challenge: letters, digits and base64/URL-safe punctuation in the
 * docs' example. Anything else (markup, spaces) is refused, not echoed.
 */
const CHALLENGE = /^[A-Za-z0-9._~+/=-]{1,512}$/;

export const FellowUrlVerificationSchema = z.object({
	type: z.literal('url_verification'),
	challenge: z.string().regex(CHALLENGE),
});

export const FellowChallengeResponseSchema = z.object({
	challenge: z
		.string()
		.describe('The challenge to send back as the plain-text response body.'),
});

/**
 * Fellow's URL check: exactly `{ type, challenge }`, unsigned. Slack's
 * url_verification also has `token` and Slack's signature headers, so it
 * doesn't match.
 */
function isUrlVerification(request: RawWebhookRequest): boolean {
	if (
		header(request.headers, 'x-slack-signature') ||
		header(request.headers, 'svix-signature')
	) {
		return false;
	}
	const body = bodyObject(request.body);
	if (!body) return false;
	const keys = Object.keys(body);
	return (
		keys.length === 2 &&
		body.type === 'url_verification' &&
		typeof body.challenge === 'string'
	);
}

const challenge: CorsairWebhook<
	FellowContext,
	unknown,
	z.output<typeof FellowChallengeResponseSchema>
> = {
	match: isUrlVerification,
	// Unsigned by design (Fellow's docs: "no signature on these requests"). The
	// answer only echoes the caller's own challenge back to it.
	handler: async (_ctx, request) => {
		const parsed = FellowUrlVerificationSchema.safeParse(
			bodyObject(request.rawBody ?? request.payload),
		);
		if (!parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Fellow URL verification',
			};
		}
		const data = { challenge: parsed.data.challenge };
		return {
			success: true,
			statusCode: 200,
			returnToSender: data,
			responseHeaders: { 'content-type': 'text/plain; charset=utf-8' },
			data,
		};
	},
};

export const fellowWebhooksNested = {
	challenge,
	aiNotes: {
		generated: eventHandler('aiNotes.generated'),
		sharedToChannel: eventHandler('aiNotes.sharedToChannel'),
	},
	actionItems: {
		assigned: eventHandler('actionItems.assigned'),
		completed: eventHandler('actionItems.completed'),
	},
};

export const fellowWebhookSchemas = {
	challenge: {
		description:
			"Fellow's URL check, sent unsigned to a webhook's URL when webhooks.create or webhooks.update sets it: `{ type: 'url_verification', challenge }`. Fellow creates the webhook only when the answer's body is the challenge as plain text, within 10 seconds. The result carries it in `returnToSender.challenge` with a `text/plain` content type: write that text as the response body. Works with processWebhook (self-hosted); Hub delivery needs Hub support.",
		payload: FellowUrlVerificationSchema,
		response: FellowChallengeResponseSchema,
	},
	'aiNotes.generated': {
		description:
			'Fellow generated AI notes from a meeting recording (`ai_note.generated`): the note id, the calendar event, the AI notes and agenda as Markdown, the transcript and the attendees. A user webhook gets notes its user can see; a workspace webhook (`scope: workspace`) gets every note in the workspace.',
		payload: FellowAiNoteGeneratedSchema,
		response: FellowAiNoteGeneratedSchema,
	},
	'aiNotes.sharedToChannel': {
		description:
			'An AI note was shared to a channel (`ai_note.shared_to_channel`): the same fields as aiNotes.generated plus `channel_id`. A user webhook gets shares to channels its user belongs to.',
		payload: FellowAiNoteSharedToChannelSchema,
		response: FellowAiNoteSharedToChannelSchema,
	},
	'actionItems.assigned': {
		description:
			'An action item gained an assignee, including when it was created with assignees (`action_item.assigned`). A user webhook gets one event per newly added assignee, sent to that assignee; a workspace webhook one per change. Fellow holds action item events about 30 seconds and sends the final state.',
		payload: FellowActionItemAssignedSchema,
		response: FellowActionItemAssignedSchema,
	},
	'actionItems.completed': {
		description:
			"An action item was marked done (`action_item.completed`); archiving doesn't send it. A user webhook gets one event per assignee with `assignee_id`, `assignee_name` and `assignee_email`; a workspace webhook one per completion with an `assignees` list.",
		payload: FellowActionItemCompletedSchema,
		response: FellowActionItemCompletedSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof fellowWebhooksNested>;

/**
 * A Fellow delivery: a signed event or the URL check. Only used when no plugin
 * is named (self-hosted `processWebhook`); Hub names the plugin, so core skips
 * it.
 */
export function matchFellowWebhook(request: RawWebhookRequest): boolean {
	return (
		(header(request.headers, 'svix-signature') !== undefined &&
			eventTypeOf(request) !== undefined) ||
		isUrlVerification(request)
	);
}
