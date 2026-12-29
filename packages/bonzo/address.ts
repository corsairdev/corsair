const MARK = '[set]';

/** Undoes the encoding of an address, also when it was encoded more than once. */
function decoded(text: string): string {
	const plain = text.replace(/%(?:25)*([0-9a-f]{2})/gi, (_, code: string) =>
		String.fromCharCode(Number.parseInt(code, 16)),
	);
	return plain === text ? text : decoded(plain);
}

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

/** Refuses a change that would save the mark in place of the real value. */
// The fields that are shown with the mark; they can be left out, or hold a list.
export function refuseHidden(...values: unknown[]) {
	if (/\[set\]/i.test(decoded(JSON.stringify(values))))
		throw new Error(
			`${MARK} stands for a value this plugin does not show. Give the whole value, or leave it out.`,
		);
}
