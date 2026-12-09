import { createDecipheriv, createHash, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { CleverReachContext, InternalCleverReachPlugin } from '../index';

/**
 * CleverReach webhooks (developers.cleverreach.com/docs/guides/webhooks).
 *
 * Registration (webhooks.register, `POST /hooks/eventhook`) sends a
 * verification GET to the endpoint with a `secret` query parameter; the
 * endpoint must answer "your verification token, followed by a space and the
 * secret value", where the token is the `verify` value of the registration.
 * The registration then returns a `call_token` and a `secret`. Every event is
 * a JSON POST of `{ event, condition, payload }` with the header
 * `x-cr-calltoken`, to be checked "against the call_token returned by the
 * API"; the `secret` decrypts encrypted payload fields
 * ({@link decryptCleverReachValue}). Deliveries can repeat ("An event may be
 * delivered more than once") and carry no delivery id or timestamp.
 *
 * A delivery names no CleverReach account, so each tenant registers its own
 * endpoint with its tenant in the URL (`?tenantId=<tenant>`). webhooks.register
 * keeps `verify=<token> call=<call_token> secret=<secret>` as the tenant's
 * webhook secret itself ({@link parseCleverReachWebhookSecret},
 * ./registration.ts), and never returns the call token or secret.
 */

/** Event name in CleverReach's payload -> webhook name in this plugin. */
export const CLEVERREACH_WEBHOOK_EVENTS = {
	'receiver.subscribed': 'receiverSubscribed',
	'receiver.unsubscribed': 'receiverUnsubscribed',
	'receiver.created': 'receiverCreated',
	'receiver.updated': 'receiverUpdated',
	'receiver.deleted': 'receiverDeleted',
	'form.created': 'formCreated',
	'form.updated': 'formUpdated',
	'form.deleted': 'formDeleted',
	'flow.created': 'flowCreated',
	'flow.updated': 'flowUpdated',
	'flow.deleted': 'flowDeleted',
	'filter.created': 'filterCreated',
	'filter.updated': 'filterUpdated',
	'filter.deleted': 'filterDeleted',
	'group.created': 'groupCreated',
	'group.updated': 'groupUpdated',
	'group.deleted': 'groupDeleted',
	'automation.activated': 'automationActivated',
	'automation.deactivated': 'automationDeactivated',
	'automation.deleted': 'automationDeleted',
} as const;

export type CleverReachWebhookEvent = keyof typeof CLEVERREACH_WEBHOOK_EVENTS;
export type CleverReachWebhookName =
	| (typeof CLEVERREACH_WEBHOOK_EVENTS)[CleverReachWebhookEvent]
	| 'verification';

const EVENTS = Object.keys(
	CLEVERREACH_WEBHOOK_EVENTS,
) as CleverReachWebhookEvent[];

/** IDs come as strings in the docs' examples ("42"); numbers are accepted too. */
const id = z.union([z.string().min(1), z.number()]);

const receiverPayload = z.looseObject({
	pool_id: id,
	group_id: id.optional(),
	/** Only on receiver.deleted: encrypted, see {@link decryptCleverReachValue}. */
	email: z.string().optional(),
	/** receiver.deleted's `email`, decrypted with a stored registration secret. */
	decrypted_email: z.string().optional(),
});
const formPayload = z.looseObject({ form_id: id, group_id: id.optional() });
const flowPayload = z.looseObject({
	id,
	name: z.string().optional(),
	playbook: z.string().optional(),
});
const filterPayload = z.looseObject({ filter_id: id, group_id: id.optional() });
const groupPayload = z.looseObject({ group_id: id });
const automationPayload = z.looseObject({ collection_id: id });

const PAYLOADS = {
	receiver: receiverPayload,
	form: formPayload,
	flow: flowPayload,
	filter: filterPayload,
	group: groupPayload,
	automation: automationPayload,
} as const;

type Category = keyof typeof PAYLOADS;
type CategoryOf<E extends CleverReachWebhookEvent> =
	E extends `${infer C extends Category}.${string}` ? C : never;

function eventSchema<E extends CleverReachWebhookEvent>(event: E) {
	const category = event.split('.')[0] as CategoryOf<E>;
	return z.looseObject({
		event: z.literal(event),
		/** The registration's condition: a group, flow or automation collection ID. */
		condition: z.union([z.string(), z.number()]).nullable().optional(),
		payload: PAYLOADS[category] as (typeof PAYLOADS)[CategoryOf<E>],
	});
}

const schemas = Object.fromEntries(
	EVENTS.map((event) => [event, eventSchema(event)]),
) as { [E in CleverReachWebhookEvent]: ReturnType<typeof eventSchema<E>> };

export type CleverReachWebhookPayloads = {
	[E in CleverReachWebhookEvent]: z.infer<(typeof schemas)[E]>;
};

const VerificationSchema = z.object({
	/** The answer sent back: the verify token, a space and CleverReach's secret. */
	answered: z.literal(true),
});
export type CleverReachWebhookVerification = z.infer<typeof VerificationSchema>;

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return Array.isArray(value) ? value[0] : value;
}

function queryParam(
	query: RawWebhookRequest['query'],
	name: string,
): string | undefined {
	const value = query?.[name];
	const first = Array.isArray(value) ? value[0] : value;
	return typeof first === 'string' && first.length > 0 ? first : undefined;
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

function emptyBody(body: unknown): boolean {
	if (body === undefined || body === null) return true;
	if (typeof body === 'string') return body.trim().length === 0;
	return (
		typeof body === 'object' &&
		!Array.isArray(body) &&
		Object.keys(body).length === 0
	);
}

/**
 * The event name, read from the body alone: a Hub retry arrives without the
 * `x-cr-calltoken` header. Every CleverReach event carries a `payload` object.
 */
export function cleverreachWebhookEvent(
	body: unknown,
): CleverReachWebhookEvent | undefined {
	const parsed = bodyObject(body);
	const payload = parsed?.payload;
	if (
		typeof payload !== 'object' ||
		payload === null ||
		Array.isArray(payload)
	) {
		return undefined;
	}
	return EVENTS.find((event) => event === parsed?.event);
}

/** CleverReach's verification GET: a `secret` query parameter and no body. */
export function isCleverReachVerification(request: RawWebhookRequest): boolean {
	return (
		queryParam(request.query, 'secret') !== undefined && emptyBody(request.body)
	);
}

export function matchCleverReachWebhook(request: RawWebhookRequest): boolean {
	return (
		isCleverReachVerification(request) ||
		cleverreachWebhookEvent(request.body) !== undefined
	);
}

export type CleverReachWebhookSecret = {
	/** The `verify` token the endpoint was registered with. */
	verifyToken?: string;
	/** The `call_token` of each registration that sends to this endpoint. */
	callTokens: string[];
	/** The `secret` of each registration, which decrypts encrypted payload fields. */
	secrets: string[];
};

/**
 * The tenant's stored webhook secret: `verify=<token>` (the registration's
 * `verify` value), `call=<call_token>` and `secret=<secret>` (what each
 * registration returned), separated by spaces. webhooks.register stores all
 * three. The verify token answers CleverReach's check to anyone who sends that
 * GET, so it is no secret and must differ from every call token, which are.
 */
export function parseCleverReachWebhookSecret(
	stored: string,
): CleverReachWebhookSecret {
	const words = stored.split(/\s+/).filter((word) => word.length > 0);
	const value = (word: string, prefix: string) =>
		word.startsWith(prefix) && word.length > prefix.length
			? word.slice(prefix.length)
			: undefined;
	const verifyToken = words
		.map((word) => value(word, 'verify='))
		.find((token) => token !== undefined);
	const all = (prefix: string) =>
		words
			.map((word) => value(word, prefix))
			.filter((token): token is string => token !== undefined);
	return { verifyToken, callTokens: all('call='), secrets: all('secret=') };
}

function sameText(received: string, expected: string): boolean {
	const a = Buffer.from(received, 'utf8');
	const b = Buffer.from(expected, 'utf8');
	return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * Checks `x-cr-calltoken` against the stored call tokens, in constant time.
 * A stored value without `call=` (registration not finished) accepts nothing.
 */
export function verifyCleverReachCallToken(
	request: Pick<WebhookRequest<unknown>, 'headers'>,
	stored: string,
): boolean {
	const received = header(request.headers, 'x-cr-calltoken');
	if (!received) return false;
	return parseCleverReachWebhookSecret(stored).callTokens.some((token) =>
		sameText(received, token),
	);
}

/**
 * The answer to CleverReach's verification GET: the stored verify token, a
 * space and the request's `secret`. Undefined when the tenant stored no verify
 * token, or one equal to a call token (that would publish the call token).
 */
export function cleverreachVerificationAnswer(
	request: Pick<RawWebhookRequest, 'query'>,
	stored: string,
): string | undefined {
	const secret = queryParam(request.query, 'secret');
	const { verifyToken, callTokens } = parseCleverReachWebhookSecret(stored);
	if (!secret || !verifyToken) return undefined;
	if (callTokens.some((token) => token === verifyToken)) return undefined;
	return `${verifyToken} ${secret}`;
}

/**
 * Decrypts an encrypted payload field (receiver.deleted's `email`) with the
 * `secret` webhooks.register returned: AES-256-CBC, the key is the SHA-256 of
 * the secret, the hex data starts with the 16-byte IV (the docs' PHP
 * `openssl_decrypt` example). Undefined when the value doesn't decrypt.
 */
export function decryptCleverReachValue(
	encryptedHex: string,
	secret: string,
): string | undefined {
	if (!/^(?:[0-9a-f]{2})+$/i.test(encryptedHex)) return undefined;
	const data = Buffer.from(encryptedHex, 'hex');
	if (data.length < 32 || (data.length - 16) % 16 !== 0) return undefined;
	try {
		const key = createHash('sha256').update(secret, 'utf8').digest();
		const decipher = createDecipheriv('aes-256-cbc', key, data.subarray(0, 16));
		return Buffer.concat([
			decipher.update(data.subarray(16)),
			decipher.final(),
		]).toString('utf8');
	} catch {
		return undefined;
	}
}

function eventWebhook<E extends CleverReachWebhookEvent>(
	event: E,
): CorsairWebhook<
	CleverReachContext,
	CleverReachWebhookPayloads[E],
	CleverReachWebhookPayloads[E]
> {
	const schema = schemas[event];
	return {
		match: (request) => cleverreachWebhookEvent(request.body) === event,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyCleverReachCallToken(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid CleverReach call token',
				};
			}
			const parsed = schema.safeParse(
				bodyObject(request.rawBody ?? request.payload),
			);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid CleverReach ${event} event`,
				};
			}
			const data = parsed.data as CleverReachWebhookPayloads[E];
			withDecryptedEmail(data, ctx.key);
			return { success: true, data };
		},
	};
}

/** A decrypted value that reads as one email address (a wrong secret gives bytes). */
const PLAIN_EMAIL = /^[^\s@\p{Cc}�]+@[^\s@\p{Cc}�]+\.[^\s@\p{Cc}�]+$/u;

/**
 * Adds `decrypted_email` to a receiver.deleted payload when exactly one of
 * the tenant's stored registration secrets opens its encrypted `email` to an
 * address. A wrong secret can still pass the CBC padding check, and the
 * stored secrets aren't tied to their call tokens, so an answer that two
 * secrets disagree on is left out.
 */
function withDecryptedEmail(
	data: { event: string; payload: Record<string, unknown> },
	stored: string,
): void {
	const email = data.payload.email;
	if (data.event !== 'receiver.deleted' || typeof email !== 'string') return;
	const found = new Set<string>();
	for (const secret of parseCleverReachWebhookSecret(stored).secrets) {
		const decrypted = decryptCleverReachValue(email, secret);
		if (decrypted !== undefined && PLAIN_EMAIL.test(decrypted)) {
			found.add(decrypted);
		}
	}
	if (found.size === 1) {
		data.payload.decrypted_email = [...found][0];
	}
}

/**
 * Answers the verification GET that webhooks.register triggers. It needs the
 * server to send the handler's answer back as the response body
 * (processWebhook's `returnToSender.validationToken`, as the tunnel does);
 * Corsair Hub answers webhooks itself and doesn't send it yet.
 */
const verification: CorsairWebhook<
	CleverReachContext,
	unknown,
	CleverReachWebhookVerification
> = {
	match: (request) => isCleverReachVerification(request),
	handler: async (ctx, request) => {
		const answer = cleverreachVerificationAnswer(request, ctx.key);
		if (!answer) {
			return {
				success: false,
				statusCode: 403,
				error:
					'No CleverReach verify token stored for this tenant (webhooks.register stores one)',
			};
		}
		return {
			success: true,
			returnToSender: { validationToken: answer },
			responseHeaders: { 'Content-Type': 'text/plain; charset=utf-8' },
			data: VerificationSchema.parse({ answered: true }),
		};
	},
};

export const cleverreachWebhooks = {
	receiverSubscribed: eventWebhook('receiver.subscribed'),
	receiverUnsubscribed: eventWebhook('receiver.unsubscribed'),
	receiverCreated: eventWebhook('receiver.created'),
	receiverUpdated: eventWebhook('receiver.updated'),
	receiverDeleted: eventWebhook('receiver.deleted'),
	formCreated: eventWebhook('form.created'),
	formUpdated: eventWebhook('form.updated'),
	formDeleted: eventWebhook('form.deleted'),
	flowCreated: eventWebhook('flow.created'),
	flowUpdated: eventWebhook('flow.updated'),
	flowDeleted: eventWebhook('flow.deleted'),
	filterCreated: eventWebhook('filter.created'),
	filterUpdated: eventWebhook('filter.updated'),
	filterDeleted: eventWebhook('filter.deleted'),
	groupCreated: eventWebhook('group.created'),
	groupUpdated: eventWebhook('group.updated'),
	groupDeleted: eventWebhook('group.deleted'),
	automationActivated: eventWebhook('automation.activated'),
	automationDeactivated: eventWebhook('automation.deactivated'),
	automationDeleted: eventWebhook('automation.deleted'),
	verification,
} satisfies Record<CleverReachWebhookName, unknown>;

const DESCRIPTIONS: Record<CleverReachWebhookEvent, string> = {
	'receiver.subscribed':
		'A receiver subscribed to a group. `payload` has `pool_id` (the receiver) and `group_id`.',
	'receiver.unsubscribed':
		'A receiver unsubscribed. `payload` has `pool_id` and `group_id`.',
	'receiver.created':
		'A receiver was added to a group. `payload` has `pool_id` and `group_id`.',
	'receiver.updated':
		"A receiver's data changed. `payload` has `pool_id` and `group_id`.",
	'receiver.deleted':
		'A receiver was removed from a group. `payload` has `pool_id`, `group_id`, the encrypted `email`, and `decrypted_email` when a registration secret stored on the tenant opens it (decryptCleverReachValue does the same).',
	'form.created':
		'A form was created (form events are deprecated; flows replace forms). `payload` has `form_id` and `group_id`.',
	'form.updated':
		'A form changed (deprecated). `payload` has `form_id` and `group_id`.',
	'form.deleted':
		'A form was deleted (deprecated). `payload` has `form_id` and `group_id`.',
	'flow.created':
		'A flow was created. `payload` has its `id`, `name` and `playbook`.',
	'flow.updated':
		'A flow changed. `payload` has its `id`, `name` and `playbook`.',
	'flow.deleted': 'A flow was deleted. `payload` has its `id`.',
	'filter.created':
		'A filter (segment) was created. `payload` has `filter_id` and `group_id`.',
	'filter.updated':
		'A filter (segment) changed. `payload` has `filter_id` and `group_id`.',
	'filter.deleted':
		'A filter (segment) was deleted. `payload` has `filter_id` and `group_id`.',
	'group.created':
		'A group (receiver list) was created. `payload` has `group_id`.',
	'group.updated': 'A group (receiver list) changed. `payload` has `group_id`.',
	'group.deleted':
		'A group (receiver list) was deleted. `payload` has `group_id`.',
	'automation.activated':
		'An automation started. `payload` has its `collection_id`.',
	'automation.deactivated':
		'An automation was paused. `payload` has its `collection_id`.',
	'automation.deleted':
		'An automation was deleted. `payload` has its `collection_id`.',
};

type WebhookSchemaEntry = {
	description: string;
	payload: z.ZodType;
	response: z.ZodType;
};

export const cleverreachWebhookSchemas = {
	...Object.fromEntries(
		EVENTS.map((event) => [
			CLEVERREACH_WEBHOOK_EVENTS[event],
			{
				description: DESCRIPTIONS[event],
				payload: schemas[event],
				response: schemas[event],
			},
		]),
	),
	verification: {
		description:
			"CleverReach's check when a webhook is registered: a GET with a `secret` query parameter, answered with the stored verify token, a space and that secret.",
		payload: z.looseObject({}),
		response: VerificationSchema,
	},
} as unknown as Record<CleverReachWebhookName, WebhookSchemaEntry>;

type Hooks = InternalCleverReachPlugin['webhookHooks'];

/**
 * Core runs a webhook's `before` hook ahead of its handler, so a request
 * without a valid call token would reach a caller's hook before the handler
 * refuses it. Each `before` runs only for a request the handler would accept.
 */
export function protectCleverReachWebhookHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([name, hook]) => {
			const before = hook?.before;
			if (!before) return [name, hook];
			return [
				name,
				{
					...hook,
					before(ctx: CleverReachContext, request: WebhookRequest<never>) {
						const trusted =
							request.hubVerified === true ||
							(name === 'verification'
								? cleverreachVerificationAnswer(request, ctx.key) !== undefined
								: verifyCleverReachCallToken(request, ctx.key));
						return trusted
							? before(ctx, request)
							: { ctx, args: request, continue: true };
					},
				},
			];
		}),
	) as Hooks;
}
