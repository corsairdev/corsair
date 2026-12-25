const MARK = '[set]';
const MARKED = /\[set\]/i;

/** Undoes the encoding of an address, also when it was encoded more than once. */
function decoded(text: string, rounds = 10): string {
	const plain = text.replace(/%(?:25)*([0-9a-f]{2})/gi, (_, code: string) =>
		String.fromCharCode(Number.parseInt(code, 16)),
	);
	if (plain === text) return plain;
	// What is left could still hide the mark, so it is not taken as checked.
	if (!rounds) throw new Error('This value is encoded too many times.');
	return decoded(plain, rounds - 1);
}

/** The server of an address someone saved. A login, the path and the query can each hold a token. */
// Replies have passed no schema yet, so anything can come in.
export function hidden(raw: unknown) {
	if (typeof raw !== 'string') return raw;
	// Readers of an address skip tabs and line breaks, and take turned or missing slashes.
	const [, scheme = '', login = '', path = ''] =
		/^((?:https?:|[a-z][\w+.-]*:(?=[\\/]))?[\\/]*)([^\\/?#]*)(.*)$/i.exec(
			raw.replace(/[\t\n\r]/g, '').trim(),
		) ?? [];
	// A password can hold an @ itself, so the last one counts.
	const host = login.slice(login.lastIndexOf('@') + 1);
	const named = /^(\[[\da-f:.]+\]|[\p{L}\d.-]*)(:\d+)?$/iu.test(host);
	return `${scheme}${host === login ? '' : `${MARK}@`}${named ? host : MARK}${/^[\\/]?$/.test(path) ? path : `/${MARK}`}`;
}

/** Refuses a change that would save the mark in place of the real value. */
// The fields that are shown with the mark; they can be left out, or hold a list.
export function refuseHidden(...values: unknown[]) {
	if (MARKED.test(decoded(JSON.stringify(values))))
		throw new Error(
			`${MARK} stands for a value this plugin does not show. Give the whole value, or leave it out.`,
		);
}
