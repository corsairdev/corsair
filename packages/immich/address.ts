const MARK = '[set]';

/** An address someone saved, without the values that can hold a token or a password. */
// Replies have passed no schema yet, so anything can come in.
export function hidden(raw: unknown) {
	if (typeof raw !== 'string') return raw;
	const [address = '', ...rest] = raw.split('#')[0]!.split('?');
	const open = address.replace(/\/\/[^/@]*@/, `//${MARK}@`);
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
// Arguments differ per operation; here only their text matters.
export function refuseHidden(args: unknown) {
	if (JSON.stringify(args)?.includes(MARK))
		throw new Error(
			`${MARK} stands for a value this plugin does not show. Give the whole address, or leave it out.`,
		);
}
