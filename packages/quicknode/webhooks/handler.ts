import { createHmac, timingSafeEqual } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import type { QuickNodeContext } from '../index';
import type { QuickNodeDelivery } from './events';
import { quicknodeDeliveryPayload } from './events';

/** A signed delivery older than this (by its signed X-QN-Timestamp) is refused as a replay. */
const MAX_AGE_MS = 60 * 60 * 1000;
const FUTURE_SKEW_MS = 5 * 60 * 1000;
/** A gzip stream starts with these two bytes. */
const GZIP_MAGIC = [0x1f, 0x8b];

function header(headers: RawWebhookRequest['headers'], name: string) {
	for (const [field, value] of Object.entries(headers)) {
		if (field.toLowerCase() !== name) continue;
		if (typeof value === 'string') return value;
		if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
	}
}

/**
 * The signed text of a delivery: QuickNode signs the uncompressed JSON, and a
 * delivery may arrive with `Content-Encoding: gzip`. Servers usually inflate it
 * already; a body that is still gzip bytes is inflated here.
 */
function rawText(value: unknown): string {
	if (value === undefined || value === null) return '';
	if (typeof value === 'string') return value;
	if (Buffer.isBuffer(value)) {
		if (value[0] === GZIP_MAGIC[0] && value[1] === GZIP_MAGIC[1]) {
			try {
				return gunzipSync(value).toString('utf8');
			} catch {
				return '';
			}
		}
		return value.toString('utf8');
	}
	return JSON.stringify(value);
}

/** A delivery's body: the raw text when there is one, else the parsed payload. */
type Delivery = { rawBody?: unknown; payload?: unknown };

function bodyOf(request: Delivery): { ok: boolean; value?: unknown } {
	const source =
		request.rawBody !== undefined ? request.rawBody : request.payload;
	if (
		source !== null &&
		typeof source === 'object' &&
		!Buffer.isBuffer(source)
	) {
		return { ok: true, value: source };
	}
	try {
		return { ok: true, value: JSON.parse(rawText(source)) };
	} catch {
		return { ok: false };
	}
}

/**
 * Checks `X-QN-Signature`: the hex HMAC-SHA256 of `nonce + timestamp + body`
 * (X-QN-Nonce, X-QN-Timestamp and the uncompressed JSON body), keyed with the
 * destination's security token. `secrets` may hold several tokens separated by
 * whitespace (while one is being rotated).
 */
export function verifyQuickNodeSignature(
	rawBody: string,
	headers: { nonce?: string; timestamp?: string; signature?: string },
	secrets: string,
): boolean {
	const { nonce, timestamp } = headers;
	const digest = headers.signature?.trim();
	if (!nonce || !timestamp || !digest || !/^[0-9a-f]{64}$/i.test(digest)) {
		return false;
	}
	const received = Buffer.from(digest, 'hex');
	return secrets
		.split(/\s+/)
		.filter(Boolean)
		.some((secret) => {
			const expected = createHmac('sha256', secret)
				.update(nonce + timestamp + rawBody, 'utf8')
				.digest();
			return (
				received.length === expected.length &&
				timingSafeEqual(received, expected)
			);
		});
}

/** X-QN-Timestamp is when QuickNode signed the delivery (Unix seconds, part of what it signs). */
function fresh(timestamp: string | undefined): boolean {
	if (!timestamp || !/^\d{1,13}$/.test(timestamp)) return false;
	const age = Date.now() - Number(timestamp) * 1000;
	return age <= MAX_AGE_MS && age >= -FUTURE_SKEW_MS;
}

/**
 * A QuickNode Streams or Webhooks delivery: signed deliveries carry X-QN-Nonce
 * and X-QN-Timestamp (Hub keeps both on its retries; X-QN-Signature it does
 * not), and every Streams delivery carries Stream-Id.
 */
export function matchQuickNodeWebhook(request: RawWebhookRequest) {
	return (
		(Boolean(header(request.headers, 'x-qn-nonce')) &&
			Boolean(header(request.headers, 'x-qn-timestamp'))) ||
		Boolean(header(request.headers, 'stream-id'))
	);
}

function text(value: unknown) {
	return typeof value === 'string' && value ? value : undefined;
}

function count(value: unknown) {
	const number = typeof value === 'string' ? Number(value) : value;
	return typeof number === 'number' && Number.isFinite(number)
		? number
		: undefined;
}

/** The stream a delivery names: its Stream-* and Batch-* headers, else the body's `metadata`. */
function deliveryOf(
	headers: RawWebhookRequest['headers'],
	payload: unknown,
): QuickNodeDelivery {
	const metadata =
		payload !== null &&
		typeof payload === 'object' &&
		!Array.isArray(payload) &&
		typeof (payload as { metadata?: unknown }).metadata === 'object'
			? ((payload as { metadata?: Record<string, unknown> }).metadata ?? {})
			: {};
	const pick = (name: string, field: string) =>
		text(header(headers, name)) ?? text(metadata[field]);
	return {
		streamId: pick('stream-id', 'stream_id'),
		streamName: pick('stream-name', 'stream_name'),
		network: pick('stream-network', 'network'),
		dataset: pick('stream-dataset', 'dataset'),
		batchStartRange:
			count(header(headers, 'batch-start-range')) ??
			count(metadata.batch_start_range),
		batchEndRange:
			count(header(headers, 'batch-end-range')) ??
			count(metadata.batch_end_range),
		payload,
	};
}

/** Every QuickNode delivery: verified with the account's webhook secret, fresh, then parsed. */
export function deliveryWebhook(): CorsairWebhook<
	QuickNodeContext,
	unknown,
	QuickNodeDelivery
> {
	return {
		match: matchQuickNodeWebhook,
		handler: async (ctx, request) => {
			const nonce = header(request.headers, 'x-qn-nonce');
			const timestamp = header(request.headers, 'x-qn-timestamp');
			const verified =
				request.hubVerified === true ||
				verifyQuickNodeSignature(
					rawText(request.rawBody),
					{
						nonce,
						timestamp,
						signature: header(request.headers, 'x-qn-signature'),
					},
					ctx.key ?? '',
				);
			if (!verified) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid QuickNode webhook signature',
				};
			}
			// Hub checks its own deliveries and may retry one later; a direct one must be recent.
			if (request.hubVerified !== true && !fresh(timestamp)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Stale QuickNode webhook delivery',
				};
			}
			const body = bodyOf(request);
			const parsed = body.ok
				? quicknodeDeliveryPayload.safeParse(
						deliveryOf(request.headers, body.value),
					)
				: undefined;
			if (!parsed?.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid QuickNode webhook body',
				};
			}
			return { success: true, data: parsed.data };
		},
	};
}
