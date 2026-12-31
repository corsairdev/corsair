const MARK = '[set]';
const MARKED = /\[set\]/i;

/** Undoes the encoding of an address, also when it was encoded more than once. */
function decoded(text: string): string {
	const plain = text.replace(/%(?:25)*([0-9a-f]{2})/gi, (_, code: string) =>
		String.fromCharCode(Number.parseInt(code, 16)),
	);
	return plain === text ? text : decoded(plain);
}

/** The server of an address someone saved. Any part after it can hold a token. */
// Replies have passed no schema yet, so anything can come in.
export function hidden(raw: unknown) {
	if (typeof raw !== 'string') return raw;
	let url: URL;
	try {
		url = new URL(raw);
	} catch {
		return MARK;
	}
	const { protocol, host } = url;
	if (!/^https?:$/.test(protocol)) return MARK;
	// Read as it was written: `/TOKEN/..` is gone from the parsed address.
	const bare = /^https?:\/\/[^/?#@\\\s]+\/?$/i.test(raw);
	return bare ? raw : `${protocol}//${host}/${MARK}`;
}

/** Refuses a change that would save the mark in place of the real value. */
// The fields that are shown with the mark; they can be left out, or hold a list.
export function refuseHidden(...values: unknown[]) {
	if (MARKED.test(decoded(JSON.stringify(values))))
		throw new Error(
			`${MARK} stands for a value this plugin does not show. Ask the user for the real value.`,
		);
}
