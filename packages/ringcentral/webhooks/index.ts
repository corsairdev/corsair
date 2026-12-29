import { timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { RingCentralContext } from '../index';

// RingCentral webhooks (developers.ringcentral.com/guide/notifications/webhooks):
// - A webhook is a subscription (`subscriptions.create`) with
//   `deliveryMode: { transportType: "WebHook", address, verificationToken }` and
//   a list of event filters (`/restapi/v1.0/account/~/extension/~/message-store/instant?type=SMS`).
// - While the subscription is created, RingCentral POSTs to the address with a
//   `Validation-Token` header. The address must answer 200 within 3 seconds with
//   the same `Validation-Token` header, and the whole response (headers and
//   body) must stay under 1024 bytes; otherwise creation fails with SUB-525.
// - Every notification then carries the subscription's `verificationToken` as
//   the `Verification-Token` header: a fixed shared secret, not a signature
//   over the body. The body is `{ uuid, event, timestamp, subscriptionId,
//   ownerId, body }`, where `event` is the filter with the real account and
//   extension ids, and `ownerId` is the extension that owns the subscription.
// - Each subscription has its own token and a notification doesn't name it
//   beyond `subscriptionId`, so the stored secret may list several, one per
//   line: a notification is accepted when the header matches any of them. A
//   token is compared whole, spaces and commas included.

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

// `unknown` because the request carries untrusted JSON.
function bodyOf(
	request: RawWebhookRequest,
): Record<string, unknown> | undefined {
	const body = parseBody(request.body);
	return typeof body === 'object' && body !== null && !Array.isArray(body)
		? // `unknown` because each field is narrowed where it is read.
			(body as Record<string, unknown>)
		: undefined;
}

/** True when the request body is empty: the validation request has none. */
function emptyBody(request: RawWebhookRequest): boolean {
	const body = request.body;
	if (body === undefined || body === null) return true;
	if (typeof body === 'string') return body.trim() === '';
	if (typeof body === 'object' && !Array.isArray(body)) {
		return Object.keys(body).length === 0;
	}
	return false;
}

/**
 * The tokens in a stored webhook secret: one per line, one per subscription.
 * A token is any string the caller chose, so spaces and commas inside a line
 * stay part of it; only the ends are trimmed, as HTTP trims a header value.
 */
export function ringcentralWebhookSecrets(secret: string): string[] {
	return secret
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

/**
 * True when the `Verification-Token` header equals one of the tokens in
 * `secret`. Every token is compared, so the time taken doesn't say which one
 * matched.
 */
export function verifyRingCentralToken(
	request: Pick<WebhookRequest, 'headers'>,
	secret: string,
): boolean {
	const token = header(request.headers, 'verification-token');
	if (!token) return false;
	let matched = false;
	for (const candidate of ringcentralWebhookSecrets(secret ?? '')) {
		if (same(candidate, token)) matched = true;
	}
	return matched;
}

/** The route part of an event filter: `/restapi/v1.0/.../message-store`. */
function eventPath(
	body: Record<string, unknown> | undefined,
): string | undefined {
	const event = body?.event;
	if (typeof event !== 'string' || !event.startsWith('/')) return undefined;
	return event.split('?')[0]?.replace(/\/+$/, '');
}

/** A notification envelope: `uuid`, `event`, `subscriptionId` and a `body`. */
function isNotification(body: Record<string, unknown> | undefined): boolean {
	return (
		typeof body?.uuid === 'string' &&
		typeof body.subscriptionId === 'string' &&
		eventPath(body) !== undefined
	);
}

/** Which typed event a filter path belongs to; undefined for any other filter. */
const EVENT_ROUTES = {
	instantMessage: /\/extension\/[^/]+\/message-store\/instant$/,
	messageStore: /\/extension\/[^/]+\/message-store$/,
	voicemail: /\/extension\/[^/]+\/voicemail$/,
	telephonySessions: /\/telephony\/sessions$/,
	presence: /\/presence$/,
	extensions: /\/account\/[^/]+\/extension(\/[^/]+)?$/,
} as const;

type EventRoute = keyof typeof EVENT_ROUTES;

function routeOf(
	body: Record<string, unknown> | undefined,
): EventRoute | undefined {
	if (!isNotification(body)) return undefined;
	const path = eventPath(body) ?? '';
	for (const [route, pattern] of Object.entries(EVENT_ROUTES)) {
		if (pattern.test(path)) return route as EventRoute;
	}
	return undefined;
}

const party = z
	.object({
		phoneNumber: z.string().optional(),
		extensionNumber: z.string().optional(),
		extensionId: z.string().optional(),
		name: z.string().optional(),
	})
	.passthrough();

/** Fields every notification carries (guide/notifications). */
function envelope<T extends z.ZodTypeAny>(body: T) {
	return z
		.object({
			uuid: z.string(),
			event: z.string(),
			timestamp: z.string().optional(),
			subscriptionId: z.string(),
			ownerId: z.string().optional(),
			body,
		})
		.passthrough();
}

const messageFields = {
	id: z.union([z.string(), z.number()]),
	to: z.array(party).optional(),
	from: party.optional(),
	type: z.string().optional(),
	creationTime: z.string().optional(),
	lastModifiedTime: z.string().optional(),
	readStatus: z.string().optional(),
	priority: z.string().optional(),
	attachments: z.array(z.record(z.string(), z.unknown())).optional(),
	direction: z.string().optional(),
	availability: z.string().optional(),
	subject: z.string().optional(),
	messageStatus: z.string().optional(),
};

export const ringcentralInstantMessagePayload = envelope(
	z
		.object({
			...messageFields,
			conversationId: z.string().optional(),
			conversation: z.record(z.string(), z.unknown()).optional(),
			ownerId: z.string().optional(),
		})
		.passthrough(),
);

export const ringcentralMessageStorePayload = envelope(
	z
		.object({
			extensionId: z.string().optional(),
			lastUpdated: z.string().optional(),
			changes: z
				.array(
					z
						.object({
							type: z.string().optional(),
							newCount: z.number().optional(),
							updatedCount: z.number().optional(),
							newMessageIds: z.array(z.number()).optional(),
						})
						.passthrough(),
				)
				.optional(),
			ownerId: z.string().optional(),
		})
		.passthrough(),
);

export const ringcentralVoicemailPayload = envelope(
	z
		.object({
			...messageFields,
			vmTranscriptionStatus: z.string().optional(),
		})
		.passthrough(),
);

export const ringcentralTelephonySessionPayload = envelope(
	z
		.object({
			sequence: z.number().optional(),
			sessionId: z.string().optional(),
			telephonySessionId: z.string().optional(),
			serverId: z.string().optional(),
			eventTime: z.string().optional(),
			origin: z.record(z.string(), z.unknown()).optional(),
			parties: z.array(z.record(z.string(), z.unknown())).optional(),
		})
		.passthrough(),
);

export const ringcentralPresencePayload = envelope(
	z
		.object({
			extensionId: z.string().optional(),
			telephonyStatus: z.string().optional(),
			presenceStatus: z.string().optional(),
			userStatus: z.string().optional(),
			dndStatus: z.string().optional(),
			meetingStatus: z.string().optional(),
			activeCalls: z.array(z.record(z.string(), z.unknown())).optional(),
			sequence: z.number().optional(),
			ownerId: z.string().optional(),
		})
		.passthrough(),
);

export const ringcentralExtensionPayload = envelope(
	z
		.object({
			extensionId: z.string().optional(),
			eventType: z.string().optional(),
			hints: z.array(z.string()).optional(),
			ownerId: z.string().optional(),
		})
		.passthrough(),
);

export const ringcentralNotificationPayload = envelope(
	z.record(z.string(), z.unknown()),
);

export const ringcentralValidationPayload = z.object({
	validated: z.boolean(),
});

const refused = {
	success: false as const,
	statusCode: 401,
	error: 'Invalid RingCentral Verification-Token',
};

function notification<Schema extends z.ZodTypeAny>(
	schema: Schema,
	match: (request: RawWebhookRequest) => boolean,
): CorsairWebhook<RingCentralContext, unknown, z.output<Schema>> {
	return {
		match,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyRingCentralToken(request, ctx.key)
			) {
				return refused;
			}
			const parsed = schema.safeParse(
				parseBody(request.rawBody ?? request.payload),
			);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'RingCentral notification body is not a notification',
				};
			}
			return { success: true, data: parsed.data };
		},
	};
}

const routed =
	(route: EventRoute) =>
	(request: RawWebhookRequest): boolean =>
		routeOf(bodyOf(request)) === route;

/**
 * The validation request sent while a subscription is created: the
 * `Validation-Token` header goes back as a response header. Nothing is stored
 * or trusted, so the echo needs no secret. A copy without the header (as Hub
 * stores deliveries) has an empty body and answers 200 with nothing to echo.
 */
const validation: CorsairWebhook<
	RingCentralContext,
	unknown,
	z.output<typeof ringcentralValidationPayload>
> = {
	match: (request) =>
		header(request.headers, 'validation-token') !== undefined ||
		emptyBody(request),
	handler: async (_ctx, request) => {
		const token = header(request.headers, 'validation-token')?.trim();
		// RingCentral counts the response headers against its 1024-byte limit.
		if (!token || token.length > 512 || /[\r\n]/.test(token)) {
			return { success: true, data: { validated: false } };
		}
		return {
			success: true,
			responseHeaders: { 'Validation-Token': token },
			data: { validated: true },
		};
	},
};

export const ringcentralWebhooksNested = {
	subscriptions: { validation },
	messages: {
		instant: notification(
			ringcentralInstantMessagePayload,
			routed('instantMessage'),
		),
		storeChanged: notification(
			ringcentralMessageStorePayload,
			routed('messageStore'),
		),
	},
	voicemail: {
		received: notification(ringcentralVoicemailPayload, routed('voicemail')),
	},
	telephony: {
		sessionChanged: notification(
			ringcentralTelephonySessionPayload,
			routed('telephonySessions'),
		),
	},
	presence: {
		changed: notification(ringcentralPresencePayload, routed('presence')),
	},
	extensions: {
		changed: notification(ringcentralExtensionPayload, routed('extensions')),
	},
	// Last: every other filter (team messaging, webinars, subscription
	// renewal reminders and the rest of RingCentral's event list).
	notifications: {
		other: notification(ringcentralNotificationPayload, (request) => {
			const body = bodyOf(request);
			return isNotification(body) && routeOf(body) === undefined;
		}),
	},
};

/**
 * The plugin-level matcher, used only when no plugin is named: a validation
 * request, or a notification envelope sent with RingCentral's
 * `Verification-Token` header.
 */
export function matchRingCentralWebhook(request: RawWebhookRequest): boolean {
	if (header(request.headers, 'validation-token') !== undefined) return true;
	return (
		header(request.headers, 'verification-token') !== undefined &&
		isNotification(bodyOf(request))
	);
}

/**
 * Routes a notification to the account whose extension owns the
 * subscription: `ownerId` in the envelope, matched against the account's
 * `owner_id` (the `owner_id` RingCentral returns with every token). The
 * validation request carries no id.
 */
export function matchRingCentralTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const body = bodyOf(request);
	if (!isNotification(body)) return null;
	const owner = body?.ownerId;
	if (typeof owner !== 'string' || !/^\d{1,20}$/.test(owner)) return null;
	return { linkType: 'owner_id', externalId: owner };
}

const NOTIFICATION_NOTE =
	"Every notification is checked against the `Verification-Token` header (the subscription's `verificationToken`).";

export const ringcentralWebhookSchemas = {
	'subscriptions.validation': {
		description:
			'RingCentral checks the webhook address while a subscription is created: the plugin answers with the `Validation-Token` header it was sent (within 3 seconds, as RingCentral requires).',
		payload: ringcentralValidationPayload,
	},
	'messages.instant': {
		description: `An SMS arrived (event filter \`/restapi/v1.0/account/~/extension/~/message-store/instant?type=SMS\`). The body is the message: sender, recipients, text in \`subject\`, conversation. ${NOTIFICATION_NOTE}`,
		payload: ringcentralInstantMessagePayload,
	},
	'messages.storeChanged': {
		description: `Messages were added, changed or deleted in the message store (\`/restapi/v1.0/account/~/extension/~/message-store\`, optionally \`?type=Fax\` and the like). The body lists the changes by type with the new message ids; read them with \`messages.get\`. ${NOTIFICATION_NOTE}`,
		payload: ringcentralMessageStorePayload,
	},
	'voicemail.received': {
		description: `A voicemail arrived (\`/restapi/v1.0/account/~/extension/~/voicemail\`). The body is the message with its audio attachment; download it with \`messages.downloadAttachment\`. ${NOTIFICATION_NOTE}`,
		payload: ringcentralVoicemailPayload,
	},
	'telephony.sessionChanged': {
		description: `A call changed state (\`/restapi/v1.0/account/~/telephony/sessions\` or \`/restapi/v1.0/account/~/extension/~/telephony/sessions\`): set up, ringing, answered, on hold, disconnected. The body is the session with its parties. ${NOTIFICATION_NOTE}`,
		payload: ringcentralTelephonySessionPayload,
	},
	'presence.changed': {
		description: `A user's presence changed (\`/restapi/v1.0/account/~/extension/~/presence\`, optionally \`?detailedTelephonyState=true\`, or the account-wide \`/restapi/v1.0/account/~/presence\`): available, busy, do not disturb, on a call. ${NOTIFICATION_NOTE}`,
		payload: ringcentralPresencePayload,
	},
	'extensions.changed': {
		description: `Users or other extensions were created, changed or deleted (\`/restapi/v1.0/account/~/extension\`), or one extension changed (\`/restapi/v1.0/account/~/extension/~\`). ${NOTIFICATION_NOTE}`,
		payload: ringcentralExtensionPayload,
	},
	'notifications.other': {
		description: `Any other RingCentral notification, such as team messaging posts and chats (\`/team-messaging/v1/posts\`), webinar events or the subscription renewal reminder. \`event\` names the filter and \`body\` is the event as RingCentral sent it. ${NOTIFICATION_NOTE}`,
		payload: ringcentralNotificationPayload,
	},
} as const;
