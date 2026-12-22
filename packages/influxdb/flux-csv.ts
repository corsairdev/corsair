/** Flux appends its error as the final table, even after sending an HTTP 200. */
export function fluxCsvFailure(text: string, delimiter: unknown) {
	const separator =
		typeof delimiter === 'string' && [...delimiter].length === 1
			? delimiter
			: ',';
	let previous = '';
	let current = '';
	let start = 0;
	let quoted = false;
	for (let i = 0; i <= text.length; i++) {
		if (text[i] === '"') quoted = !quoted;
		if (quoted || (text[i] !== '\n' && i !== text.length)) continue;
		const record = text.slice(start, i).replace(/\r$/, '');
		start = i + 1;
		if (!record) continue;
		previous = current;
		current = record;
	}
	if (
		previous !== ['', 'error', 'reference'].join(separator) ||
		!current.startsWith(separator)
	)
		return;
	const split = current.lastIndexOf(separator);
	if (split === 0) return;
	const reference = current.slice(split + separator.length);
	if (reference && !/^\d+$/.test(reference)) return;
	const field = current.slice(separator.length, split);
	const message =
		field.startsWith('"') && field.endsWith('"')
			? field.slice(1, -1).replaceAll('""', '"')
			: field;
	return { message, reference };
}
