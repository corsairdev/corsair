function encodings(value: string) {
	const wellFormed = value.toWellFormed();
	return [
		value,
		JSON.stringify(value).slice(1, -1),
		encodeURIComponent(wellFormed),
		new URLSearchParams({ value: wellFormed }).toString().slice(6),
	];
}

const identifier =
	/(?:^ids?$|_ids?$|Ids?$|IDs?$|uuid|phone|secret|password|api.?key|token)/i;
const controls =
	/^(?:page_?size|limit|maxAgeSeconds|offset|sort(?:By|Order)?|fields?|attributes?|direction|orderBy|operator|column|industry)$/i;

/** Scrub only credentials, sent identifiers and free text from provider errors. */
export function redactProviderText(
	key: string,
	sent: Record<string, unknown>,
	supportDomain?: string,
) {
	const values = new Set<string>();
	function add(value: string) {
		if (value) for (const encoding of encodings(value)) values.add(encoding);
	}
	function visit(value: unknown, field: string, depth = 0) {
		if (depth > 64 || controls.test(field)) return;
		if (typeof value === 'string') {
			if (value in sent) return;
			if (/^\d+$/.test(value) && !identifier.test(field)) return;
			add(value);
			if (/^(?:(?:first|last|full|company)_?)?name$/i.test(field))
				for (const word of value.match(/[\p{L}\p{N}]{3,}/gu) ?? []) add(word);
			if (field === 'csv')
				for (const cell of value.split(/[\r\n,;|]+/))
					add(cell.trim().replace(/^"|"$/g, '').replace(/""/g, '"'));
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
	const pattern = small.length
		? new RegExp(
				small
					.map((value) => {
						const literal = value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
						return `(?<![\\p{L}\\p{N}])${literal}(?![\\p{L}\\p{N}])`;
					})
					.join('|'),
				'giu',
			)
		: undefined;
	return (input: string) => {
		let text = input;
		if (key)
			for (const encoding of encodings(key))
				text = text.replaceAll(encoding, '[REDACTED]');
		for (const value of large) text = text.replaceAll(value, '[REDACTED]');
		if (pattern) text = text.replace(pattern, '[REDACTED]');
		return text
			.replace(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g, (email) =>
				supportDomain && email.toLowerCase().endsWith(`@${supportDomain}`)
					? email
					: '[REDACTED]',
			)
			.replace(
				/(?:\+\d{7,15}|(?:\+\d{1,3}[-. ]?)?(?:\(\d{3}\)[-. ]?|\d{3}[-. ])\d{3}[-. ]\d{4})\b/g,
				'[REDACTED]',
			);
	};
}

export function asErrorRecord(value: unknown): Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}
