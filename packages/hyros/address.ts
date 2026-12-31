const MARK = '[set]';

/**
 * An address someone saved, as the server it is on. Its login, path and query can each hold a key,
 * and nothing tells a key in a path from the rest of the path.
 */
// Replies have passed no schema yet, so anything can come in.
export function hidden(raw: unknown) {
	if (typeof raw !== 'string' || !raw) return raw;
	const url = URL.canParse(raw) ? new URL(raw) : undefined;
	if (!url?.host) return MARK;
	// Looked at as it was saved: read as an address, "/key/.." turns into "/".
	const plain = /^[a-z][a-z0-9+.-]*:\/\/[^/\\?#@\s]+\/?$/i.test(raw);
	return plain ? raw : `${url.protocol}//${url.host}/${MARK}`;
}
