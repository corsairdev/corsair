import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import type { z } from 'zod';
import type { DbtcloudContext } from '../index';

/** dbt Cloud's webhook subscription ids (`wsu_...`) and event ids (`wev_...`). */
const SUBSCRIPTION_ID = /^wsu_[A-Za-z0-9]+$/;
const EVENT_ID = /^wev_[A-Za-z0-9]+$/;

function header(headers: RawWebhookRequest['headers'], name: string) {
	for (const [field, value] of Object.entries(headers)) {
		if (field.toLowerCase() !== name) continue;
		if (typeof value === 'string') return value;
		if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
	}
}

// `unknown` because a delivery's body is a string, a Buffer or parsed JSON.
function rawText(value: unknown): string {
	if (value === undefined || value === null) return '';
	if (typeof value === 'string') return value;
	if (Buffer.isBuffer(value)) return value.toString('utf8');
	return JSON.stringify(value);
}

/** A delivery's body: the raw text when there is one, else the parsed payload. */
type Delivery = { rawBody?: unknown; payload?: unknown };

function bodyOf(request: Delivery): Record<string, unknown> | undefined {
	const source =
		request.rawBody !== undefined ? request.rawBody : request.payload;
	// `unknown` because the body is untrusted JSON until a payload schema parses it.
	let body: unknown = source;
	if (
		source === null ||
		typeof source !== 'object' ||
		Buffer.isBuffer(source)
	) {
		try {
			body = JSON.parse(rawText(source));
		} catch {
			return undefined;
		}
	}
	return body !== null && typeof body === 'object' && !Array.isArray(body)
		? (body as Record<string, unknown>)
		: undefined;
}

/**
 * The event a delivery carries (`job.run.completed`), when the body has the
 * shape of a dbt Cloud job event: an `eventType`, a numeric `accountId`, the
 * `wsu_` subscription id and the `wev_` event id. Anything else is not a dbt
 * Cloud delivery.
 */
export function dbtcloudEventOf(request: Delivery): string | undefined {
	const body = bodyOf(request);
	if (!body) return undefined;
	if (
		typeof body.eventType !== 'string' ||
		typeof body.accountId !== 'number' ||
		typeof body.webhookId !== 'string' ||
		!SUBSCRIPTION_ID.test(body.webhookId) ||
		typeof body.eventId !== 'string' ||
		!EVENT_ID.test(body.eventId)
	) {
		return undefined;
	}
	return body.eventType;
}

/**
 * Checks the `Authorization` header: the hex HMAC-SHA256 of the raw body keyed
 * with the webhook's secret (the `hmac_secret` webhooks.create returned; "Validate
 * a webhook"). The secret is used whole, as stored (Y90).
 */
export function verifyDbtcloudSignature(
	rawBody: string,
	signature: string | undefined,
	secret: string,
): boolean {
	const hex = signature?.trim() ?? '';
	if (!secret || !/^[0-9a-f]{64}$/i.test(hex)) return false;
	const received = Buffer.from(hex, 'hex');
	const expected = createHmac('sha256', secret)
		.update(rawBody, 'utf8')
		.digest();
	return (
		received.length === expected.length && timingSafeEqual(received, expected)
	);
}

/** A dbt Cloud delivery: a job event body, signed in the `Authorization` header. */
export function matchDbtcloudWebhook(request: RawWebhookRequest) {
	return (
		Boolean(header(request.headers, 'authorization')) &&
		dbtcloudEventOf({ rawBody: request.body, payload: request.body }) !==
			undefined
	);
}

/**
 * Routes a delivery to the connected account whose stored `account_id` is the
 * dbt Cloud account the event names (`accountId`). The signature is still
 * checked with that account's own secret.
 */
export function matchDbtcloudTenantWebhook(request: RawWebhookRequest) {
	if (!matchDbtcloudWebhook(request)) return null;
	const account = bodyOf({
		rawBody: request.body,
		payload: request.body,
	})?.accountId;
	return typeof account === 'number' &&
		Number.isSafeInteger(account) &&
		account > 0
		? { linkType: 'account_id', externalId: String(account) }
		: null;
}

/**
 * One webhook per dbt Cloud event: the signature checked, then the body
 * parsed with its payload schema. dbt retries a failed delivery five times
 * with the same `eventId`, so a handler that must act once can skip ids it
 * has seen.
 */
export function webhook<S extends z.ZodType>(
	event: string,
	payload: S,
): CorsairWebhook<DbtcloudContext, unknown, z.output<S>> {
	return {
		match: (request) =>
			dbtcloudEventOf({ rawBody: request.body, payload: request.body }) ===
			event,
		handler: async (ctx, request) => {
			// No secret stored is our side's fault: a 5xx makes dbt retry the
			// delivery, which then verifies once the secret is saved (Y96).
			if (request.hubVerified !== true && !ctx.key) {
				return {
					success: false,
					statusCode: 503,
					error: 'No dbt Cloud webhook secret is stored for this account',
				};
			}
			const verified =
				request.hubVerified === true ||
				verifyDbtcloudSignature(
					rawText(request.rawBody),
					header(request.headers, 'authorization'),
					ctx.key ?? '',
				);
			if (!verified) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid dbt Cloud webhook signature',
				};
			}
			const parsed = payload.safeParse(bodyOf(request));
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid dbt Cloud ${event} webhook body`,
				};
			}
			return { success: true, data: parsed.data };
		},
	};
}
