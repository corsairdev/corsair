import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { WhoopContext } from '../index';

/**
 * WHOOP webhooks (https://developer.whoop.com/docs/developing/webhooks):
 * `{ user_id, id, type, trace_id }`, where `id` is the UUID of the sleep or
 * workout (for recovery events, the sleep the recovery belongs to). Each is
 * signed with the app's client secret: `X-WHOOP-Signature` =
 * base64(HMAC-SHA256(`X-WHOOP-Signature-Timestamp` + raw body)). WHOOP
 * retries a failed delivery five times over about an hour.
 */

const SIGNATURE_HEADER = 'x-whoop-signature';
const TIMESTAMP_HEADER = 'x-whoop-signature-timestamp';

/** Deliveries older than this are refused; WHOOP's retries run for about an hour. */
export const WHOOP_WEBHOOK_MAX_AGE_MS = 2 * 60 * 60 * 1000;
const FUTURE_SKEW_MS = 5 * 60 * 1000;

const event = <T extends string>(type: T) =>
	z.looseObject({
		user_id: z.number().int().describe('The WHOOP user the event is about.'),
		id: z
			.union([z.string(), z.number()])
			.describe(
				'The sleep or workout UUID (v2); for recovery events, the UUID of the sleep the recovery belongs to.',
			),
		type: z.literal(type),
		trace_id: z
			.string()
			.nullish()
			.describe('Repeats on a duplicate delivery of the same event.'),
	});

const EVENTS = {
	'sleep.updated': event('sleep.updated'),
	'sleep.deleted': event('sleep.deleted'),
	'workout.updated': event('workout.updated'),
	'workout.deleted': event('workout.deleted'),
	'recovery.updated': event('recovery.updated'),
	'recovery.deleted': event('recovery.deleted'),
} as const;

type EventType = keyof typeof EVENTS;

/** Any WHOOP event body, for an event type WHOOP adds later (Y93). */
const ANY_EVENT = z.looseObject({
	user_id: z.number().int().describe('The WHOOP user the event is about.'),
	id: z
		.union([z.string(), z.number()])
		.describe('The id of the record the event is about.'),
	type: z.string().describe('The event type WHOOP sent.'),
	trace_id: z
		.string()
		.nullish()
		.describe('Repeats on a duplicate delivery of the same event.'),
});

function isKnownType(type: unknown): boolean {
	return typeof type === 'string' && Object.hasOwn(EVENTS, type);
}

/**
 * Whether the event's member is this tenant's own (Y104): the account's
 * stored `whoop_user_id` (from profile.get at sign-in, or
 * `keys.set_whoop_user_id`), or the default tenant's `whoopUserId` option. An event for a member no tenant stored is never
 * handed to the default tenant.
 */
async function ownMember(ctx: WhoopContext, userId: number): Promise<boolean> {
	// The default tenant may name its member as an option (an app without a database, X54).
	if (
		(ctx.tenantId ?? 'default') === 'default' &&
		ctx.options.whoopUserId !== undefined
	) {
		return String(ctx.options.whoopUserId) === String(userId);
	}
	let stored: string | undefined;
	try {
		stored = await tryGetStoredKey(() => ctx.keys.get_whoop_user_id());
	} catch {
		// No key store (an app without a database) or no account for this tenant.
		stored = undefined;
	}
	return stored !== undefined && stored === String(userId);
}

/**
 * A signed delivery for a member this tenant didn't store: answered 2xx, since
 * WHOOP's retries can't link it, with no handler data so no hook runs.
 */
const UNROUTED = {
	success: false,
	statusCode: 200,
	error:
		'Unrouted WHOOP event: its user_id is not linked to this tenant (store it with keys.set_whoop_user_id)',
} as const;

function header(headers: RawWebhookRequest['headers'], name: string) {
	for (const [field, value] of Object.entries(headers)) {
		if (field.toLowerCase() === name && typeof value === 'string') return value;
	}
}

// `unknown` because webhook bodies are untrusted JSON (or text) until parsed.
function parseBody(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

/**
 * Checks `X-WHOOP-Signature` against the app's client secret, in constant
 * time, and the timestamp's age. Each secret is compared whole (Y90); while a
 * secret is rotated, the stored value may hold the old and new one on
 * separate lines.
 */
export function verifyWhoopSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secrets: string | undefined,
	now = Date.now(),
): boolean {
	const signature = header(request.headers, SIGNATURE_HEADER);
	const timestamp = header(request.headers, TIMESTAMP_HEADER);
	if (!signature || !timestamp || request.rawBody === undefined) return false;
	if (!/^\d{1,15}$/.test(timestamp)) return false;
	const age = now - Number(timestamp);
	if (age > WHOOP_WEBHOOK_MAX_AGE_MS || age < -FUTURE_SKEW_MS) return false;
	const given = Buffer.from(signature, 'base64');
	return (secrets ?? '')
		.split(/\r?\n/)
		.map((secret) => secret.trim())
		.filter((secret) => secret.length > 0)
		.some((secret) => {
			const expected = createHmac('sha256', secret)
				.update(timestamp + request.rawBody)
				.digest();
			return (
				expected.length === given.length && timingSafeEqual(expected, given)
			);
		});
}

function webhook<T extends EventType>(
	type: T,
): CorsairWebhook<WhoopContext, unknown, z.output<(typeof EVENTS)[T]>> {
	const schema = EVENTS[type];
	return {
		// Routes on the body: Hub retries and replays drop the signature headers.
		match: (request) => schema.safeParse(parseBody(request.body)).success,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyWhoopSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid WHOOP signature',
				};
			}
			const parsed = schema.safeParse(
				parseBody(request.rawBody ?? request.payload),
			);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid WHOOP webhook',
				};
			}
			if (!(await ownMember(ctx, parsed.data.user_id))) return UNROUTED;
			return {
				success: true,
				data: parsed.data as z.output<(typeof EVENTS)[T]>,
			};
		},
	};
}

/**
 * An event type WHOOP adds later: checked and routed like the others, then
 * handed on as `unhandled` with its type, and answered 2xx so WHOOP doesn't
 * retry it (its webhooks page: "simply respond with a 2XX status code").
 */
const otherEvent: CorsairWebhook<
	WhoopContext,
	unknown,
	z.output<typeof ANY_EVENT> & { unhandled: true }
> = {
	match: (request) => {
		const body = parseBody(request.body);
		return (
			ANY_EVENT.safeParse(body).success &&
			!isKnownType((body as { type?: unknown }).type)
		);
	},
	handler: async (ctx, request) => {
		if (
			request.hubVerified !== true &&
			!verifyWhoopSignature(request, ctx.key)
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid WHOOP signature',
			};
		}
		const parsed = ANY_EVENT.safeParse(
			parseBody(request.rawBody ?? request.payload),
		);
		if (!parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid WHOOP webhook',
			};
		}
		if (!(await ownMember(ctx, parsed.data.user_id))) return UNROUTED;
		return {
			success: true,
			data: { ...parsed.data, unhandled: true as const },
		};
	},
};

export const whoopWebhooksNested = {
	sleep: {
		updated: webhook('sleep.updated'),
		deleted: webhook('sleep.deleted'),
	},
	workout: {
		updated: webhook('workout.updated'),
		deleted: webhook('workout.deleted'),
	},
	recovery: {
		updated: webhook('recovery.updated'),
		deleted: webhook('recovery.deleted'),
	},
	other: { received: otherEvent },
};

const DESCRIPTIONS: Record<EventType, string> = {
	'sleep.updated': 'A sleep was created or updated; read it with sleeps.get.',
	'sleep.deleted': 'A sleep was deleted.',
	'workout.updated':
		'A workout was created or updated; read it with workouts.get.',
	'workout.deleted': 'A workout was deleted.',
	'recovery.updated':
		"A recovery was created or updated; `id` is its sleep, and recoveries.getForCycle reads it by the sleep's cycle.",
	'recovery.deleted': 'A recovery was deleted (its sleep was deleted).',
};

export const whoopWebhookSchemas = {
	...(Object.fromEntries(
		(Object.keys(EVENTS) as EventType[]).map((type) => [
			type,
			{ description: DESCRIPTIONS[type], payload: EVENTS[type] },
		]),
	) as {
		[T in EventType]: { description: string; payload: (typeof EVENTS)[T] };
	}),
	'other.received': {
		description:
			"An event type this plugin doesn't know yet (WHOOP adds them over time): its body, marked `unhandled: true`.",
		payload: ANY_EVENT,
	},
};

/** A WHOOP delivery: any `{ user_id, id, type }` event body (signature headers aren't required: Hub drops them). */
export function matchWhoopWebhook(request: RawWebhookRequest): boolean {
	return ANY_EVENT.safeParse(parseBody(request.body)).success;
}

/** The tenant whose account stored this WHOOP `user_id` (profile.get at sign-in). */
export function matchWhoopTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const body = parseBody(request.body);
	if (typeof body !== 'object' || body === null) return null;
	const user = (body as { user_id?: unknown }).user_id;
	return typeof user === 'number' && Number.isSafeInteger(user) && user > 0
		? { linkType: 'whoop_user_id', externalId: String(user) }
		: null;
}
