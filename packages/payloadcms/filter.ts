// not_like and near are left out: with SQL Payload compares not_like with the whole text, and with MongoDB it counts without near.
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
	'contains',
]);
const LISTS = ['in', 'not_in', 'all'];

// A filter has passed no closer schema than "an object", so each part is looked at here.
const parts = (value: unknown) =>
	value && typeof value === 'object' && !Array.isArray(value)
		? Object.entries(value)
		: [];
const list = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);
// Only one value. The server would read an object as part of its own query.
const single = (value: unknown) =>
	['string', 'number', 'boolean'].includes(typeof value);

/**
 * Whether every part of a filter says something. Payload leaves out a part it cannot
 * read, and a filter without parts matches everything.
 */
export function understood(where: unknown, level = 0): boolean {
	const all = parts(where);
	return (
		all.length > 0 &&
		all.every(([name, rule]) => {
			if (name === 'and' || name === 'or')
				return (
					level < 5 &&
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
								: single(value) ||
									(value === null && ['equals', 'not_equals'].includes(test)),
				)
			);
		})
	);
}

/** One test of one field. null is written as "has no value", which every database reads alike. */
const alone = (name: string, test: string, value: unknown) => ({
	[name]:
		value === null ? { exists: test === 'not_equals' } : { [test]: value },
});

/**
 * A filter as tests that each stand alone, all of which have to hold. Payload drops one of two tests of the
 * same field, or an "and" beside something else, without a word, and that would widen the filter.
 */
const split = (where: unknown): Record<string, unknown>[] =>
	parts(where).flatMap(([name, rule]) =>
		name === 'and'
			? list(rule).flatMap(split)
			: name === 'or'
				? [{ or: list(rule).map(apart) }]
				: parts(rule).flatMap(([test, value]) =>
						// With SQL, not_in leaves out a record without a value, and not_equals keeps it.
						test === 'not_in'
							? list(value).map((one) => alone(name, 'not_equals', one))
							: [alone(name, test, value)],
					),
	);

/** The filter in the one form that every version of Payload reads whole. */
export function apart(where: unknown): Record<string, unknown> {
	const [first = {}, ...others] = split(where);
	return others.length ? { and: [first, ...others] } : first;
}

/**
 * Whether the server reads all of a filter. A long address is refused, and Payload drops what comes after
 * 1,000 values or ten levels without a word, which would widen the filter.
 */
export function reaches(where: unknown): boolean {
	let values = 0;
	for (const [name] of named('where', apart(where)))
		if (++values > 200 || name.split('[').length > 11) return false;
	return true;
}

/** Every test in a filter, also those inside and and or. */
export const tests = (
	where: unknown,
): { field: string; test: string; value: unknown }[] =>
	parts(where).flatMap(([name, rule]) =>
		name === 'and' || name === 'or'
			? list(rule).flatMap(tests)
			: parts(rule).map(([test, value]) => ({ field: name, test, value })),
	);

/**
 * Before 3.88, Payload puts a value for a part of a JSON field into its SQL as it is. A value for such a field
 * can only do harm with signs that later versions refuse there, or as several words in a list.
 */
export const harmless = (test: string, value: unknown) =>
	(Array.isArray(value) ? value : [value]).every(
		(one) =>
			typeof one !== 'string' ||
			(LISTS.includes(test) ? /^[\w@.\-+:]*$/ : /^[\w @.\-+:]*$/).test(one),
	);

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
