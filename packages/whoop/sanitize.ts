/**
 * WHOOP's answers are the member's own data (scores, durations, profile and
 * body measurements) and carry no credential or link, so they pass through
 * unchanged.
 */
// `unknown` because the answer is untrusted provider JSON until the output schema parses it.
export function sanitizeWhoopResponse(
	_id: string,
	body: unknown,
	_headers: Headers,
): unknown {
	return body;
}
