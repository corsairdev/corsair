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

/** Whether a filter asks for a field, at any depth. Values may hold any text. */
export const asks = (part: Raw, field: string): boolean =>
	Array.isArray(part)
		? part.some((one) => asks(one, field))
		: Object(part) === part &&
			Object.entries(part as object).some(
				([name, value]) => name.includes(field) || asks(value, field),
			);

/** Whether a rule for reading leaves out every record that has this value in this field. */
// A rule can hold any JSON.
export function hides(rule: Raw, field: string, value: Raw): boolean {
	const text = String(value);
	// A list can also be one text with commas.
	const texts = (list: Raw) =>
		Array.isArray(list) ? list.map(String) : String(list).split(',');
	const loose = (list: readonly string[]) =>
		list.map((one) => one.trim().toLowerCase());
	return Object.entries(Object(rule)).some(([name, part]) => {
		const parts = Array.isArray(part) ? part : [];
		if (name === '_and') return parts.some((one) => hides(one, field, value));
		if (name === '_or')
			return parts.length > 0 && parts.every((one) => hides(one, field, value));
		if (name !== field) return false;
		// Some databases take Draft and draft for the same.
		return Object.entries(Object(part)).some(([test, wanted]) =>
			test === '_eq' || test === '_in'
				? !loose(texts(wanted)).includes(text.toLowerCase())
				: test === '_neq'
					? wanted === value
					: test === '_nin' && texts(wanted).includes(text),
		);
	});
}
