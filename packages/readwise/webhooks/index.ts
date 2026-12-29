import { createHash, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { ReadwiseContext } from '../index';

// Readwise custom webhooks (docs.readwise.io/readwise/docs/webhooks):
// - made by hand at readwise.io/webhook (name, URL, event types); there is no
//   API to create them. Readwise asks for a passing "Test Endpoint" call before
//   it creates one.
// - every webhook gets its own secret, "sent in POST request data": the JSON
//   body carries `secret` and `event_type` next to the highlight or document.
//   A tenant with several webhooks has several secrets, so the stored value
//   holds all of them (see secretsOf).
// - the body names no account, so a delivery reaches a tenant through the
//   `?tenantId=` on the URL set in Readwise.
// - "Test Endpoint" sends an empty POST (no body, no content type, no secret)
//   and needs a 200 (seen live 2026-12-08); see `endpoint.tested`.

/** The documented event types, by the plugin's name for each. */
export const readwiseWebhookEvents = {
	'highlights.created': 'readwise.highlight.created',
	'documents.anyCreated': 'reader.any_document.created',
	'documents.feedCreated': 'reader.feed_document.created',
	'documents.nonFeedCreated': 'reader.non_feed_document.created',
	'documents.tagsUpdated': 'reader.document.tags_updated',
	'documents.finished': 'reader.document.finished',
	'documents.archived': 'reader.document.archived',
	'documents.movedToLater': 'reader.document.moved_to_later',
	'documents.movedToInbox': 'reader.document.moved_to_inbox',
	'documents.shortlisted': 'reader.document.shortlisted',
} as const;

type EventName =
	(typeof readwiseWebhookEvents)[keyof typeof readwiseWebhookEvents];
const EVENT_TYPES = new Set<string>(Object.values(readwiseWebhookEvents));

/** What every delivery carries: the event type and the webhook's secret. */
const EnvelopeSchema = z.looseObject({
	event_type: z.string(),
	secret: z.string().min(1),
});

const TagSchema = z.looseObject({
	id: z.number().optional(),
	name: z.string().optional(),
});

/** The highlight fields of the documented `readwise.highlight.created` payload. */
const highlightFields = {
	id: z.number().describe('The highlight id.'),
	text: z.string().describe('The highlighted text.'),
	note: z.string().nullish(),
	location: z.number().nullish(),
	location_type: z.string().nullish(),
	highlighted_at: z.string().nullish(),
	url: z.string().nullish(),
	color: z.string().nullish(),
	updated: z.string().nullish(),
	book_id: z.number().nullish().describe('The book (source) it belongs to.'),
	tags: z.array(TagSchema).nullish(),
	// Sent live on 2026-12-08, not in the documented payload.
	created_at: z.string().nullish(),
	external_id: z.string().nullish(),
	end_location: z.number().nullish(),
	readwise_url: z
		.string()
		.nullish()
		.describe('The highlight in the Readwise web app.'),
};

/** The document fields of the documented Reader payload. */
const documentFields = {
	id: z.string().describe('The Reader document id.'),
	url: z.string().nullish().describe('The document in the Reader web app.'),
	title: z.string().nullish(),
	author: z.string().nullish(),
	source: z.string().nullish(),
	category: z.string().nullish(),
	location: z.string().nullish(),
	tags: z
		.record(z.string(), z.unknown())
		.nullish()
		.describe('Tags, keyed by tag key.'),
	site_name: z.string().nullish(),
	word_count: z.number().nullish(),
	reading_time: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	published_date: z.string().nullish(),
	summary: z.string().nullish(),
	image_url: z.string().nullish(),
	content: z.string().nullish(),
	source_url: z.string().nullish(),
	notes: z.string().nullish(),
	parent_id: z.string().nullish(),
	reading_progress: z.number().nullish(),
	// Sent live on 2026-12-08, not in the documented payload; the Reader API
	// describes the two highlight fields (null on other documents).
	listening_time: z.unknown().optional(),
	highlight_offset: z.number().nullish(),
	highlight_location: z.string().nullish(),
	first_opened_at: z.string().nullish(),
	last_opened_at: z.string().nullish(),
	saved_at: z.string().nullish(),
	last_moved_at: z.string().nullish(),
};

/**
 * What a handler and its hooks get: the payload without `secret`, which is
 * the webhook's credential, not data.
 */
function eventSchema<
	T extends EventName,
	F extends typeof highlightFields | typeof documentFields,
>(event: T, fields: F) {
	return z.looseObject({
		event_type: z.literal(event),
		...fields,
	});
}

export const ReadwiseHighlightCreatedSchema = eventSchema(
	'readwise.highlight.created',
	highlightFields,
);

function documentEvent<T extends EventName>(event: T) {
	return eventSchema(event, documentFields);
}

const schemas = {
	'highlights.created': ReadwiseHighlightCreatedSchema,
	'documents.anyCreated': documentEvent('reader.any_document.created'),
	'documents.feedCreated': documentEvent('reader.feed_document.created'),
	'documents.nonFeedCreated': documentEvent('reader.non_feed_document.created'),
	'documents.tagsUpdated': documentEvent('reader.document.tags_updated'),
	'documents.finished': documentEvent('reader.document.finished'),
	'documents.archived': documentEvent('reader.document.archived'),
	'documents.movedToLater': documentEvent('reader.document.moved_to_later'),
	'documents.movedToInbox': documentEvent('reader.document.moved_to_inbox'),
	'documents.shortlisted': documentEvent('reader.document.shortlisted'),
} as const;

function parseBody(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

/**
 * The secrets the tenant stored: one per webhook made in Readwise, written
 * comma- or space-separated (Readwise secrets are letters and digits).
 */
export function secretsOf(stored: string | undefined): string[] {
	return (stored ?? '')
		.split(/[\s,]+/)
		.map((secret) => secret.trim())
		.filter((secret) => secret.length > 0);
}

/** Compares in constant time; hashing first evens out the lengths. */
function sameSecret(actual: string, expected: string): boolean {
	return timingSafeEqual(
		createHash('sha256').update(actual).digest(),
		createHash('sha256').update(expected).digest(),
	);
}

/** Whether the body's `secret` is one of the tenant's webhook secrets. */
export function verifyReadwiseSecret(
	sent: string,
	stored: string | undefined,
): boolean {
	let found = false;
	// Every secret is compared, so the time taken doesn't say which matched.
	for (const secret of secretsOf(stored)) {
		if (sameSecret(sent, secret)) found = true;
	}
	return found;
}

function eventHandler<K extends keyof typeof schemas>(
	name: K,
): CorsairWebhook<ReadwiseContext, unknown, z.output<(typeof schemas)[K]>> {
	const schema = schemas[name];
	const event = readwiseWebhookEvents[name];
	return {
		match: (request) =>
			EnvelopeSchema.safeParse(parseBody(request.body)).data?.event_type ===
			event,
		handler: async (ctx, request) => {
			const raw = parseBody(request.rawBody ?? request.payload);
			const envelope = EnvelopeSchema.safeParse(raw);
			if (!envelope.success || envelope.data.event_type !== event) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Readwise webhook',
				};
			}
			// Hub checked the delivery before passing it on (hubVerified).
			if (
				request.hubVerified !== true &&
				!verifyReadwiseSecret(envelope.data.secret, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Readwise webhook secret',
				};
			}
			const { secret: _secret, ...data } = envelope.data;
			const parsed = schema.safeParse(data);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid Readwise ${event} payload`,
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

/** Readwise's "Test Endpoint" request: an empty POST with no content type. */
function isEmptyDelivery(body: unknown): boolean {
	if (body === undefined || body === null) return true;
	if (typeof body === 'string') {
		// processWebhook hands a parsed `{}` on as the raw body '{}'.
		const text = body.trim();
		return text === '' || /^\{\s*\}$/.test(text);
	}
	return (
		typeof body === 'object' &&
		!Array.isArray(body) &&
		Object.keys(body).length === 0
	);
}

/** The Test Endpoint request carries no data: the handler gets an empty object. */
export const ReadwiseEndpointTestedSchema = z.object({});

const endpointTested: CorsairWebhook<
	ReadwiseContext,
	unknown,
	z.output<typeof ReadwiseEndpointTestedSchema>
> = {
	match: (request) => isEmptyDelivery(request.body),
	// Nothing to verify: the request has no secret and no data. Answering it
	// is what lets the user create the webhook in Readwise.
	handler: async (_ctx, request) =>
		isEmptyDelivery(request.rawBody ?? request.payload)
			? { success: true, data: {} }
			: {
					success: false,
					statusCode: 400,
					error: 'Invalid Readwise endpoint test',
				},
};

export const readwiseWebhooksNested = {
	endpoint: {
		tested: endpointTested,
	},
	highlights: {
		created: eventHandler('highlights.created'),
	},
	documents: {
		anyCreated: eventHandler('documents.anyCreated'),
		feedCreated: eventHandler('documents.feedCreated'),
		nonFeedCreated: eventHandler('documents.nonFeedCreated'),
		tagsUpdated: eventHandler('documents.tagsUpdated'),
		finished: eventHandler('documents.finished'),
		archived: eventHandler('documents.archived'),
		movedToLater: eventHandler('documents.movedToLater'),
		movedToInbox: eventHandler('documents.movedToInbox'),
		shortlisted: eventHandler('documents.shortlisted'),
	},
};

export const readwiseWebhookSchemas = {
	'endpoint.tested': {
		description:
			"Readwise's Test Endpoint button on readwise.io/webhook, which must pass before a webhook can be created: an empty POST with no content type, no secret and no data, answered with success (a 200). Nothing is checked and the handler gets an empty object. It reaches this event when the delivery names the plugin (`processWebhook(..., { plugin: 'readwise' })`); with no plugin named, an empty body matches no plugin.",
		payload: ReadwiseEndpointTestedSchema,
	},
	'highlights.created': {
		description:
			'A highlight was created in the Readwise library (`readwise.highlight.created`).',
		payload: schemas['highlights.created'],
	},
	'documents.anyCreated': {
		description:
			'Any document was added to Reader: an article, a PDF, a feed item (`reader.any_document.created`).',
		payload: schemas['documents.anyCreated'],
	},
	'documents.feedCreated': {
		description:
			'A document arrived from an RSS feed or a newsletter subscription (`reader.feed_document.created`).',
		payload: schemas['documents.feedCreated'],
	},
	'documents.nonFeedCreated': {
		description:
			'A document was added by hand, not from a feed (`reader.non_feed_document.created`).',
		payload: schemas['documents.nonFeedCreated'],
	},
	'documents.tagsUpdated': {
		description:
			"A document's tags were added, removed or changed (`reader.document.tags_updated`).",
		payload: schemas['documents.tagsUpdated'],
	},
	'documents.finished': {
		description:
			'A document was marked finished (read) (`reader.document.finished`).',
		payload: schemas['documents.finished'],
	},
	'documents.archived': {
		description: 'A document was archived (`reader.document.archived`).',
		payload: schemas['documents.archived'],
	},
	'documents.movedToLater': {
		description:
			'A document was moved to the Later queue (`reader.document.moved_to_later`).',
		payload: schemas['documents.movedToLater'],
	},
	'documents.movedToInbox': {
		description:
			'A document was moved back to the inbox (`reader.document.moved_to_inbox`).',
		payload: schemas['documents.movedToInbox'],
	},
	'documents.shortlisted': {
		description:
			'A document was added to the shortlist (`reader.document.shortlisted`).',
		payload: schemas['documents.shortlisted'],
	},
};

/** A Readwise delivery: a JSON body with a documented `event_type` and a `secret`. */
export function matchReadwiseWebhook(request: RawWebhookRequest): boolean {
	const envelope = EnvelopeSchema.safeParse(parseBody(request.body));
	return envelope.success && EVENT_TYPES.has(envelope.data.event_type);
}
