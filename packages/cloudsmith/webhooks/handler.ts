import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import type { z } from 'zod';
import type { CloudsmithContext } from '../index';

/** A signed delivery older than this (by its signed `meta.attempt_at`) is refused as a replay. */
const MAX_AGE_MS = 60 * 60 * 1000;
const FUTURE_SKEW_MS = 5 * 60 * 1000;

/** Cloudsmith's User-Agent names the workspace, repository and webhook: `Cloudsmith-Webhook/<workspace>/<repo>/<webhook>`. */
const USER_AGENT = /^Cloudsmith-Webhook\/([^/\s]+)\//;
const WORKSPACE_SLUG = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,127}$/;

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

function bodyOf(request: Delivery): Record<string, unknown> | undefined {
	const source =
		request.rawBody !== undefined ? request.rawBody : request.payload;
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

function metaOf(body: Record<string, unknown> | undefined) {
	const meta = body?.meta;
	return meta !== null && typeof meta === 'object'
		? (meta as Record<string, unknown>)
		: undefined;
}

/** The event a delivery names in its (signed) body: `meta.event_id`, such as `package.synced`. */
export function cloudsmithEventOf(request: Delivery): string | undefined {
	const event = metaOf(bodyOf(request))?.event_id;
	return typeof event === 'string' ? event : undefined;
}

/**
 * Checks `X-Cloudsmith-Signature`: `sha1=` and the hex HMAC-SHA1 of the raw
 * body keyed with the webhook's signature key (Cloudsmith's docs show the
 * digest without the prefix; live deliveries carry it, and a bare digest is
 * accepted too). `secrets` may hold several keys separated by whitespace, one
 * per webhook.
 */
export function verifyCloudsmithSignature(
	rawBody: string,
	signature: string | undefined,
	secrets: string,
): boolean {
	const digest = signature?.trim().replace(/^sha1=/i, '');
	if (!digest || !/^[0-9a-f]{40}$/i.test(digest)) return false;
	const received = Buffer.from(digest, 'hex');
	return secrets
		.split(/\s+/)
		.filter(Boolean)
		.some((secret) => {
			const expected = createHmac('sha1', secret)
				.update(rawBody, 'utf8')
				.digest();
			return (
				received.length === expected.length &&
				timingSafeEqual(received, expected)
			);
		});
}

/** `meta.attempt_at` is when Cloudsmith sent this attempt (ISO 8601, signed with the body). */
function fresh(body: Record<string, unknown> | undefined): boolean {
	const attemptAt = metaOf(body)?.attempt_at;
	if (typeof attemptAt !== 'string') return false;
	const time = Date.parse(attemptAt);
	if (Number.isNaN(time)) return false;
	const age = Date.now() - time;
	return age <= MAX_AGE_MS && age >= -FUTURE_SKEW_MS;
}

/** Any delivery Cloudsmith sends carries X-Cloudsmith-Event and its webhook User-Agent. */
export function matchCloudsmithWebhook(request: RawWebhookRequest) {
	return (
		Boolean(header(request.headers, 'x-cloudsmith-event')) ||
		USER_AGENT.test(header(request.headers, 'user-agent') ?? '')
	);
}

/**
 * Routes a delivery to the account whose stored workspace is the workspace the
 * delivery names (X30: the tenant's own id in the event): `data.namespace` in
 * package events, else the User-Agent (`ping` names no workspace in its body).
 * The signature is still checked with that account's own key.
 */
export function matchCloudsmithTenantWebhook(request: RawWebhookRequest) {
	if (!matchCloudsmithWebhook(request)) return null;
	const body = bodyOf({ rawBody: request.body, payload: request.body });
	const data = body?.data;
	const namespace =
		data !== null && typeof data === 'object'
			? (data as Record<string, unknown>).namespace
			: undefined;
	const workspace =
		typeof namespace === 'string'
			? namespace
			: USER_AGENT.exec(header(request.headers, 'user-agent') ?? '')?.[1];
	return workspace && WORKSPACE_SLUG.test(workspace)
		? { linkType: 'workspace', externalId: workspace }
		: null;
}

/** One webhook per Cloudsmith event: verified, fresh, then parsed with its payload schema. */
export function webhook<S extends z.ZodType>(
	event: string,
	payload: S,
): CorsairWebhook<CloudsmithContext, unknown, z.output<S>> {
	return {
		// The event is in the signed body (X49: no header Hub strips is needed).
		match: (request) =>
			cloudsmithEventOf({ rawBody: request.body, payload: request.body }) ===
			event,
		handler: async (ctx, request) => {
			const verified =
				request.hubVerified === true ||
				verifyCloudsmithSignature(
					rawText(request.rawBody),
					header(request.headers, 'x-cloudsmith-signature'),
					ctx.key ?? '',
				);
			if (!verified) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Cloudsmith webhook signature',
				};
			}
			const body = bodyOf(request);
			// Hub checks its own deliveries and may retry one later; a direct one must be recent.
			if (request.hubVerified !== true && !fresh(body)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Stale Cloudsmith webhook delivery',
				};
			}
			const parsed = payload.safeParse(body);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid Cloudsmith ${event} webhook body`,
				};
			}
			return { success: true, data: parsed.data };
		},
	};
}
