import type { Raw } from './transport';

/**
 * Whether every part of a filter says something. Hasura reads an empty condition, an empty
 * list and null as "everything", and % stands for any text.
 */
// A filter can hold any JSON, so it is looked at part by part.
export function narrow(part: Raw): boolean {
	const entries = isObject(part) ? Object.entries(Object(part)) : [];
	return (
		entries.length > 0 &&
		entries.every(([name, value]) => {
			const word = operator(name, value);
			if (word === 'and' || word === 'or')
				return Array.isArray(value) && value.length > 0 && value.every(narrow);
			if (word === 'exists') return narrow(Object(value)._where);
			if (value === null || value === undefined) return false;
			if (word === undefined || word === 'not')
				return isObject(value)
					? narrow(value)
					: word === undefined && said(value);
			return (
				said(value) &&
				!(/like|similar/.test(word) && /^[%_]*$/.test(String(value))) &&
				!(/regex/.test(word) && /^[\^$.*]*$/.test(String(value)))
			);
		})
	);
}
/** The test or link a name stands for. A column can start with _ as well, and then holds tests of its own. */
function operator(name: string, value: Raw) {
	const word = /^[_$]([a-z_]+)$/.exec(name)?.[1];
	const takes =
		/^(and|or|not|exists|n?eq|contains|contained_in|st_[a-z_]+|matches(_fulltext)?|(ancestor|descendant)(_any)?)$/;
	return word && isObject(value) && !takes.test(word) ? undefined : word;
}
const isObject = (value: Raw) =>
	typeof value === 'object' && value !== null && !Array.isArray(value);
const said = (value: Raw) =>
	typeof value !== 'object' || Object.keys(Object(value)).length > 0;
