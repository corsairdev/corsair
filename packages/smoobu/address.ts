const MARK = '[set]';
const MARKED = /\[set\]/i;

/** Undoes the encoding of an address, also when it was encoded more than once. After five times it is no address that anyone needs. */
function decoded(text: string) {
	let plain = text;
	for (let i = 0; i < 5; i++) {
		const next = plain.replace(/%(?:25)*([0-9a-f]{2})/gi, (_, code: string) =>
			String.fromCharCode(Number.parseInt(code, 16)),
		);
		if (next === plain) return plain;
		plain = next;
	}
	throw new Error('The address is encoded too many times.');
}

/**
 * An address someone saved, without the password and the query values in it.
 * A token in the path stays, because nothing tells it from the rest of the path.
 */
// Replies have passed no schema yet, so anything can come in.
export function hidden(raw: unknown) {
	if (typeof raw !== 'string') return raw;
	const [address = '', ...rest] = raw.split('#')[0]!.split('?');
	// A password can hold an @ itself, so the last one before the path counts.
	const open = address.replace(/\/\/[^/]*@/, `//${MARK}@`);
	if (!rest.length) return open;
	const query = rest
		.join('?')
		.split('&')
		.map((part) => {
			const end = part.indexOf('=');
			return end < 0 ? part && MARK : part.slice(0, end + 1) + MARK;
		});
	return `${open}?${query.join('&')}`;
}

/** Refuses a change that would save the mark in place of the real value. */
// The fields that are shown with the mark; they can be left out, or hold a list.
export function refuseHidden(...values: unknown[]) {
	if (MARKED.test(decoded(JSON.stringify(values))))
		throw new Error(
			`${MARK} stands for a value this plugin does not show. Give the whole value, or leave it out.`,
		);
}
