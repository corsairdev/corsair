/** Scrub values echoed by the provider without erasing field names or error codes. */
export function redactProviderText(key: string, sent: Record<string, unknown>) {
	const values = new Set<string>();
	function encodings(value: string) {
		const safe = value.toWellFormed();
		return [
			value,
			JSON.stringify(value).slice(1, -1),
			encodeURIComponent(safe),
			new URLSearchParams({ value: safe }).toString().slice(6),
		];
	}
	function addText(value: string) {
		if (value) for (const encoding of encodings(value)) values.add(encoding);
	}
	function visit(value: unknown, field: string, depth = 0) {
		if (depth > 64) return;
		if (typeof value === 'string') {
			addText(value);
		} else if (
			typeof value === 'number' &&
			(String(value).length >= 5 ||
				/(?:^id$|_id$|phone|number|secret|password|key|token)/i.test(field))
		) {
			addText(String(value));
		} else if (Array.isArray(value)) {
			for (const item of value) visit(item, field, depth + 1);
		} else if (typeof value === 'object' && value !== null) {
			for (const [name, inner] of Object.entries(value))
				visit(inner, name, depth + 1);
		}
	}
	for (const [name, value] of Object.entries(sent)) {
		visit(value, name);
		if (name === 'csv' && typeof value === 'string') {
			for (const cell of value.split(/[\r\n,;|]+/)) {
				addText(cell.trim().replace(/^"|"$/g, '').replace(/""/g, '"'));
			}
		}
	}
	const escape = (value: string) =>
		value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
	const sorted = [...values].sort((a, b) => b.length - a.length);
	const literals = sorted.filter((value) => value.length >= 6);
	const short = sorted
		.filter((value) => value.length < 6)
		.map(
			(value) =>
				new RegExp(
					`(?<![\\p{L}\\p{N}])${escape(value)}(?![\\p{L}\\p{N}])`,
					'gu',
				),
		);
	return (input: string) => {
		let text = input;
		if (key)
			for (const encoding of encodings(key))
				text = text.split(encoding).join('[REDACTED]');
		for (const value of literals) text = text.replaceAll(value, '[REDACTED]');
		for (const pattern of short) text = text.replace(pattern, '[REDACTED]');
		return text
			.replace(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g, '[REDACTED]')
			.replace(
				/(?:\+\d{1,3}[-. ]?)?(?:\(\d{3}\)|\d{3})[-. ]?\d{3}[-. ]?\d{4}\b/g,
				'[REDACTED]',
			);
	};
}

export function asErrorRecord(value: unknown): Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}
