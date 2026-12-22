/**
 * Attentive's answers are the account's own subscribers, segments and jobs;
 * the spec's descriptions name no credential or signed link in a read (the
 * catalog upload that answers with a pre-signed URL is not built), so they
 * pass through unchanged.
 */
// `unknown` because the answer is untrusted provider JSON until the output schema parses it.
export function sanitizeAttentiveResponse(
	_id: string,
	body: unknown,
	_headers: Headers,
): unknown {
	return body;
}
