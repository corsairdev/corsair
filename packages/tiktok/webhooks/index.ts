import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	TokenResponse,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { parseJsonKeepingDigits } from '../exact-json';
import type { InternalTikTokPlugin, TikTokContext } from '../index';

/**
 * TikTok webhooks (developers.tiktok.com/doc/webhooks-overview). TikTok POSTs
 * every event to the app's callback URL as JSON:
 * `{ client_key, event, create_time, user_openid, content }`, where `content`
 * is the event's fields serialized as a JSON string
 * (developers.tiktok.com/doc/webhooks-events). Each POST carries
 * `TikTok-Signature: t=<unix seconds>,s=<hex>`, the HMAC-SHA256 of
 * `<t>.<raw body>` keyed with the app's client secret
 * (developers.tiktok.com/doc/webhooks-verification). Deliveries are retried
 * for up to 72 hours and can arrive more than once.
 */
export const TIKTOK_WEBHOOK_LINK_TYPE = 'tiktok_open_id';

/** Signatures older than this are refused as replays. */
export const TIKTOK_SIGNATURE_TOLERANCE_SECONDS = 5 * 60;

/** Event name in TikTok's payload -> webhook name in this plugin. */
export const TIKTOK_WEBHOOK_EVENTS = {
	'authorization.removed': 'authorizationRemoved',
	'post.publish.failed': 'publishFailed',
	'post.publish.complete': 'publishComplete',
	'post.publish.inbox_delivered': 'publishInboxDelivered',
	'post.publish.publicly_available': 'publiclyAvailable',
	// TikTok's own spelling of the event name.
	'post.publish.no_longer_publicaly_available': 'noLongerPubliclyAvailable',
} as const;

export type TikTokWebhookEvent = keyof typeof TIKTOK_WEBHOOK_EVENTS;
export type TikTokWebhookName =
	(typeof TIKTOK_WEBHOOK_EVENTS)[TikTokWebhookEvent];

const EVENTS = Object.keys(TIKTOK_WEBHOOK_EVENTS) as TikTokWebhookEvent[];

const publishContent = {
	publish_id: z.string(),
	publish_type: z.string().optional(),
};

/** The fields each event serializes into `content`, from TikTok's event tables. */
const contents = {
	'authorization.removed': z.looseObject({
		// 0 unknown, 1 user disconnected in TikTok, 2 account deleted, 3 age
		// changed, 4 account banned, 5 developer revoked the authorization.
		reason: z.number().optional(),
	}),
	'post.publish.failed': z.looseObject({
		...publishContent,
		reason: z.string().optional(),
	}),
	'post.publish.complete': z.looseObject(publishContent),
	'post.publish.inbox_delivered': z.looseObject(publishContent),
	// A post id is an int64 past 2^53: `content` is parsed with its digits kept,
	// so it arrives as a string.
	'post.publish.publicly_available': z.looseObject({
		...publishContent,
		post_id: z.string().optional(),
	}),
	'post.publish.no_longer_publicaly_available': z.looseObject({
		...publishContent,
		post_id: z.string().optional(),
	}),
} satisfies Record<TikTokWebhookEvent, z.ZodType>;

function parseJson(text: unknown): unknown {
	if (typeof text !== 'string') return text;
	try {
		return JSON.parse(text);
	} catch {
		return undefined;
	}
}

/** `content`'s JSON, with `post_id` kept as its exact digits. */
function parseContent(text: unknown): unknown {
	if (typeof text !== 'string') return text;
	try {
		return parseJsonKeepingDigits(text, ['post_id']);
	} catch {
		return undefined;
	}
}

/**
 * An event as delivered, with `content` parsed from its JSON string (a
 * delivery whose `content` isn't the event's documented JSON is refused).
 */
function eventSchema<E extends TikTokWebhookEvent>(event: E) {
	return z.looseObject({
		client_key: z.string(),
		event: z.literal(event),
		create_time: z.number(),
		user_openid: z.string().optional(),
		content: z.preprocess(parseContent, contents[event]),
	});
}

const schemas = {
	'authorization.removed': eventSchema('authorization.removed'),
	'post.publish.failed': eventSchema('post.publish.failed'),
	'post.publish.complete': eventSchema('post.publish.complete'),
	'post.publish.inbox_delivered': eventSchema('post.publish.inbox_delivered'),
	'post.publish.publicly_available': eventSchema(
		'post.publish.publicly_available',
	),
	'post.publish.no_longer_publicaly_available': eventSchema(
		'post.publish.no_longer_publicaly_available',
	),
};

export type TikTokWebhookPayloads = {
	[E in TikTokWebhookEvent]: z.infer<(typeof schemas)[E]>;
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

/** The event name, read from the body alone: Hub retries drop the signature header. */
export function tiktokWebhookEvent(
	body: unknown,
): TikTokWebhookEvent | undefined {
	const parsed = parseJson(body);
	if (typeof parsed !== 'object' || parsed === null) return undefined;
	const { event, client_key } = parsed as {
		event?: unknown;
		client_key?: unknown;
	};
	return typeof client_key === 'string' &&
		typeof event === 'string' &&
		(EVENTS as readonly string[]).includes(event)
		? (event as TikTokWebhookEvent)
		: undefined;
}

export function matchTikTokWebhook(request: RawWebhookRequest): boolean {
	return tiktokWebhookEvent(request.body) !== undefined;
}

/** Routes a delivery to the connected TikTok user it names (`user_openid`). */
export function matchTikTokTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (!tiktokWebhookEvent(request.body)) return null;
	const { user_openid } = parseJson(request.body) as { user_openid?: unknown };
	return typeof user_openid === 'string' && user_openid.length > 0
		? { linkType: TIKTOK_WEBHOOK_LINK_TYPE, externalId: user_openid }
		: null;
}

/**
 * Checks `TikTok-Signature` (`t=<seconds>,s=<hex>`) against the raw body and
 * refuses a timestamp more than five minutes from now.
 */
export function verifyTikTokSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	clientSecret: string,
	nowSeconds: number = Math.floor(Date.now() / 1000),
): boolean {
	const signature = header(request.headers, 'tiktok-signature');
	if (!clientSecret || !signature || request.rawBody === undefined) {
		return false;
	}
	const parts = new Map(
		signature.split(',').map((part) => {
			const at = part.indexOf('=');
			return [part.slice(0, at).trim(), part.slice(at + 1).trim()] as const;
		}),
	);
	const timestamp = parts.get('t');
	const hex = parts.get('s');
	if (!timestamp || !/^\d+$/.test(timestamp) || !hex) return false;
	if (!/^[0-9a-f]{64}$/i.test(hex)) return false;
	if (
		Math.abs(nowSeconds - Number(timestamp)) >
		TIKTOK_SIGNATURE_TOLERANCE_SECONDS
	) {
		return false;
	}
	const expected = createHmac('sha256', clientSecret)
		.update(`${timestamp}.${request.rawBody}`, 'utf8')
		.digest();
	const received = Buffer.from(hex, 'hex');
	return (
		received.length === expected.length && timingSafeEqual(received, expected)
	);
}

function eventWebhook<E extends TikTokWebhookEvent>(
	event: E,
): CorsairWebhook<
	TikTokContext,
	TikTokWebhookPayloads[E],
	TikTokWebhookPayloads[E]
> {
	const schema = schemas[event];
	return {
		match: (request) => tiktokWebhookEvent(request.body) === event,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyTikTokSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid TikTok webhook signature',
				};
			}
			const parsed = schema.safeParse(
				parseJson(request.rawBody ?? request.payload),
			);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid TikTok ${event} event`,
				};
			}
			return {
				success: true,
				data: parsed.data as TikTokWebhookPayloads[E],
			};
		},
	};
}

export const tiktokWebhooks = {
	authorizationRemoved: eventWebhook('authorization.removed'),
	publishFailed: eventWebhook('post.publish.failed'),
	publishComplete: eventWebhook('post.publish.complete'),
	publishInboxDelivered: eventWebhook('post.publish.inbox_delivered'),
	publiclyAvailable: eventWebhook('post.publish.publicly_available'),
	noLongerPubliclyAvailable: eventWebhook(
		'post.publish.no_longer_publicaly_available',
	),
} satisfies Record<TikTokWebhookName, unknown>;

const DESCRIPTIONS: Record<TikTokWebhookEvent, string> = {
	'authorization.removed':
		'The user disconnected the app (or the account was deleted, banned or aged out); their access token is already revoked. `content.reason` says why.',
	'post.publish.failed':
		'A post started with videos.post, videos.upload or photos.post failed; `content.reason` is the fail_reason.',
	'post.publish.complete':
		'A direct post was published, or the creator posted a draft sent to their inbox (one draft can become several posts).',
	'post.publish.inbox_delivered':
		"A draft from videos.upload or photos.post (MEDIA_UPLOAD) reached the creator's inbox.",
	'post.publish.publicly_available':
		'A post became publicly viewable; `content.post_id` is its id.',
	'post.publish.no_longer_publicaly_available':
		'A post stopped being publicly viewable.',
};

type WebhookSchemaEntry = {
	description: string;
	payload: z.ZodType;
	response: z.ZodType;
};

function schemaEntry(event: TikTokWebhookEvent): WebhookSchemaEntry {
	return {
		description: DESCRIPTIONS[event],
		payload: schemas[event],
		response: schemas[event],
	};
}

export const tiktokWebhookSchemas: Record<
	TikTokWebhookName,
	WebhookSchemaEntry
> = {
	authorizationRemoved: schemaEntry('authorization.removed'),
	publishFailed: schemaEntry('post.publish.failed'),
	publishComplete: schemaEntry('post.publish.complete'),
	publishInboxDelivered: schemaEntry('post.publish.inbox_delivered'),
	publiclyAvailable: schemaEntry('post.publish.publicly_available'),
	noLongerPubliclyAvailable: schemaEntry(
		'post.publish.no_longer_publicaly_available',
	),
};

/**
 * The webhook routing link for a new sign-in: TikTok's code exchange returns
 * the user's `open_id`, the same id its events carry as `user_openid`.
 */
export async function resolveTikTokOAuthWebhookTenantLink(
	tokens: TokenResponse,
): Promise<WebhookTenantMatch | null> {
	const openId = tokens.open_id;
	return typeof openId === 'string' && openId.length > 0
		? { linkType: TIKTOK_WEBHOOK_LINK_TYPE, externalId: openId }
		: null;
}

type Hooks = InternalTikTokPlugin['webhookHooks'];

/** Webhook name in this plugin -> its event's schema. */
const SCHEMA_BY_NAME = Object.fromEntries(
	EVENTS.map((event) => [TIKTOK_WEBHOOK_EVENTS[event], schemas[event]]),
) as Record<TikTokWebhookName, (typeof schemas)[TikTokWebhookEvent]>;

/**
 * Core runs a webhook's `before` hook ahead of its handler, with the delivery
 * as sent: `content` is still a JSON string, and an unsigned request would
 * reach a caller's hook before the handler refuses it. Each `before` runs only
 * for a delivery the handler would accept, and gets the parsed event (the
 * typed payload, `content` an object); `rawBody` stays as sent.
 */
export function protectTikTokWebhookHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([name, hook]) => {
			const before = hook?.before;
			if (!before) return [name, hook];
			const schema = SCHEMA_BY_NAME[name as TikTokWebhookName];
			return [
				name,
				{
					...hook,
					before(ctx: TikTokContext, request: WebhookRequest<never>) {
						const skip = { ctx, args: request, continue: true };
						const trusted =
							request.hubVerified === true ||
							verifyTikTokSignature(request, ctx.key);
						if (!trusted || !schema) return skip;
						const parsed = schema.safeParse(
							parseJson(request.rawBody ?? request.payload),
						);
						// The handler refuses a delivery its schema rejects.
						if (!parsed.success) return skip;
						return before(ctx, { ...request, payload: parsed.data as never });
					},
				},
			];
		}),
	) as Hooks;
}
