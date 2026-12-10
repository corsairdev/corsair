import { AuthMissingError } from 'corsair/core';

/** The Attentive API host; v1 and v2 routes carry their version in the path. */
export const ATTENTIVE_API_BASE = 'https://api.attentivemobile.com';

export type AttentiveCallContext = { key: string };

/**
 * The base URL and headers of a call: the API key (Attentive > Marketplace >
 * Create app > the app's API key) or an OAuth access token, as a Bearer token.
 */
export async function attentiveTarget(ctx: AttentiveCallContext): Promise<{
	base: string;
	headers: Record<string, string>;
	secrets: string[];
}> {
	if (!ctx.key) throw new AuthMissingError('attentive', 'api_key');
	return {
		base: ATTENTIVE_API_BASE,
		headers: { Authorization: `Bearer ${ctx.key}` },
		secrets: [ctx.key],
	};
}

// `unknown` because an error body is untrusted provider JSON, narrowed below.
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// `unknown` because each field is untrusted provider JSON.
function textOf(value: unknown): string | undefined {
	return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

/**
 * Attentive's error bodies: v1 `{ error: { id, message } }`, v2 `{ message,
 * errorId }`, privacy `{ error: "..." }`, SCIM `{ detail, status }`. The
 * reason is the message, with the error id for Attentive support (Y10, Y51).
 */
// `unknown` because the body is untrusted provider JSON.
export function attentiveVendorReason(body: unknown): string | undefined {
	if (!isRecord(body)) return undefined;
	if (isRecord(body.error)) {
		const message = textOf(body.error.message);
		const id =
			typeof body.error.id === 'number' || typeof body.error.id === 'string'
				? body.error.id
				: undefined;
		if (message) return id === undefined ? message : `${message} (error ${id})`;
	}
	const message =
		textOf(body.error) ?? textOf(body.message) ?? textOf(body.detail);
	if (!message) return undefined;
	const id = typeof body.errorId === 'number' ? body.errorId : undefined;
	return id === undefined ? message : `${message} (error ${id})`;
}

/** Attentive documents per-route rate limits but no reset header; a Retry-After is read by the client. */
export function attentiveRetryAfterMs(_headers: Headers): number | undefined {
	return undefined;
}
