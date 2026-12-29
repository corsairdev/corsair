function escapeForRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Parses JSON text, keeping the exact digits of the named fields: a number
 * (or a list of numbers) under one of those names is quoted before
 * `JSON.parse` would round it past 2^53 (TikTok's int64 post ids). A name
 * inside a string value is escaped (`\"`) in the text, so it never matches.
 */
export function parseJsonKeepingDigits(
	text: string,
	fields: readonly string[],
): unknown {
	let quoted = text;
	for (const field of fields) {
		const pattern = new RegExp(
			`("${escapeForRegExp(field)}"\\s*:\\s*)(\\[[\\d\\s,-]*\\]|-?\\d+)`,
			'g',
		);
		quoted = quoted.replace(
			pattern,
			(_match, key: string, value: string) =>
				key + value.replace(/-?\d+/g, (digits) => `"${digits}"`),
		);
	}
	return JSON.parse(quoted);
}
