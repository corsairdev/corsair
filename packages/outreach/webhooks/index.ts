import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import { withoutCredentialFields } from '../client';
import type { OutreachContext } from '../index';

// Outreach webhooks (developers.outreach.io/api/webhooks):
// - a webhook watches one resource and action (or `*`); each delivery is a JSON:API document
//   `{data: {type, id, attributes, relationships}, meta: {deliveredAt, eventName}}`, where
//   `eventName` is `<resource>.<action>` (`task.completed`). Payload version 2 adds
//   `beforeUpdate` with the old values of the changed attributes.
// - created and updated events carry only the attributes set or changed; destroyed events
//   carry the last attributes and relationships.
// - a webhook with a `secret` is signed: `Outreach-Webhook-Signature` is the hex HMAC-SHA256 of
//   the body keyed with that secret. The plugin sets every webhook's secret from the tenant's
//   stored `webhook_signature` (see webhooks.create), so one secret checks all of a tenant's
//   webhooks.
// - the payload names no org and no webhook, so each tenant's webhook URL carries
//   `?tenantId=<tenant>` (BATCH-X X55).
// - Outreach never retries a delivery that got an answer (any status, 500 and 429 too); it
//   retries only network failures, 4 attempts 1 second apart, with a 5 second timeout.
// Every per-event match reads the body: Hub keeps no signature headers for retries.

const SIGNATURE_HEADER = 'outreach-webhook-signature';

/** The resources and actions Outreach sends (developers.outreach.io/api/webhooks). */
export const OUTREACH_WEBHOOK_EVENTS = {
	account: ['created', 'updated', 'destroyed'],
	call: ['created', 'updated', 'destroyed'],
	emailAddress: ['created', 'updated', 'destroyed'],
	import: ['created', 'finished'],
	kaiaRecording: ['created'],
	mailing: [
		'created',
		'updated',
		'destroyed',
		'bounced',
		'delivered',
		'opened',
		'replied',
	],
	opportunity: ['created', 'updated', 'destroyed'],
	opportunityProspectRole: ['created', 'updated', 'destroyed'],
	prospect: ['created', 'updated', 'destroyed'],
	sequence: ['created', 'updated', 'destroyed'],
	sequenceState: ['created', 'updated', 'destroyed', 'advanced', 'finished'],
	task: ['created', 'updated', 'destroyed', 'completed'],
	user: ['created', 'updated'],
} as const;

const OutreachWebhookResourceSchema = z.looseObject({
	type: z.string().min(1),
	id: z.union([z.number(), z.string()]).nullish(),
	// `unknown` because attribute values are whatever the resource holds.
	attributes: z.record(z.string(), z.unknown()).nullish(),
	// `unknown` because each relationship is a JSON:API linkage object.
	relationships: z.record(z.string(), z.unknown()).nullish(),
});

/** One webhook delivery (payload version 1 or 2). */
export const OutreachWebhookEventSchema = z.looseObject({
	data: OutreachWebhookResourceSchema,
	beforeUpdate: OutreachWebhookResourceSchema.nullish(),
	meta: z.looseObject({
		eventName: z.string().regex(/^[A-Za-z]+\.[A-Za-z]+$/),
		deliveredAt: z.string().nullish(),
	}),
});

export type OutreachWebhookEvent = z.output<typeof OutreachWebhookEventSchema>;

const KNOWN_EVENTS = new Set<string>(
	Object.entries(OUTREACH_WEBHOOK_EVENTS).flatMap(([resource, actions]) =>
		actions.map((action) => `${resource}.${action}`),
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

/** The delivery's `meta.eventName` when the body is an Outreach event document. */
// `unknown` because a webhook body is untrusted text or JSON until parsed.
function eventNameOf(body: unknown): string | undefined {
	const parsed = OutreachWebhookEventSchema.safeParse(parseBody(body));
	return parsed.success ? parsed.data.meta.eventName : undefined;
}

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	for (const [field, value] of Object.entries(headers)) {
		if (field.toLowerCase() !== name) continue;
		if (typeof value === 'string') return value;
		if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
	}
	return undefined;
}

/**
 * Checks `Outreach-Webhook-Signature` against the raw body: the hex HMAC-SHA256 of the body
 * keyed with the webhook's secret.
 */
export function verifyOutreachSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
): boolean {
	const signature = header(request.headers, SIGNATURE_HEADER)?.trim();
	if (!secret || !signature || request.rawBody === undefined) return false;
	if (!/^[0-9a-f]{64}$/i.test(signature)) return false;
	const digest = createHmac('sha256', secret).update(request.rawBody).digest();
	return timingSafeEqual(digest, Buffer.from(signature, 'hex'));
}

type OutreachWebhook = CorsairWebhook<
	OutreachContext,
	unknown,
	OutreachWebhookEvent
>;

/** The handler for one `<resource>.<action>` event, matched on the body's `meta.eventName`. */
function event(resource: string, action: string): OutreachWebhook {
	const name = `${resource}.${action}`;
	return {
		match: (request) => eventNameOf(request.body) === name,
		handler: async (ctx, request) => {
			// Hub checked the signature before delivering (rule: hubVerified).
			if (request.hubVerified !== true) {
				// ctx.key is the tenant's webhook secret (the key builder's webhook source).
				if (!ctx.key || !verifyOutreachSignature(request, ctx.key)) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Outreach-Webhook-Signature',
					};
				}
			}
			const parsed = OutreachWebhookEventSchema.safeParse(
				parseBody(request.rawBody ?? request.payload),
			);
			if (!parsed.success || parsed.data.meta.eventName !== name) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid Outreach ${name} event`,
				};
			}
			// A Kaia recording's transcriptUrl opens the transcript to anyone holding it.
			const data: OutreachWebhookEvent = {
				...parsed.data,
				data: withoutCredentialFields(parsed.data.data),
				...(parsed.data.beforeUpdate
					? { beforeUpdate: withoutCredentialFields(parsed.data.beforeUpdate) }
					: {}),
			};
			return { success: true, data };
		},
	};
}

export const outreachWebhooksNested = {
	account: {
		created: event('account', 'created'),
		updated: event('account', 'updated'),
		destroyed: event('account', 'destroyed'),
	},
	call: {
		created: event('call', 'created'),
		updated: event('call', 'updated'),
		destroyed: event('call', 'destroyed'),
	},
	emailAddress: {
		created: event('emailAddress', 'created'),
		updated: event('emailAddress', 'updated'),
		destroyed: event('emailAddress', 'destroyed'),
	},
	import: {
		created: event('import', 'created'),
		finished: event('import', 'finished'),
	},
	kaiaRecording: {
		created: event('kaiaRecording', 'created'),
	},
	mailing: {
		created: event('mailing', 'created'),
		updated: event('mailing', 'updated'),
		destroyed: event('mailing', 'destroyed'),
		bounced: event('mailing', 'bounced'),
		delivered: event('mailing', 'delivered'),
		opened: event('mailing', 'opened'),
		replied: event('mailing', 'replied'),
	},
	opportunity: {
		created: event('opportunity', 'created'),
		updated: event('opportunity', 'updated'),
		destroyed: event('opportunity', 'destroyed'),
	},
	opportunityProspectRole: {
		created: event('opportunityProspectRole', 'created'),
		updated: event('opportunityProspectRole', 'updated'),
		destroyed: event('opportunityProspectRole', 'destroyed'),
	},
	prospect: {
		created: event('prospect', 'created'),
		updated: event('prospect', 'updated'),
		destroyed: event('prospect', 'destroyed'),
	},
	sequence: {
		created: event('sequence', 'created'),
		updated: event('sequence', 'updated'),
		destroyed: event('sequence', 'destroyed'),
	},
	sequenceState: {
		created: event('sequenceState', 'created'),
		updated: event('sequenceState', 'updated'),
		destroyed: event('sequenceState', 'destroyed'),
		advanced: event('sequenceState', 'advanced'),
		finished: event('sequenceState', 'finished'),
	},
	task: {
		created: event('task', 'created'),
		updated: event('task', 'updated'),
		destroyed: event('task', 'destroyed'),
		completed: event('task', 'completed'),
	},
	user: {
		created: event('user', 'created'),
		updated: event('user', 'updated'),
	},
} satisfies {
	[R in keyof typeof OUTREACH_WEBHOOK_EVENTS]: Record<
		(typeof OUTREACH_WEBHOOK_EVENTS)[R][number],
		OutreachWebhook
	>;
};

const RESOURCE_NAMES: Record<keyof typeof OUTREACH_WEBHOOK_EVENTS, string> = {
	account: 'An account',
	call: 'A call',
	emailAddress: "A prospect's email address",
	import: 'An import',
	kaiaRecording: 'A Kaia meeting recording',
	mailing: 'A mailing (an email sent from Outreach)',
	opportunity: 'An opportunity',
	opportunityProspectRole: "A prospect's role on an opportunity",
	prospect: 'A prospect',
	sequence: 'A sequence',
	sequenceState: 'A sequence state (a prospect in a sequence)',
	task: 'A task',
	user: 'A user',
};

const ACTION_TEXT: Record<string, string> = {
	created: 'was created; `data.attributes` holds the attributes set.',
	updated:
		'was updated; `data.attributes` holds only the changed attributes (`beforeUpdate` has the old values on payload version 2).',
	destroyed: 'was deleted; `data` holds its last attributes and relationships.',
	finished: 'finished.',
	advanced: 'advanced to its next step.',
	completed: 'was completed.',
	bounced: 'bounced.',
	delivered: 'was delivered.',
	opened: 'was opened.',
	replied: 'got a reply.',
};

export const outreachWebhookSchemas = Object.fromEntries(
	Object.entries(OUTREACH_WEBHOOK_EVENTS).flatMap(([resource, actions]) =>
		actions.map((action) => [
			`${resource}.${action}`,
			{
				description: `${RESOURCE_NAMES[resource as keyof typeof OUTREACH_WEBHOOK_EVENTS]} ${ACTION_TEXT[action]}`,
				payload: OutreachWebhookEventSchema,
			},
		]),
	),
);

/**
 * An Outreach delivery: its signature header, or an event document whose `meta.eventName` is one
 * Outreach sends. Hub names the plugin, so its retries (which carry no signature header) skip
 * this; the per-event matches read the body alone.
 */
export function matchOutreachWebhook(request: RawWebhookRequest): boolean {
	if (header(request.headers, SIGNATURE_HEADER)) return true;
	const name = eventNameOf(request.body);
	return name !== undefined && KNOWN_EVENTS.has(name);
}
