import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { ReadaiContext } from '../index';

// Read AI webhooks (support.read.ai, "Getting Started with Webhooks"):
// - made in the Read AI web app (Integrations > Webhooks); there is no API
//   for them. User webhooks push the creator's reports on `meeting_end`;
//   workspace webhooks (admins) push every member's reports and can also
//   fire on `meeting_start`.
// - every webhook has its own signing key (base64). Read AI signs the raw
//   body with HMAC-SHA256 keyed with the key's base64-decoded bytes and sends
//   the hex digest in `X-Read-Signature`. A tenant with several webhooks
//   stores all their keys (see secretsOf). Webhooks made before March 17,
//   2026 are unsigned and are refused; re-create them.
// - the payload has no timestamp, so a replayed delivery still verifies;
//   `request_id` is unique per delivery for dropping duplicates.
// - the body names no Read AI account, so a delivery reaches a tenant
//   through the `?tenantId=` on the webhook's URL.
// Live (2026-12-08, "Send Test Call" on two user webhooks): each delivery
// verified with its own webhook's key only; the request also carried
// `X-Read-Trigger` and `X-Read-Webhook-Name`, and the body an undocumented
// `trigger_source: "manual"`; transcript times came as numbers in seconds,
// where the docs' example shows millisecond strings.

/** The documented triggers, by the plugin's name for each. */
export const readaiWebhookEvents = {
	'meetings.ended': 'meeting_end',
	'meetings.started': 'meeting_start',
} as const;

type Trigger = (typeof readaiWebhookEvents)[keyof typeof readaiWebhookEvents];
const TRIGGERS = new Set<string>(Object.values(readaiWebhookEvents));

const Person = z.looseObject({
	name: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish().describe('null when Read AI has no email.'),
});

/** The docs send `{ text }`; a plain string is accepted too (the API's shape). */
const TextItem = z.union([z.string(), z.looseObject({ text: z.string() })]);

const Time = z
	.union([z.string(), z.number()])
	.describe(
		'Unix time: the docs show milliseconds as a string, the live test call sent seconds as a number.',
	);

const Transcript = z.looseObject({
	speaker_blocks: z
		.array(
			z.looseObject({
				start_time: Time.nullish(),
				end_time: Time.nullish(),
				speaker: z.looseObject({ name: z.string().nullish() }).nullish(),
				words: z.string().nullish(),
			}),
		)
		.nullish(),
	speakers: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
});

const common = {
	session_id: z.string().describe('The meeting id. Read it with meetings.get.'),
	trigger_source: z
		.string()
		.nullish()
		.describe(
			'`manual` on a test call or a push from a report (seen live; not documented).',
		),
	title: z.string().nullish(),
	start_time: z.string().nullish().describe('ISO 8601, UTC.'),
	owner: Person.nullish(),
	platform: z
		.string()
		.nullish()
		.describe('Where the meeting was recorded, such as `zoom` or `meet`.'),
	platform_meeting_id: z.string().nullish(),
	request_id: z
		.string()
		.nullish()
		.describe('Unique per delivery: drop a delivery whose id you have seen.'),
};

export const ReadaiMeetingEndedSchema = z.looseObject({
	...common,
	trigger: z.literal('meeting_end'),
	end_time: z.string().nullish().describe('ISO 8601, UTC.'),
	participants: z.array(Person).nullish(),
	summary: z.string().nullish(),
	action_items: z.array(TextItem).nullish(),
	key_questions: z.array(TextItem).nullish(),
	topics: z.array(TextItem).nullish(),
	report_url: z
		.string()
		.nullish()
		.describe('The meeting report in the Read AI web app.'),
	chapter_summaries: z
		.array(
			z.looseObject({
				title: z.string().nullish(),
				description: z.string().nullish(),
				topics: z.array(TextItem).nullish(),
			}),
		)
		.nullish(),
	transcript: Transcript.nullish(),
});

export const ReadaiMeetingStartedSchema = z.looseObject({
	...common,
	trigger: z.literal('meeting_start'),
});

const schemas = {
	'meetings.ended': ReadaiMeetingEndedSchema,
	'meetings.started': ReadaiMeetingStartedSchema,
} as const satisfies Record<keyof typeof readaiWebhookEvents, z.ZodType>;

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

/** The signing keys a tenant stored: one string, separated by commas or spaces. */
export function secretsOf(stored: string | undefined): string[] {
	return (stored ?? '')
		.split(/[\s,]+/)
		.map((secret) => secret.trim())
		.filter((secret) => secret.length > 0);
}

/** The HMAC key of a base64 signing key; undefined when it isn't one. */
function keyOf(secret: string): Buffer | undefined {
	if (!/^[A-Za-z0-9+/]+={0,2}$/.test(secret)) return undefined;
	const key = Buffer.from(secret, 'base64');
	return key.length > 0 ? key : undefined;
}

/**
 * Whether a delivery is signed with any of the stored keys: the hex
 * HMAC-SHA256 of the raw body in `X-Read-Signature`, compared in constant
 * time. Every key is tried, so the time taken doesn't say which one matched.
 */
export function verifyReadaiSignature(
	// `unknown` payload: only the headers and raw bytes are read, before any parse.
	request: Pick<WebhookRequest<unknown>, 'headers' | 'rawBody'>,
	stored: string | undefined,
): boolean {
	const signature = header(request.headers, 'x-read-signature');
	if (!signature || request.rawBody === undefined) return false;
	if (!/^[0-9a-fA-F]{64}$/.test(signature)) return false;
	const received = Buffer.from(signature, 'hex');
	let found = false;
	for (const secret of secretsOf(stored)) {
		const key = keyOf(secret);
		if (!key) continue;
		const expected = createHmac('sha256', key)
			.update(request.rawBody, 'utf8')
			.digest();
		if (timingSafeEqual(received, expected)) found = true;
	}
	return found;
}

/**
 * A Read AI delivery's trigger, read from the body alone: Hub drops the
 * signature header when it passes a delivery on, so a per-event match can't
 * ask for it. The handler still refuses an unsigned delivery Hub didn't verify.
 */
function triggerOf(request: RawWebhookRequest): Trigger | undefined {
	const body = bodyObject(request.body);
	if (!body || typeof body.session_id !== 'string') return undefined;
	const trigger = body.trigger;
	return typeof trigger === 'string' && TRIGGERS.has(trigger)
		? // Checked against the trigger set just above.
			(trigger as Trigger)
		: undefined;
}

function eventHandler<K extends keyof typeof schemas>(
	name: K,
): CorsairWebhook<ReadaiContext, unknown, z.output<(typeof schemas)[K]>> {
	const schema = schemas[name];
	const trigger = readaiWebhookEvents[name];
	return {
		match: (request) => triggerOf(request) === trigger,
		handler: async (ctx, request) => {
			// Hub checked the delivery before passing it on (hubVerified).
			if (
				request.hubVerified !== true &&
				!verifyReadaiSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Read AI webhook signature',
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
					error: `Invalid Read AI ${trigger} payload`,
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

export const readaiWebhooksNested = {
	meetings: {
		ended: eventHandler('meetings.ended'),
		started: eventHandler('meetings.started'),
	},
};

export const readaiWebhookSchemas = {
	'meetings.ended': {
		description:
			"A meeting report is ready (`trigger: meeting_end`), sent once per report to user and workspace webhooks, or again when someone pushes a report to the webhook from its page (`trigger_source: manual`). It carries the meeting id (`session_id`), title, start and end, owner, participants, the summary, action items, key questions, topics, chapter summaries, the transcript as speaker blocks, the platform and the report URL. Webhooks fire only for reports the webhook's user could open directly when the report was made, and not for reports made from uploaded files. Read AI retries a non-2xx answer up to 5 times and stops the webhook after 25 failures in a row. Webhooks need a Pro, Enterprise or Enterprise+ plan.",
		payload: ReadaiMeetingEndedSchema,
		response: ReadaiMeetingEndedSchema,
	},
	'meetings.started': {
		description:
			'A meeting started (`trigger: meeting_start`), sent to workspace webhooks that chose this trigger. No report exists yet, so it carries only the meeting id (`session_id`), title, start time, owner, platform, platform meeting id and `request_id`.',
		payload: ReadaiMeetingStartedSchema,
		response: ReadaiMeetingStartedSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof readaiWebhooksNested>;

/**
 * A signed Read AI delivery with a known trigger. Only used when no plugin is
 * named (self-hosted `processWebhook`); Hub names the plugin, so core skips it.
 */
export function matchReadaiWebhook(request: RawWebhookRequest): boolean {
	return (
		header(request.headers, 'x-read-signature') !== undefined &&
		triggerOf(request) !== undefined
	);
}
