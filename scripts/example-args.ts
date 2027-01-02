import { topLevelUnionMembers } from './doc-type-match.ts';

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

/** Splits `a: string, b?: { c: number, d: string }` on its top-level commas. */
function topLevelFields(source: string): string[] {
	const fields: string[] = [];
	let depth = 0;
	let start = 0;
	for (let i = 0; i < source.length; i++) {
		const ch = source[i]!;
		if ('{([<'.includes(ch)) depth++;
		else if ('})]>'.includes(ch)) depth--;
		else if (ch === ',' && depth === 0) {
			fields.push(source.slice(start, i));
			start = i + 1;
		}
	}
	fields.push(source.slice(start));
	return fields.map((field) => field.trim()).filter(Boolean);
}

/** A stand-in value for a docs type (`string`, `full | none`, `{ a: string }[]`), or undefined when none fits. */
// unknown: the stand-in can be any JSON value.
function standIn(key: string, type: string): unknown {
	const [first, ...others] = topLevelUnionMembers(type).filter(
		(member) => member !== 'null' && member !== 'undefined',
	);
	if (first === undefined) return null;
	const member = first.replace(/^\((.*)\)$/s, '$1');
	if (member !== first) return standIn(key, member);
	if (first.endsWith('[]')) {
		const item = standIn(key, first.slice(0, -2));
		return item === undefined ? [] : [item];
	}
	if (first.startsWith('{') && first.endsWith('}')) {
		const fields = topLevelFields(first.slice(1, -1)).flatMap((field) => {
			const match = /^(.+?)(\?)?:\s*([\s\S]+)$/.exec(field);
			return match
				? [{ key: match[1]!, optional: Boolean(match[2]), type: match[3]! }]
				: [];
		});
		return standInArgs(fields);
	}
	if (/^(?:Record<|object$)/.test(first)) return {};
	if (first === 'string') return `<${key}>`;
	if (first === 'number') return 1;
	if (first === 'boolean') return true;
	if (/^-?\d+(?:\.\d+)?$/.test(first)) return Number(first);
	if (first === 'true' || first === 'false') return first === 'true';
	// Enum members render bare. Anything else with brackets, or a type name, has no safe stand-in.
	if (
		/^(?:any|unknown|JsonValue|\(recursive\))$/.test(first) ||
		/[{}<>[\]]/.test(first)
	) {
		return others.length > 0 ? standIn(key, others.join(' | ')) : undefined;
	}
	return first.replace(/^"(.*)"$/, '$1');
}

/**
 * Arguments for an operation nobody wrote an example for: its required fields,
 * each with a stand-in such as `'<noteId>'`, so the call shows what it needs.
 */
export function standInArgs(
	fields: readonly { key: string; optional: boolean; type: string }[],
): ExampleArgs {
	return Object.fromEntries(
		fields
			.filter((field) => !field.optional)
			.map((field) => [
				field.key,
				standIn(field.key, field.type) ?? `<${field.key}>`,
			]),
	);
}
