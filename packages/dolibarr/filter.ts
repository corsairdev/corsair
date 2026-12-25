import type { Listed } from './fields';
import { COLUMNS, FIELDS } from './fields';

type Value = string | number | boolean;
export type Condition = {
	field: string;
	op: string;
	value?: Value | readonly Value[];
};
const SIGNS: Record<string, string> = {
	eq: '=',
	ne: '!=',
	lt: '<',
	lte: '<=',
	gt: '>',
	gte: '>=',
};
const refuse = (words: string) =>
	new Error(`Invalid filter: ${words}. Nothing was sent.`);

function literal(value: Condition['value']) {
	if (typeof value === 'number') return String(value);
	if (typeof value === 'boolean') return String(Number(value));
	const text = String(value);
	// Dolibarr reads a filter by its brackets, and has no way to escape one.
	if (/[()\\\u0000-\u001f\u007f]/.test(text))
		throw refuse(
			'a value cannot hold a bracket, a backslash or a line break. Use contains for a text with brackets',
		);
	return `'${text}'`;
}

function pattern(value: Condition['value']) {
	const text = String(value);
	if (/[%\\\u0000-\u001f\u007f]/.test(text))
		throw refuse(
			'contains cannot look for a percent sign, a backslash or a line break',
		);
	// These four cannot be sent as they are, and _ stands for any one character.
	return `'%${text.replace(/[()':]/g, '_')}%'`;
}

/** Some lists put several tables together, and name the table of a column. */
function columnOf(kind: Listed, field: string) {
	const name = COLUMNS[kind][field] ?? '';
	// Before 24.0.3 the entries of a bank account are read without a name for the table.
	return name.includes('.') || kind === 'bankLine' ? name : `t.${name}`;
}

/** One condition in the language of Dolibarr. */
function term(kind: Listed, { field, op, value }: Condition) {
	const column = columnOf(kind, field);
	const type = FIELDS[kind][field];
	// Texts can be empty in two ways, and a reference or number can be 0.
	const blank =
		type === 'text'
			? `(${column}:=:'')`
			: type === 'id'
				? `(${column}:=:0)`
				: undefined;
	switch (op) {
		case 'isEmpty':
			return `((${column}:is:null)${blank ? ` or ${blank}` : ''})`;
		case 'isNotEmpty':
			return `((${column}:isnot:null)${blank ? ` and ${blank.replace(':=:', ':!=:')}` : ''})`;
		case 'contains':
			return `(${column}:like:${pattern(value)})`;
		case 'in': {
			const list = Array.isArray(value) ? value : [];
			// Dolibarr drops signs such as @ and / from a list of texts.
			return type === 'text'
				? `(${list.map((one) => `(${column}:=:${literal(one)})`).join(' or ')})`
				: `(${column}:in:${list.map(literal).join(',')})`;
		}
		case 'ne':
			return `((${column}:!=:${literal(value)}) or (${column}:is:null))`;
	}
	const sent =
		(type === 'day' || type === 'time' || type === 'stamp') &&
		typeof value === 'string'
			? value.replace('T', ' ')
			: value;
	return `(${column}:${SIGNS[op]}:${literal(sent)})`;
}

export const conditions = (kind: Listed, filter: readonly Condition[]) =>
	filter.map((one) => term(kind, one)).join(' and ');
export const column = (kind: Listed, field: string) => columnOf(kind, field);
