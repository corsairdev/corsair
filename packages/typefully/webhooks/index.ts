import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { InternalTypefullyPlugin, TypefullyContext } from '../index';

/**
 * Typefully webhooks (typefully.com/docs/api, "Webhooks"). A user adds each
 * endpoint in Settings > API ("+ Add webhook") and picks its events; each
 * endpoint has its own signing secret. Every delivery is a JSON POST of
 * `{ event, data }`, where `data` is the draft as drafts.get returns it ("The
 * full draft details"; for `draft.deleted`, "the draft data as it was before
 * deletion"), with the headers `X-Typefully-Event`, `X-Typefully-Timestamp`
 * ("Unix timestamp when the event was generated") and `X-Typefully-Signature`
 * (`sha256=<hex>`). Failed deliveries are "retried with exponential backoff up
 * to 4 times (5 attempts total) over a 1 hour window", so the same event can
 * arrive more than once.
 *
 * The endpoints belong to the user, not to an app, so each tenant adds its own
 * endpoint with its tenant in the URL (`?tenantId=<tenant>`); the payload names
 * only the social set, which several users of a team can share.
 */

/**
 * How old (or new) a delivery's timestamp may be. Typefully signs
 * `X-Typefully-Timestamp`, "when the event was generated", and retries a
 * failed delivery over one hour, so a retry can carry a timestamp up to an
 * hour old; five minutes are added for clock drift. Older deliveries are
 * refused against replays ("Verify the timestamp is recent").
 */
export const TYPEFULLY_SIGNATURE_TOLERANCE_SECONDS = 65 * 60;

/** Event name in Typefully's payload -> webhook name in this plugin. */
export const TYPEFULLY_WEBHOOK_EVENTS = {
	'draft.created': 'draftCreated',
	'draft.planned': 'draftPlanned',
	'draft.scheduled': 'draftScheduled',
	'draft.published': 'draftPublished',
	'draft.status_changed': 'draftStatusChanged',
	'draft.tags_changed': 'draftTagsChanged',
	'draft.deleted': 'draftDeleted',
} as const;

export type TypefullyWebhookEvent = keyof typeof TYPEFULLY_WEBHOOK_EVENTS;
export type TypefullyWebhookName =
	(typeof TYPEFULLY_WEBHOOK_EVENTS)[TypefullyWebhookEvent];

const EVENTS = Object.keys(TYPEFULLY_WEBHOOK_EVENTS) as TypefullyWebhookEvent[];

/**
 * The draft in a delivery: the fields every event needs are checked, and the
 * rest of DraftDetailResponse (platforms, posts, published URLs) passes
 * through as Typefully sends it, so a field Typefully adds later still parses.
 */
const draft = z.looseObject({
	id: z.number().int(),
	social_set_id: z.number().int(),
	status: z.string().min(1),
	created_at: z.string(),
	preview: z.string(),
	private_url: z.string(),
	platforms: z.looseObject({}),
	tags: z.array(z.string()).optional(),
	scheduled_date: z.string().nullable().optional(),
	published_at: z.string().nullable().optional(),
});

function eventSchema<E extends TypefullyWebhookEvent>(event: E) {
	return z.looseObject({ event: z.literal(event), data: draft });
}

const schemas = {
	'draft.created': eventSchema('draft.created'),
	'draft.planned': eventSchema('draft.planned'),
	'draft.scheduled': eventSchema('draft.scheduled'),
	'draft.published': eventSchema('draft.published'),
	'draft.status_changed': eventSchema('draft.status_changed'),
	'draft.tags_changed': eventSchema('draft.tags_changed'),
	'draft.deleted': eventSchema('draft.deleted'),
} satisfies Record<TypefullyWebhookEvent, z.ZodType>;

export type TypefullyWebhookPayloads = {
	[E in TypefullyWebhookEvent]: z.infer<(typeof schemas)[E]>;
};

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return Array.isArray(value) ? value[0] : value;
}

// `unknown` because the body is untrusted JSON until a schema parses it.
function bodyObject(body: unknown): Record<string, unknown> | undefined {
	let value = body;
	if (typeof value === 'string') {
		try {
			value = JSON.parse(value);
		} catch {
			return undefined;
		}
	}
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

/**
 * The event name, read from the body alone: a Hub retry arrives without the
 * signature headers. Every Typefully event carries the draft as `data`.
 */
export function typefullyWebhookEvent(
	body: unknown,
): TypefullyWebhookEvent | undefined {
	const parsed = bodyObject(body);
	const data = parsed?.data;
	if (typeof data !== 'object' || data === null || Array.isArray(data)) {
		return undefined;
	}
	const type = parsed?.event;
	return EVENTS.find((event) => event === type);
}

export function matchTypefullyWebhook(request: RawWebhookRequest): boolean {
	return typefullyWebhookEvent(request.body) !== undefined;
}

/**
 * The signing secrets stored for an account: one per endpoint added in
 * Settings > API, separated by spaces, commas or new lines.
 */
export function typefullySigningSecrets(stored: string): string[] {
	return stored.split(/[\s,]+/).filter((secret) => secret.length > 0);
}

/**
 * Checks `X-Typefully-Signature` against any of the account's signing secrets:
 * `sha256=` and the hex HMAC-SHA256 of `${X-Typefully-Timestamp}.${raw body}`
 * keyed with the secret's text ("Construct the signed payload"), compared in
 * constant time. A timestamp further off than
 * {@link TYPEFULLY_SIGNATURE_TOLERANCE_SECONDS} is refused.
 */
export function verifyTypefullySignature(
	// `unknown` payload: only the headers and raw bytes are read, before any parse.
	request: Pick<WebhookRequest<unknown>, 'headers' | 'rawBody'>,
	secrets: string,
	nowSeconds: number = Math.floor(Date.now() / 1000),
): boolean {
	const timestamp = header(request.headers, 'x-typefully-timestamp');
	const signature = header(request.headers, 'x-typefully-signature');
	if (!timestamp || !signature || request.rawBody === undefined) return false;
	if (!/^\d+$/.test(timestamp)) return false;
	if (
		Math.abs(nowSeconds - Number(timestamp)) >
		TYPEFULLY_SIGNATURE_TOLERANCE_SECONDS
	) {
		return false;
	}
	const hex = /^sha256=([0-9a-f]{64})$/i.exec(signature.trim())?.[1];
	if (!hex) return false;
	const received = Buffer.from(hex, 'hex');
	return typefullySigningSecrets(secrets).some((secret) => {
		const expected = createHmac('sha256', secret)
			.update(`${timestamp}.${request.rawBody}`, 'utf8')
			.digest();
		return (
			received.length === expected.length && timingSafeEqual(received, expected)
		);
	});
}

function eventWebhook<E extends TypefullyWebhookEvent>(
	event: E,
): CorsairWebhook<
	TypefullyContext,
	TypefullyWebhookPayloads[E],
	TypefullyWebhookPayloads[E]
> {
	const schema = schemas[event];
	return {
		match: (request) => typefullyWebhookEvent(request.body) === event,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyTypefullySignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Typefully webhook signature',
				};
			}
			const parsed = schema.safeParse(
				bodyObject(request.rawBody ?? request.payload),
			);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid Typefully ${event} event`,
				};
			}
			return {
				success: true,
				data: parsed.data as TypefullyWebhookPayloads[E],
			};
		},
	};
}

export const typefullyWebhooks = {
	draftCreated: eventWebhook('draft.created'),
	draftPlanned: eventWebhook('draft.planned'),
	draftScheduled: eventWebhook('draft.scheduled'),
	draftPublished: eventWebhook('draft.published'),
	draftStatusChanged: eventWebhook('draft.status_changed'),
	draftTagsChanged: eventWebhook('draft.tags_changed'),
	draftDeleted: eventWebhook('draft.deleted'),
} satisfies Record<TypefullyWebhookName, unknown>;

const DESCRIPTIONS: Record<TypefullyWebhookEvent, string> = {
	'draft.created':
		'A new draft was created in a social set the user can access. `data` is the draft (drafts.get).',
	'draft.planned':
		'A draft was planned: dated on the queue and calendar but inert until confirmed into a real schedule. `data` is the draft.',
	'draft.scheduled':
		'A draft was scheduled to publish at its `scheduled_date`. `data` is the draft.',
	'draft.published':
		'A draft was published to one or more platforms; `data` has the published URLs.',
	'draft.status_changed':
		"A draft's status changed. It is sent alongside draft.planned, draft.scheduled and draft.published. `data` is the draft.",
	'draft.tags_changed':
		'Tags were added to or removed from a draft. `data` is the draft with its tag slugs.',
	'draft.deleted':
		'A draft was deleted. `data` is the draft as it was before deletion.',
};

type WebhookSchemaEntry = {
	description: string;
	payload: z.ZodType;
	response: z.ZodType;
};

function schemaEntry(event: TypefullyWebhookEvent): WebhookSchemaEntry {
	return {
		description: DESCRIPTIONS[event],
		payload: schemas[event],
		response: schemas[event],
	};
}

export const typefullyWebhookSchemas = Object.fromEntries(
	EVENTS.map((event) => [TYPEFULLY_WEBHOOK_EVENTS[event], schemaEntry(event)]),
) as Record<TypefullyWebhookName, WebhookSchemaEntry>;

type Hooks = InternalTypefullyPlugin['webhookHooks'];

/**
 * Core runs a webhook's `before` hook ahead of its handler, so a delivery the
 * handler refuses (unsigned, or signed but not a valid event) would reach a
 * caller's hook first. Each `before` runs only for a delivery the handler
 * would accept: trusted, and parsed by the same event schema.
 */
export function protectTypefullyWebhookHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([name, hook]) => {
			const before = hook?.before;
			if (!before) return [name, hook];
			const event = EVENTS.find(
				(candidate) => TYPEFULLY_WEBHOOK_EVENTS[candidate] === name,
			);
			return [
				name,
				{
					...hook,
					before(ctx: TypefullyContext, request: WebhookRequest<never>) {
						const trusted =
							request.hubVerified === true ||
							verifyTypefullySignature(request, ctx.key);
						const accepted =
							trusted &&
							event !== undefined &&
							schemas[event].safeParse(
								bodyObject(request.rawBody ?? request.payload),
							).success;
						return accepted
							? before(ctx, request)
							: { ctx, args: request, continue: true };
					},
				},
			];
		}),
	) as Hooks;
}
