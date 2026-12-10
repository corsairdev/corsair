function encodings(value: string) {
	const wellFormed = value.toWellFormed();
	return [
		value,
		JSON.stringify(value).slice(1, -1),
		encodeURIComponent(wellFormed),
		new URLSearchParams({ value: wellFormed }).toString().slice(6),
	];
}

const personName = /^(?:first|last|full)_?name$/i;
const identifier =
	/(?:^ids?$|_ids?$|Ids?$|IDs?$|^uuid$|^(?:phone|contact)(?:_?number)?$|^number$|(?:^|_)(?:secret|password|api_?key|(?:access_|refresh_)?token)$|(?:Secret|Password|ApiKey|Token)$)/;
const controls =
	/^(?:page|page_?size|per_?page|limit|maxAgeSeconds|max_?credits|timeout|offset|sort(?:By|Order)?|fields?|attributes?|direction|orderBy|operator|column|key_columns|default_field|path|field|_source|countries|(?:\w+_)?country(?:_iso2|_code)?|\w*CountryCode|(?:\w+_)?industry|\w*CurrencyCode|\w*LanguageCode|\w*Airports?|\w*AirportCode|model)$/i;
// Internationalized addresses too (`δοκιμή@παράδειγμα.ελ`).
const emailAddress = /[\p{L}\p{N}_.+-]+@[\p{L}\p{N}_.-]+\.\p{L}{2,}/gu;

const phoneNumber =
	/(?:\+\d{7,15}|(?:\+\d{1,3}[-. ]?)?(?:\(\d{3}\)[-. ]?|\d{3}[-. ])\d{3}[-. ]\d{4})\b/g;
/** A sent value with no letter or digit (`' '`, `-`, `""`) would match all over a message (Y106). */
const letterOrDigit = /[\p{L}\p{N}]/u;
/** The vendor's role mailboxes; other addresses at its domain are people's data. */
const vendorMailbox =
	/^(?:support|help|hello|hey|contact|team|info|sales|billing|privacy|security|api)$/i;
/** The vendor's own service hosts; any other subdomain may be a caller's. */
const vendorHost =
	/^(?:www|docs|api|app|help|support|status|dashboard|developers?)$/i;

type Span = [number, number];

/**
 * The vendor's own mailboxes and hosts in a message (`support@vendor.com`,
 * `vendor.com`, `docs.vendor.com`), each with both edges anchored, so
 * `bob@notvendor.com`, `vendor.com.evil.net` and `customer.vendor.com` are
 * not the vendor's.
 * Scanned without a regex over the host so a long message stays linear.
 */
function vendorSpans(text: string, domain: string): Span[] {
	const spans: Span[] = [];
	const literal = new RegExp(
		domain.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
		'gi',
	);
	for (const match of text.matchAll(literal)) {
		const at = match.index ?? 0;
		const end = at + match[0].length;
		const after = text.charAt(end);
		if (
			/[\w-]/.test(after) ||
			(after === '.' && /[A-Za-z0-9]/.test(text.charAt(end + 1)))
		)
			continue;
		// The bare domain or one of the vendor's service hosts only: a caller's
		// subdomain (`customer.vendor.com`) stays caller data.
		let start = at;
		if (text.charAt(at - 1) === '.') {
			let label = at - 1;
			while (label > 0 && /[A-Za-z0-9-]/.test(text.charAt(label - 1))) label--;
			if (!vendorHost.test(text.slice(label, at - 1))) continue;
			start = label;
		}
		const before = text.charAt(start - 1);
		if (before === '@') {
			let local = start - 1;
			while (local > 0 && /[\w.%+-]/.test(text.charAt(local - 1))) local--;
			if (start === at && vendorMailbox.test(text.slice(local, start - 1)))
				spans.push([local, end]);
			continue;
		}
		if (!/[\w.%+-]/.test(before)) spans.push([start, end]);
	}
	return spans;
}

/**
 * Each hit becomes [REDACTED] except the parts inside a kept span: a caller
 * value that contains the vendor's address loses everything but that address.
 */
function redactSpans(text: string, hits: Span[], kept: Span[]): string {
	const merged: Span[] = [];
	for (const [start, end] of hits.sort((a, b) => a[0] - b[0])) {
		const last = merged.at(-1);
		if (last && start <= last[1]) last[1] = Math.max(last[1], end);
		else merged.push([start, end]);
	}
	let out = '';
	let done = 0;
	for (const [start, end] of merged) {
		const pieces: Span[] = [];
		let from = start;
		for (const [keepStart, keepEnd] of kept) {
			if (keepEnd <= from || keepStart >= end) continue;
			if (keepStart > from) pieces.push([from, keepStart]);
			from = Math.max(from, keepEnd);
		}
		if (from < end) pieces.push([from, end]);
		for (let [pieceStart, pieceEnd] of pieces) {
			while (pieceStart < pieceEnd && /\s/.test(text.charAt(pieceStart)))
				pieceStart++;
			while (pieceEnd > pieceStart && /\s/.test(text.charAt(pieceEnd - 1)))
				pieceEnd--;
			if (!letterOrDigit.test(text.slice(pieceStart, pieceEnd))) continue;
			out += `${text.slice(done, pieceStart)}[REDACTED]`;
			done = pieceEnd;
		}
	}
	return out + text.slice(done);
}

/** Scrub only credentials, sent identifiers and free text from provider errors. */
export function redactProviderText(
	key: string,
	sent: Record<string, unknown>,
	supportDomain?: string,
) {
	const values = new Set<string>();
	function add(value: string) {
		if (letterOrDigit.test(value))
			for (const encoding of encodings(value)) values.add(encoding);
	}
	function visit(value: unknown, field: string, depth = 0) {
		if (depth > 256) return;
		if (typeof value === 'string') {
			if (!letterOrDigit.test(value)) return;
			if (controls.test(field)) return;
			if (
				(value.length < 3 || /^\d{1,4}$/.test(value)) &&
				!identifier.test(field) &&
				!personName.test(field)
			)
				return;
			add(value);
			if (personName.test(field))
				for (const word of value.match(/[\p{L}\p{N}]{2,}/gu) ?? []) add(word);
		} else if (typeof value === 'number' && identifier.test(field)) {
			add(String(value));
		} else if (Array.isArray(value)) {
			for (const item of value) visit(item, field, depth + 1);
		} else if (typeof value === 'object' && value !== null) {
			for (const [name, item] of Object.entries(value))
				visit(item, name, depth + 1);
		}
	}
	for (const [name, value] of Object.entries(sent)) visit(value, name);
	const literals = [...values].sort((a, b) => b.length - a.length);
	// Avoid compiling an upload-sized CSV or base64 value as a regular expression.
	const large = literals.filter((value) => value.length > 512);
	const small = literals.filter((value) => value.length <= 512);
	const patterns: RegExp[] = [];
	let alternatives: string[] = [];
	let patternLength = 0;
	for (const value of small) {
		const literal = value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
		const numeric = /^-?\d+$/.test(value);
		// A decimal part or a thousands group (`40,000`) keeps its digits; a list
		// (`Invalid IDs: 1441,1442`) does not.
		const prefix = numeric
			? `(?<!\\d\\.)${/^-?\d{3}$/.test(value) ? '(?<!\\d,)' : ''}`
			: '';
		const suffix = numeric ? '(?!\\.\\d)(?!,\\d{3}(?!\\d))' : '';
		const alternative = `${prefix}(?<![\\p{L}\\p{N}])${literal}(?![\\p{L}\\p{N}])${suffix}`;
		if (patternLength + alternative.length > 8192) {
			patterns.push(new RegExp(alternatives.join('|'), 'gu'));
			alternatives = [];
			patternLength = 0;
		}
		alternatives.push(alternative);
		patternLength += alternative.length + 1;
	}
	if (alternatives.length)
		patterns.push(new RegExp(alternatives.join('|'), 'gu'));
	function scrubKey(input: string) {
		if (!key) return input;
		let text = input;
		for (const encoding of encodings(key))
			text = text.replace(
				new RegExp(encoding.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'),
				'[REDACTED]',
			);
		return text;
	}
	return (input: string) => {
		const text = scrubKey(input);
		const hits: Span[] = [];
		for (const value of large)
			for (
				let at = text.indexOf(value);
				at !== -1;
				at = text.indexOf(value, at + value.length)
			)
				hits.push([at, at + value.length]);
		for (const pattern of [...patterns, emailAddress, phoneNumber])
			for (const match of text.matchAll(pattern))
				hits.push([match.index ?? 0, (match.index ?? 0) + match[0].length]);
		// The vendor's own address and hosts survive a caller value that matches
		// them, but only their exact span (Y97/Y117).
		return redactSpans(
			text,
			hits,
			supportDomain ? vendorSpans(text, supportDomain) : [],
		);
	};
}

export function asErrorRecord(value: unknown): Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}
