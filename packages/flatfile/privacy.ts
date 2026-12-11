const confidential =
	/^(?:access[-_]?token|refresh[-_]?token|token|secret(?:[-_]?key)?|api[-_]?key|publishable[-_]?key|password|authorization|guest[-_]?link|signed[-_]?url|download[-_]?url|callback[-_]?url)$/i;
const keyedLink =
	/[?&](?:x-amz-[\w-]+|token|key|password|signature|secret|sig|code)=/i;

/** Drop Flatfile-issued credentials and keyed links from both reads and writes. */
export function filterFlatfileOutput(value: unknown, depth = 0): unknown {
	if (depth > 40) return undefined;
	if (typeof value === 'string')
		return keyedLink.test(value) ? undefined : value;
	if (Array.isArray(value))
		return value.map((item) => {
			const filtered = filterFlatfileOutput(item, depth + 1);
			return filtered === undefined ? '[REDACTED]' : filtered;
		});
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value).flatMap(([name, child]) => {
			if (confidential.test(name)) return [];
			const filtered =
				name === 'values' &&
				'id' in value &&
				child &&
				typeof child === 'object' &&
				!Array.isArray(child)
					? Object.fromEntries(
							Object.entries(child).map(([column, cell]) => [
								column,
								filterFlatfileOutput(cell, depth + 1),
							]),
						)
					: filterFlatfileOutput(child, depth + 1);
			return filtered === undefined ? [] : [[name, filtered]];
		}),
	);
}
