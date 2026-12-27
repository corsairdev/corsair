import type { Raw } from './transport';

/**
 * Whether every part of a filter says something. Directus reads an empty condition or an
 * empty list as "everything", and % and _ stand for any text in a search.
 */
// A filter can hold any JSON, so it is looked at part by part.
export function narrow(part: Raw, test?: string): boolean {
	if (Array.isArray(part))
		return part.length > 0 && part.every((one) => narrow(one));
	if (part && typeof part === 'object') {
		const entries = Object.entries(part);
		return (
			entries.length > 0 &&
			entries.every(([name, value]) =>
				name === '_and' || name === '_or'
					? Array.isArray(value) &&
						value.length > 0 &&
						value.every(
							(one) =>
								Object(one) === one && !Array.isArray(one) && narrow(one),
						)
					: narrow(value, name),
			)
		);
	}
	return !(
		test &&
		/^_n?i?(contains|starts_with|ends_with)$/.test(test) &&
		/^[%_]*$/.test(String(part))
	);
}
