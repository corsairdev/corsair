import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { DeelContext } from '../index';
import { withoutSensitive } from '../sensitive';

/**
 * Deel signs each delivery with the subscription's signing key: hex
 * HMAC-SHA256 of `"POST"` followed by the raw body, in `x-deel-signature`
 * (developer.deel.com/api/webhooks/introduction#security).
 */
const SIGNATURE_HEADER = 'x-deel-signature';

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
// `unknown` because the body is untrusted until parsed.
type BodySource = { body?: unknown; rawBody?: string; payload?: unknown };

// `unknown` because the body is untrusted provider JSON.
function bodyOf(request: BodySource): unknown {
	const value = request.rawBody ?? request.body ?? request.payload;
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

// `unknown` because the value is untrusted provider JSON, narrowed field by field.
function fieldOf(value: unknown, name: string): unknown {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? Object.entries(value).find(([key]) => key === name)?.[1]
		: undefined;
}

// `unknown` because the body is untrusted provider JSON.
function metaOf(body: unknown): unknown {
	return fieldOf(fieldOf(body, 'data'), 'meta');
}

/** The signing keys in a stored secret (several separated by spaces, commas or new lines, for rotation). */
export function deelWebhookSecrets(secret: string): string[] {
	return secret.split(/[\s,]+/).filter(Boolean);
}

/**
 * Checks `x-deel-signature` against the hex HMAC-SHA256 of `"POST" + raw
 * body` keyed by each stored signing key, in constant time.
 */
export function verifyDeelSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
): boolean {
	const signature = header(request.headers, SIGNATURE_HEADER)?.trim();
	const keys = deelWebhookSecrets(secret ?? '');
	if (
		!signature ||
		!/^[0-9a-f]{64}$/i.test(signature) ||
		!keys.length ||
		request.rawBody === undefined
	) {
		return false;
	}
	const received = Buffer.from(signature, 'hex');
	for (const key of keys) {
		const digest = createHmac('sha256', key)
			.update(`POST${request.rawBody}`)
			.digest();
		if (timingSafeEqual(received, digest)) return true;
	}
	return false;
}

/**
 * A Deel event: `data.meta` names it (`event_type`, e.g. `contract.created`)
 * and the organization; `data.resource` is the changed record (one object or
 * a list, by event); `timestamp` is when Deel sent it.
 */
export const DeelWebhookEventSchema = z.looseObject({
	data: z.looseObject({
		meta: z.looseObject({
			event_type: z.string().min(1),
			event_type_id: z.string().optional(),
			event_id: z.string().optional(),
			organization_id: z.string().optional(),
			organization_name: z.string().optional(),
			tracking_id: z.string().optional(),
			occurred_at: z.string().optional(),
			is_simulation: z.boolean().optional(),
		}),
		resource: z.unknown().optional(),
	}),
	timestamp: z.string().optional(),
});

export type DeelWebhookEvent = z.output<typeof DeelWebhookEventSchema>;

/**
 * Event types Deel's reference documents by example. Deel serves the full,
 * changing list (100+) only through `GET /webhooks/events/types`
 * (`webhooks.listEventTypes`), so the webhook below takes every signed event
 * and callers filter on `data.meta.event_type`.
 */
export const DEEL_DOCUMENTED_EVENT_TYPES = [
	'contract.created',
	'contract.status.updated',
	'eor.payslips.available',
	'onboarding.status.updated',
	'intent.updated',
] as const;

// `unknown` because the body is untrusted provider JSON.
function eventTypeOf(request: BodySource): string | undefined {
	const type = fieldOf(metaOf(bodyOf(request)), 'event_type');
	return typeof type === 'string' && type.length > 0 && type.length <= 128
		? type
		: undefined;
}

/**
 * Core's messages when a tenant has stored nothing yet: no account key (the
 * default tenant set up from options) or an account without its key.
 */
const NOTHING_STORED =
	/^(No DEK found for account|Account not found for tenant)/;

/**
 * The organization this tenant connected (the account's `organization_id`),
 * or undefined when none is stored. Any other failure to read it is thrown
 * (Y96): the delivery is then answered 503 for Deel to retry, never taken as
 * "no organization stored", which would accept any organization's event.
 */
async function storedOrganization(
	ctx: DeelContext,
): Promise<string | undefined> {
	const keys = ctx.keys as
		| { get_organization_id?: () => Promise<string | null | undefined> }
		| undefined;
	let organization: string | null | undefined;
	try {
		organization = await keys?.get_organization_id?.();
	} catch (error) {
		if (error instanceof Error && NOTHING_STORED.test(error.message)) {
			return undefined;
		}
		throw error;
	}
	return typeof organization === 'string' && organization.length > 0
		? organization
		: undefined;
}

const event: CorsairWebhook<DeelContext, unknown, DeelWebhookEvent> = {
	// Routes on the body's `data.meta.event_type`: Hub keeps the body for
	// retries and replays but drops the signature header.
	match: (request) => eventTypeOf(request) !== undefined,
	handler: async (ctx, request) => {
		if (
			request.hubVerified !== true &&
			!verifyDeelSignature(request, ctx.key)
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Deel signature',
			};
		}
		const parsed = DeelWebhookEventSchema.safeParse(bodyOf(request));
		if (!parsed.success) {
			return { success: false, statusCode: 400, error: 'Invalid Deel event' };
		}
		// A caller that names a tenant gets that tenant's handler: an event for
		// another organization is refused even when its signature checks out
		// (one signing key used by subscriptions of two organizations).
		let organization: string | undefined;
		try {
			organization = await storedOrganization(ctx);
		} catch {
			// Deel retries a non-2xx delivery (1 minute, then doubling, for
			// about a day), so a failed read loses no event.
			return {
				success: false,
				statusCode: 503,
				error:
					"The tenant's stored Deel organization could not be read; the event was not taken, so Deel can send it again",
			};
		}
		const named = parsed.data.data.meta.organization_id;
		if (organization !== undefined && named !== organization) {
			return {
				success: false,
				statusCode: 403,
				error:
					'Deel event names an organization this tenant is not connected to',
			};
		}
		// The same identifiers and signed links an answer drops never reach a
		// handler either (Y44).
		return {
			success: true,
			data: withoutSensitive(parsed.data) as DeelWebhookEvent,
		};
	},
};

export const deelWebhooksNested = {
	events: { event },
};

export const deelWebhookSchemas = {
	'events.event': {
		description:
			'A signed Deel event (contracts, people, payroll, time off, timesheets, invoices, ATS and more). `data.meta.event_type` names it; list the types with webhooks.listEventTypes. Full tax, identity and bank numbers and signed links are removed.',
		payload: DeelWebhookEventSchema,
	},
} as const;

/**
 * Claims a Deel delivery: a signed body with `data.meta.event_type`. Hub
 * names the plugin on retries, which carry no signature header.
 */
export function matchDeelWebhook(request: RawWebhookRequest): boolean {
	return (
		header(request.headers, SIGNATURE_HEADER) !== undefined &&
		eventTypeOf(request) !== undefined
	);
}

/** The organization an event belongs to: `data.meta.organization_id`. */
export function matchDeelTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const id = fieldOf(metaOf(bodyOf(request)), 'organization_id');
	if (typeof id !== 'string' || id.length === 0 || id.length > 64) {
		return null;
	}
	return { linkType: 'organization_id', externalId: id };
}
