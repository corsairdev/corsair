import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import type { z } from 'zod';
import type { SnykContext } from '../index';

/** Snyk's webhook User-Agent: `Snyk-Webhooks/<build>`. */
const USER_AGENT = /^Snyk-Webhooks\//;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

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
 * The event a delivery carries: the `X-Snyk-Event` header without its payload
 * version (`project_snapshot/v0` is `project_snapshot`). Without the header,
 * the body tells the two documented events apart: a snapshot names a
 * `project` and an `org`, a ping only its `webhookId`.
 */
export function snykEventOf(
	request: Delivery & { headers?: RawWebhookRequest['headers'] },
): string | undefined {
	const named = request.headers
		? header(request.headers, 'x-snyk-event')
		: undefined;
	if (named) return named.trim().split('/')[0] || undefined;
	const body = bodyOf(request);
	if (!body) return undefined;
	if (typeof body.project === 'object' && typeof body.org === 'object') {
		return 'project_snapshot';
	}
	if (typeof body.webhookId === 'string') return 'ping';
	return undefined;
}

/**
 * Checks `X-Hub-Signature`: `sha256=` and the hex HMAC-SHA256 of the raw body
 * keyed with the webhook's secret ("Validation and versioning of payloads").
 * `secrets` may hold several, separated by whitespace (one per webhook).
 */
export function verifySnykSignature(
	rawBody: string,
	signature: string | undefined,
	secrets: string,
): boolean {
	const match = /^sha256=([0-9a-f]{64})$/i.exec(signature?.trim() ?? '');
	if (!match?.[1]) return false;
	const received = Buffer.from(match[1], 'hex');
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

/** Every Snyk delivery carries X-Snyk-Event and Snyk's webhook User-Agent. */
export function matchSnykWebhook(request: RawWebhookRequest) {
	return (
		Boolean(header(request.headers, 'x-snyk-event')) ||
		USER_AGENT.test(header(request.headers, 'user-agent') ?? '')
	);
}

/**
 * Routes a delivery to the account whose stored `org_id` is the organization
 * the snapshot names (`org.id`). The signature is still checked with that
 * account's own secret. A ping names no organization, so it runs under the
 * tenant the webhook URL names (or the default tenant).
 */
export function matchSnykTenantWebhook(request: RawWebhookRequest) {
	if (!matchSnykWebhook(request)) return null;
	const org = bodyOf({ rawBody: request.body, payload: request.body })?.org;
	const id =
		org !== null && typeof org === 'object'
			? (org as Record<string, unknown>).id
			: undefined;
	return typeof id === 'string' && UUID.test(id)
		? { linkType: 'org_id', externalId: id }
		: null;
}

/**
 * One webhook per Snyk event: the signature checked, then the body parsed
 * with its payload schema. Snyk signs only the body: `X-Snyk-Timestamp` is not
 * signed, so a delivery's age cannot be checked.
 */
export function webhook<S extends z.ZodType>(
	event: string,
	payload: S,
): CorsairWebhook<SnykContext, unknown, z.output<S>> {
	return {
		match: (request) =>
			snykEventOf({
				rawBody: request.body,
				payload: request.body,
				headers: request.headers,
			}) === event,
		handler: async (ctx, request) => {
			const verified =
				request.hubVerified === true ||
				verifySnykSignature(
					rawText(request.rawBody),
					header(request.headers, 'x-hub-signature'),
					ctx.key ?? '',
				);
			if (!verified) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Snyk webhook signature',
				};
			}
			const parsed = payload.safeParse(bodyOf(request));
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid Snyk ${event} webhook body`,
				};
			}
			return { success: true, data: parsed.data };
		},
	};
}
