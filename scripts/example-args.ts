import {
	fieldSchemaCheck,
	isZodLike,
	topLevelUnionMembers,
	zodObjectFields,
} from './doc-type-match.ts';

/** A value as a single-quoted TypeScript string literal, kept on one line. */
export function quoted(value: string): string {
	const escaped = value
		.replace(/\\/g, '\\\\')
		.replace(/'/g, "\\'")
		.replace(/\n/g, '\\n')
		.replace(/\r/g, '\\r');
	return `'${escaped}'`;
}

/** An object key, quoted unless TypeScript accepts it bare (`name`, `42`). */
export function formatExampleKey(key: string): string {
	return /^(?:[A-Za-z_$][\w$]*|0|[1-9]\d{0,14})$/.test(key) ? key : quoted(key);
}

/** Render a YAML-sourced args object as a compact TypeScript object literal. */
export function formatExampleArgs(
	args: Record<string, unknown> | undefined,
): string {
	if (!args || Object.keys(args).length === 0) return '{}';

	const formatValue = (v: unknown, depth: number): string => {
		if (typeof v === 'string') {
			return quoted(v);
		}
		if (typeof v === 'number' || typeof v === 'boolean') return String(v);
		if (v === null) return 'null';
		if (Array.isArray(v)) {
			if (v.length === 0) return '[]';
			return `[${v.map((item) => formatValue(item, depth)).join(', ')}]`;
		}
		if (typeof v === 'object') {
			return formatObject(v as Record<string, unknown>, depth);
		}
		return JSON.stringify(v);
	};

	const formatObject = (
		obj: Record<string, unknown>,
		depth: number,
	): string => {
		const entries = Object.entries(obj);
		if (entries.length === 0) return '{}';
		const inline = entries.every(
			([, v]) =>
				v === null ||
				typeof v === 'string' ||
				typeof v === 'number' ||
				typeof v === 'boolean',
		);
		if (inline && entries.length <= 3 && depth === 0) {
			return `{ ${entries.map(([k, v]) => `${formatExampleKey(k)}: ${formatValue(v, depth + 1)}`).join(', ')} }`;
		}
		if (inline && entries.length <= 3) {
			return `{ ${entries.map(([k, v]) => `${formatExampleKey(k)}: ${formatValue(v, depth + 1)}`).join(', ')} }`;
		}
		const pad = '\t'.repeat(depth + 1);
		const close = '\t'.repeat(depth);
		const lines = entries.map(
			([k, v]) => `${pad}${formatExampleKey(k)}: ${formatValue(v, depth + 1)},`,
		);
		return `{\n${lines.join('\n')}\n${close}}`;
	};

	return formatObject(args, 0);
}

// Each plugin supplies different argument names and value types in its YAML.
type ExampleArgs = Record<string, unknown>;

// YAML may contain shorthand arguments, a wrapper, or malformed data.
export function normalizeApiExampleEntry(raw: unknown): {
	args?: ExampleArgs;
	call?: string;
} {
	if (raw === null || raw === undefined) return {};
	if (typeof raw !== 'object' || Array.isArray(raw)) return {};
	// The object check above lets us inspect named fields without assuming their types.
	const o = raw as ExampleArgs;
	if (typeof o.call === 'string' && o.call.trim()) {
		return { call: o.call.trim() };
	}
	if (o.args && typeof o.args === 'object' && !Array.isArray(o.args)) {
		// The wrapped arguments are also a non-array YAML object.
		return { args: o.args as ExampleArgs };
	}
	if ('call' in o || 'args' in o) {
		return { args: {} };
	}
	return { args: o };
}

// An explicit overview, including empty args, takes precedence over the YAML entry.
export function formatApiEndpointCallArgs(
	raw: ExampleArgs | undefined,
	overviewArgs?: ExampleArgs,
): string {
	if (overviewArgs !== undefined) return formatExampleArgs(overviewArgs);
	const { args, call } = normalizeApiExampleEntry(raw);
	if (call) return call;
	return formatExampleArgs(args);
}

/** Splits a rendered type on a separator that is not inside brackets. */
function splitTopLevel(source: string, separator: string): string[] {
	const parts: string[] = [];
	let depth = 0;
	let start = 0;
	for (let i = 0; i < source.length; i++) {
		const ch = source[i]!;
		if ('{([<'.includes(ch)) depth++;
		else if ('})]>'.includes(ch)) depth--;
		else if (depth === 0 && source.startsWith(separator, i)) {
			parts.push(source.slice(start, i));
			start = i + separator.length;
		}
	}
	parts.push(source.slice(start));
	return parts.map((part) => part.trim()).filter(Boolean);
}

const isObject = (value: unknown): value is ExampleArgs =>
	typeof value === 'object' && value !== null && !Array.isArray(value);

// An enum member may hold ` & ` too (`Research & Development`), so one side has to be a type.
const TYPE_TEXT =
	/^(?:string|number|boolean|any|unknown|object|JsonValue|[{(].*|Record<.*|.*\[\])$/s;

/**
 * A stand-in value for a docs type (`string`, `full | none`, `{ a: string }[]`), or undefined when none fits.
 * The docs write the string '0' and the number 0 alike; `literalsAsText` picks the string.
 */
// unknown: the stand-in can be any JSON value.
function standIn(key: string, type: string, literalsAsText: boolean): unknown {
	const [first, ...others] = topLevelUnionMembers(type).filter(
		(member) => member !== 'null' && member !== 'undefined',
	);
	if (first === undefined) return null;
	const sides = splitTopLevel(first, ' & ');
	if (
		sides.length > 1 &&
		(sides.some((side) => TYPE_TEXT.test(side)) || new Set(sides).size === 1)
	) {
		// `string & webhook` only takes the literal.
		const literal = sides.find((side) => !TYPE_TEXT.test(side));
		if (literal) return standIn(key, literal, literalsAsText);
		const values = sides
			.map((side) => standIn(key, side, literalsAsText))
			.filter((value) => value !== undefined);
		return values.length > 0 && values.every(isObject)
			? Object.assign({}, ...values)
			: values[0];
	}
	const member = first.replace(/^\((.*)\)$/s, '$1');
	if (member !== first) return standIn(key, member, literalsAsText);
	if (first.endsWith('[]')) {
		const item = standIn(key, first.slice(0, -2), literalsAsText);
		return item === undefined ? [] : [item];
	}
	if (first.startsWith('{') && first.endsWith('}')) {
		const fields = splitTopLevel(first.slice(1, -1), ',').flatMap((field) => {
			const match = /^(.+?)(\?)?:\s*([\s\S]+)$/.exec(field);
			return match && !match[2] ? [{ key: match[1]!, type: match[3]! }] : [];
		});
		return Object.fromEntries(
			fields.map(({ key: name, type: fieldType }) => {
				const value = standIn(name, fieldType, literalsAsText);
				return [name, value === undefined ? `<${name}>` : value];
			}),
		);
	}
	if (/^(?:Record<|object$)/.test(first)) return {};
	if (first === 'string') return `<${key}>`;
	if (first === 'number') return 1;
	if (first === 'boolean') return true;
	if (!literalsAsText) {
		if (/^-?\d+(?:\.\d+)?$/.test(first)) return Number(first);
		if (first === 'true' || first === 'false') return first === 'true';
	}
	// Enum members render bare. Anything else with brackets, or a type name, has no safe stand-in.
	if (
		/^(?:any|unknown|JsonValue|\(recursive\))$/.test(first) ||
		/[{}<>[\]]/.test(first)
	) {
		return others.length > 0
			? standIn(key, others.join(' | '), literalsAsText)
			: undefined;
	}
	return first.replace(/^"(.*)"$/, '$1');
}

type DocField = { key: string; optional: boolean; type: string };

/** The stand-in the schema takes, when it is given: it decides between `0` and `'0'`. */
// unknown: the stand-in can be any JSON value, and the schema is read structurally.
function standInFor(key: string, type: string, schema: unknown): unknown {
	const typed = standIn(key, type, false);
	const value = typed === undefined ? `<${key}>` : typed;
	if (!isZodLike(schema) || !fieldSchemaCheck(schema, value)) return value;
	const text = standIn(key, type, true);
	return text === undefined || fieldSchemaCheck(schema, text) ? value : text;
}

/**
 * Arguments for an operation nobody wrote an example for: its required fields,
 * each with a stand-in such as `'<noteId>'`, so the call shows what it needs.
 * An input with a choice of shapes (`{ id, url } | { id, file }`) shows the first.
 */
export function standInArgs(
	input:
		| { kind: 'object'; fields: readonly DocField[] }
		| { kind: 'inline'; type: string },
	// unknown: a plugin's zod schema, read structurally like the other checks here.
	zodInput?: unknown,
): ExampleArgs {
	if (input.kind === 'inline') {
		const value = standInFor('input', input.type, zodInput);
		return isObject(value) ? value : {};
	}
	const schemas = zodObjectFields(zodInput);
	return Object.fromEntries(
		input.fields
			.filter((field) => !field.optional)
			.map(({ key, type }) => [key, standInFor(key, type, schemas?.[key])]),
	);
}
