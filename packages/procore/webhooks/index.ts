import { timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { toExternalId } from 'corsair/core';
import { z } from 'zod';
import type { ProcoreContext } from '../index';

// Procore posts one JSON event per delivery to a hook's `destination_url`,
// with the `destination_headers` set on the hook
// (developers.procore.com/documentation/webhooks,
// developers.procore.com/documentation/webhooks-api). Procore doesn't sign
// deliveries: the documented way to authenticate them is a secret
// `Authorization` header on the hook ("verify the Authorization header"), so
// that header is compared in constant time with the tenant's stored value
// (X60). Matching reads the body only: Hub stores deliveries without the
// Authorization header, and verifies Hub deliveries itself (`hubVerified`).

const AUTHORIZATION = 'authorization';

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

// `unknown` because a delivery body is untrusted JSON (or its text) until parsed.
function bodyOf(request: BodySource): unknown {
	const value = request.rawBody ?? request.body ?? request.payload;
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

// `unknown` because the body is untrusted JSON; one field is read.
function fieldOf(body: unknown, name: string): unknown {
	return typeof body === 'object' && body !== null && !Array.isArray(body)
		? (body as Record<string, unknown>)[name]
		: undefined;
}

/**
 * The Authorization values a tenant's hooks send, one per line (a tenant
 * with company and project hooks may give each its own).
 */
export function procoreWebhookSecrets(secret: string): string[] {
	return secret
		.split(/[\r\n]+/)
		.map((value) => value.trim())
		.filter(Boolean);
}

function sameText(a: string, b: string): boolean {
	const left = Buffer.from(a);
	const right = Buffer.from(b);
	return left.length === right.length && timingSafeEqual(left, right);
}

/**
 * The delivery's `Authorization` header equals one of the stored values
 * (constant time). A stored value may be the whole header (`Bearer abc`) or
 * just its token (`abc`, matched as `Bearer abc`).
 */
export function verifyProcoreAuthorization(
	request: Pick<WebhookRequest, 'headers'>,
	secret: string,
): boolean {
	const sent = header(request.headers, AUTHORIZATION)?.trim();
	if (!sent) return false;
	let matched = false;
	for (const value of procoreWebhookSecrets(secret ?? '')) {
		// Every stored value is compared, so the time taken doesn't say which matched.
		if (sameText(sent, value) || sameText(sent, `Bearer ${value}`)) {
			matched = true;
		}
	}
	return matched;
}

/**
 * A Procore event in any payload format: v2.0/v3.0 (`event_type`,
 * `resource_name`, numeric ids, `related_resources` in v3.0) or v4.0
 * (`reason`, `resource_type`, string ids). The event says what changed; read
 * the record with the matching operation.
 */
export const ProcoreWebhookEventSchema = z.looseObject({
	id: z.union([z.number(), z.string()]),
	ulid: z.string().optional(),
	timestamp: z.string().optional(),
	company_id: z.union([z.number(), z.string()]).nullable().optional(),
	project_id: z.union([z.number(), z.string()]).nullable().optional(),
	user_id: z.union([z.number(), z.string()]).nullable().optional(),
	resource_id: z.union([z.number(), z.string()]),
	api_version: z.string().optional(),
	event_type: z.string().optional(),
	resource_name: z.string().optional(),
	reason: z.string().optional(),
	resource_type: z.string().optional(),
	metadata: z.record(z.string(), z.unknown()).nullable().optional(),
	related_resources: z
		.array(z.looseObject({ id: z.union([z.number(), z.string()]) }))
		.nullable()
		.optional(),
});

export type ProcoreWebhookEvent = z.output<typeof ProcoreWebhookEventSchema>;

/** The body is a Procore event: an id, the changed resource and what happened to it. */
function isProcoreEvent(request: BodySource): boolean {
	const body = bodyOf(request);
	const id = fieldOf(body, 'id');
	const resource = fieldOf(body, 'resource_id');
	const happened = fieldOf(body, 'event_type') ?? fieldOf(body, 'reason');
	const kind = fieldOf(body, 'resource_name') ?? fieldOf(body, 'resource_type');
	return (
		(typeof id === 'string' || typeof id === 'number') &&
		(typeof resource === 'string' || typeof resource === 'number') &&
		typeof happened === 'string' &&
		typeof kind === 'string'
	);
}

const change: CorsairWebhook<ProcoreContext, unknown, ProcoreWebhookEvent> = {
	match: (request) => isProcoreEvent(request),
	handler: async (ctx, request) => {
		if (
			request.hubVerified !== true &&
			!verifyProcoreAuthorization(request, ctx.key)
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Procore webhook Authorization header',
			};
		}
		const parsed = ProcoreWebhookEventSchema.safeParse(bodyOf(request));
		if (!parsed.success || !isProcoreEvent(request)) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Procore event',
			};
		}
		return { success: true, data: parsed.data };
	},
};

export const procoreWebhooksNested = {
	events: { change },
};

export const procoreWebhookSchemas = {
	'events.change': {
		description:
			'A record changed in Procore: `resource_name` (or `resource_type` in payload v4.0) names the tool, `event_type` (or `reason`) says create, update or delete, and `resource_id`, `project_id` and `company_id` locate it. Read the record with the matching operation.',
		payload: ProcoreWebhookEventSchema,
	},
} as const;

/** Claims a Procore delivery by its body (Hub retries carry no Authorization header). */
export function matchProcoreWebhook(request: RawWebhookRequest): boolean {
	return isProcoreEvent(request);
}

/** The company an event happened in: every Procore event names it as `company_id`. */
export function matchProcoreTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const company = toExternalId(fieldOf(bodyOf(request), 'company_id'));
	if (!company || company.length > 32) return null;
	return { linkType: 'company_id', externalId: company };
}
