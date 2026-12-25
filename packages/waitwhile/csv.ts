type Cell = { text: string; raw: string };

/** Reads CSV into rows. A quoted cell can hold the separator, a new line and a doubled quote. */
function rows(csv: string, separator: string) {
	const all: Cell[][] = [];
	let row: Cell[] = [];
	const cell = new RegExp(
		`("[^"]*(?:""[^"]*)*"|[^"\\r\\n${separator}]*)(${separator}|\\r?\\n|$)`,
		'y',
	);
	while (cell.lastIndex < csv.length) {
		const found = cell.exec(csv);
		if (!found) return undefined;
		const [, raw = '', end] = found;
		const text = raw.startsWith('"')
			? raw.slice(1, -1).replaceAll('""', '"')
			: raw;
		row.push({ text, raw });
		if (end === separator && cell.lastIndex < csv.length) continue;
		// A separator at the very end leaves one more cell, which is empty.
		if (end === separator) row.push({ text: '', raw: '' });
		all.push(row);
		row = [];
	}
	return all;
}

const plain = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '');

/** A CSV text without the columns that hold one of these fields, or a part of one. */
export function withoutColumns(csv: string, names: readonly string[]) {
	const start = csv.replace(/^\uFEFF/, '');
	const first = start.split(/\r?\n/, 1)[0]!;
	const count = (mark: string) => first.split(mark).length;
	const separator = [',', ';', '\t'].reduce((best, mark) =>
		count(mark) > count(best) ? mark : best,
	);
	const table = rows(start, separator);
	const wanted = names.map(plain);
	const secret = (cell: Cell | undefined) =>
		wanted.some((name) => plain(cell?.text ?? '').startsWith(name));
	const head = table?.[0] ?? [];
	// Without clear columns nobody can tell where such a value stands.
	if (!table || table.some((row) => row.length !== head.length)) {
		if (!wanted.some((name) => plain(start).includes(name))) return csv;
		throw new Error(
			'Waitwhile visits.export: the export has no clear columns, so the ids of guest pages could not be taken out. Ask for format JSON.',
		);
	}
	if (!head.some(secret)) return csv;
	return table
		.map((row) =>
			row
				.filter((_, at) => !secret(head[at]))
				.map(({ raw }) => raw)
				.join(separator),
		)
		.join('\n');
}
