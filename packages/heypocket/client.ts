import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { z } from 'zod';

/**
 * Pocket's API lives on two hosts, both signed with `Authorization: Bearer
 * pk_...` (https://docs.heypocketai.com/docs/api):
 *
 * - `public`: https://public.heypocketai.com/api/v1, the Public API
 *   (`/public/recordings`, `/public/search`, `/public/tags`, ...). A user key
 *   reads the user's own recordings; an organization key reads the org's users.
 * - `org`: https://production.heypocketai.com/api/v1, the Organization API
 *   (`/organization/{orgId}/...`). The docs show the public host in their
 *   examples, but that host answers 404 for every organization route; the
 *   Pocket web app calls this one (checked live 12-01).
 */
export const POCKET_HOSTS = {
	public: 'https://public.heypocketai.com/api/v1',
	org: 'https://production.heypocketai.com/api/v1',
} as const;

export type PocketHost = keyof typeof POCKET_HOSTS;

const NO_DEK_ERROR_PATTERN = /no dek found/i;

/**
 * Reads a stored value. `ctx.keys.get_*()` throws, rather than returning
 * null, when the account has no DEK at all: a valid state for an account that
 * passes the key in plugin options.
 */
export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		const value = await getter();
		return value ?? undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

/**
 * Core retries a 429 three times, honouring `Retry-After`, with a backoff of
 * 1, 2 and 4 seconds when the header is missing.
 */
const RATE_LIMIT: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

/**
 * Path values are ids. Core's default encodeURI keeps `/` and `..`, so a value
 * like `../keys` would reach a different route than the one asked for.
 */
export function encodePocketPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Pocket path value');
	}
	return encodeURIComponent(value);
}

function configFor(host: PocketHost, key: string): OpenAPIConfig {
	return {
		BASE: POCKET_HOSTS[host],
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		ENCODE_PATH: encodePocketPathValue,
		TIMEOUT: 60_000,
		HEADERS: {
			Accept: 'application/json',
			Authorization: `Bearer ${key}`,
		},
	};
}

/** Pocket's error bodies: `{ success: false, error, error_code }` or `{ error, code }`. */
export function pocketErrorMessage(status: number, body: unknown): string {
	let reason: string | undefined;
	if (typeof body === 'object' && body !== null && !Array.isArray(body)) {
		// `unknown` because an error body's fields are narrowed one by one.
		const fields = body as Record<string, unknown>;
		const text = [fields.error, fields.message].find(
			(v): v is string => typeof v === 'string' && v.trim().length > 0,
		);
		const code = [fields.error_code, fields.code].find(
			(v): v is string => typeof v === 'string' && v.trim().length > 0,
		);
		reason = [code, text].filter(Boolean).join(': ') || undefined;
	} else if (typeof body === 'string' && !body.trim().startsWith('<')) {
		reason = body.trim() || undefined;
	}
	const message = `Pocket ${status}: ${reason ?? 'request failed'}`;
	return message.length > 300 ? `${message.slice(0, 297)}...` : message;
}

/** Strings the caller sent (and the key), removed from the error body. */
function scrub(value: unknown, secrets: string[], depth = 0): unknown {
	if (depth > 6) return '[REDACTED]';
	if (typeof value === 'string') {
		let out = value;
		for (const secret of secrets) {
			if (secret.length >= 4) out = out.split(secret).join('[REDACTED]');
		}
		return out;
	}
	if (Array.isArray(value))
		return value.map((v) => scrub(v, secrets, depth + 1));
	if (typeof value === 'object' && value !== null) {
		return Object.fromEntries(
			Object.entries(value).map(([k, v]) => [k, scrub(v, secrets, depth + 1)]),
		);
	}
	return value;
}

function sentStrings(value: unknown, out: string[] = [], depth = 0): string[] {
	if (depth > 6) return out;
	if (typeof value === 'string') out.push(value);
	else if (Array.isArray(value))
		for (const v of value) sentStrings(v, out, depth + 1);
	else if (typeof value === 'object' && value !== null)
		for (const v of Object.values(value)) sentStrings(v, out, depth + 1);
	return out;
}

/**
 * One Pocket call. Errors come back as core's `ApiError` with the status and
 * rate-limit fields kept, and without the request (its headers carry the key)
 * or anything the call sent: Pocket can quote input back in its errors.
 */
export async function requestPocket<Output>(
	key: string,
	host: PocketHost,
	options: ApiRequestOptions,
	output: z.ZodType<Output>,
): Promise<Output> {
	if (!key) throw new AuthMissingError('heypocket', 'api_key');
	let response: unknown;
	try {
		response = await request<unknown>(configFor(host, key), options, {
			rateLimitConfig: RATE_LIMIT,
		});
	} catch (error) {
		if (!(error instanceof ApiError)) throw error;
		const secrets = [
			key,
			...sentStrings(options.body),
			...sentStrings(options.path),
			...sentStrings(options.query),
		].sort((a, b) => b.length - a.length);
		const body = scrub(error.body, secrets);
		throw new ApiError(
			{ method: options.method, url: options.url },
			{
				url: `${POCKET_HOSTS[host]}${options.url}`,
				ok: false,
				status: error.status,
				statusText: error.statusText,
				body,
			},
			String(scrub(pocketErrorMessage(error.status, body), secrets)),
			{
				retryAfter: error.retryAfter,
				rateLimitReset: error.rateLimitReset,
				rateLimitRemaining: error.rateLimitRemaining,
				rateLimitLimit: error.rateLimitLimit,
			},
		);
	}
	const parsed = output.safeParse(response);
	if (!parsed.success) {
		const where = parsed.error.issues
			.slice(0, 3)
			.map((issue) => issue.path.join('.') || '(root)')
			.join(', ');
		throw new Error(`Pocket returned an unexpected response (at ${where})`);
	}
	return parsed.data;
}
