/**
 * Y50: a link that carries its own credentials works for whoever holds it.
 * Answers keep their links without user info or signing parameters (`sig`,
 * `signature`, `token`, `access_key`, `X-Amz-*`, Azure SAS fields...),
 * wherever the link sits. The operations below answer with the link itself
 * and keep it whole.
 */

/** Operations whose answer is the signed link (Y32: destructive, or a gated read). */
export const BILLCOM_KEEP_LINKS: ReadonlySet<string> = new Set<string>([
	// Y54: the statement's PDF and CSV links, the only way to the files; gated read (approval).
	'billingStatements.get',
	// Gated read (approval): the answer is the export's download link.
	'exports.getDownloadLink',
	// Y33: the answer is the public payment link; destructive.
	'invoices.createPaymentLink',
	// Y32: the answer is the presigned upload URL; destructive.
	'spend.reimbursements.createUploadUrl',
	// Y32: the answer is the presigned upload URL; destructive.
	'spend.transactions.createUploadUrl',
]);

/** Query parameters that sign or authorize a link (an Azure Functions `code`, a receiver's `secret` too). */
const SIGNING_PARAM =
	/^(x-amz-.*|x-goog-.*|sig|signature|token|access_token|access_key|accesskey|apikey|api_key|key-pair-id|policy|se|sp|sv|sr|st|skoid|sktid|skt|ske|sks|skv|secret|code)$/i;

/** How deep an answer is walked. */
const MAX_DEPTH = 16;

/** An `http(s)` URL without user info or signing parameters; other text as is. */
export function withoutLinkCredentials(value: string): string {
	if (!/^https?:\/\//i.test(value)) return value;
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		return value;
	}
	const signed = [...url.searchParams.keys()].filter((name) =>
		SIGNING_PARAM.test(name),
	);
	if (!url.username && !url.password && signed.length === 0) return value;
	url.username = '';
	url.password = '';
	for (const name of signed) url.searchParams.delete(name);
	return url.toString();
}

/** What a value nested deeper than MAX_DEPTH becomes: left out, never unchecked. */
export const LINKS_TOO_DEEP = '[left out: nested too deep to check for links]';

/** A copy of `value` with every link's credentials removed. */
// `unknown` because answers are untrusted JSON until the output schema parses them.
export function withoutAnyLinkCredentials(value: unknown, depth = 0): unknown {
	if (typeof value === 'string') return withoutLinkCredentials(value);
	if (typeof value !== 'object' || value === null) return value;
	// Y101: past MAX_DEPTH nothing is checked, so the value is left out.
	if (depth > MAX_DEPTH) return LINKS_TOO_DEEP;
	if (Array.isArray(value)) {
		return value.map((item) => withoutAnyLinkCredentials(item, depth + 1));
	}
	if (value instanceof Uint8Array) return value;
	return Object.fromEntries(
		Object.entries(value).map(([key, inner]) => [
			key,
			withoutAnyLinkCredentials(inner, depth + 1),
		]),
	);
}
