import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { PylonContext } from '../index';

// Pylon webhooks (docs.usepylon.com/pylon-docs/developer/webhooks):
// - An admin creates a webhook (Settings > Integrations & dev > Webhooks) and a
//   trigger or macro with a "Send webhook" action. The body is the JSON payload
//   written in that action, with template variables filled in: every value
//   arrives as a string, lists as one comma-separated string, missing values
//   as "". A test from a saved webhook sends `{"data":{"type":"ping"}}`.
// - Each delivery carries `X-Pylon-Timestamp` (Unix seconds) and
//   `X-Pylon-Signature-V2`, the hex HMAC-SHA256 of `<timestamp>.<raw body>`
//   keyed with the webhook's secret (shown once, at creation). The legacy
//   `X-Pylon-Signature` signs only the body, so a captured request verifies
//   forever; it is not accepted here.
// - Each webhook has its own secret and a delivery does not name its webhook,
//   so the stored secret may list several (separated by spaces, commas or new
//   lines): a delivery is accepted when the signature matches any of them.
// - Pylon counts any status below 400 as delivered and retries a failure
//   twice (after about 4 and 8 seconds), each retry signed afresh.

/** The longest gap between the signed timestamp and now, either way. */
const MAX_SKEW_SECONDS = 5 * 60;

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

function parseBody(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

/** The secrets in a stored webhook secret: one per webhook. */
export function pylonWebhookSecrets(secret: string): string[] {
	return secret.split(/[\s,]+/).filter(Boolean);
}

/**
 * Checks `X-Pylon-Signature-V2` against every secret in `secret`: true when
 * it matches one and `X-Pylon-Timestamp` is within five minutes of now.
 */
export function verifyPylonSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
): boolean {
	const signature = header(request.headers, 'x-pylon-signature-v2')?.trim();
	const timestamp = header(request.headers, 'x-pylon-timestamp')?.trim();
	const secrets = pylonWebhookSecrets(secret ?? '');
	if (!signature || !timestamp || !secrets.length) return false;
	if (request.rawBody === undefined || !/^\d{1,12}$/.test(timestamp)) {
		return false;
	}
	if (!/^[0-9a-f]{64}$/i.test(signature)) return false;
	const age = Math.floor(Date.now() / 1000) - Number(timestamp);
	if (Math.abs(age) > MAX_SKEW_SECONDS) return false;
	const expected = Buffer.from(signature, 'hex');
	return secrets.some((key) =>
		timingSafeEqual(
			createHmac('sha256', key)
				.update(`${timestamp}.`)
				.update(request.rawBody ?? '')
				.digest(),
			expected,
		),
	);
}

/**
 * The payload an admin wrote in the "Send webhook" action: any JSON object.
 * Template values arrive as strings; nested objects are kept as written.
 */
const deliveryPayload = z.record(z.string(), z.unknown());

const delivery: CorsairWebhook<
	PylonContext,
	unknown,
	z.output<typeof deliveryPayload>
> = {
	match: (request) => matchPylonDelivery(request),
	handler: async (ctx, request) => {
		if (
			request.hubVerified !== true &&
			!verifyPylonSignature(request, ctx.key)
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Pylon signature',
			};
		}
		const parsed = deliveryPayload.safeParse(
			parseBody(request.rawBody ?? request.payload),
		);
		if (!parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Pylon webhook body is not a JSON object',
			};
		}
		return { success: true, data: parsed.data };
	},
};

export const pylonWebhooksNested = {
	webhooks: { delivery },
};

/**
 * The event's own match: a request carrying `X-Pylon-Timestamp`. It never
 * needs the signature header, which Hub does not store, so a Hub retry (sent
 * with the plugin named and without that header) still matches; the handler
 * refuses it unless Hub verified it.
 */
export function matchPylonDelivery(request: RawWebhookRequest): boolean {
	return header(request.headers, 'x-pylon-timestamp') !== undefined;
}

/**
 * The plugin-level matcher, used only when no plugin is named: a request
 * Pylon signed carries `X-Pylon-Timestamp` and a signature header. Unsigned
 * test sends (made while a webhook is still being created) have neither and
 * are left to other routes.
 */
export function matchPylonWebhook(request: RawWebhookRequest): boolean {
	return (
		header(request.headers, 'x-pylon-timestamp') !== undefined &&
		(header(request.headers, 'x-pylon-signature-v2') !== undefined ||
			header(request.headers, 'x-pylon-signature') !== undefined)
	);
}

export const pylonWebhookSchemas = {
	'webhooks.delivery': {
		description:
			'Pylon sent a webhook from a trigger or macro "Send webhook" action. The payload is the JSON the action defines, with every template value as a string (lists comma-separated, missing values empty). A test from a saved webhook sends `{"data":{"type":"ping"}}`.',
		payload: deliveryPayload,
	},
} as const;
