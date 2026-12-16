import { createDecipheriv, createHash, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../auth';
import type { LarkContext } from '../index';
import type { LarkEventType } from './events';
import { LARK_EVENTS } from './events';

// Lark event subscriptions (server-docs/event-subscription-guide; the Node
// SDK's EventDispatcher, larksuite/node-sdk `dispatcher/request-handle.ts`,
// `utils/aes-cipher.ts` and `adaptor/services/challenge.ts`):
// - An app subscribes to events in the Developer Console (Events &
//   Callbacks) and sets a Request URL. Lark checks the URL with
//   `{ challenge, token, type: "url_verification" }`; the URL answers
//   `{ challenge }` within 1 second.
// - A schema 2.0 event is `{ schema: "2.0", header: { event_id, event_type,
//   create_time, token, app_id, tenant_key }, event }`. `header.token` is the
//   app's Verification Token: a fixed shared secret, not a signature.
// - With an Encrypt Key set, every request body is `{ encrypt }`: AES-256-CBC
//   with the SHA-256 of the Encrypt Key as key and the first 16 bytes of the
//   base64-decoded text as IV. Events then also carry `X-Lark-Signature`, the
//   SHA-256 (hex) of `X-Lark-Request-Timestamp` + `X-Lark-Request-Nonce` +
//   Encrypt Key + body.
// - The stored secret is the Verification Token and, when encryption is on,
//   the Encrypt Key, one per line (either order), each compared whole.
// Plain events route to a typed webhook by `header.event_type`. An encrypted
// body only names its type once decrypted, and a matcher runs before the
// tenant's secret is known, so every encrypted delivery goes to
// `events.encrypted`, which checks the signature, decrypts, and returns the
// event parsed with its type's schema.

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

// `unknown` because the body is untrusted JSON (or a string of it).
function parseBody(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

// `unknown` because a delivery is untrusted JSON; each field is narrowed where it is read.
function recordOf(value: unknown): Record<string, unknown> | undefined {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

// `unknown` because the request carries untrusted JSON.
function bodyOf(
	request: RawWebhookRequest,
): Record<string, unknown> | undefined {
	return recordOf(parseBody(request.body));
}

/**
 * The secrets in a stored webhook secret: the Verification Token and the
 * Encrypt Key, one per line. Each line is compared whole (spaces and commas
 * included); only its ends are trimmed.
 */
export function larkWebhookSecrets(secret: string): string[] {
	return (secret ?? '')
		.split(/\r?\n/)
		.map((line) => line.trim())
		.filter(Boolean);
}

/** Constant-time compare. Length may short-circuit; length is not secret. */
function same(a: string, b: string): boolean {
	const left = Buffer.from(a);
	const right = Buffer.from(b);
	return left.length === right.length && timingSafeEqual(left, right);
}

/** The Verification Token a delivery carries: `header.token` (schema 2.0) or `token` (1.0, challenge). */
// `unknown` because the body is untrusted JSON.
function tokenOf(
	body: Record<string, unknown> | undefined,
): string | undefined {
	const fromHeader = recordOf(body?.header)?.token;
	if (typeof fromHeader === 'string' && fromHeader) return fromHeader;
	return typeof body?.token === 'string' && body.token ? body.token : undefined;
}

/**
 * True when the delivery's Verification Token equals one of the secrets.
 * Every secret is compared, so the time taken doesn't say which matched.
 */
export function verifyLarkToken(
	body: Record<string, unknown> | undefined,
	secret: string,
): boolean {
	const token = tokenOf(body);
	if (!token) return false;
	let matched = false;
	for (const candidate of larkWebhookSecrets(secret)) {
		if (same(candidate, token)) matched = true;
	}
	return matched;
}

/** The exact body Lark signed: the raw text when core kept it. */
function signedBody(request: Pick<WebhookRequest, 'payload' | 'rawBody'>) {
	if (typeof request.rawBody === 'string') return request.rawBody;
	return typeof request.payload === 'string'
		? request.payload
		: JSON.stringify(request.payload);
}

/**
 * True when `X-Lark-Signature` is the SHA-256 (hex) of the request timestamp,
 * nonce, `encryptKey` and body, as Lark signs requests once an Encrypt Key
 * is set.
 */
export function verifyLarkSignature(
	request: Pick<WebhookRequest, 'headers' | 'payload' | 'rawBody'>,
	encryptKey: string,
): boolean {
	const signature = header(request.headers, 'x-lark-signature');
	const timestamp = header(request.headers, 'x-lark-request-timestamp');
	const nonce = header(request.headers, 'x-lark-request-nonce');
	if (!signature || timestamp === undefined || nonce === undefined) {
		return false;
	}
	const expected = createHash('sha256')
		.update(timestamp + nonce + encryptKey + signedBody(request))
		.digest('hex');
	return same(expected, signature.toLowerCase());
}

/**
 * Decrypts an `encrypt` value with an Encrypt Key; undefined when the key is
 * wrong or the text isn't a JSON object.
 */
export function decryptLarkEvent(
	encrypt: string,
	encryptKey: string,
): Record<string, unknown> | undefined {
	try {
		const data = Buffer.from(encrypt, 'base64');
		if (data.length < 32 || data.length % 16 !== 0) return undefined;
		const key = createHash('sha256').update(encryptKey).digest();
		const decipher = createDecipheriv('aes-256-cbc', key, data.subarray(0, 16));
		const text = Buffer.concat([
			decipher.update(data.subarray(16)),
			decipher.final(),
		]).toString('utf8');
		return recordOf(JSON.parse(text));
	} catch {
		return undefined;
	}
}

/** A body that is only `{ encrypt }`. */
function isEncrypted(body: Record<string, unknown> | undefined): boolean {
	return (
		typeof body?.encrypt === 'string' &&
		body.encrypt.length > 0 &&
		Object.keys(body).length === 1
	);
}

/** Lark's Request URL check. */
function isChallenge(body: Record<string, unknown> | undefined): boolean {
	return (
		body?.type === 'url_verification' &&
		typeof body.challenge === 'string' &&
		body.challenge.length > 0
	);
}

/** The event type: `header.event_type` (schema 2.0) or `event.type` (1.0). */
function eventTypeOf(
	body: Record<string, unknown> | undefined,
): string | undefined {
	const fromHeader = recordOf(body?.header)?.event_type;
	if (body?.schema === '2.0' && typeof fromHeader === 'string') {
		return fromHeader;
	}
	const fromEvent = recordOf(body?.event)?.type;
	return body?.type === 'event_callback' && typeof fromEvent === 'string'
		? fromEvent
		: undefined;
}

/** The app an event belongs to: `header.app_id` (schema 2.0) or `event.app_id` (1.0). */
function appIdOf(
	body: Record<string, unknown> | undefined,
): string | undefined {
	const fromHeader = recordOf(body?.header)?.app_id;
	const value =
		body?.schema === '2.0' ? fromHeader : recordOf(body?.event)?.app_id;
	return typeof value === 'string' && /^cli_[A-Za-z0-9]{1,64}$/.test(value)
		? value
		: undefined;
}

const eventHeader = z
	.object({
		event_id: z.string().describe('Unique id of the event; deduplicate on it.'),
		event_type: z.string(),
		create_time: z
			.string()
			.nullish()
			.describe('When the event happened (milliseconds).'),
		app_id: z.string().nullish(),
		tenant_key: z
			.string()
			.nullish()
			.describe('The organization the event comes from.'),
	})
	.passthrough();

/** A schema 2.0 event of one type; the Verification Token is left out. */
function eventPayload<Event extends z.ZodTypeAny>(event: Event) {
	return z
		.object({
			schema: z.literal('2.0'),
			header: eventHeader,
			event,
		})
		.passthrough();
}

/** Any other event: schema 2.0, or a 1.0 `event_callback`. */
export const larkOtherEventPayload = z.union([
	eventPayload(z.record(z.string(), z.unknown())),
	z
		.object({
			type: z.literal('event_callback'),
			uuid: z.string().nullish(),
			ts: z.string().nullish(),
			event: z.record(z.string(), z.unknown()),
		})
		.passthrough(),
]);

export const larkChallengePayload = z.object({
	answered: z
		.boolean()
		.describe('True when the challenge was echoed back to Lark.'),
});

export const larkEncryptedPayload = z.object({
	kind: z
		.enum(['event', 'challenge'])
		.describe(
			'`challenge`: Lark checked the Request URL and the challenge was echoed back. `event`: an event.',
		),
	eventType: z
		.string()
		.nullable()
		.describe('The event type (`im.message.receive_v1`).'),
	webhook: z
		.string()
		.nullable()
		.describe(
			"The plugin's typed webhook for this event type (`messages.received`), or null for an event this plugin has no schema for or one that no longer fits it.",
		),
	delivery: z
		.record(z.string(), z.unknown())
		.nullable()
		.describe(
			"The decrypted delivery without its Verification Token: `{ schema, header, event }`, with `event` checked against the type's schema when the plugin has one.",
		),
});

/** The secret-free copy of a delivery: the Verification Token is left out. */
function withoutToken(body: Record<string, unknown>): Record<string, unknown> {
	const { token: _token, ...rest } = body;
	const head = recordOf(rest.header);
	if (!head) return rest;
	const { token: _headerToken, ...headerRest } = head;
	return { ...rest, header: headerRest };
}

const refused = {
	success: false as const,
	statusCode: 401,
	error: 'Lark delivery failed verification',
};

/**
 * A verified delivery that belongs to no tenant here (Y96, Y104): its users
 * aren't this tenant's, or it comes from another tenant's app. It is
 * acknowledged, so Lark doesn't send it again, and nothing of it is handed
 * on: no other tenant, and not the default one, gets another tenant's event.
 */
const unrouted = { success: true as const };

/** An open_id: `ou_` and Lark's id characters. */
const OPEN_ID = /^ou_[A-Za-z0-9_-]{1,64}$/;

/**
 * The fields in which an event names the users it is for: `user_id_list`
 * (calendar, event and access watches made with a user token) and
 * `subscriber_id_list` (Drive file subscriptions made with a user token).
 */
const USER_LISTS = ['user_id_list', 'subscriber_id_list'] as const;

/**
 * The users an event names in those lists: `named` when a list has any
 * entry, `openIds` the open_ids among them, `complete` when every entry
 * has one.
 */
function eventUsers(event: Record<string, unknown> | undefined): {
	named: boolean;
	openIds: string[];
	complete: boolean;
} {
	const openIds = new Set<string>();
	let named = false;
	let complete = true;
	for (const field of USER_LISTS) {
		const list = event?.[field];
		if (!Array.isArray(list)) continue;
		for (const entry of list) {
			named = true;
			const openId = recordOf(entry)?.open_id;
			if (typeof openId === 'string' && OPEN_ID.test(openId)) {
				openIds.add(openId);
			} else {
				complete = false;
			}
		}
	}
	return { named, openIds: [...openIds], complete };
}

/**
 * What this tenant may see of a verified delivery (X30, X55, Y96, Y104):
 * - An event that names no users (an app-level event) is the app's: an
 *   `api_key` account gets it by its `app_id`, and with `oauth_2` (one app
 *   for every tenant) it goes to the tenant the URL names, else the default.
 * - With `oauth_2`, an event that names users is kept only when it names
 *   this tenant's user (the `open_id` stored at sign-in), with the lists cut
 *   to that user. A tenant with no stored `open_id` gets none of it.
 * - With `api_key`, the delivery must come from this tenant's own app.
 * Without a key store (no database: one tenant only) the delivery is kept.
 * Undefined means the delivery isn't this tenant's.
 */
async function ownDelivery(
	ctx: LarkContext,
	delivery: Record<string, unknown>,
): Promise<Record<string, unknown> | undefined> {
	const event = recordOf(delivery.event);
	const users = eventUsers(event);
	const keys = ctx.keys as Record<string, unknown> | undefined;
	const isDefault = (ctx.tenantId ?? 'default') === 'default';
	if (ctx.options?.authType === 'oauth_2') {
		if (!users.named || !event) return delivery;
		if (!keys || typeof keys.get_open_id !== 'function') return delivery;
		const getOpenId = keys.get_open_id as () => Promise<string | null>;
		const own = await tryGetStoredKey(() => getOpenId());
		if (!own || !users.openIds.includes(own)) return undefined;
		const mine = { ...event };
		for (const field of USER_LISTS) {
			const list = event[field];
			if (!Array.isArray(list)) continue;
			mine[field] = list.filter((entry) => recordOf(entry)?.open_id === own);
		}
		return { ...delivery, event: mine };
	}
	const local = isDefault ? ctx.options?.appId : undefined;
	const getAppId =
		keys && typeof keys.get_app_id === 'function'
			? (keys.get_app_id as () => Promise<string | null>)
			: undefined;
	const tenantApp =
		local ?? (getAppId ? await tryGetStoredKey(() => getAppId()) : undefined);
	const from = appIdOf(delivery);
	return !tenantApp || !from || tenantApp === from ? delivery : undefined;
}

const malformed = {
	success: false as const,
	statusCode: 400,
	error: 'Lark delivery is not the documented event',
};

/** Each typed event's `event` object, by event type. */
export type LarkEventBodies = {
	[Type in LarkEventType]: z.output<(typeof LARK_EVENTS)[Type]['event']>;
};

/**
 * A typed event delivery: Lark's schema 2.0 envelope (without its
 * Verification Token) carrying that event's body. Named, so the webhook tree's
 * type refers to it rather than spelling out every event schema.
 */
export type LarkEventDelivery<Type extends LarkEventType> = {
	schema: '2.0';
	header: z.output<typeof eventHeader>;
	event: LarkEventBodies[Type];
	[key: string]: unknown;
};

/**
 * Each typed event's delivery schema, by event type. `z.ZodTypeAny` because
 * the schema is picked by the type at run time.
 */
const TYPED_PAYLOADS = new Map<string, z.ZodTypeAny>(
	Object.entries(LARK_EVENTS).map(([type, entry]) => [
		type,
		eventPayload(entry.event),
	]),
);

/**
 * True when a plain body is a typed event that fits its type's schema. One
 * that doesn't (a field Lark changed) goes to `events.other` instead, so a
 * verified event is never refused for its shape.
 */
function fitsTypedSchema(body: Record<string, unknown> | undefined): boolean {
	const type = eventTypeOf(body);
	const payload = type === undefined ? undefined : TYPED_PAYLOADS.get(type);
	return (
		payload !== undefined &&
		body !== undefined &&
		payload.safeParse(withoutToken(body)).success
	);
}

function event<Type extends LarkEventType>(
	type: Type,
): CorsairWebhook<LarkContext, unknown, LarkEventDelivery<Type>> {
	// `z.ZodTypeAny` because the schema is picked by the type at run time; the
	// payload type comes from LarkEventDelivery.
	const payload: z.ZodTypeAny = eventPayload(LARK_EVENTS[type].event);
	const webhook: CorsairWebhook<
		LarkContext,
		unknown,
		LarkEventDelivery<Type>
	> = {
		match: (request) => {
			const body = bodyOf(request);
			return (
				!isEncrypted(body) &&
				eventTypeOf(body) === type &&
				fitsTypedSchema(body)
			);
		},
		handler: async (ctx, request) => {
			const body = bodyOf({
				...request,
				body: request.rawBody ?? request.payload,
			});
			if (request.hubVerified !== true && !verifyLarkToken(body, ctx.key)) {
				return refused;
			}
			if (!body) return malformed;
			const own = await ownDelivery(ctx, withoutToken(body));
			if (!own) return unrouted;
			const parsed = payload.safeParse(own);
			if (!parsed.success) return malformed;
			// The schema checked above is this event's, so the data is its delivery.
			return { success: true, data: parsed.data as LarkEventDelivery<Type> };
		},
	};
	return webhook;
}

/** The typed webhook name of an event type, when the plugin has one. */
const WEBHOOK_BY_TYPE = new Map<string, string>(
	Object.entries(LARK_EVENTS).map(([type, entry]) => [type, entry.name]),
);

/**
 * Lark's Request URL check, sent unencrypted: the challenge goes back as
 * `{ challenge }`. Nothing is stored or trusted, so the echo needs no secret
 * (the check only proves that the URL answers); every event that follows is
 * checked.
 */
const challenge: CorsairWebhook<
	LarkContext,
	unknown,
	z.output<typeof larkChallengePayload>
> = {
	match: (request) => isChallenge(bodyOf(request)),
	handler: async (_ctx, request) => {
		const body = bodyOf({
			...request,
			body: request.rawBody ?? request.payload,
		});
		const value = body?.challenge;
		if (typeof value !== 'string' || value.length > 512) {
			return { success: true, data: { answered: false } };
		}
		return {
			success: true,
			returnToSender: { challenge: value },
			data: { answered: true },
		};
	},
};

/**
 * Every encrypted delivery (an app with an Encrypt Key). A signed event is
 * accepted when `X-Lark-Signature` matches one of the stored secrets as
 * Encrypt Key; that key decrypts it. An unsigned body is accepted only as
 * the Request URL check, and only when a stored key decrypts it (which a
 * sender without the key can't produce): its challenge is echoed back.
 */
const encrypted: CorsairWebhook<
	LarkContext,
	unknown,
	z.output<typeof larkEncryptedPayload>
> = {
	match: (request) => isEncrypted(bodyOf(request)),
	handler: async (ctx, request) => {
		const body = bodyOf({
			...request,
			body: request.rawBody ?? request.payload,
		});
		const cipher = typeof body?.encrypt === 'string' ? body.encrypt : '';
		const secrets = larkWebhookSecrets(ctx.key);
		const signed = header(request.headers, 'x-lark-signature') !== undefined;
		let decrypted: Record<string, unknown> | undefined;
		if (signed && request.hubVerified !== true) {
			const key = secrets.find((candidate) =>
				verifyLarkSignature(request, candidate),
			);
			if (!key) return refused;
			decrypted = decryptLarkEvent(cipher, key);
		} else {
			for (const candidate of secrets) {
				decrypted = decryptLarkEvent(cipher, candidate);
				if (decrypted) break;
			}
		}
		if (!decrypted) return refused;
		if (isChallenge(decrypted)) {
			const value = decrypted.challenge as string;
			if (value.length > 512) {
				return {
					success: true,
					data: {
						kind: 'challenge',
						eventType: null,
						webhook: null,
						delivery: null,
					},
				};
			}
			return {
				success: true,
				returnToSender: { challenge: value },
				data: {
					kind: 'challenge',
					eventType: null,
					webhook: null,
					delivery: null,
				},
			};
		}
		// Events are signed; an unsigned one only counts when the Hub checked it.
		if (!signed && request.hubVerified !== true) return refused;
		const type = eventTypeOf(decrypted) ?? null;
		// Routed by `?tenantId=` or to the default tenant (the encrypted body
		// names no app or user before decryption), so ownership is checked here.
		const delivery = await ownDelivery(ctx, withoutToken(decrypted));
		if (!delivery) return unrouted;
		const typed = type === null ? undefined : TYPED_PAYLOADS.get(type);
		const asTyped = typed?.safeParse(delivery);
		// A typed event that doesn't fit its schema is still delivered, as an
		// event without a typed webhook.
		const parsed = asTyped?.success
			? asTyped
			: larkOtherEventPayload.safeParse(delivery);
		if (!parsed.success) return malformed;
		return {
			success: true,
			data: {
				kind: 'event',
				eventType: type,
				webhook:
					type === null || !asTyped?.success
						? null
						: (WEBHOOK_BY_TYPE.get(type) ?? null),
				// `unknown` because each event type has its own fields; checked above.
				delivery: parsed.data as Record<string, unknown>,
			},
		};
	},
};

/**
 * Any other plain event: a type this plugin has no schema for, a 1.0 event,
 * or a typed event whose body no longer fits its schema.
 */
const otherEvent: CorsairWebhook<
	LarkContext,
	unknown,
	z.output<typeof larkOtherEventPayload>
> = {
	match: (request) => {
		const body = bodyOf(request);
		if (isEncrypted(body) || isChallenge(body)) return false;
		return eventTypeOf(body) !== undefined && !fitsTypedSchema(body);
	},
	handler: async (ctx, request) => {
		const body = bodyOf({
			...request,
			body: request.rawBody ?? request.payload,
		});
		if (request.hubVerified !== true && !verifyLarkToken(body, ctx.key)) {
			return refused;
		}
		if (!body) return malformed;
		const own = await ownDelivery(ctx, withoutToken(body));
		if (!own) return unrouted;
		const parsed = larkOtherEventPayload.safeParse(own);
		if (!parsed.success) return malformed;
		return { success: true, data: parsed.data };
	},
};

export const larkWebhooksNested = {
	events: { challenge, encrypted, other: otherEvent },
	approvals: {
		definitionUpdated: event('approval.approval.updated_v4'),
	},
	bot: {
		menuClicked: event('application.bot.menu_v6'),
	},
	calendars: {
		aclCreated: event('calendar.calendar.acl.created_v4'),
		aclDeleted: event('calendar.calendar.acl.deleted_v4'),
		changed: event('calendar.calendar.changed_v4'),
		eventChanged: event('calendar.calendar.event.changed_v4'),
	},
	chats: {
		botAdded: event('im.chat.member.bot.added_v1'),
		botRemoved: event('im.chat.member.bot.deleted_v1'),
		disbanded: event('im.chat.disbanded_v1'),
		invitationsWithdrawn: event('im.chat.member.user.withdrawn_v1'),
		membersAdded: event('im.chat.member.user.added_v1'),
		membersRemoved: event('im.chat.member.user.deleted_v1'),
		updated: event('im.chat.updated_v1'),
	},
	contacts: {
		customAttributesUpdated: event('contact.custom_attr_event.updated_v3'),
		scopeUpdated: event('contact.scope.updated_v3'),
	},
	departments: {
		created: event('contact.department.created_v3'),
		deleted: event('contact.department.deleted_v3'),
		updated: event('contact.department.updated_v3'),
	},
	employeeTypes: {
		activated: event('contact.employee_type_enum.actived_v3'),
		created: event('contact.employee_type_enum.created_v3'),
		deactivated: event('contact.employee_type_enum.deactivated_v3'),
		deleted: event('contact.employee_type_enum.deleted_v3'),
		updated: event('contact.employee_type_enum.updated_v3'),
	},
	files: {
		baseFieldChanged: event('drive.file.bitable_field_changed_v1'),
		baseRecordChanged: event('drive.file.bitable_record_changed_v1'),
		commentAdded: event('drive.notice.comment_add_v1'),
		createdInFolder: event('drive.file.created_in_folder_v1'),
		deleted: event('drive.file.deleted_v1'),
		edited: event('drive.file.edit_v1'),
		permissionMemberAdded: event('drive.file.permission_member_added_v1'),
		permissionMemberRemoved: event('drive.file.permission_member_removed_v1'),
		permissionRequested: event('drive.file.permission_member_applied_v1'),
		read: event('drive.file.read_v1'),
		titleUpdated: event('drive.file.title_updated_v1'),
		trashed: event('drive.file.trashed_v1'),
	},
	messages: {
		reactionAdded: event('im.message.reaction.created_v1'),
		reactionRemoved: event('im.message.reaction.deleted_v1'),
		read: event('im.message.message_read_v1'),
		recalled: event('im.message.recalled_v1'),
		received: event('im.message.receive_v1'),
	},
	tasks: {
		userAccessUpdated: event('task.task.update_user_access_v2'),
	},
	users: {
		created: event('contact.user.created_v3'),
		deleted: event('contact.user.deleted_v3'),
		updated: event('contact.user.updated_v3'),
	},
};

/**
 * The plugin-level matcher, used only when no plugin is named: Lark's
 * Request URL check, an encrypted `{ encrypt }` body sent with Lark's
 * request headers, or an event that names a Lark app (`cli_…`).
 */
export function matchLarkWebhook(request: RawWebhookRequest): boolean {
	const body = bodyOf(request);
	if (isChallenge(body)) return true;
	if (isEncrypted(body)) {
		return header(request.headers, 'x-lark-request-timestamp') !== undefined;
	}
	return eventTypeOf(body) !== undefined && appIdOf(body) !== undefined;
}

/**
 * The tenant a plain event belongs to:
 * - An event that names one user (`user_id_list` or `subscriber_id_list`,
 *   from a watch or subscription made with a user token) goes to the
 *   `oauth_2` account that stored that user's `open_id` at sign-in.
 * - An event that names several users has no one tenant: it goes to the
 *   tenant the URL names (`?tenantId=`), else the default one, and each
 *   handler keeps only that tenant's own user (see `ownDelivery`).
 * - Any other event goes to the `api_key` account whose custom app sent it
 *   (`header.app_id` against the stored `app_id`). With `oauth_2` every
 *   tenant shares one app, so an app-level event goes to the tenant the URL
 *   names, else the default one.
 * An encrypted body and the Request URL check name no app or user: they go
 * to the tenant the URL names, else the default one, and the encrypted
 * event's users are checked once it is decrypted.
 */
export function matchLarkTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const body = bodyOf(request);
	const users = eventUsers(recordOf(body?.event));
	if (users.named) {
		const [only] = users.openIds;
		return users.complete && users.openIds.length === 1 && only
			? { linkType: 'open_id', externalId: only }
			: null;
	}
	const appId = appIdOf(body);
	return appId ? { linkType: 'app_id', externalId: appId } : null;
}

const ROUTE_NOTE =
	"An event that names users (`user_id_list`, `subscriber_id_list`) reaches only the tenant whose signed-in user it names (the `open_id` stored at `oauth_2` sign-in), with those lists cut to that user; one that names no tenant's user is acknowledged and dropped.";

const PLAIN_NOTE = `Checked against the app's Verification Token (\`header.token\`), which is left out of the payload. With an Encrypt Key set, Lark encrypts every delivery and it arrives as \`events.encrypted\` instead. ${ROUTE_NOTE}`;

export const larkWebhookSchemas: Record<
	string,
	{ description: string; payload: z.ZodTypeAny }
> = {
	'events.challenge': {
		description:
			'Lark checks the Request URL (Developer Console, Events & Callbacks) with a challenge: the plugin answers `{ challenge }`, as Lark requires within 1 second.',
		payload: larkChallengePayload,
	},
	'events.encrypted': {
		description: `Any delivery from an app with an Encrypt Key: the body is only \`{ encrypt }\`. The plugin checks \`X-Lark-Signature\` against the stored Encrypt Key, decrypts the event and returns it with its type and the plugin's typed webhook name; the Request URL check is answered here too. An encrypted body names no app or user until it is decrypted, so it goes to the tenant the URL names (\`?tenantId=\`), else the default one. ${ROUTE_NOTE}`,
		payload: larkEncryptedPayload,
	},
	'events.other': {
		description: `Any other plain event: a type without its own webhook here (schema 2.0), a 1.0 \`event_callback\`, or a typed event whose body no longer fits its schema. ${PLAIN_NOTE}`,
		payload: larkOtherEventPayload,
	},
	...Object.fromEntries(
		Object.values(LARK_EVENTS).map((entry) => [
			entry.name,
			{
				description: `${entry.description} ${PLAIN_NOTE}`,
				payload: eventPayload(entry.event),
			},
		]),
	),
};
