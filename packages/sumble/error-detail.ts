function encodings(value: string) {
	const wellFormed = value.toWellFormed();
	return [
		value,
		JSON.stringify(value).slice(1, -1),
		encodeURIComponent(wellFormed),
		new URLSearchParams({ value: wellFormed }).toString().slice(6),
	];
}

function csvDataRows(csv: string): string {
	let quoted = false;
	for (let index = 0; index < csv.length; index++) {
		const char = csv[index];
		if (char === '"') quoted = !quoted;
		if (!quoted && (char === '\n' || char === '\r'))
			return csv.slice(index + 1);
	}
	return '';
}

const identifier =
	/(?:^ids?$|_ids?$|Ids?$|IDs?$|uuid|phone|^number$|secret|password|api.?key|token|^(?:first|last|full)_?name$|^lat$|^lng$|^latitude$|^longitude$)/i;
const controls =
	/^(?:page|page_?size|per_?page|limit|maxAgeSeconds|max_?credits|timeout|offset|sort(?:By|Order)?|fields?|attributes?|direction|orderBy|operator|column|default_field|path|field|_source|countries|countryCode|country)$/i;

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
		if (depth > 256) return;
		if (typeof value === 'string') {
			if (controls.test(field)) return;
			if (
				(value.length < 3 || /^\d{1,4}$/.test(value)) &&
				!identifier.test(field)
			)
				return;
			add(value);
			if (/^(?:first|last|full)_?name$/i.test(field))
				for (const word of value.match(/[\p{L}\p{N}]{4,}/gu) ?? []) add(word);
			if (field === 'csv')
				for (const cell of csvDataRows(value).split(/[\r\n,;|]+/))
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
	const patterns: RegExp[] = [];
	let alternatives: string[] = [];
	let patternLength = 0;
	for (const value of small) {
		const literal = value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
		const wholeNumber = /^\d+$/.test(value);
		const prefix = wholeNumber ? '(?<!\\d[,.])' : '';
		const suffix = wholeNumber ? '(?![,.]\\d)' : '';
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
	return (input: string) => {
		let text = input;
		if (key)
			for (const encoding of encodings(key))
				text = text.replace(
					new RegExp(encoding.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'),
					'[REDACTED]',
				);
		for (const value of large) text = text.replaceAll(value, '[REDACTED]');
		for (const pattern of patterns) text = text.replace(pattern, '[REDACTED]');
		return text
			.replace(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/gi, (email) =>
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
