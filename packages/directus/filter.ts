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

const PERSON = ['id', 'first_name', 'last_name', 'email'];
/**
 * Whether a condition on the activity stays with who did what. An activity also leads to what was
 * saved, which holds settings and keys of other services.
 */
export const deeds = (
	where: Raw,
	names: readonly string[] = [
		'action',
		'collection',
		'item',
		'timestamp',
		'user',
	],
): boolean =>
	Object.entries(Object(where)).every(([name, part]) => {
		if (name === '_and' || name === '_or')
			return Array.isArray(part) && part.every((one) => deeds(one, names));
		return (
			names.includes(name) &&
			Object.entries(Object(part)).every(([test, value]) =>
				/^_(?!and$|or$)/.test(test)
					? Object(value) !== value || Array.isArray(value)
					: name === 'user' && deeds({ [test]: value }, PERSON),
			)
		);
	});

/**
 * Whether a rule needs this field of this collection. `leads` tells where a link goes. Where it
 * can't, the name alone counts.
 */
export function uses(
	rule: Raw,
	gone: readonly [collection: string, field: string],
	leads: (from: string, name: string) => string | undefined,
	at?: string,
): boolean {
	const [collection, field] = gone;
	// A rule can compare with a field of the user, such as $CURRENT_USER.team.
	if (typeof rule === 'string')
		return /^\$CURRENT_\w+\./.test(rule) && rule.split('.').includes(field);
	if (Array.isArray(rule))
		return rule.some((one) => uses(one, gone, leads, at));
	return Object.entries(Object(rule)).some(([name, part]) => {
		if (/^_(and|or|some|none)$/.test(name)) return uses(part, gone, leads, at);
		// year(date), item:articles for a link to any collection, or $FOLLOW(articles,author)
		const follows = name.startsWith('$');
		const [first = '', second] = name
			.replace(/^\$?\w+\((.*)\)$/, '$1')
			.split(/[:,]/)
			.map((one) => one.trim());
		const own = at === undefined || at === collection;
		return (
			(follows ? second === field : own && first === field) ||
			uses(
				part,
				gone,
				leads,
				follows ? first : (second ?? (at && leads(at, first))),
			)
		);
	});
}

/** Whether a rule for reading leaves out every record that has this value in this field. */
// A rule can hold any JSON.
export function hides(rule: Raw, field: string, value: Raw): boolean {
	const text = String(value);
	// A list can also be one text with commas.
	const texts = (list: Raw) =>
		Array.isArray(list) ? list.map(String) : String(list).split(',');
	const loose = (one: string) => one.trim().toLowerCase();
	return Object.entries(Object(rule)).some(([name, part]) => {
		const parts = Array.isArray(part) ? part : [];
		if (name === '_and') return parts.some((one) => hides(one, field, value));
		if (name === '_or')
			return parts.length > 0 && parts.every((one) => hides(one, field, value));
		if (name !== field) return false;
		// Some databases take Draft, draft and one with a space behind it for the same.
		return Object.entries(Object(part)).some(([test, wanted]) =>
			test === '_eq'
				? loose(String(wanted)) !== loose(text)
				: test === '_in'
					? !texts(wanted).map(loose).includes(loose(text))
					: test === '_neq'
						? wanted === value
						: test === '_nin' && texts(wanted).includes(text),
		);
	});
}
