import { timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { KeapContext } from '../index';

// Keap REST hooks (docs/resources/rest-hooks, docs/api/keap-v1/create-a-hook-subscription):
// - a subscription is made for one event key and one URL (hooks.create); Keap checks the URL at
//   once with a POST carrying an `X-Hook-Secret` header, and the answer "*must* have a status code
//   of `200` and return the same `X-Hook-Secret` header and value pair". Events flow only while
//   the subscription is Verified;
// - each delivery is a POST of `{event_key, object_type, object_keys: [{id, apiUrl?, timestamp}]}`
//   with up to 1,000 changed records of one event: ids only, never the records themselves;
// - Keap signs no delivery. hooks.create and hooks.update put the tenant's webhook secret in the
//   URL as `?secret=` (BATCH-X X60), and every request here is checked against it in constant
//   time, the handshake included, so no one else can verify a subscription or post an event;
// - the body names no Keap app, so each tenant's hook URL ends in `?tenantId=<tenant>` (X55);
// - a failed delivery is tried four times (30-60 seconds, then 5 and 30 minutes); a `410`
//   answer marks the subscription Inactive at once, and hooks.verify turns it back on.
// Hub (rule Y9) does not verify Keap deliveries; a delivery it did verify skips the check.

const HOOK_SECRET_HEADER = 'x-hook-secret';

/** The event keys Keap offers (hooks.listEventKeys), by record and action. */
export const KEAP_WEBHOOK_EVENTS = {
	appointment: ['add', 'delete', 'edit'],
	company: ['add', 'delete', 'edit'],
	contact: ['add', 'delete', 'edit', 'redact'],
	contactGroup: ['add', 'applied', 'delete', 'edit', 'removed'],
	invoice: ['add', 'delete', 'edit'],
	invoicePayment: ['add', 'delete', 'edit'],
	leadsource: ['add', 'delete', 'edit'],
	note: ['add', 'delete', 'edit'],
	opportunity: ['add', 'delete', 'edit', 'stageMove'],
	order: ['add', 'delete', 'edit'],
	product: ['add', 'delete', 'edit'],
	subscription: ['add', 'delete', 'edit'],
	task: ['add', 'delete', 'edit'],
	user: ['activate', 'add', 'edit'],
} as const;

type Resource = keyof typeof KEAP_WEBHOOK_EVENTS;

/** Keap's spelling of each record and action in `event_key` (`invoice.payment.add`). */
const RESOURCE_KEY: Record<Resource, string> = {
	appointment: 'appointment',
	company: 'company',
	contact: 'contact',
	contactGroup: 'contactGroup',
	invoice: 'invoice',
	invoicePayment: 'invoice.payment',
	leadsource: 'leadsource',
	note: 'note',
	opportunity: 'opportunity',
	order: 'order',
	product: 'product',
	subscription: 'subscription',
	task: 'task',
	user: 'user',
};
const ACTION_KEY: Record<string, string> = { stageMove: 'stage_move' };

function eventKey(resource: Resource, action: string): string {
	return `${RESOURCE_KEY[resource]}.${ACTION_KEY[action] ?? action}`;
}

/** One delivery: the event and the records it changed (ids, never the records). */
export const KeapWebhookEventSchema = z
	.looseObject({
		event_key: z
			.string()
			.describe('The event that fired, such as `contact.add`.'),
		object_type: z
			.string()
			.nullish()
			.describe('The kind of record the event changed.'),
		object_keys: z
			.array(
				z.looseObject({
					id: z
						.union([z.number(), z.string()])
						.describe('The id of a changed record.'),
					apiUrl: z
						.string()
						.nullish()
						.describe(
							'The REST URL of the record; Keap leaves it out for some events.',
						),
					timestamp: z.string().nullish().describe('When the record changed.'),
				}),
			)
			.describe('The changed records, up to 1,000 per delivery.'),
	})
	.describe(
		'A Keap REST hook delivery: the event and the ids of the records it changed.',
	);

export type KeapWebhookEvent = z.output<typeof KeapWebhookEventSchema>;

/** The handshake's answer: the `X-Hook-Secret` header goes back on the response. */
const KeapHookCheckSchema = z
	.object({ verified: z.literal(true) })
	.describe(
		"Keap checked a new or reactivated subscription's URL; Corsair echoed its `X-Hook-Secret`.",
	);

type KeapHookCheck = z.output<typeof KeapHookCheckSchema>;

const KNOWN_EVENTS = new Set<string>(
	Object.entries(KEAP_WEBHOOK_EVENTS).flatMap(([resource, actions]) =>
		actions.map((action) => eventKey(resource as Resource, action)),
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

/** No body at all (nothing, blank text or an empty JSON object): what Keap's check posts. */
// `unknown` because the body is whatever the receiver handed over.
function isEmptyBody(value: unknown): boolean {
	const parsed = parseBody(value);
	if (parsed === undefined || parsed === null) {
		return typeof value !== 'string' || value.trim().length === 0;
	}
	return (
		typeof parsed === 'object' &&
		!Array.isArray(parsed) &&
		Object.keys(parsed as Record<string, unknown>).length === 0
	);
}

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	for (const [field, value] of Object.entries(headers)) {
		if (field.toLowerCase() !== name) continue;
		if (typeof value === 'string') return value.trim();
		if (Array.isArray(value) && typeof value[0] === 'string') {
			return value[0].trim();
		}
	}
	return undefined;
}

/** The delivery's `event_key`, when the body is a Keap delivery. */
// `unknown` because the body is untrusted until parsed.
function eventKeyOf(body: unknown): string | undefined {
	const parsed = parseBody(body);
	if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
		return undefined;
	}
	// `unknown` because the delivery's fields are narrowed one by one.
	const fields = parsed as Record<string, unknown>;
	return typeof fields.event_key === 'string' &&
		Array.isArray(fields.object_keys)
		? fields.event_key
		: undefined;
}

/**
 * Checks the `secret` the hook URL carries against the tenant's webhook secret, in constant time.
 * A request without one, or with any other value, did not come through a URL Corsair registered.
 */
export function verifyKeapHookSecret(
	request: Pick<WebhookRequest, 'query'>,
	secret: string,
): boolean {
	const value = request.query?.secret;
	const sent = Array.isArray(value) ? value[0] : value;
	if (!secret || typeof sent !== 'string' || sent.length === 0) return false;
	const expected = Buffer.from(secret);
	const actual = Buffer.from(sent);
	return expected.length === actual.length && timingSafeEqual(expected, actual);
}

type KeapWebhook = CorsairWebhook<KeapContext, unknown, KeapWebhookEvent>;

const REFUSED = {
	success: false,
	statusCode: 401,
	error: 'Invalid or missing Keap hook secret',
} as const;

/** The handler for one event key. */
function event(resource: Resource, action: string): KeapWebhook {
	const key = eventKey(resource, action);
	return {
		match: (request) =>
			header(request.headers, HOOK_SECRET_HEADER) === undefined &&
			eventKeyOf(request.body) === key,
		handler: async (ctx, request) => {
			// ctx.key is the tenant's webhook secret (the key builder's webhook source).
			if (request.hubVerified !== true) {
				if (!ctx.key || !verifyKeapHookSecret(request, ctx.key)) return REFUSED;
			}
			const parsed = KeapWebhookEventSchema.safeParse(
				parseBody(request.rawBody ?? request.payload),
			);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid Keap ${key} delivery`,
				};
			}
			return { success: true, data: parsed.data };
		},
	};
}

/**
 * Keap's check of a new or reactivated subscription: the `X-Hook-Secret` it sent goes back as a
 * response header, but only for a request that came through a URL carrying the tenant's secret.
 */
export const hookCheck: CorsairWebhook<KeapContext, unknown, KeapHookCheck> = {
	// Keap's check posts an empty body; a delivery (`event_key`, `object_keys`) is never taken
	// for one, even if a proxy kept an `X-Hook-Secret` header on it (review 6 #4).
	match: (request) =>
		header(request.headers, HOOK_SECRET_HEADER) !== undefined &&
		isEmptyBody(request.body),
	handler: async (ctx, request) => {
		const hookSecret = header(request.headers, HOOK_SECRET_HEADER);
		if (!hookSecret) {
			return {
				success: false,
				statusCode: 400,
				error: 'Missing X-Hook-Secret header',
			};
		}
		if (request.hubVerified !== true) {
			// Refused without an echo: the subscription stays Unverified.
			if (!ctx.key || !verifyKeapHookSecret(request, ctx.key)) return REFUSED;
		}
		return {
			success: true,
			responseHeaders: { 'X-Hook-Secret': hookSecret },
			data: { verified: true },
		};
	},
};

export const keapWebhooksNested = {
	hookCheck,
	appointment: {
		add: event('appointment', 'add'),
		delete: event('appointment', 'delete'),
		edit: event('appointment', 'edit'),
	},
	company: {
		add: event('company', 'add'),
		delete: event('company', 'delete'),
		edit: event('company', 'edit'),
	},
	contact: {
		add: event('contact', 'add'),
		delete: event('contact', 'delete'),
		edit: event('contact', 'edit'),
		redact: event('contact', 'redact'),
	},
	contactGroup: {
		add: event('contactGroup', 'add'),
		applied: event('contactGroup', 'applied'),
		delete: event('contactGroup', 'delete'),
		edit: event('contactGroup', 'edit'),
		removed: event('contactGroup', 'removed'),
	},
	invoice: {
		add: event('invoice', 'add'),
		delete: event('invoice', 'delete'),
		edit: event('invoice', 'edit'),
	},
	invoicePayment: {
		add: event('invoicePayment', 'add'),
		delete: event('invoicePayment', 'delete'),
		edit: event('invoicePayment', 'edit'),
	},
	leadsource: {
		add: event('leadsource', 'add'),
		delete: event('leadsource', 'delete'),
		edit: event('leadsource', 'edit'),
	},
	note: {
		add: event('note', 'add'),
		delete: event('note', 'delete'),
		edit: event('note', 'edit'),
	},
	opportunity: {
		add: event('opportunity', 'add'),
		delete: event('opportunity', 'delete'),
		edit: event('opportunity', 'edit'),
		stageMove: event('opportunity', 'stageMove'),
	},
	order: {
		add: event('order', 'add'),
		delete: event('order', 'delete'),
		edit: event('order', 'edit'),
	},
	product: {
		add: event('product', 'add'),
		delete: event('product', 'delete'),
		edit: event('product', 'edit'),
	},
	subscription: {
		add: event('subscription', 'add'),
		delete: event('subscription', 'delete'),
		edit: event('subscription', 'edit'),
	},
	task: {
		add: event('task', 'add'),
		delete: event('task', 'delete'),
		edit: event('task', 'edit'),
	},
	user: {
		activate: event('user', 'activate'),
		add: event('user', 'add'),
		edit: event('user', 'edit'),
	},
} satisfies {
	hookCheck: typeof hookCheck;
} & {
	[R in Resource]: Record<(typeof KEAP_WEBHOOK_EVENTS)[R][number], KeapWebhook>;
};

const RECORD_TEXT: Record<Resource, string> = {
	appointment: 'An appointment',
	company: 'A company',
	contact: 'A contact',
	contactGroup: 'A tag (Keap calls tags contact groups here)',
	invoice: 'An invoice',
	invoicePayment: 'A payment on an invoice',
	leadsource: 'A lead source',
	note: 'A note',
	opportunity: 'An opportunity',
	order: 'An order',
	product: 'A product',
	subscription: 'A subscription',
	task: 'A task',
	user: 'A user',
};

const ACTION_TEXT: Record<Resource, Record<string, string>> = {
	appointment: {},
	company: {},
	contact: {
		redact: "was redacted: Keap erased the contact's personal data.",
	},
	contactGroup: {
		applied: 'was applied to contacts.',
		removed: 'was removed from contacts.',
	},
	invoice: {},
	invoicePayment: {},
	leadsource: {},
	note: {},
	opportunity: { stageMove: 'moved to another stage.' },
	order: {},
	product: {},
	subscription: {},
	task: {},
	user: { activate: 'was activated.' },
};

const DEFAULT_ACTION: Record<string, string> = {
	add: 'was created.',
	edit: 'was changed.',
	delete: 'was deleted.',
};

export const keapWebhookSchemas = {
	hookCheck: {
		description:
			"Keap checks a new or reactivated subscription's URL; Corsair echoes the `X-Hook-Secret` header when the URL carries the tenant's secret.",
		payload: KeapHookCheckSchema,
	},
	...Object.fromEntries(
		Object.entries(KEAP_WEBHOOK_EVENTS).flatMap(([resource, actions]) =>
			actions.map((action) => [
				`${resource}.${action}`,
				{
					description: `${RECORD_TEXT[resource as Resource]} ${
						ACTION_TEXT[resource as Resource][action] ??
						DEFAULT_ACTION[action] ??
						`event (${action}).`
					} The delivery carries the ids of the changed records (up to 1,000), not the records: read them with the matching get operation.`,
					payload: KeapWebhookEventSchema,
				},
			]),
		),
	),
};

/**
 * A Keap request: the handshake's `X-Hook-Secret` header, or a delivery whose `event_key` is one
 * Corsair receives. Hub names the plugin, so its retries skip this.
 */
export function matchKeapWebhook(request: RawWebhookRequest): boolean {
	if (header(request.headers, HOOK_SECRET_HEADER) !== undefined) return true;
	const key = eventKeyOf(request.body);
	return key !== undefined && KNOWN_EVENTS.has(key);
}

/** Keap's `event_key` to the tree path the handler for it sits at. */
const PATH_BY_EVENT_KEY = new Map<string, string>(
	Object.entries(KEAP_WEBHOOK_EVENTS).flatMap(([resource, actions]) =>
		actions.map(
			(action) =>
				[
					eventKey(resource as Resource, action),
					`${resource}.${action}`,
				] as const,
		),
	),
);

/** How Hub checks Keap's unsigned deliveries: the secret its URL carries, handshake included. */
export const keapWebhookContract: PluginWebhookContract = {
	verify: (request, secret) => verifyKeapHookSecret(request, secret),
	handshake(request, secret) {
		const hookSecret = header(request.headers, HOOK_SECRET_HEADER);
		if (hookSecret === undefined || !isEmptyBody(request.rawBody)) return null;
		return verifyKeapHookSecret(request, secret) && hookSecret
			? { status: 200, headers: { 'X-Hook-Secret': hookSecret } }
			: { status: 401 };
	},
	eventName(request) {
		const key = eventKeyOf(request.rawBody);
		return key ? (PATH_BY_EVENT_KEY.get(key) ?? null) : null;
	},
};
