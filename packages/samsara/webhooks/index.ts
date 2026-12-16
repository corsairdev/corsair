import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { toExternalId } from 'corsair/core';
import { z } from 'zod';
import type { SamsaraContext } from '../index';

// Samsara signs every delivery (developers.samsara.com/docs/webhooks#webhook-signatures):
// `X-Samsara-Signature: v1=<hex>`, the HMAC-SHA256 of `v1:<X-Samsara-Timestamp>:<raw body>`
// keyed by the webhook's secret key, which the dashboard shows base64 encoded. Each
// webhook has its own secret, so a tenant stores one per line. Matching reads the body;
// routing reads `X-Samsara-Org-Id`, a header Hub stores with a delivery, or the body's org id.

const SIGNATURE = 'x-samsara-signature';
const TIMESTAMP = 'x-samsara-timestamp';
const ORG = 'x-samsara-org-id';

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

/** The secret keys a tenant stores, one per webhook (one per line; base64 as the dashboard shows them). */
export function samsaraWebhookSecrets(secret: string): string[] {
	return secret
		.split(/[\r\n]+/)
		.map((value) => value.trim())
		.filter(Boolean);
}

/**
 * Checks `X-Samsara-Signature` against `v1=` + hex HMAC-SHA256 of
 * `v1:<timestamp>:<raw body>` for each stored secret key (base64-decoded),
 * in constant time. Any other prefix is not Samsara's.
 */
export function verifySamsaraSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
): boolean {
	const signature = header(request.headers, SIGNATURE)?.trim();
	const timestamp = header(request.headers, TIMESTAMP)?.trim();
	const keys = samsaraWebhookSecrets(secret ?? '');
	if (
		!signature?.startsWith('v1=') ||
		!timestamp ||
		!/^\d{1,13}$/.test(timestamp) ||
		!keys.length ||
		request.rawBody === undefined
	) {
		return false;
	}
	const sent = signature.slice(3);
	if (!/^[0-9a-f]{64}$/i.test(sent)) return false;
	const given = Buffer.from(sent, 'hex');
	let matched = false;
	for (const key of keys) {
		const digest = createHmac('sha256', Buffer.from(key, 'base64'))
			.update(`v1:${timestamp}:${request.rawBody}`)
			.digest();
		// Every key is tried, so the time taken doesn't say which one matched.
		if (timingSafeEqual(given, digest)) matched = true;
	}
	return matched;
}

/**
 * A Samsara delivery: an alert (`eventType: "Alert"`, details in `event`), a
 * dashboard test (`Ping`), or a Webhooks 2.0 event (`AddressCreated`,
 * `DriverUpdated`, ..., details in `data`). The full payload is kept.
 */
export const SamsaraWebhookEventSchema = z.looseObject({
	eventId: z.string(),
	eventType: z.string(),
	eventMs: z.number().optional(),
	eventTime: z.string().optional(),
	orgId: z.union([z.number(), z.string()]).optional(),
	webhookId: z.union([z.number(), z.string()]).optional(),
	event: z.record(z.string(), z.unknown()).optional(),
	data: z.unknown().optional(),
});

export type SamsaraWebhookEvent = z.output<typeof SamsaraWebhookEventSchema>;

function isSamsaraEvent(request: BodySource): boolean {
	const body = bodyOf(request);
	return (
		typeof fieldOf(body, 'eventId') === 'string' &&
		typeof fieldOf(body, 'eventType') === 'string'
	);
}

const received: CorsairWebhook<SamsaraContext, unknown, SamsaraWebhookEvent> = {
	match: (request) => isSamsaraEvent(request),
	handler: async (ctx, request) => {
		if (
			request.hubVerified !== true &&
			!verifySamsaraSignature(request, ctx.key)
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Samsara signature',
			};
		}
		const parsed = SamsaraWebhookEventSchema.safeParse(bodyOf(request));
		if (!parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Samsara event',
			};
		}
		return { success: true, data: parsed.data };
	},
};

export const samsaraWebhooksNested = {
	events: { received },
};

export const samsaraWebhookSchemas = {
	'events.received': {
		description:
			'A Samsara webhook delivery: an alert (`eventType: "Alert"`, details in `event`), a dashboard test (`Ping`) or a Webhooks 2.0 event such as `AddressCreated` or `DriverUpdated` (details in `data`).',
		payload: SamsaraWebhookEventSchema,
	},
} as const;

/** Claims a Samsara delivery by its body (Hub retries carry no signature header). */
export function matchSamsaraWebhook(request: RawWebhookRequest): boolean {
	return isSamsaraEvent(request);
}

/** The org a delivery belongs to: `X-Samsara-Org-Id`, else the body's `orgId` or `event.orgId`. */
export function matchSamsaraTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const body = bodyOf(request);
	const org =
		toExternalId(header(request.headers, ORG)) ??
		toExternalId(fieldOf(body, 'orgId')) ??
		toExternalId(fieldOf(fieldOf(body, 'event'), 'orgId'));
	if (!org || org.length > 32) return null;
	return { linkType: 'org_id', externalId: org };
}
