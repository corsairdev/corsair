/** Variables as Dokploy keeps them: one text in the form of a .env file. It reads them with the dotenv package, and so do we. */
const LINE =
	/^(\s*)(?:export\s+)?([\w.-]+)(?:\s*=\s*?|:\s+?)(\s*'(?:\\'|[^'])*'|\s*"(?:\\"|[^"])*"|\s*`(?:\\`|[^`])*`|[^#\r\n]+)?\s*(#.*)?$/gm;

function read(text: string) {
	return [...text.replace(/\r\n?/g, '\n').matchAll(LINE)].map((found) => {
		const raw = (found[3] ?? '').trim();
		const value = raw.replace(/^(['"`])([\s\S]*)\1$/gm, '$2');
		const start = found.index + (found[1] ?? '').length;
		return {
			name: found[2] ?? '',
			value: raw.startsWith('"')
				? value.replace(/\\n/g, '\n').replace(/\\r/g, '\r')
				: value,
			start,
			// The value ends here. A comment may follow, on this line or on the next one.
			end:
				start +
				found[0]
					.slice((found[1] ?? '').length)
					.slice(0, -(found[4] ?? '').length || undefined)
					.trimEnd().length,
		};
	});
}

/** Only the names, each once. */
export const names = (text: string) => [
	...new Set(read(text).map(({ name }) => name)),
];

type Entry = { name: string; value: string };
const same = (left: readonly Entry[], right: readonly Entry[]) =>
	left.length === right.length &&
	left.every(
		({ name, value }, n) =>
			name === right[n]?.name && value === right[n]?.value,
	);

/** Writes a value so that Dokploy reads back exactly the same one, and what follows it as before. */
function line(
	name: string,
	value: string,
	rest = '\nNEXT=1',
	after: readonly Entry[] = [{ name: 'NEXT', value: '1' }],
) {
	for (const quote of ['', "'", '`', '"']) {
		const written = `${name}=${quote}${value}${quote}`;
		if (same(read(written + rest), [{ name, value }, ...after])) return written;
	}
	throw new Error(
		`The value of ${name} mixes quotes in a way that Dokploy cannot keep, so nothing was changed.`,
	);
}

/** Changes single variables. Everything else in the text stays as it is, comments too. */
export function edit(
	text: string,
	set: Readonly<Record<string, string>>,
	remove: readonly string[],
) {
	const source = text.replace(/\r\n?/g, '\n');
	const found = read(source);
	// A text that cannot be read, such as one that is still encrypted, is not touched.
	if (/^\s*enc:v\d/m.test(source))
		throw new Error('The variables could not be read, so nothing was changed.');
	const known = new Set(found.map(({ name }) => name));
	const missing = remove.filter((name) => !known.has(name));
	if (missing.length)
		throw new Error(
			`There is no variable ${missing.join(', ')}, so nothing was changed.`,
		);
	const wanted = new Map(Object.entries(set));
	const left = new Map(wanted);
	for (const name of remove)
		if (left.has(name))
			throw new Error(
				`${name} is in set and in remove, so nothing was changed.`,
			);
	// The last of several lines with one name counts, so that one gets the new value.
	const last = new Map(found.map((entry) => [entry.name, entry.start]));
	let result = '';
	let at = 0;
	const kept: Entry[] = [];
	for (const [n, { name, value: old, start, end }] of found.entries()) {
		if (!remove.includes(name) && !wanted.has(name)) {
			kept.push({ name, value: old });
			continue;
		}
		const value = left.get(name);
		result += source.slice(at, start);
		at = end;
		if (value !== undefined && last.get(name) === start) {
			// A comment behind the value stays, and a quote in it must not become part of the value.
			// A look at the next variable is enough here: the whole text is read again at the end.
			result += line(
				name,
				value,
				source.slice(end, found[n + 1]?.end),
				found.slice(n + 1, n + 2),
			);
			kept.push({ name, value });
			left.delete(name);
		} else {
			// The comment on the same line goes with the variable.
			at += /^[^\n]*\n?/.exec(source.slice(at))?.[0].length ?? 0;
		}
	}
	result += source.slice(at);
	const added = [...left].map(([name, value]) => line(name, value)).join('\n');
	const changed = [result, added]
		.filter(Boolean)
		.join(result.endsWith('\n') ? '' : '\n');
	const expected = [
		...kept,
		...[...left].map(([name, value]) => ({ name, value })),
	];
	if (!same(read(changed), expected))
		throw new Error(
			'The variables could not be changed without changing others, so nothing was changed.',
		);
	return changed;
}
