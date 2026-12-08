import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	TokenResponse,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { readQueryParam } from 'corsair/core';
import { z } from 'zod';
import type { InternalThreadsPlugin, ThreadsContext } from '../index';

/**
 * Threads webhooks (developers.facebook.com/documentation/threads/webhooks).
 * Meta checks the callback with a GET carrying `hub.mode=subscribe`,
 * `hub.verify_token` and `hub.challenge`, then POSTs one notification per
 * change. Each POST is signed like every Meta webhook: `X-Hub-Signature-256`
 * is `sha256=` + the HMAC-SHA256 of the raw body keyed with the app secret
 * (developers.facebook.com/docs/graph-api/webhooks/getting-started).
 */
export const THREADS_WEBHOOK_LINK_TYPE = 'threads_user_id';

const id = z.union([z.string(), z.number()]);
const ref = z.looseObject({ id: id.optional() });

const mediaValue = {
	id,
	username: z.string().optional(),
	text: z.string().optional(),
	media_type: z.string().optional(),
	media_product_type: z.string().optional(),
	media_url: z.string().optional(),
	permalink: z.string().optional(),
	shortcode: z.string().optional(),
	timestamp: z.string().optional(),
	thumbnail_url: z.string().optional(),
	alt_text: z.string().optional(),
	gif_url: z.string().optional(),
	has_replies: z.boolean().optional(),
	is_quote_post: z.boolean().optional(),
	is_reply: z.boolean().optional(),
	is_verified: z.boolean().optional(),
	profile_picture_url: z.string().optional(),
	replied_to: ref.optional(),
	quoted_post: ref.optional(),
	reposted_post: ref.optional(),
	root_post: z
		.looseObject({
			id: id.optional(),
			owner_id: id.optional(),
			username: z.string().optional(),
		})
		.optional(),
	poll_attachment: z.record(z.string(), z.unknown()).optional(),
};

/** The `value` object each field sends, from the payload examples in Meta's docs. */
const values = {
	replies: z.looseObject(mediaValue),
	mentions: z.looseObject(mediaValue),
	publish: z.looseObject(mediaValue),
	delete: z.looseObject({
		id,
		owner: z.looseObject({ owner_id: id.optional() }).optional(),
		deleted_at: z.string().optional(),
		timestamp: z.string().optional(),
		username: z.string().optional(),
	}),
};

export type ThreadsWebhookField = keyof typeof values;
const FIELDS = Object.keys(values) as ThreadsWebhookField[];

function notificationSchema<F extends ThreadsWebhookField>(field: F) {
	return z.looseObject({
		app_id: id,
		topic: z.string(),
		target_id: id,
		time: z.number(),
		subscription_id: id.optional(),
		has_uid_field: z.boolean().optional(),
		values: z.looseObject({
			value: values[field],
			field: z.literal(field),
		}),
	});
}

const schemas = {
	replies: notificationSchema('replies'),
	mentions: notificationSchema('mentions'),
	publish: notificationSchema('publish'),
	delete: notificationSchema('delete'),
};

export type ThreadsWebhookPayloads = {
	[F in ThreadsWebhookField]: z.infer<(typeof schemas)[F]>;
};

const ChallengeEventSchema = z.object({
	mode: z.literal('subscribe'),
	challenge: z.string(),
});
export type ThreadsWebhookChallenge = z.infer<typeof ChallengeEventSchema>;

function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return Array.isArray(value) ? value[0] : value;
}

/** The notification's field, read from the body alone: Hub retries drop the signature header. */
export function threadsWebhookField(
	body: unknown,
): ThreadsWebhookField | undefined {
	const parsed = parseBody(body);
	if (typeof parsed !== 'object' || parsed === null) return undefined;
	const field = (parsed as { values?: { field?: unknown } }).values?.field;
	return typeof field === 'string' &&
		(FIELDS as readonly string[]).includes(field)
		? (field as ThreadsWebhookField)
		: undefined;
}

function challengeOf(
	request: Pick<RawWebhookRequest, 'query'>,
): { mode: string; verifyToken?: string; challenge: string } | undefined {
	const mode = readQueryParam(request, 'hub.mode');
	const challenge = readQueryParam(request, 'hub.challenge');
	if (mode !== 'subscribe' || !challenge) return undefined;
	return {
		mode,
		verifyToken: readQueryParam(request, 'hub.verify_token'),
		challenge,
	};
}

export function matchThreadsWebhook(request: RawWebhookRequest): boolean {
	return (
		challengeOf(request) !== undefined ||
		threadsWebhookField(request.body) !== undefined
	);
}

function asId(value: unknown): string | undefined {
	if (typeof value === 'string' && value.length > 0) return value;
	if (typeof value === 'number' && Number.isSafeInteger(value))
		return String(value);
	return undefined;
}

/**
 * The connected Threads user a notification belongs to. Meta's field table:
 * `target_id` is the mentioned user for `mentions` and the media for `replies`
 * and `delete`, so those read the owner from the value (the root post's owner,
 * the deleted post's owner). `publish` has no owner field; its `target_id` is
 * the subscribed user.
 */
export function matchThreadsTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const field = threadsWebhookField(request.body);
	if (!field) return null;
	const body = parseBody(request.body) as {
		target_id?: unknown;
		values?: {
			value?: {
				root_post?: { owner_id?: unknown };
				owner?: { owner_id?: unknown };
			};
		};
	};
	const value = body.values?.value;
	const owner =
		field === 'replies'
			? asId(value?.root_post?.owner_id)
			: field === 'delete'
				? asId(value?.owner?.owner_id)
				: asId(body.target_id);
	return owner
		? { linkType: THREADS_WEBHOOK_LINK_TYPE, externalId: owner }
		: null;
}

/** Checks `X-Hub-Signature-256` against the raw body. */
export function verifyThreadsSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	appSecret: string,
): boolean {
	const signature = header(request.headers, 'x-hub-signature-256');
	if (!appSecret || !signature || request.rawBody === undefined) return false;
	const match = /^sha256=([0-9a-f]{64})$/i.exec(signature.trim());
	if (!match?.[1]) return false;
	const expected = createHmac('sha256', appSecret)
		.update(request.rawBody, 'utf8')
		.digest();
	const received = Buffer.from(match[1], 'hex');
	return (
		received.length === expected.length && timingSafeEqual(received, expected)
	);
}

function sameText(a: string, b: string): boolean {
	const left = Buffer.from(a);
	const right = Buffer.from(b);
	return left.length === right.length && timingSafeEqual(left, right);
}

function verifyTokenMatches(
	ctx: ThreadsContext,
	request: Pick<RawWebhookRequest, 'query'>,
): boolean {
	const expected = ctx.options.webhookVerifyToken;
	const received = challengeOf(request)?.verifyToken;
	return Boolean(expected && received && sameText(received, expected));
}

function eventWebhook<F extends ThreadsWebhookField>(
	field: F,
): CorsairWebhook<
	ThreadsContext,
	ThreadsWebhookPayloads[F],
	ThreadsWebhookPayloads[F]
> {
	const schema = schemas[field];
	return {
		match: (request) => threadsWebhookField(request.body) === field,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyThreadsSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Threads webhook signature',
				};
			}
			const parsed = schema.safeParse(
				parseBody(request.rawBody ?? request.payload),
			);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid Threads ${field} notification`,
				};
			}
			return {
				success: true,
				data: parsed.data as ThreadsWebhookPayloads[F],
			};
		},
	};
}

const verification: CorsairWebhook<
	ThreadsContext,
	unknown,
	ThreadsWebhookChallenge
> = {
	match: (request) => challengeOf(request) !== undefined,
	handler: async (ctx, request) => {
		const challenge = challengeOf(request);
		if (!challenge) {
			return {
				success: false,
				statusCode: 400,
				error: 'Missing hub.challenge',
			};
		}
		if (request.hubVerified !== true && !verifyTokenMatches(ctx, request)) {
			return {
				success: false,
				statusCode: 403,
				error: 'Threads webhook verify token does not match',
			};
		}
		return {
			success: true,
			returnToSender: { validationToken: challenge.challenge },
			responseHeaders: { 'Content-Type': 'text/plain; charset=utf-8' },
			data: ChallengeEventSchema.parse({
				mode: 'subscribe',
				challenge: challenge.challenge,
			}),
		};
	},
};

export const threadsWebhooks = {
	replies: eventWebhook('replies'),
	mentions: eventWebhook('mentions'),
	publish: eventWebhook('publish'),
	delete: eventWebhook('delete'),
	verification,
};

const DESCRIPTIONS: Record<ThreadsWebhookField, string> = {
	replies:
		"A reply on one of the connected user's posts (needs threads_read_replies).",
	mentions:
		'A public post that mentions the connected user (needs threads_manage_mentions).',
	publish: 'A post or reply the connected user published.',
	delete: 'A post the connected user deleted (needs threads_delete).',
};

type WebhookSchemaEntry = {
	description: string;
	payload: z.ZodType;
	response: z.ZodType;
};

function eventSchema(field: ThreadsWebhookField): WebhookSchemaEntry {
	return {
		description: DESCRIPTIONS[field],
		payload: schemas[field],
		response: schemas[field],
	};
}

export const threadsWebhookSchemas: Record<
	ThreadsWebhookField | 'verification',
	WebhookSchemaEntry
> = {
	replies: eventSchema('replies'),
	mentions: eventSchema('mentions'),
	publish: eventSchema('publish'),
	delete: eventSchema('delete'),
	verification: {
		description:
			"Meta's subscription check: echoes hub.challenge when hub.verify_token matches.",
		payload: z.unknown(),
		response: ChallengeEventSchema,
	},
};

/** Sign-in waits for the profile lookup, so it gets one deadline, body included. */
const PROFILE_LOOKUP_TIMEOUT_MS = 10_000;

/**
 * The webhook routing link for a new sign-in: the connected user's Threads id,
 * read with the token the code exchange returned (its numeric `user_id` can
 * exceed what a JavaScript number holds exactly, so it is not used). A lookup
 * that times out throws, and sign-in goes on without the link.
 */
export async function resolveThreadsOAuthWebhookTenantLink(
	tokens: TokenResponse,
): Promise<WebhookTenantMatch | null> {
	if (!tokens.access_token) return null;
	const response = await fetch('https://graph.threads.com/v1.0/me?fields=id', {
		headers: { Authorization: `Bearer ${tokens.access_token}` },
		signal: AbortSignal.timeout(PROFILE_LOOKUP_TIMEOUT_MS),
	});
	if (!response.ok) return null;
	const body = (await response.json()) as { id?: unknown };
	const userId = asId(body.id);
	return userId
		? { linkType: THREADS_WEBHOOK_LINK_TYPE, externalId: userId }
		: null;
}

type Hooks = InternalThreadsPlugin['webhookHooks'];
type WebhookName = keyof typeof threadsWebhooks;

/**
 * Core runs a webhook's `before` hook ahead of its handler, so an unsigned
 * request would reach a caller's hook before the handler refuses it. Each
 * `before` runs only for a delivery the handler would accept.
 */
export function protectThreadsWebhookHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([name, hook]) => {
			const before = hook?.before;
			if (!before) return [name, hook];
			return [
				name,
				{
					...hook,
					before(ctx: ThreadsContext, request: WebhookRequest<never>) {
						const trusted =
							request.hubVerified === true ||
							((name as WebhookName) === 'verification'
								? verifyTokenMatches(ctx, request)
								: verifyThreadsSignature(request, ctx.key));
						return trusted
							? before(ctx, request)
							: { ctx, args: request, continue: true };
					},
				},
			];
		}),
	) as Hooks;
}
