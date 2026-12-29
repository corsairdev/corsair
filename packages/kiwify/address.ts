const MARK = '[set]';

/** Undoes the encoding of a text, also when it was encoded more than once. Both limits keep a made-up address from costing time. */
function decoded(text: string) {
	let plain = text;
	for (let round = 0; round < 5 && plain.length <= 20_000; round++) {
		const next = plain.replace(/%(?:25)*([0-9a-f]{2})/gi, (_, code: string) =>
			String.fromCharCode(Number.parseInt(code, 16)),
		);
		if (next === plain) return plain;
		plain = next;
	}
	throw new Error(
		'An address is too long, or encoded too many times. Nothing was sent.',
	);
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

/** Refuses an address or email on a domain that is kept for examples: example.com belongs to someone else, who would receive what is sent. */
// The fields that take an address or an email; they can be left out.
export function refuseExample(...values: unknown[]) {
	for (const value of values) {
		const text = String(value ?? '').trim();
		const host = URL.canParse(text)
			? new URL(text).hostname
			: text.slice(text.lastIndexOf('@') + 1);
		if (/(^|\.)example\.(com|org|net)\.?$/i.test(host))
			throw new Error(
				'Addresses on example.com, example.org and example.net are only for examples. Give one of your own. Nothing was sent.',
			);
	}
}

/** Refuses the secret that stands in the documentation, without repeating what was given. */
// The field can be left out.
export function refusePrinted(secret: unknown) {
	if (String(secret ?? '').trim() === 'use-a-long-random-text')
		throw new Error(
			'This secret stands in the documentation, so everyone knows it. Take one of your own. Nothing was sent.',
		);
}
