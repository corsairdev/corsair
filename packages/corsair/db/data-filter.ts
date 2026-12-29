/**
 * The ORM's `data` filters, applied to an opened document in memory. With
 * encryptDataAtRest on, the stored document is ciphertext, so SQL cannot read
 * a field: search opens each candidate row and asks this instead. It mirrors
 * the SQL in kysely/orm.ts (applyDataFilter) as Postgres runs it, so a filter
 * means the same thing on either path: LIKE is case-sensitive and a missing or
 * null field matches nothing, as a NULL comparison does. `%` and `_` in a
 * pattern are taken literally here, where SQL would treat them as wildcards.
 */

export type DataFieldType = 'string' | 'number' | 'boolean' | 'date';

/**
 * A field read from an opened plugin document. unknown: the plugin's zod schema
 * is not in scope here, and the stored JSON may predate it, so every reader
 * below narrows the value with typeof instead of trusting a declared type.
 */
type StoredValue = unknown;

/**
 * A filter as the caller passed it for one field. unknown: it is typed against
 * a plugin schema this module never sees (DataSearchFilter in db/orm.ts), so
 * each matcher narrows it with typeof, as the SQL builders do.
 */
type FilterInput = unknown;

type FilterObject = Record<string, FilterInput>;

const isFilterObject = (v: FilterInput): v is FilterObject =>
	typeof v === 'object' &&
	v !== null &&
	!Array.isArray(v) &&
	!(v instanceof Date);

/** The field as Postgres `->>` reads it: text, or null for a missing or null field. */
function asText(value: StoredValue): string | null {
	if (value === undefined || value === null) return null;
	if (typeof value === 'string') return value;
	if (typeof value === 'number' || typeof value === 'boolean')
		return String(value);
	return JSON.stringify(value);
}

function asNumber(value: StoredValue): number | null {
	if (typeof value === 'number') return Number.isFinite(value) ? value : null;
	if (typeof value === 'string' && value.trim() !== '') {
		const n = Number(value);
		return Number.isFinite(n) ? n : null;
	}
	return null;
}

function asBoolean(value: StoredValue): boolean | null {
	if (typeof value === 'boolean') return value;
	if (value === 'true') return true;
	if (value === 'false') return false;
	return null;
}

/** A stored date is the ISO string zod's Date became in JSON. */
function asTime(value: StoredValue): number | null {
	if (value instanceof Date) return value.getTime();
	if (typeof value !== 'string' && typeof value !== 'number') return null;
	const ms = new Date(value).getTime();
	return Number.isNaN(ms) ? null : ms;
}

function matchesString(value: StoredValue, filter: FilterInput): boolean {
	const text = asText(value);
	if (typeof filter === 'string') return text === filter;
	if (!isFilterObject(filter)) return true;
	if (text === null) {
		// No operator the SQL path applies matches a NULL; with none given it adds no clause.
		return !(
			typeof filter.equals === 'string' ||
			typeof filter.contains === 'string' ||
			typeof filter.startsWith === 'string' ||
			typeof filter.endsWith === 'string' ||
			Array.isArray(filter.in)
		);
	}
	if (typeof filter.equals === 'string' && text !== filter.equals) return false;
	if (typeof filter.contains === 'string' && !text.includes(filter.contains))
		return false;
	if (
		typeof filter.startsWith === 'string' &&
		!text.startsWith(filter.startsWith)
	)
		return false;
	if (typeof filter.endsWith === 'string' && !text.endsWith(filter.endsWith))
		return false;
	if (Array.isArray(filter.in) && !filter.in.includes(text)) return false;
	return true;
}

function matchesNumber(value: StoredValue, filter: FilterInput): boolean {
	const n = asNumber(value);
	if (typeof filter === 'number') return n === filter;
	if (!isFilterObject(filter)) return true;
	const checks: Array<[FilterInput, (x: number, f: number) => boolean]> = [
		[filter.equals, (x, f) => x === f],
		[filter.gt, (x, f) => x > f],
		[filter.gte, (x, f) => x >= f],
		[filter.lt, (x, f) => x < f],
		[filter.lte, (x, f) => x <= f],
	];
	for (const [f, ok] of checks) {
		if (typeof f !== 'number') continue;
		if (n === null || !ok(n, f)) return false;
	}
	if (Array.isArray(filter.in) && (n === null || !filter.in.includes(n)))
		return false;
	return true;
}

function matchesBoolean(value: StoredValue, filter: FilterInput): boolean {
	const b = asBoolean(value);
	if (typeof filter === 'boolean') return b === filter;
	if (isFilterObject(filter) && typeof filter.equals === 'boolean')
		return b === filter.equals;
	return true;
}

function matchesDate(value: StoredValue, filter: FilterInput): boolean {
	const t = asTime(value);
	if (filter instanceof Date) return t === filter.getTime();
	if (!isFilterObject(filter)) return true;
	const at = (d: FilterInput) => (d instanceof Date ? d.getTime() : null);
	const equals = at(filter.equals);
	const before = at(filter.before);
	const after = at(filter.after);
	const [start, end] =
		Array.isArray(filter.between) && filter.between.length === 2
			? filter.between.map(at)
			: [null, null];
	const bounds = [equals, before, after, start, end];
	if (bounds.every((b) => b === null)) return true;
	if (t === null) return false;
	if (equals !== null && t !== equals) return false;
	if (before !== null && !(t < before)) return false;
	if (after !== null && !(t > after)) return false;
	if (start != null && !(t >= start)) return false;
	if (end != null && !(t <= end)) return false;
	return true;
}

/**
 * True when `data` passes every filter, AND-ed as the SQL path does. A field
 * with no known type filters as a string, as it does in SQL.
 */
export function matchesDataFilter(
	data: StoredValue,
	filters: Record<string, FilterInput>,
	fieldTypes: Record<string, DataFieldType>,
): boolean {
	const doc = isFilterObject(data) ? data : {};
	for (const [key, filter] of Object.entries(filters)) {
		if (filter === undefined) continue;
		const value = doc[key];
		const type = fieldTypes[key] ?? 'string';
		const ok =
			type === 'number'
				? matchesNumber(value, filter)
				: type === 'boolean'
					? matchesBoolean(value, filter)
					: type === 'date'
						? matchesDate(value, filter)
						: matchesString(value, filter);
		if (!ok) return false;
	}
	return true;
}
