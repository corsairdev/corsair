import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import type { z } from 'zod';
import type { PhraseContext } from '../index';

/** A signed delivery older than this (by its signed `sent_at`) is refused as a replay. */
const MAX_AGE_MS = 60 * 60 * 1000;
const FUTURE_SKEW_MS = 5 * 60 * 1000;

function header(headers: RawWebhookRequest['headers'], name: string) {
	for (const [field, value] of Object.entries(headers)) {
		if (field.toLowerCase() !== name) continue;
		if (typeof value === 'string') return value;
		if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
	}
}

function rawText(value: unknown): string {
	if (value === undefined || value === null) return '';
	if (typeof value === 'string') return value;
	if (Buffer.isBuffer(value)) return value.toString('utf8');
	return JSON.stringify(value);
}

/** A delivery's body: the raw text when there is one, else the parsed payload. */
type Delivery = { rawBody?: unknown; payload?: unknown };

function bodyOf(request: Delivery): unknown {
	const source =
		request.rawBody !== undefined ? request.rawBody : request.payload;
	if (source !== null && typeof source === 'object' && !Buffer.isBuffer(source))
		return source;
	try {
		return JSON.parse(rawText(source));
	} catch {
		return undefined;
	}
}

/** The event a delivery names in its (signed) body, such as `translations:create`. */
export function phraseEventOf(request: Delivery): string | undefined {
	const body = bodyOf(request);
	if (body === null || typeof body !== 'object') return undefined;
	const event = (body as Record<string, unknown>).event;
	return typeof event === 'string' ? event : undefined;
}

/**
 * Checks `X-PhraseApp-Signature`: the HMAC-SHA256 of the raw body keyed with
 * the webhook's secret, base64-encoded (Phrase's Ruby and PHP examples,
 * https://support.phrase.com/hc/en-us/articles/5784125630620-Webhooks-Strings).
 * `secrets` may hold several secrets separated by whitespace, one per webhook.
 */
export function verifyPhraseSignature(
	rawBody: string,
	signature: string | undefined,
	secrets: string,
): boolean {
	const given = signature?.trim();
	if (!given) return false;
	const received = Buffer.from(given, 'base64');
	return secrets
		.split(/\s+/)
		.filter(Boolean)
		.some((secret) => {
			const expected = createHmac('sha256', secret)
				.update(rawBody, 'utf8')
				.digest();
			return (
				received.length === expected.length &&
				timingSafeEqual(received, expected)
			);
		});
}

/**
 * Phrase stamps `sent_at` as ISO 8601 or as "YYYY-MM-DD HH:MM:SS UTC" (the
 * keys:tags:batch_create schema). A delivery without it is not refused.
 */
function fresh(body: unknown): boolean {
	if (body === null || typeof body !== 'object') return false;
	const sentAt = (body as Record<string, unknown>).sent_at;
	if (sentAt === undefined || sentAt === null) return true;
	if (typeof sentAt !== 'string') return false;
	const iso = sentAt.replace(
		/^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2}) UTC$/,
		'$1T$2Z',
	);
	const time = Date.parse(iso);
	if (Number.isNaN(time)) return false;
	const age = Date.now() - time;
	return age <= MAX_AGE_MS && age >= -FUTURE_SKEW_MS;
}

/** Any delivery Phrase sends carries its event in X-PhraseApp-Event. */
export function matchPhraseWebhook(request: RawWebhookRequest) {
	return Boolean(header(request.headers, 'x-phraseapp-event'));
}

/**
 * Routes a delivery to the account whose stored project_id is the project the
 * delivery names (X30: the tenant's own id in the event). Phrase payloads name
 * the project, not the account. The signature is still checked with that
 * account's own secret.
 */
export function matchPhraseTenantWebhook(request: RawWebhookRequest) {
	if (!matchPhraseWebhook(request)) return null;
	const body = bodyOf({ rawBody: request.body, payload: request.body });
	if (body === null || typeof body !== 'object') return null;
	const project = (body as Record<string, unknown>).project;
	if (project === null || typeof project !== 'object') return null;
	const id = (project as Record<string, unknown>).id;
	return typeof id === 'string' && /^[a-f0-9]{32}$/.test(id)
		? { linkType: 'project_id', externalId: id }
		: null;
}

/** One webhook per Phrase event: verified, fresh, then parsed with its payload schema. */
export function webhook<S extends z.ZodType>(
	event: string,
	payload: S,
): CorsairWebhook<PhraseContext, unknown, z.output<S>> {
	return {
		match: (request) =>
			matchPhraseWebhook(request) &&
			phraseEventOf({ rawBody: request.body, payload: request.body }) === event,
		handler: async (ctx, request) => {
			const verified =
				request.hubVerified === true ||
				verifyPhraseSignature(
					rawText(request.rawBody),
					header(request.headers, 'x-phraseapp-signature'),
					ctx.key ?? '',
				);
			if (!verified) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Phrase webhook signature',
				};
			}
			const body = bodyOf(request);
			// Hub checks its own deliveries and may retry one later; a direct one must be recent.
			if (request.hubVerified !== true && !fresh(body)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Stale Phrase webhook delivery',
				};
			}
			const parsed = payload.safeParse(body);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid Phrase ${event} webhook body`,
				};
			}
			return { success: true, data: parsed.data };
		},
	};
}
