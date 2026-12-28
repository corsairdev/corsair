// Which numbers and addresses a call or a text may go to. Bandwidth doesn't say where
// a call to an emergency number ends, and no agent should place one. US premium
// numbers are left out with them, and short service numbers where a phone number stands.
// In a SIP address a short one is an extension: only the server behind it knows it.

/** Emergency and crisis numbers around the world. */
const EMERGENCY = [
	...['000', '108', '110', '111', '112', '118', '119'],
	...['911', '933', '988', '995', '999'],
];
/** The same with what people dial in front: for a line outside, or for abroad. */
const DIALLED = new Set([
	...EMERGENCY.flatMap((number) =>
		['', '0', '00', '011'].map((prefix) => prefix + number),
	),
	...['911', '933', '988'].flatMap((number) =>
		['1', '9', '91'].map((prefix) => prefix + number),
	),
]);
const PREMIUM = /^(?:1|9|91|001|0111)?(?:900|976)\d{7}$/;

/** A whole number with + and the country code. Too short for +911 and +44999. */
export const reachable = (number: string) =>
	/^\+[1-9]\d{7,14}$/.test(number) &&
	(!number.startsWith('+1') ||
		(/^\+1[2-9]\d{2}[2-9]\d{6}$/.test(number) &&
			!/^\+1(?:900|976|.11)/.test(number)));

/** The address as the other side reads it: %39 is 9, and a wide ９ is one too. */
function decoded(address: string) {
	let plain = address.normalize('NFKC');
	for (let round = 0; plain.includes('%'); round++) {
		// Encoded again and again is no address anybody would write.
		if (round > 3) return;
		try {
			plain = decodeURIComponent(plain).normalize('NFKC');
		} catch {
			return;
		}
	}
	return plain;
}

/** A SIP address whose user is a name, an extension or a whole number. */
export function reachableSip(address: string) {
	const plain = decoded(address);
	const [, rest] = /^sips?:(\S+)$/i.exec(plain ?? '') ?? [];
	// phone-context would complete a number that looks harmless on its own.
	if (!rest || rest.split('@').length > 2 || /phone-context/i.test(rest))
		return false;
	const user = rest.split(/[@;:?,]/)[0]!;
	// 9-1-1, (9)11 and "911" are the same number. So are *67911 and 911#.
	const dialled = user
		.replace(/[^\p{L}\p{N}+*#_]/gu, '')
		.replace(/^\*\d\d/, '')
		.replace(/[*#]/g, '');
	if (!dialled || /(?![0-9])\p{N}/u.test(dialled)) return false;
	if (/^\+\d*$/.test(dialled)) return reachable(dialled);
	return !DIALLED.has(dialled) && !PREMIUM.test(dialled);
}

/** Whom a call may go to: a number or a SIP address. */
export const callable = (to: string) =>
	/^sips?:/i.test(to) ? reachableSip(to) : reachable(to);

const NAMED: Partial<Record<string, string>> = {
	amp: '&',
	lt: '<',
	gt: '>',
	quot: '"',
	apos: "'",
};
/** What a reader of the document gets for a text: &#57; is 9. */
function textOf(raw: string) {
	let odd = false;
	const text = raw.replace(/&([^&;]*);?/g, (whole, inside: string) => {
		const code = /^#x[\da-f]{1,6}$/i.test(inside)
			? Number.parseInt(inside.slice(2), 16)
			: /^#\d{1,7}$/.test(inside)
				? Number(inside.slice(1))
				: undefined;
		const character =
			code === undefined
				? NAMED[inside]
				: code <= 0x10ffff
					? String.fromCodePoint(code)
					: undefined;
		if (!whole.endsWith(';') || character === undefined) odd = true;
		return character ?? '';
	});
	return odd ? undefined : text;
}

const ASIDE = [
	['<!--', '-->'],
	['<![CDATA[', ']]>'],
	['<?', '?>'],
] as const;
/** The document without comments, with CDATA as plain text. Undefined when one of
 * them never ends, or when it defines entities of its own. */
function plainXml(document: string) {
	let out = '';
	let at = 0;
	while (true) {
		const start = document.indexOf('<', at);
		if (start < 0) return out + document.slice(at);
		const kind = ASIDE.find(([open]) => document.startsWith(open, start));
		if (!kind) {
			if (document.startsWith('<!', start)) return;
			out += document.slice(at, start + 1);
			at = start + 1;
			continue;
		}
		const [open, close] = kind;
		const end = document.indexOf(close, start + open.length);
		if (end < 0) return;
		out += document.slice(at, start);
		if (open === '<![CDATA[')
			out += document
				.slice(start + open.length, end)
				.replace(/&/g, '&amp;')
				.replace(/</g, '&lt;');
		at = end + close.length;
	}
}

// A tag with its name, without a prefix such as b: in front, and its attributes. The
// name is taken whole, or a long one without an end would take very long.
const TAG =
	/<(\/?)(?:[\w.-]+:)?([\w.-]+)(?![\w.-])((?:[^<>"']|"[^"<]*"|'[^'<]*')*)>/g;
/** One attribute with its whole value, so that a text such as "route to='911'" stays
 * a text. */
const ATTRIBUTE =
	/(?<=^|\s)(?:[\w.-]+:)?([\w.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;

/**
 * Whether everybody a BXML document calls may be called: each PhoneNumber and SipUri,
 * and to of a Forward. Values are read as Bandwidth reads them. What can't be read for
 * sure is refused.
 */
export function callsOnlyReachable(document: string) {
	const encoding = /^\s*<\?xml[^>]*\sencoding\s*=\s*["']([^"']*)/i.exec(
		document,
	);
	if (encoding && !/^(utf-8|us-ascii|iso-8859-1)$/i.test(encoding[1]!))
		return false;
	const xml = plainXml(document);
	if (xml === undefined || xml.replace(TAG, '').includes('<')) return false;
	const tags = [...xml.matchAll(TAG)];
	return tags.every((tag, i) => {
		const [whole, closing, name = '', attributes = ''] = tag;
		const verb = name.toLowerCase();
		if (closing) return true;
		if (verb === 'forward') {
			// What is left over is no attribute, so nobody can say how it is read.
			if (/[^\s/]/.test(attributes.replace(ATTRIBUTE, ''))) return false;
			const targets = [...attributes.matchAll(ATTRIBUTE)]
				.filter(([, name]) => name!.toLowerCase() === 'to')
				.map(([, , double, single]) => textOf(double ?? single ?? ''));
			return (
				targets.length > 0 &&
				targets.every((to) => to !== undefined && callable(to.trim()))
			);
		}
		if (verb !== 'phonenumber' && verb !== 'sipuri') return true;
		// Nothing but text can stand in these, up to their own closing tag.
		const next = tags[i + 1];
		if (
			attributes.endsWith('/') ||
			!next?.[1] ||
			next[2]!.toLowerCase() !== verb
		)
			return false;
		const to = textOf(xml.slice(tag.index + whole.length, next.index))?.trim();
		if (to === undefined) return false;
		return verb === 'sipuri' ? reachableSip(to) : reachable(to);
	});
}
