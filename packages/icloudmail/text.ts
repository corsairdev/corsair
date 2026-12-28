// Turning what a message part holds into readable text.

/** Bytes of a part as sent, without their transfer encoding. `partial`: the end may be cut. */
export function decodeTransfer(
	bytes: Buffer,
	encoding: string | undefined,
	partial = false,
): Buffer {
	switch (encoding?.toLowerCase()) {
		case 'base64': {
			const clean = bytes.toString('latin1').replace(/[^A-Za-z0-9+/=]/g, '');
			// Whole groups of four: the padding of the last one counts.
			const end = partial ? clean.length - (clean.length % 4) : clean.length;
			return Buffer.from(clean.slice(0, end).replaceAll('=', ''), 'base64');
		}
		case 'quoted-printable': {
			let text = bytes.toString('latin1');
			// A "=C" that lost its second half goes; a whole "=C3" stays.
			if (partial) text = text.replace(/=[\dA-Fa-f\r]?$/, '');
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

/** Text with its HTML entities as the characters they stand for. */
export const decodeEntities = (html: string) =>
	html.replace(/&(#\d{1,7}|#x[\da-f]{1,6}|[a-z]{2,8});/gi, entity);

/**
 * Drops an element and all it holds, in one pass. One that never closes takes
 * the rest along, as it does in a browser; a <head> also ends where <body> begins.
 */
function without(html: string, tag: string): string {
	const open = new RegExp(`<${tag}(?=[\\s>/])`, 'gi');
	const close = new RegExp(
		tag === 'head' ? '</head[^<>]*>|(?=<body[\\s>])' : `</${tag}[^<>]*>`,
		'gi',
	);
	let out = '';
	let from = 0;
	for (let hit = open.exec(html); hit; hit = open.exec(html)) {
		out += html.slice(from, hit.index);
		close.lastIndex = hit.index;
		const end = close.exec(html);
		if (!end) return tag === 'head' ? out + html.slice(hit.index) : out;
		from = end.index + end[0].length;
		open.lastIndex = from;
	}
	return out + html.slice(from);
}

/** Where a link goes, from its whole tag. */
function hrefOf(tag: string): string | undefined {
	const at = /\shref\s*=\s*/i.exec(tag);
	return at
		? /^["']?(https?:[^"'\s<>]+)/i.exec(tag.slice(at.index + at[0].length))?.[1]
		: undefined;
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
		.replace(/(<a\s[^<>]*>)([^<]*)<\/a>/gi, (_, tag: string, label: string) => {
			const href = hrefOf(tag);
			if (!href) return label;
			return label.trim() && !href.includes(label.trim())
				? `${label} (${href})`
				: ` ${href} `;
		})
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

/** Joins the lines a format=flowed message was wrapped into (RFC 3676). */
export function unwrap(text: string, delSp: boolean): string {
	const out: string[] = [];
	let open: string | null = null;
	for (const raw of text.split(/\r?\n/)) {
		const quotes = /^>*/.exec(raw)?.[0] ?? '';
		// A line that begins with a space, ">" or "From " was given one more space.
		const line = raw.slice(quotes.length).replace(/^ /, '');
		const flows = line.endsWith(' ') && line !== '-- ';
		const words = flows && delSp ? line.slice(0, -1) : line;
		if (open === quotes) out[out.length - 1] += words;
		else out.push(`${quotes}${quotes && words ? ' ' : ''}${words}`);
		open = flows ? quotes : null;
	}
	return out.join('\n');
}
