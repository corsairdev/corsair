export const MARK = '[set]';
const MARKED = /\[set\]/i;

/** Undoes the encoding of an address, also when it was encoded more than once. */
function decoded(text: string) {
	let plain = text;
	for (let pass = 0; pass < 20; pass++) {
		const next = plain.replace(/%(?:25)*([0-9a-f]{2})/gi, (_, code: string) =>
			String.fromCharCode(Number.parseInt(code, 16)),
		);
		if (next === plain) return plain;
		plain = next;
	}
	// Nobody encodes an address this often, so it is taken for one that hides the mark.
	return MARK;
}

/** An address someone saved, as its host only. A login, the path and the query can each hold a token. */
// Replies have passed no schema yet, so anything can come in.
export function hidden(raw: unknown) {
	if (typeof raw !== 'string' || !raw) return raw;
	const url = URL.canParse(raw) ? new URL(raw) : undefined;
	if (!url || url.origin === 'null') return MARK;
	return url.href === `${url.origin}/` ? url.origin : `${url.origin}/${MARK}`;
}

/** Refuses a change that would save the mark in place of the real value. */
// The fields that are shown with the mark; they can be left out, or hold a list.
export function refuseHidden(...values: unknown[]) {
	if (MARKED.test(decoded(JSON.stringify(values))))
		throw new Error(
			`${MARK} stands for a value this plugin does not show. Give the whole value, or leave it out.`,
		);
}
