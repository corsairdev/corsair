import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { HeyPocketContext } from '../index';

// Pocket posts recording events to the webhooks set up in the app (Settings >
// Developers > Webhooks) and, for organizations, to org webhooks
// (organization.webhooks.create). https://docs.heypocketai.com/docs/api/webhooks
//
// Each delivery is a JSON POST (User-Agent HeyPocket-Webhook/1.0) whose body
// names the event in `event`. A webhook made in the current app is signed:
// X-HeyPocket-Timestamp (Unix ms) and X-HeyPocket-Signature, the hex
// HMAC-SHA256 of `${timestamp}.${raw body}` keyed with the webhook's signing
// secret as text (checked against a real delivery, 12-01). Older webhook rows
// without a secret send unsigned bodies; this plugin refuses those: rotate or
// recreate the webhook to get a secret.

export const HeyPocketWebhookEventTypeSchema = z.enum([
	'transcription.completed',
	'summary.completed',
	'summary.regenerated',
	'summary.updated',
	'mind_map.completed',
	'action_items.regenerated',
	'speakers.labeled',
	'transcript.edited',
	'action_items.updated',
	'recording.created',
	'recording.deleted',
	'recording.merged',
	'translation.completed',
	'test',
]);
export type HeyPocketWebhookEventType = z.infer<
	typeof HeyPocketWebhookEventTypeSchema
>;

// `unknown` because summaries, action items and mind maps are free-form JSON.
const json = z.json();

/** The documented payload; fields Pocket adds later pass through. */
function eventSchema<T extends HeyPocketWebhookEventType>(type: T) {
	return z.looseObject({
		event: z.literal(type),
		timestamp: z
			.string()
			.describe('When Pocket sent this delivery (ISO 8601).'),
		user: z
			.looseObject({ id: z.string(), email: z.string().nullish() })
			.describe('The recording owner.'),
		organization: z
			.looseObject({ id: z.string() })
			.nullish()
			.describe('Set on deliveries to an organization webhook.'),
		recording: z
			.looseObject({
				id: z.string(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				duration: z.number().nullish(),
				language: z.string().nullish(),
				recordingAt: z
					.string()
					.nullish()
					.describe(
						'When the recording started (UTC); use this, not the title, for when it happened.',
					),
				createdAt: z.string().nullish(),
			})
			.nullish(),
		// Keyed by summarization id in real events; the app's Test button sends a list.
		summarizations: z
			.union([z.record(z.string(), json), z.array(json)])
			.nullish(),
		transcript: z
			.array(
				z.looseObject({
					speaker: z.string().nullish(),
					speakerName: z.string().nullish(),
					text: z.string().nullish(),
					start: z.number().nullish(),
					end: z.number().nullish(),
				}),
			)
			.nullish(),
		speakers: z
			.record(
				z.string(),
				z.looseObject({
					name: z.string().nullish(),
					speakerId: z.string().nullish(),
				}),
			)
			.nullish(),
	});
}

const EVENTS = {
	'transcription.completed': eventSchema('transcription.completed'),
	'summary.completed': eventSchema('summary.completed'),
	'summary.regenerated': eventSchema('summary.regenerated'),
	'summary.updated': eventSchema('summary.updated'),
	'mind_map.completed': eventSchema('mind_map.completed'),
	'action_items.regenerated': eventSchema('action_items.regenerated'),
	'speakers.labeled': eventSchema('speakers.labeled'),
	'transcript.edited': eventSchema('transcript.edited'),
	'action_items.updated': eventSchema('action_items.updated'),
	'recording.created': eventSchema('recording.created'),
	'recording.deleted': eventSchema('recording.deleted'),
	'recording.merged': eventSchema('recording.merged'),
	'translation.completed': eventSchema('translation.completed'),
	test: eventSchema('test'),
} as const;

export type HeyPocketWebhookEvent = z.infer<
	(typeof EVENTS)[HeyPocketWebhookEventType]
>;

/** How far X-HeyPocket-Timestamp may be from now. */
const TOLERANCE_MS = 300_000;

function header(
	headers: WebhookRequest<unknown>['headers'],
	name: string,
): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return Array.isArray(value) ? value[0] : value;
}

/** The event a Pocket delivery carries, read from its body's `event`. */
export function heyPocketEventName(
	request: RawWebhookRequest,
): HeyPocketWebhookEventType | undefined {
	const signed = header(request.headers, 'x-heypocket-signature');
	const agent = header(request.headers, 'user-agent') ?? '';
	if (!signed && !agent.startsWith('HeyPocket-Webhook/')) return undefined;
	// `unknown` because the body is untrusted until a schema parses it.
	let body: unknown = request.body;
	if (typeof body === 'string') {
		try {
			body = JSON.parse(body);
		} catch {
			return undefined;
		}
	}
	const name =
		typeof body === 'object' && body !== null
			? (body as { event?: unknown }).event
			: undefined;
	const parsed = HeyPocketWebhookEventTypeSchema.safeParse(name);
	return parsed.success ? parsed.data : undefined;
}

export function matchHeyPocketWebhook(request: RawWebhookRequest): boolean {
	return heyPocketEventName(request) !== undefined;
}

/**
 * HMAC-SHA256 with the signing secret over `${X-HeyPocket-Timestamp}.${raw
 * body}`, hex, compared in constant time. A timestamp more than five minutes
 * off is refused, so a captured delivery can't be replayed later.
 */
export function verifyHeyPocketSignature(
	request: WebhookRequest<unknown>,
	secret: string,
	now: number = Date.now(),
): boolean {
	const timestamp = header(request.headers, 'x-heypocket-timestamp');
	const signature = header(request.headers, 'x-heypocket-signature');
	if (!timestamp || !signature || !request.rawBody || !secret.trim()) {
		return false;
	}
	if (!/^\d{10,16}$/.test(timestamp)) return false;
	if (Math.abs(now - Number(timestamp)) > TOLERANCE_MS) return false;
	const supplied = signature.trim().replace(/^sha256=/, '');
	if (!/^[a-f0-9]{64}$/i.test(supplied)) return false;
	const expected = createHmac('sha256', secret)
		.update(`${timestamp}.${request.rawBody}`)
		.digest();
	return timingSafeEqual(Buffer.from(supplied, 'hex'), expected);
}

function webhookFor<Name extends HeyPocketWebhookEventType>(
	name: Name,
): CorsairWebhook<
	HeyPocketContext,
	z.infer<(typeof EVENTS)[Name]>,
	z.infer<(typeof EVENTS)[Name]>
> {
	const schema = EVENTS[name];
	return {
		match: (request) => heyPocketEventName(request) === name,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyHeyPocketSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid webhook signature',
				};
			}
			// Parse the verified bytes, not a separately parsed payload.
			try {
				if (!request.rawBody) throw new Error('Missing raw body');
				const parsed = schema.parse(JSON.parse(request.rawBody));
				return {
					success: true,
					data: parsed as z.infer<(typeof EVENTS)[Name]>,
				};
			} catch {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid webhook payload',
				};
			}
		},
	};
}

export const heyPocketWebhooksNested = {
	recording: {
		created: webhookFor('recording.created'),
		deleted: webhookFor('recording.deleted'),
		merged: webhookFor('recording.merged'),
	},
	transcription: { completed: webhookFor('transcription.completed') },
	transcript: { edited: webhookFor('transcript.edited') },
	summary: {
		completed: webhookFor('summary.completed'),
		regenerated: webhookFor('summary.regenerated'),
		updated: webhookFor('summary.updated'),
	},
	mindMap: { completed: webhookFor('mind_map.completed') },
	actionItems: {
		regenerated: webhookFor('action_items.regenerated'),
		updated: webhookFor('action_items.updated'),
	},
	speakers: { labeled: webhookFor('speakers.labeled') },
	translation: { completed: webhookFor('translation.completed') },
	test: { sample: webhookFor('test') },
} as const;

function entry<Name extends HeyPocketWebhookEventType>(
	name: Name,
	description: string,
) {
	return {
		description: `${description} (${name}).`,
		payload: EVENTS[name],
		response: EVENTS[name],
	};
}

export const heyPocketWebhookSchemas = {
	'recording.created': entry(
		'recording.created',
		'A recording was created or uploaded',
	),
	'recording.deleted': entry('recording.deleted', 'A recording was deleted'),
	'recording.merged': entry(
		'recording.merged',
		'Two or more recordings were merged',
	),
	'transcription.completed': entry(
		'transcription.completed',
		'The transcript of a recording is ready; the payload carries it',
	),
	'transcript.edited': entry(
		'transcript.edited',
		'Someone edited transcript text or speaker names',
	),
	'summary.completed': entry(
		'summary.completed',
		'All post-processing is done: summary, action items, tags and mind maps',
	),
	'summary.regenerated': entry(
		'summary.regenerated',
		'The full summary package was regenerated',
	),
	'summary.updated': entry(
		'summary.updated',
		'The summary text was regenerated',
	),
	'mindMap.completed': entry('mind_map.completed', 'The mind map is ready'),
	'actionItems.regenerated': entry(
		'action_items.regenerated',
		'Action items were regenerated',
	),
	'actionItems.updated': entry(
		'action_items.updated',
		'Someone edited or completed an action item',
	),
	'speakers.labeled': entry(
		'speakers.labeled',
		'Pocket named at least one speaker automatically',
	),
	'translation.completed': entry(
		'translation.completed',
		'A transcript translation is ready',
	),
	'test.sample': entry('test', "A sample event from the webhook's Test button"),
} as const;
