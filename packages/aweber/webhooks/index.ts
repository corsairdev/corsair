import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { AWEBER_TENANT_LINK, accountUuidOf } from '../auth';
import type { AWeberContext } from '../index';

// AWeber webhooks (api.aweber.com, "Webhooks"):
// - Set up on the AWeber app (a callback URL allow-list and the events), then
//   each connected customer enters a callback URL in their AWeber control
//   panel. Events: subscriber.added, subscriber.subscribed,
//   subscriber.unsubscribed.
// - Every delivery is a batch: `{ account, client_id, callback, data: [{
//   event, payload }] }`; events that happen close together arrive in one
//   delivery, so one webhook receives the whole batch.
// - `AWeber-Signature: sha256=<hex>` is the HMAC-SHA256, keyed by the app's
//   base64-encoded Verification Key, of
//   `rstrip('date:' + <Date header> + '\n' + <body>)`; after that check the
//   `client_id` must be the app's own. AWeber-Delivery-ID names the delivery.
// - AWeber wants a 2xx quickly and ignores the response body; a non-2xx may be
//   retried or stop the webhooks.

const SIGNATURE_HEADER = 'aweber-signature';
const DATE_HEADER = 'date';
const DELIVERY_HEADER = 'aweber-delivery-id';

export const AWEBER_WEBHOOK_EVENTS = [
	'subscriber.added',
	'subscriber.subscribed',
	'subscriber.unsubscribed',
] as const;

const EVENT_TYPES = new Set<string>(AWEBER_WEBHOOK_EVENTS);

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

/** A matcher gets the raw request (`body`); a handler gets `rawBody` and `payload`. */
type BodySource = { body?: unknown; rawBody?: string; payload?: unknown };

// `unknown` because a webhook body is untrusted JSON until a schema parses it.
function bodyOf(request: BodySource): unknown {
	const value = request.rawBody ?? request.body ?? request.payload;
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

// `unknown` because the body is narrowed field by field.
function fieldOf(body: unknown, name: string): unknown {
	return typeof body === 'object' && body !== null && !Array.isArray(body)
		? (body as Record<string, unknown>)[name]
		: undefined;
}

/**
 * The key builder's webhook value: the Verification Key(s), the app's client
 * id and the tenant's stored account UUID, as JSON. A bare string (tests, a
 * direct call) is the key alone.
 */
export type AWeberWebhookKey = {
	secret: string;
	clientId?: string;
	accountUuid?: string;
	/** The tenant stored no account UUID: its deliveries can't be told apart (Y104). */
	unlinked?: true;
};

export function bindAWeberWebhookKey(key: AWeberWebhookKey): string {
	return JSON.stringify(key);
}

export function aweberWebhookKeyOf(value: string): AWeberWebhookKey {
	if (!value.startsWith('{')) return { secret: value };
	try {
		// `unknown` until each field is checked.
		const parsed = JSON.parse(value) as Record<string, unknown>;
		return {
			secret: typeof parsed.secret === 'string' ? parsed.secret : '',
			...(typeof parsed.clientId === 'string' && parsed.clientId
				? { clientId: parsed.clientId }
				: {}),
			...(typeof parsed.accountUuid === 'string' && parsed.accountUuid
				? { accountUuid: parsed.accountUuid }
				: {}),
			...(parsed.unlinked === true ? { unlinked: true as const } : {}),
		};
	} catch {
		return { secret: '' };
	}
}

/**
 * The HMAC keys in a stored secret: base64 Verification Keys as AWeber shows
 * them, several separated by commas or new lines (while one replaces
 * another). Each key is compared whole: never split on spaces (Y90).
 */
export function aweberVerificationKeys(secret: string): Buffer[] {
	return secret
		.split(/[,\r\n]+/)
		.map((part) => part.trim())
		.filter((part) => /^[A-Za-z0-9+/_-]+={0,2}$/.test(part))
		.map((part) => Buffer.from(part, 'base64'))
		.filter((key) => key.length > 0);
}

/** The characters Python's `rstrip()` removes in AWeber's guide. */
const TRAILING = new Set([' ', '\t', '\n', '\r', '\v', '\f']);

/**
 * `rstrip` in AWeber's guide: space, tab, LF, CR, VT and FF at the end. A
 * loop from the end, not a `+$` regex, which backtracks on long whitespace
 * runs in a body an attacker controls (CodeQL js/polynomial-redos).
 */
function rstrip(text: string): string {
	let end = text.length;
	while (end > 0 && TRAILING.has(text.charAt(end - 1))) end--;
	return text.slice(0, end);
}

/**
 * Checks `AWeber-Signature` (`sha256=<hex>`) against the HMAC-SHA256 of
 * `rstrip('date:' + Date + '\n' + body)` keyed by each stored Verification
 * Key, in constant time.
 */
export function verifyAWeberSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
): boolean {
	const signature = header(request.headers, SIGNATURE_HEADER)?.trim();
	const date = header(request.headers, DATE_HEADER);
	const keys = aweberVerificationKeys(secret ?? '');
	if (!signature || date === undefined || request.rawBody === undefined) {
		return false;
	}
	const at = signature.indexOf('=');
	const algorithm = signature.slice(0, at).toLowerCase();
	const hex = signature.slice(at + 1);
	if (at < 0 || algorithm !== 'sha256' || !/^[0-9a-f]{64}$/i.test(hex)) {
		return false;
	}
	const expected = Buffer.from(hex, 'hex');
	const message = rstrip(`date:${date}\n${request.rawBody}`);
	return keys.some((key) =>
		timingSafeEqual(
			expected,
			createHmac('sha256', key).update(message, 'utf8').digest(),
		),
	);
}

/** A subscriber as AWeber's event payloads show it: a snapshot when AWeber processed the event. */
export const AWeberWebhookSubscriberSchema = z.looseObject({
	account: z.string().optional(),
	ad_tracking: z.string().nullable().optional(),
	custom_fields: z.record(z.string(), z.string().nullable()).optional(),
	email: z.string().optional(),
	id: z.string(),
	links: z
		.looseObject({
			account: z.string().optional(),
			list: z.string().optional(),
			subscriber: z.string().optional(),
		})
		.optional(),
	list: z.string().optional(),
	misc_notes: z.string().nullable().optional(),
	name: z.string().nullable().optional(),
	signup_ip: z.string().nullable().optional(),
	signup_location: z
		.looseObject({
			city: z.string().nullable().optional(),
			country_code: z.string().nullable().optional(),
			country_name: z.string().nullable().optional(),
			latitude: z.number().nullable().optional(),
			longitude: z.number().nullable().optional(),
			// The event tables type it as a number; AWeber's examples send "504".
			metro_code: z.union([z.string(), z.number()]).nullable().optional(),
			postal_code: z.string().nullable().optional(),
			region_code: z.string().nullable().optional(),
			region_name: z.string().nullable().optional(),
		})
		.nullable()
		.optional(),
	status: z
		.enum(['subscribed', 'unconfirmed', 'unsubscribed', 'deleted'])
		.optional(),
	subscribed_at: z.string().nullable().optional(),
	subscription_method: z.string().nullable().optional(),
	subscription_url: z.string().nullable().optional(),
	tags: z.array(z.string()).optional(),
	unsubscribe_method: z.string().nullable().optional(),
	unsubscribed_at: z.string().nullable().optional(),
	verified_at: z.string().nullable().optional(),
});

export const AWeberWebhookEventSchema = z.object({
	event: z.enum(AWEBER_WEBHOOK_EVENTS),
	payload: AWeberWebhookSubscriberSchema,
});

/**
 * The delivery body AWeber POSTs. Each item is read on its own: a type this
 * plugin doesn't know (or a payload not as documented) goes to `unhandled`.
 */
export const AWeberWebhookDeliverySchema = z.looseObject({
	account: z.string().nullable(),
	client_id: z.string(),
	callback: z.string(),
	data: z.array(z.looseObject({ event: z.string() })),
});

/** An item of the batch this plugin didn't hand on, by its type. */
export const AWeberUnhandledEventSchema = z.object({
	event: z.string(),
	reason: z.enum(['unknown event type', 'payload not as documented']),
});

/** What the webhook hands on: the batch, without the app's client id. */
export const AWeberWebhookBatchSchema = z.object({
	/** AWeber-Delivery-ID, when the delivery carried it: the same id means the same delivery. */
	deliveryId: z.string().optional(),
	/** The AWeber account's UUID (accounts.get `uuid`). */
	account: z.string().nullable(),
	/** The callback (one customer's webhook URL setting) this delivery went to. */
	callback: z.string(),
	events: z.array(AWeberWebhookEventSchema),
	/**
	 * Items left out of `events`: a type AWeber added later, or a payload not
	 * as documented. The delivery still gets a 2xx, so AWeber keeps sending
	 * (Y93).
	 */
	unhandled: z.array(AWeberUnhandledEventSchema),
});

export type AWeberWebhookBatch = z.output<typeof AWeberWebhookBatchSchema>;
export type AWeberWebhookEvent = z.output<typeof AWeberWebhookEventSchema>;

/**
 * A body shaped like an AWeber delivery: client id, callback and a list of
 * events, each with its type. One type this plugin doesn't know doesn't
 * make the whole batch someone else's (Y93).
 */
function isDelivery(request: BodySource): boolean {
	const body = bodyOf(request);
	const data = fieldOf(body, 'data');
	return (
		typeof fieldOf(body, 'client_id') === 'string' &&
		typeof fieldOf(body, 'callback') === 'string' &&
		Array.isArray(data) &&
		data.every((item) => typeof fieldOf(item, 'event') === 'string')
	);
}

/** The known events of a batch, and the rest by type. */
function splitEvents(data: readonly { event: string }[]): {
	events: AWeberWebhookEvent[];
	unhandled: z.output<typeof AWeberUnhandledEventSchema>[];
} {
	const events: AWeberWebhookEvent[] = [];
	const unhandled: z.output<typeof AWeberUnhandledEventSchema>[] = [];
	for (const item of data) {
		if (!EVENT_TYPES.has(item.event)) {
			unhandled.push({ event: item.event, reason: 'unknown event type' });
			continue;
		}
		const parsed = AWeberWebhookEventSchema.safeParse(item);
		if (parsed.success) events.push(parsed.data);
		else {
			unhandled.push({
				event: item.event,
				reason: 'payload not as documented',
			});
		}
	}
	return { events, unhandled };
}

/**
 * A signed delivery for an account this tenant didn't store (Y104): answered
 * 200, since AWeber "may retry the message or stop sending webhooks entirely"
 * on a non-2xx, and with no handler data, so no hook runs and no tenant (not
 * the default one) gets another account's events.
 */
const UNROUTED = {
	success: false,
	statusCode: 200,
	error:
		'Unrouted AWeber delivery: its account is not the one this tenant stored (store it with keys.set_account_uuid, accounts.get `uuid`)',
} as const;

const subscriberEvents: CorsairWebhook<
	AWeberContext,
	unknown,
	AWeberWebhookBatch
> = {
	// Routes on the body: Hub keeps it for retries and replays but drops
	// `AWeber-Signature` and `Date`.
	match: (request) => isDelivery(request),
	handler: async (ctx, request) => {
		const { secret, clientId, accountUuid, unlinked } = aweberWebhookKeyOf(
			ctx.key ?? '',
		);
		if (
			request.hubVerified !== true &&
			!verifyAWeberSignature(request, secret)
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid AWeber signature',
			};
		}
		const parsed = AWeberWebhookDeliverySchema.safeParse(bodyOf(request));
		if (!parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid AWeber webhook delivery',
			};
		}
		// AWeber: after the signature, check that `client_id` is your app's.
		if (clientId && parsed.data.client_id !== clientId) {
			return {
				success: false,
				statusCode: 401,
				error: 'AWeber delivery for another app',
			};
		}
		// The signature names the app, not the account (Y104): a delivery is this
		// tenant's only when it names the account the tenant stored
		// (`account_uuid`). One that reached it by `?tenantId=`, or fell to the
		// default tenant because no tenant stored its account, is parked. A
		// tenant with no account stored takes only what Hub routed itself.
		const own = accountUuid
			? // A UUID's case carries no meaning: an uppercase option still matches.
				deliveryAccountOf(parsed.data)?.toLowerCase() ===
				accountUuid.toLowerCase()
			: unlinked !== true || request.hubVerified === true;
		if (!own) return UNROUTED;
		const deliveryId = header(request.headers, DELIVERY_HEADER)?.trim();
		return {
			success: true,
			data: {
				...(deliveryId ? { deliveryId } : {}),
				account: parsed.data.account,
				callback: parsed.data.callback,
				...splitEvents(parsed.data.data),
			},
		};
	},
};

export const aweberWebhooksNested = {
	subscribers: { events: subscriberEvents },
};

export const aweberWebhookSchemas = {
	'subscribers.events': {
		description:
			'A batch of AWeber subscriber events (subscriber.added, subscriber.subscribed, subscriber.unsubscribed); each payload is the subscriber as AWeber saw it when it processed the event. Items of a type the plugin does not know are listed under `unhandled` by type.',
		payload: AWeberWebhookBatchSchema,
	},
} as const;

/**
 * Claims an AWeber delivery by its body (`client_id`, `callback`, `data` of
 * typed events). Hub names the plugin on retries, which carry no signature
 * header.
 */
export function matchAWeberWebhook(request: RawWebhookRequest): boolean {
	return isDelivery(request);
}

/**
 * The account a delivery belongs to: `account`, the AWeber account's UUID;
 * when that is empty, the first event's `payload.account` (the guide's
 * examples carry the same UUID in both).
 */
export function matchAWeberTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const uuid = deliveryAccountOf(bodyOf(request));
	return uuid ? { linkType: AWEBER_TENANT_LINK, externalId: uuid } : null;
}

/** The account UUID a delivery body names, read as the tenant matcher reads it. */
// `unknown` because the body is untrusted until parsed.
function deliveryAccountOf(body: unknown): string | undefined {
	const data = fieldOf(body, 'data');
	const first = Array.isArray(data) ? data[0] : undefined;
	return (
		accountUuidOf(fieldOf(body, 'account')) ??
		accountUuidOf(fieldOf(fieldOf(first, 'payload'), 'account'))
	);
}
