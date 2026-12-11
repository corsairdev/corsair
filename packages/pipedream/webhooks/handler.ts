import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import type { z } from 'zod';
import type { PipedreamContext } from '../index';

/** Pipedream's project ids (`proj_...`). */
const PROJECT_ID = /^proj_[A-Za-z0-9]+$/;

/**
 * How old a signature may be. Pipedream's docs check deliveries against a
 * five-minute window ("Preventing replay attacks"); one signed more than five
 * minutes in the future is refused too.
 */
export const PIPEDREAM_SIGNATURE_TOLERANCE_SECONDS = 300;

function header(headers: RawWebhookRequest['headers'], name: string) {
	for (const [field, value] of Object.entries(headers)) {
		if (field.toLowerCase() !== name) continue;
		if (typeof value === 'string') return value;
		if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
	}
}

function queryValue(
	query: RawWebhookRequest['query'],
	name: string,
): string | undefined {
	const value = query?.[name];
	if (typeof value === 'string') return value;
	if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
}

// `unknown` because a delivery's body is a string, a Buffer or parsed JSON.
function rawText(value: unknown): string {
	if (value === undefined || value === null) return '';
	if (typeof value === 'string') return value;
	if (Buffer.isBuffer(value)) return value.toString('utf8');
	return JSON.stringify(value);
}

/**
 * `x-pd-signature: t=1616000000,v1=<hex>`: the timestamp and each v1
 * signature (a header may carry several while a key is being replaced).
 */
export function parsePipedreamSignature(
	value: string | undefined,
): { timestamp: number; signatures: string[] } | undefined {
	if (!value) return undefined;
	let timestamp: number | undefined;
	const signatures: string[] = [];
	for (const part of value.split(',')) {
		const at = part.indexOf('=');
		if (at < 0) continue;
		const name = part.slice(0, at).trim();
		const said = part.slice(at + 1).trim();
		if (name === 't' && /^\d{1,12}$/.test(said)) timestamp = Number(said);
		if (name === 'v1' && /^[0-9a-f]{64}$/i.test(said)) signatures.push(said);
	}
	return timestamp !== undefined && signatures.length > 0
		? { timestamp, signatures }
		: undefined;
}

/**
 * Checks `x-pd-signature` (Pipedream "Webhook signatures"): the hex
 * HMAC-SHA256 of `{t}.{raw body}` keyed with the webhook's signing key. The
 * key is used whole, as stored (Y90), and the timestamp must be within five
 * minutes of now.
 */
export function verifyPipedreamSignature(
	rawBody: string,
	signature: string | undefined,
	signingKey: string,
	nowSeconds: number = Math.floor(Date.now() / 1000),
): boolean {
	const parsed = parsePipedreamSignature(signature);
	if (!signingKey || !parsed) return false;
	if (
		Math.abs(nowSeconds - parsed.timestamp) >
		PIPEDREAM_SIGNATURE_TOLERANCE_SECONDS
	) {
		return false;
	}
	const expected = createHmac('sha256', signingKey)
		.update(`${parsed.timestamp}.${rawBody}`, 'utf8')
		.digest();
	return parsed.signatures.some((hex) => {
		const received = Buffer.from(hex, 'hex');
		return (
			received.length === expected.length && timingSafeEqual(received, expected)
		);
	});
}

/** The Connect project a delivery's webhook URL names (`?project_id=proj_...`). */
function projectOf(request: RawWebhookRequest): string | undefined {
	const project = queryValue(request.query, 'project_id')?.trim();
	return project && PROJECT_ID.test(project) ? project : undefined;
}

/**
 * A Pipedream trigger delivery: signed in `x-pd-signature`, or sent to a
 * webhook URL that names a Connect project. The body is the trigger's own
 * event, so it says nothing about Pipedream.
 */
export function matchPipedreamWebhook(request: RawWebhookRequest) {
	return (
		parsePipedreamSignature(header(request.headers, 'x-pd-signature')) !==
			undefined || projectOf(request) !== undefined
	);
}

/**
 * Routes a delivery to the connected account whose stored `project_id` is
 * the project its webhook URL names (`?project_id=proj_...`): Pipedream's
 * event body names no account (X55). The signature is still checked with
 * that account's own signing key.
 */
export function matchPipedreamTenantWebhook(request: RawWebhookRequest) {
	const project = projectOf(request);
	return project ? { linkType: 'project_id', externalId: project } : null;
}

/** A delivery's body: the raw text when there is one, else the parsed payload. */
type Delivery = { rawBody?: unknown; payload?: unknown };

// `unknown` because the body is untrusted JSON until the payload schema parses it.
function bodyOf(request: Delivery): unknown {
	if (request.rawBody === undefined) return request.payload;
	try {
		return JSON.parse(rawText(request.rawBody));
	} catch {
		return undefined;
	}
}

/**
 * The webhook for trigger events: the signature checked, then the body (the
 * trigger's emitted event) parsed with its payload schema. Every delivery is
 * the same kind of event, so the match needs no header (X49).
 */
export function webhook<S extends z.ZodType>(
	event: string,
	payload: S,
): CorsairWebhook<PipedreamContext, unknown, z.output<S>> {
	return {
		match: () => true,
		handler: async (ctx, request) => {
			// No signing key stored is our side's fault: a 5xx says the delivery
			// failed here, not that it was forged (Y96).
			if (request.hubVerified !== true && !ctx.key) {
				return {
					success: false,
					statusCode: 503,
					error: 'No Pipedream webhook signing key is stored for this account',
				};
			}
			const verified =
				request.hubVerified === true ||
				verifyPipedreamSignature(
					rawText(request.rawBody),
					header(request.headers, 'x-pd-signature'),
					ctx.key ?? '',
				);
			if (!verified) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid or expired Pipedream webhook signature',
				};
			}
			const parsed = payload.safeParse(bodyOf(request));
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid Pipedream ${event} webhook body`,
				};
			}
			return { success: true, data: parsed.data };
		},
	};
}
