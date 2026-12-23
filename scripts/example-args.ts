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
