import { AuthMissingError } from 'corsair/core';

/** The Reddit Ads API v3 (https://ads-api.reddit.com/docs/v3/). */
export const REDDIT_ADS_API_BASE = 'https://ads-api.reddit.com/api/v3';

/**
 * Reddit throttles default user agents and asks for a unique one
 * (`<platform>:<app id>:<version> (by /u/<username>)`,
 * https://ads-api.reddit.com/docs/v3/guides/quick-start/rate-limiting).
 * The plugin's `userAgent` option sets it for every account.
 */
export const REDDIT_ADS_DEFAULT_USER_AGENT =
	'server:dev.corsair.redditads:v0.1.0 (by Corsair, https://corsair.dev)';

export type RedditAdsCallContext = {
	key: string;
	options: { userAgent?: string };
};

/** The base URL, headers and secrets of a call: the tenant's OAuth access token as a Bearer token. */
export async function redditAdsTarget(ctx: RedditAdsCallContext): Promise<{
	base: string;
	headers: Record<string, string>;
	secrets: string[];
}> {
	if (!ctx.key) throw new AuthMissingError('redditads', 'oauth_2');
	return {
		base: REDDIT_ADS_API_BASE,
		headers: {
			Authorization: `Bearer ${ctx.key}`,
			'User-Agent': ctx.options.userAgent || REDDIT_ADS_DEFAULT_USER_AGENT,
		},
		secrets: [ctx.key],
	};
}

// `unknown` because an error body is untrusted provider JSON, narrowed below.
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// `unknown` because each field is untrusted provider JSON.
function textField(value: unknown): string | undefined {
	return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

/**
 * Reddit's documented error body (components_errors_400..500 in the spec):
 * `{ error: { code, message, fields: [{ field, message }] } }`. The reason is
 * the message, each field's own message after it, and the code (Y10, Y51).
 * Reddit's gateway answers a bad token with a second shape,
 * `{ success: false, error: { reason: "UNAUTHORIZED", explanation } }`: the
 * explanation is the message and `reason` the code.
 */
// `unknown` because the body is untrusted provider JSON.
export function redditAdsVendorReason(body: unknown): string | undefined {
	if (!isRecord(body) || !isRecord(body.error)) return undefined;
	const error = body.error;
	const message = textField(error.message) ?? textField(error.explanation);
	const fields = Array.isArray(error.fields)
		? error.fields
				.filter(isRecord)
				.map((entry) =>
					typeof entry.message === 'string'
						? typeof entry.field === 'string'
							? `${entry.field}: ${entry.message}`
							: entry.message
						: undefined,
				)
				.filter((part): part is string => part !== undefined)
				.slice(0, 5)
		: [];
	const text = [message, fields.join('; ')].filter(Boolean).join(' ');
	if (!text) return undefined;
	const codeValue =
		typeof error.code === 'number' || typeof error.code === 'string'
			? error.code
			: textField(error.reason);
	const code = codeValue === undefined ? '' : ` (${codeValue})`;
	return `${text}${code}`;
}

/**
 * The wait a 429 asks for, from the IETF `RateLimit` header Reddit sends
 * (`"policy";r=<remaining>;t=<seconds until reset>`, one entry per policy):
 * the longest reset among the policies that are spent (`r=0`). Reddit's
 * windows run from 1 second to 900 seconds; a wait over a minute is not
 * retried (client.ts).
 */
export function redditAdsRetryAfterMs(headers: Headers): number | undefined {
	const value = headers.get('ratelimit');
	if (!value) return undefined;
	let wait: number | undefined;
	for (const entry of value.split(',')) {
		const remaining = /;\s*r=(\d+)/.exec(entry);
		const reset = /;\s*t=(\d+)/.exec(entry);
		if (!remaining || !reset || Number(remaining[1]) !== 0) continue;
		const ms = Number(reset[1]) * 1000;
		wait = wait === undefined ? ms : Math.max(wait, ms);
	}
	return wait;
}
