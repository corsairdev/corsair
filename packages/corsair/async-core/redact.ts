// Text that ends up in an error message or a log line can hold what a provider
// echoed back: an address, a key, a token. These patterns catch what has a
// shape. Prose has none, so it is cut short or summarised by the caller, not
// matched here.

export const EMAIL =
	/[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;

// A value after a credential's name and `=` or `:` (`api_key: …`,
// `"access_token":"…"`), or after a bearer or basic scheme.
const NAMED_SECRET =
	/(?<![A-Za-z])(token|key|secret|password|passwd|authorization)["']?\s*[=:]\s*\S+|(?<![A-Za-z])(bearer|basic)\s+\S+/gi;

// Known key prefixes, AWS key ids and an AWS-style 40-character secret.
const SECRET = new RegExp(
	[
		String.raw`(?<![A-Za-z0-9])(?:sk|pk|rk|ghp|gho|ghs|ghu|ghr|github_pat|xox[abprs]|ya29|AIza|ck_cloud|ck_live|mcpg|mcpk)[-_.][A-Za-z0-9._-]{6,}`,
		String.raw`\b(?:AKIA|ASIA)[0-9A-Z]{16}\b`,
		String.raw`(?<![A-Za-z0-9/+])(?=[A-Za-z0-9/+]{0,39}\d)(?=[A-Za-z0-9/+]{0,39}[a-z])(?=[A-Za-z0-9/+]{0,39}[A-Z])[A-Za-z0-9/+]{40}(?![A-Za-z0-9/+])`,
	].join('|'),
	'g',
);

// Any run of 32+ key characters with both a letter and a digit in it. The
// letter-and-digit rule keeps a long snake_case word such as an error code.
// The run is matched once and checked afterwards, which keeps the scan linear
// (lookaheads at every word boundary went quadratic on long `a-a-a-…` text).
const LONG_RUN = /[A-Za-z0-9_-]{32,}/g;
const isKeyLike = (run: string): boolean =>
	/\d/.test(run) && /[A-Za-z]/.test(run);

// A URL's query string and fragment: signed links (`?sig=`, `X-Amz-Signature`)
// and tokens ride there. The scheme, host and path are kept.
const URL_QUERY = /\b(https?:\/\/[^\s?#"'<>]+)[?#][^\s"'<>]*/gi;

/**
 * Replaces addresses with `[email]`, a URL's query string with `?[redacted]`,
 * and key-like values with `[redacted]`.
 */
export function redactText(text: string): string {
	return text
		.replace(URL_QUERY, '$1?[redacted]')
		.replace(EMAIL, '[email]')
		.replace(
			NAMED_SECRET,
			(_match, name?: string, scheme?: string) =>
				`${name ?? scheme} [redacted]`,
		)
		.replace(SECRET, '[redacted]')
		.replace(LONG_RUN, (run) => (isKeyLike(run) ? '[redacted]' : run));
}

/** True when the whole string is shaped like a key or token. */
export function looksLikeSecret(text: string): boolean {
	SECRET.lastIndex = 0;
	const match = SECRET.exec(text);
	SECRET.lastIndex = 0;
	if (match !== null && match[0].length === text.length) return true;
	return /^[A-Za-z0-9_-]{32,}$/.test(text) && isKeyLike(text);
}

/** True when the string holds an email address anywhere. */
export function containsEmail(text: string): boolean {
	EMAIL.lastIndex = 0;
	const found = EMAIL.test(text);
	EMAIL.lastIndex = 0;
	return found;
}
