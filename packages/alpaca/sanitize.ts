/**
 * Alpaca's answers are the account's own trading records and public market
 * data; the spec's descriptions name no credential, signed link or third
 * party's identifier in them, so they pass through unchanged. Pagination
 * already comes as `next_page_token` from Alpaca itself.
 */
// `unknown` because the answer is untrusted provider JSON until the output schema parses it.
export function sanitizeAlpacaResponse(
	_id: string,
	body: unknown,
	_headers: Headers,
): unknown {
	return body;
}
