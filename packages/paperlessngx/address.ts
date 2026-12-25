const MARK = '[set]';
const MARKED = /\[set\]/i;

/** Undoes the encoding of an address, also when it was encoded more than once. */
function decoded(text: string): string {
	const plain = text.replace(/%(?:25)*([0-9a-f]{2})/gi, (_, code: string) =>
		String.fromCharCode(Number.parseInt(code, 16)),
	);
	return plain === text ? text : decoded(plain);
}

/** An address someone saved, with only its server: a login or a token can sit in any other part of it. */
// Replies have passed no schema yet, so anything can come in.
export function hidden(raw: unknown) {
	if (typeof raw !== 'string' || !raw) return raw;
	const [, scheme, login, host, rest] =
		/^([a-z][a-z0-9+.-]*:\/\/)([^/\\?#]*@)?([^/\\?#@]*)(.*)$/is.exec(raw) ?? [];
	if (!scheme) return MARK;
	return (
		scheme +
		(login ? `${MARK}@` : '') +
		host +
		(rest === '/' || !rest ? rest : `/${MARK}`)
	);
}

/** Refuses a change that would save the mark in place of the real value. */
// The fields that are shown with the mark; they can be left out, or hold a list.
export function refuseHidden(...values: unknown[]) {
	if (MARKED.test(decoded(JSON.stringify(values))))
		throw new Error(
			`${MARK} stands for a value this plugin does not show. Give the whole value, or leave it out.`,
		);
}
