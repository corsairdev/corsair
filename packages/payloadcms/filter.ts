const TESTS = new Set([
	'equals',
	'not_equals',
	'in',
	'not_in',
	'all',
	'exists',
	'greater_than',
	'greater_than_equal',
	'less_than',
	'less_than_equal',
	'like',
	'not_like',
	'contains',
	'near',
]);
const LISTS = ['in', 'not_in', 'all'];

// A filter has passed no closer schema than "an object", so each part is looked at here.
const parts = (value: unknown) =>
	value && typeof value === 'object' && !Array.isArray(value)
		? Object.entries(value)
		: [];
// Only one value, or null for "empty". The server would read an object as part of its own query.
const single = (value: unknown) =>
	value === null || ['string', 'number', 'boolean'].includes(typeof value);

/**
 * Whether every part of a filter says something. Payload leaves out a part it cannot
 * read, and a filter without parts matches everything, also when it deletes.
 */
export function understood(where: unknown, level = 0): boolean {
	const all = parts(where);
	return (
		all.length > 0 &&
		all.every(([name, rule]) => {
			if (name === 'and' || name === 'or')
				// The server reads ten levels of an address and no more.
				return (
					level < 3 &&
					Array.isArray(rule) &&
					rule.length > 0 &&
					rule.length <= 100 &&
					rule.every((one) => understood(one, level + 1))
				);
			const tests = parts(rule);
			return (
				/^[A-Za-z_][\w-]*(\.[\w-]+)*$/.test(name) &&
				// These are dropped on the way, and "AND" would be taken for a list.
				!(name in {}) &&
				!/^(and|or)$/i.test(name) &&
				tests.length > 0 &&
				tests.every(([test, value]) =>
					!TESTS.has(test)
						? false
						: test === 'exists'
							? typeof value === 'boolean'
							: LISTS.includes(test)
								? Array.isArray(value) &&
									value.length > 0 &&
									value.length <= 100 &&
									value.every(single)
								: single(value),
				)
			);
		})
	);
}

/**
 * Whether the server reads all of a filter. A long address is refused, and Payload drops what comes after
 * 1,000 values without a word, which would widen the filter.
 */
export function short(where: unknown): boolean {
	let values = 0;
	for (const _ of named('where', where)) if (++values > 200) return false;
	return true;
}

/** A nested value in the bracket names Payload reads from an address. */
export function* named(
	name: string,
	// Filters and fields nest freely.
	value: unknown,
): Generator<[string, string]> {
	if (value === undefined) return;
	if (value === null || typeof value !== 'object') yield [name, String(value)];
	else
		for (const [key, inner] of Object.entries(value))
			yield* named(`${name}[${key}]`, inner);
}

/** The fields to give back, such as seo.title, in the form Payload takes. */
export const chosen = (fields: readonly string[]) =>
	fields.map((field): [string, string] => [
		`select[${field.split('.').join('][')}]`,
		'true',
	]);
