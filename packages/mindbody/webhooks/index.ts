import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { MindbodyContext } from '../index';
import type { MindbodyEventId } from './events';
import { MINDBODY_EVENTS } from './events';

// Mindbody webhooks (developers.mindbodyonline.com/ui/documentation/webhooks-api):
// - A subscription belongs to the developer account (webhookSubscriptions.*),
//   needs live access, and sends the events it names to its HTTPS URL, which
//   must answer HEAD (checked when it is created) and POST.
// - Each delivery is JSON: messageId, eventId, eventSchemaVersion (1),
//   eventInstanceOriginationDateTime, eventData (with the business's siteId)
//   and, for changes made through the Public API with the same source name,
//   transactionKey.
// - `X-Mindbody-Signature` is `sha256=` + the base64 HMAC-SHA256 of the UTF-8
//   body, keyed with the subscription's messageSignatureKey (returned once, by
//   webhookSubscriptions.create). The body carries no timestamp, so a captured
//   delivery verifies again.
// - Mindbody retries for 3 hours when the URL doesn't answer 2xx within a
//   minute, may send an event twice and doesn't keep order.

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

/** What a delivery carries: a raw request (matching) or a handler request. */
type MindbodyDelivery = {
	body?: unknown;
	payload?: unknown;
	rawBody?: string;
};

/** The longest body read; Mindbody's events are a few kilobytes. */
const MAX_BODY_LENGTH = 512_000;

// `unknown` because a delivery body is untrusted JSON until a schema parses it.
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** The delivery's JSON object: the parsed body, or the raw text parsed. */
function bodyOf(
	request: MindbodyDelivery,
): Record<string, unknown> | undefined {
	const parsed = request.payload ?? request.body;
	if (isRecord(parsed)) return parsed;
	const text =
		typeof parsed === 'string'
			? parsed
			: typeof request.rawBody === 'string'
				? request.rawBody
				: undefined;
	if (text === undefined || text.length > MAX_BODY_LENGTH) return undefined;
	try {
		const value: unknown = JSON.parse(text);
		return isRecord(value) ? value : undefined;
	} catch {
		return undefined;
	}
}

/** The event a delivery names in its body (`eventId`), when it is one Mindbody documents. */
export function mindbodyEventIdOf(
	request: MindbodyDelivery,
): MindbodyEventId | undefined {
	const eventId = bodyOf(request)?.eventId;
	return typeof eventId === 'string' && Object.hasOwn(MINDBODY_EVENTS, eventId)
		? (eventId as MindbodyEventId)
		: undefined;
}

/** The signing keys in a webhook secret: one per subscription, separated by spaces or new lines. */
export function mindbodyWebhookKeys(secret: string): string[] {
	return secret.split(/\s+/).filter(Boolean);
}

/**
 * The text Mindbody signed: the raw body as received. A server that parsed
 * the JSON first must pass the raw text (processWebhook gets it from a string
 * body); re-encoding parsed JSON only matches when Mindbody sent it compact.
 */
function signedText(request: MindbodyDelivery): string | undefined {
	if (typeof request.rawBody === 'string') {
		return request.rawBody.length > MAX_BODY_LENGTH
			? undefined
			: request.rawBody;
	}
	const body = request.payload ?? request.body;
	if (typeof body === 'string') return body;
	return isRecord(body) ? JSON.stringify(body) : undefined;
}

/**
 * Checks `X-Mindbody-Signature`: true when it is `sha256=` + the base64
 * HMAC-SHA256 of the body keyed with one of the subscription keys in `secret`.
 */
export function verifyMindbodySignature(
	request: Pick<WebhookRequest, 'headers'> & MindbodyDelivery,
	secret: string,
): boolean {
	const signature = header(request.headers, 'x-mindbody-signature')?.trim();
	const keys = mindbodyWebhookKeys(secret ?? '');
	const text = signedText(request);
	if (!signature || !keys.length || text === undefined) return false;
	const match = /^sha256=([A-Za-z0-9+/]{43}=)$/.exec(signature);
	if (!match?.[1]) return false;
	const expected = Buffer.from(match[1], 'base64');
	return keys.some((key) =>
		timingSafeEqual(
			createHmac('sha256', Buffer.from(key, 'utf8'))
				.update(Buffer.from(text, 'utf8'))
				.digest(),
			expected,
		),
	);
}

/** The envelope every event shares; `eventData` is the event's own object. */
function envelope<Id extends MindbodyEventId>(eventId: Id) {
	return z
		.object({
			messageId: z.string(),
			eventId: z.literal(eventId),
			eventSchemaVersion: z.number(),
			eventInstanceOriginationDateTime: z.string(),
			transactionKey: z.string().optional(),
			eventData: MINDBODY_EVENTS[eventId].data,
		})
		.passthrough();
}

type MindbodyEventPayload<Id extends MindbodyEventId> = z.output<
	ReturnType<typeof envelope<Id>>
>;

function event<Id extends MindbodyEventId>(
	eventId: Id,
): CorsairWebhook<MindbodyContext, unknown, MindbodyEventPayload<Id>> {
	const payload = envelope(eventId);
	return {
		// The event id is in the body, so a Hub retry (sent without the signature
		// header) still matches; the handler refuses it unless Hub verified it.
		match: (request) => mindbodyEventIdOf(request) === eventId,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyMindbodySignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Mindbody signature',
				};
			}
			const parsed = payload.safeParse(bodyOf(request));
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Mindbody ${eventId} event does not match its documented shape`,
				};
			}
			return { success: true, data: parsed.data };
		},
	};
}

export const mindbodyWebhooksNested = {
	appointmentBooking: {
		created: event('appointmentBooking.created'),
		updated: event('appointmentBooking.updated'),
		cancelled: event('appointmentBooking.cancelled'),
	},
	appointmentAddOn: {
		created: event('appointmentAddOn.created'),
		deleted: event('appointmentAddOn.deleted'),
	},
	clientArrival: { created: event('clientArrival.created') },
	siteBusinessDayClosure: {
		created: event('siteBusinessDayClosure.created'),
		cancelled: event('siteBusinessDayClosure.cancelled'),
	},
	class: { updated: event('class.updated') },
	classRosterBooking: {
		created: event('classRosterBooking.created'),
		cancelled: event('classRosterBooking.cancelled'),
	},
	classRosterBookingStatus: {
		updated: event('classRosterBookingStatus.updated'),
	},
	classDescription: { updated: event('classDescription.updated') },
	classSchedule: {
		created: event('classSchedule.created'),
		updated: event('classSchedule.updated'),
		cancelled: event('classSchedule.cancelled'),
	},
	classWaitlistRequest: {
		created: event('classWaitlistRequest.created'),
		cancelled: event('classWaitlistRequest.cancelled'),
	},
	client: {
		created: event('client.created'),
		updated: event('client.updated'),
		deactivated: event('client.deactivated'),
	},
	clientContract: {
		created: event('clientContract.created'),
		updated: event('clientContract.updated'),
		cancelled: event('clientContract.cancelled'),
	},
	location: {
		created: event('location.created'),
		updated: event('location.updated'),
		deactivated: event('location.deactivated'),
	},
	clientMembershipAssignment: {
		created: event('clientMembershipAssignment.created'),
		cancelled: event('clientMembershipAssignment.cancelled'),
	},
	clientProfileMerger: { created: event('clientProfileMerger.created') },
	pickASpotReservation: {
		created: event('pickASpotReservation.created'),
		updated: event('pickASpotReservation.updated'),
		deleted: event('pickASpotReservation.deleted'),
	},
	clientSale: { created: event('clientSale.created') },
	site: {
		created: event('site.created'),
		updated: event('site.updated'),
		deactivated: event('site.deactivated'),
	},
	staff: {
		created: event('staff.created'),
		updated: event('staff.updated'),
		deactivated: event('staff.deactivated'),
	},
};

/**
 * The plugin-level matcher, used only when no plugin is named: a signed JSON
 * body whose eventId is one Mindbody documents.
 */
export function matchMindbodyWebhook(request: RawWebhookRequest): boolean {
	return (
		header(request.headers, 'x-mindbody-signature') !== undefined &&
		mindbodyEventIdOf(request) !== undefined
	);
}

/**
 * Routes a delivery by its business: `eventData.siteId`, matched against the
 * `site_id` stored on each tenant. A URL that names the tenant
 * (`?tenantId=`) wins.
 */
export function matchMindbodyTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const data = bodyOf(request)?.eventData;
	const siteId = isRecord(data) ? data.siteId : undefined;
	if (typeof siteId === 'number' && Number.isInteger(siteId)) {
		return { linkType: 'site_id', externalId: String(siteId) };
	}
	if (typeof siteId === 'string' && /^-?\d{1,12}$/.test(siteId.trim())) {
		return { linkType: 'site_id', externalId: siteId.trim() };
	}
	return null;
}

const ID_NOTE =
	'The body names the business (eventData.siteId) and the ids to read the rest with the Public API.';

export const mindbodyWebhookSchemas = Object.fromEntries(
	(Object.keys(MINDBODY_EVENTS) as MindbodyEventId[]).map((eventId) => [
		eventId,
		{
			description: `${MINDBODY_EVENTS[eventId].summary} ${ID_NOTE}`,
			payload: envelope(eventId),
		},
	]),
) as {
	[Id in MindbodyEventId]: {
		description: string;
		payload: ReturnType<typeof envelope<Id>>;
	};
};

export { MINDBODY_EVENTS, type MindbodyEventId } from './events';
