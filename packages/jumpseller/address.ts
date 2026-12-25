const MARK = '[set]';
const MARKED = /\[set\]/i;

/** Undoes the encoding of an address, also when it was encoded more than once. No server decodes more than a few times. */
function decoded(text: string) {
	let plain = text;
	for (let pass = 0; pass < 4; pass++) {
		const next = plain.replace(/%(?:25)*([0-9a-f]{2})/gi, (_, code: string) =>
			String.fromCharCode(Number.parseInt(code, 16)),
		);
		if (next === plain) break;
		plain = next;
	}
	return plain;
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
