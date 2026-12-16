import { AuthMissingError } from 'corsair/core';

/** The WHOOP developer API (the spec's server). */
export const WHOOP_API_BASE = 'https://api.prod.whoop.com/developer';

export type WhoopCallContext = {
	key: string;
};

/** The base URL, headers and secrets of a call: the member's OAuth access token. */
export async function whoopTarget(ctx: WhoopCallContext): Promise<{
	base: string;
	headers: Record<string, string>;
	secrets: string[];
}> {
	if (!ctx.key) throw new AuthMissingError('whoop', 'oauth_2');
	return {
		base: WHOOP_API_BASE,
		headers: { Authorization: `Bearer ${ctx.key}` },
		secrets: [ctx.key],
	};
}

/**
 * WHOOP documents no error bodies; its 401 is the text "Authorization was not
 * valid" (no-key probe, 12-10), which the common reader keeps as is.
 */
// `unknown` because the body is untrusted provider JSON or text.
export function whoopVendorReason(_body: unknown): string | undefined {
	return undefined;
}

/**
 * WHOOP's `X-RateLimit-Reset`: the seconds until the window the client is
 * closest to resets (developer.whoop.com/docs/developing/rate-limiting): about
 * a minute for the 100-a-minute limit, hours for the 10,000-a-day one, which
 * the client then doesn't wait for (X59).
 */
export function whoopRetryAfterMs(headers: Headers): number | undefined {
	const value = headers.get('x-ratelimit-reset')?.trim();
	return value && /^\d{1,9}$/.test(value) ? Number(value) * 1000 : undefined;
}
