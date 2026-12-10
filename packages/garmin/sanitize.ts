/**
 * Garmin's answers are the user's own Garmin Connect data and carry no
 * credential or signed link (the spec's descriptions name none), so they pass
 * through unchanged.
 */
// `unknown` because the answer is untrusted provider JSON until the output schema parses it.
export function sanitizeGarminResponse(
	_id: string,
	body: unknown,
	_headers: Headers,
): unknown {
	return body;
}
