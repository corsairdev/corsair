import type { FieldType, Kind } from './fields';
import { DATES, FIELDS, SOURCES } from './fields';

// Records of Dolibarr have about 100 fields, most of them empty and of no set type.
export type Loose = Record<string, unknown>;

const isKind = (type: FieldType): type is Kind => Object.hasOwn(FIELDS, type);
const instant = (seconds: number) =>
	new Date(seconds * 1000).toISOString().replace('.000Z', 'Z');

/**
 * A day comes as the midnight that starts it on the server, or as 10:30 in UTC
 * where Dolibarr keeps the time sent below. 13 hours later both are on the same
 * day in UTC, for a server anywhere from UTC-10 to UTC+13.
 */
const LATER = 13 * 60 * 60;

// Dolibarr sends one field as a number, a text, a list or nothing. The type in the table says what comes out.
function read(type: FieldType, value: unknown): unknown {
	if (value === undefined || value === null || value === '') return undefined;
	if (isKind(type)) {
		const rows = Object.values(Object(value));
		return rows.length ? rows.map((row) => tidy(type, row)) : undefined;
	}
	const number = Number(value);
	switch (type) {
		case 'id':
			// 0 and -1 stand for none.
			return number > 0 ? number : undefined;
		case 'number':
			return Number.isFinite(number) ? number : undefined;
		case 'flag':
			return number > 0 || value === true;
		case 'time':
			if (Number.isNaN(number)) return String(value);
			return number ? instant(number) : undefined;
		case 'day':
			if (Number.isNaN(number)) return String(value).slice(0, 10);
			return number ? instant(number + LATER).slice(0, 10) : undefined;
		case 'ids':
			return Object.values(Object(value))
				.map((one) => Number(Object(one).id))
				.filter((id) => id > 0);
		case 'custom': {
			const filled = Object.entries(Object(value))
				.filter(([, one]) => one !== null && one !== '')
				.map(([field, one]) => [field.replace(/^options_/, ''), one]);
			return filled.length ? Object.fromEntries(filled) : undefined;
		}
		default:
			return typeof value === 'object' ? undefined : String(value);
	}
}

/** What a category sorts, by the number Dolibarr gives it. */
export const SORTS = [
	'product',
	'supplier',
	'customer',
	'member',
	'contact',
	'bankAccount',
	'project',
	'user',
	'bankLine',
	'warehouse',
	'event',
	'websitePage',
	'ticket',
	'article',
];
// Read from a reply, which has passed no schema yet.
const sortOf = (number: unknown) =>
	SORTS[Number(number)] ?? read('text', number);

/** The named fields of a record that hold something, with numbers and dates as such. */
// Read from a reply, which has passed no schema yet.
export function tidy(kind: Kind, record: unknown): Loose {
	const raw: Loose = Object(record);
	const found: Loose = {};
	for (const [name, type] of Object.entries(FIELDS[kind])) {
		for (const source of SOURCES[kind]?.[name] ?? [name]) {
			const value =
				kind === 'category' && name === 'type'
					? sortOf(raw[source])
					: read(type, raw[source]);
			if (value === undefined) continue;
			found[name] = value;
			break;
		}
	}
	return found;
}

/** The fields a list asks for. Lines stay out, because they make it many times as long. */
export const wanted = (kind: Kind) =>
	Object.entries(FIELDS[kind])
		.filter(([, type]) => !isKind(type))
		.flatMap(([name]) => SOURCES[kind]?.[name] ?? [name])
		.join(',');

const seconds = (text: string) => Math.floor(Date.parse(text) / 1000);
/** 10:30 in UTC is on the same day everywhere from UTC-10 to UTC+13. */
// Values of arguments and replies, looked up by name. Anything but a date gives no number.
export const dayOf = (day: unknown) => seconds(`${day}T10:30:00Z`);
// Values of arguments and replies, looked up by name. Anything but a date gives no number.
export const timeOf = (time: unknown) => seconds(String(time));

// A value of the arguments, looked up by name. The input schema has checked it.
function send(kind: Kind, name: string, value: unknown): unknown {
	if (value === null || value === undefined) return value;
	if (typeof value === 'boolean') return Number(value);
	const date = DATES[kind]?.[name];
	if (date) return date === 'day' ? dayOf(value) : timeOf(value);
	const type = FIELDS[kind][name];
	if (type && isKind(type) && Array.isArray(value))
		return value.map((row) => wire(type, row));
	if (type === 'custom')
		return Object.fromEntries(
			Object.entries(Object(value)).map(([field, one]) => [
				field.startsWith('options_') ? field : `options_${field}`,
				one === null ? '' : typeof one === 'boolean' ? Number(one) : one,
			]),
		);
	return value;
}

// Purchase invoices call these two by other names.
const RENAMED: Partial<Record<Kind, Record<string, string>>> = {
	supplierInvoiceLine: { desc: 'description', subprice: 'pu_ht' },
};

/** The values of the caller as Dolibarr takes them. */
export function wire(kind: Kind, values: Loose): Loose {
	return Object.fromEntries(
		Object.entries(values).flatMap(([name, value]) => {
			const sent = send(kind, name, value);
			const other = RENAMED[kind]?.[name];
			return other
				? [
						[name, sent],
						[other, sent],
					]
				: [[name, sent]];
		}),
	);
}
