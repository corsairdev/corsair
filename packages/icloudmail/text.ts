// Turning what a message part holds into readable text.

/** Bytes of a part as sent, without their transfer encoding. `partial`: the end may be cut. */
export function decodeTransfer(
	bytes: Buffer,
	encoding: string | undefined,
	partial = false,
): Buffer {
	switch (encoding?.toLowerCase()) {
		case 'base64': {
			const clean = bytes.toString('latin1').replace(/[^A-Za-z0-9+/]/g, '');
			const end = partial ? clean.length - (clean.length % 4) : clean.length;
			return Buffer.from(clean.slice(0, end), 'base64');
		}
		case 'quoted-printable': {
			let text = bytes.toString('latin1');
			if (partial) text = text.replace(/=[^\n]{0,2}$/, '');
			// Line by line: spaces at a line's end are padding, and a last "=" joins the next line.
			const lines = text.split(/\r?\n/).map((line, i, all) => {
				const kept = line.trimEnd();
				if (kept.endsWith('=')) return kept.slice(0, -1);
				return i < all.length - 1 ? `${kept}\r\n` : line;
			});
			return Buffer.from(
				lines
					.join('')
					.replace(/=([\dA-Fa-f]{2})/g, (_, hex: string) =>
						String.fromCharCode(Number.parseInt(hex, 16)),
					),
				'latin1',
			);
		}
		default:
			return bytes;
	}
}

export function decodeCharset(
	bytes: Buffer,
	charset: string | undefined,
): string {
	try {
		return new TextDecoder(charset?.trim() || 'utf-8').decode(bytes);
	} catch {
		// A charset nobody knows: most such messages are plain ASCII anyway.
		return new TextDecoder().decode(bytes);
	}
}

const ENTITIES: Record<string, string> = {
	amp: '&',
	lt: '<',
	gt: '>',
	quot: '"',
	apos: "'",
	nbsp: ' ',
	ndash: '–',
	mdash: '—',
	lsquo: '‘',
	rsquo: '’',
	ldquo: '“',
	rdquo: '”',
	hellip: '…',
	bull: '•',
	middot: '·',
	copy: '©',
	reg: '®',
	trade: '™',
	euro: '€',
	pound: '£',
	zwnj: '',
	zwj: '',
	shy: '',
};

const entity = (whole: string, name: string) => {
	if (name.startsWith('#')) {
		const code = /^#x/i.test(name)
			? Number.parseInt(name.slice(2), 16)
			: Number(name.slice(1));
		return code > 0 && code <= 0x10ffff && !(code >= 0xd800 && code < 0xe000)
			? String.fromCodePoint(code)
			: '';
	}
	return ENTITIES[name.toLowerCase()] ?? whole;
};

/** Drops an element and all it holds, in one pass (a lazy match over the rest of the text would be quadratic). */
function without(html: string, tag: string): string {
	const lower = html.toLowerCase();
	const open = new RegExp(`<${tag}(?=[\\s>/])`, 'g');
	let out = '';
	let from = 0;
	for (let hit = open.exec(lower); hit; hit = open.exec(lower)) {
		const end = lower.indexOf(`</${tag}`, hit.index);
		out += html.slice(from, hit.index);
		if (end < 0) return out;
		const close = lower.indexOf('>', end);
		from = close < 0 ? html.length : close + 1;
		open.lastIndex = from;
	}
	return out + html.slice(from);
}

/**
 * HTML mail as plain text: lines where a reader would see them, links with
 * their address. No pattern may cross a "<": a stranger wrote this HTML, and
 * one that can would take quadratic time on a page of "<<<<".
 */
export function htmlToText(html: string): string {
	let text = html.replace(/<!--[^]*?(?:-->|$)/g, '');
	for (const tag of ['head', 'style', 'script', 'title'])
		text = without(text, tag);
	return text
		.replace(/\s+/g, ' ')
		.replace(
			/<a\s[^<>]*?href\s*=\s*["']?(https?:[^"'\s<>]+)[^<>]*>([^<]*)<\/a>/gi,
			(_, href: string, label: string) =>
				label.trim() && !href.includes(label.trim())
					? `${label} (${href})`
					: ` ${href} `,
		)
		.replace(/<li(?=[\s>])[^<>]*>/gi, '\n- ')
		.replace(
			/<(?:br|\/p|\/div|\/tr|\/h[1-6]|\/ul|\/ol|\/table|\/blockquote|hr)(?=[\s>/])[^<>]*>/gi,
			'\n',
		)
		.replace(/<\/t[dh]>/gi, '\t')
		.replace(/<[^<>]*>/g, '')
		.replace(/&(#\d{1,7}|#x[\da-f]{1,6}|[a-z]{2,8});/gi, entity)
		.replace(/[ \t\u00a0\u200b-\u200d\u2060\ufeff]+/g, ' ')
		.replace(/ ?\n ?/g, '\n')
		.replace(/\n{3,}/g, '\n\n')
		.trim();
}

export const escapeHtml = (text: string) =>
	text
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;');

/** The start of a message on one line. */
export const oneLine = (text: string, max: number) => {
	const line = text.replace(/\s+/g, ' ').trim();
	return line.length <= max ? line : `${line.slice(0, max - 1).trimEnd()}…`;
};
