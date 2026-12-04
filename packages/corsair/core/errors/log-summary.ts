import {
	containsEmail,
	looksLikeSecret,
	redactText,
} from '../../async-core/redact';

// A failed call's input is logged so the call can be found again, not read:
// an issue body, an email's text or a message is the customer's data and
// stays out of logs. What is kept is what identifies the call: ids, slugs,
// `owner/repo`, numbers, flags.

const MAX_KEPT_STRING = 64;
const MAX_DEPTH = 4;
const MAX_ARRAY_ITEMS = 10;
const MAX_KEYS = 50;

const SENSITIVE_KEY =
	/token|secret|password|passwd|passphrase|api[-_]?key|authorization|cookie|credential|private[-_]?key|signature|session/i;

const isBinary = (value: object): number | undefined => {
	if (value instanceof ArrayBuffer) return value.byteLength;
	if (ArrayBuffer.isView(value)) return value.byteLength;
	if (typeof Blob !== 'undefined' && value instanceof Blob) return value.size;
	return undefined;
};

const summarizeString = (value: string): string => {
	if (value.length > MAX_KEPT_STRING || /\s/.test(value)) {
		return `<text, ${value.length} chars>`;
	}
	if (containsEmail(value)) return '<email>';
	if (looksLikeSecret(value)) return '<redacted>';
	return value;
};

function summarize(
	value: unknown,
	depth: number,
	seen: WeakSet<object>,
): unknown {
	if (value === null || value === undefined) return value;
	switch (typeof value) {
		case 'number':
		case 'boolean':
			return value;
		case 'bigint':
			return value.toString();
		case 'string':
			return summarizeString(value);
		case 'function':
			return '<function>';
		case 'symbol':
			return '<symbol>';
	}

	const object = value as object;
	const bytes = isBinary(object);
	if (bytes !== undefined) return `<binary, ${bytes} bytes>`;
	if (object instanceof Date) {
		return Number.isNaN(object.getTime()) ? '<date>' : object.toISOString();
	}
	if (seen.has(object)) return '<circular>';

	if (Array.isArray(object)) {
		if (depth >= MAX_DEPTH) return `<array, ${object.length} items>`;
		seen.add(object);
		const items = object
			.slice(0, MAX_ARRAY_ITEMS)
			.map((item) => summarize(item, depth + 1, seen));
		if (object.length > MAX_ARRAY_ITEMS) {
			items.push(`<+${object.length - MAX_ARRAY_ITEMS} more>`);
		}
		seen.delete(object);
		return items;
	}

	const entries = Object.entries(object);
	if (depth >= MAX_DEPTH) return `<object, ${entries.length} keys>`;
	seen.add(object);
	const out: Record<string, unknown> = {};
	for (const [key, item] of entries.slice(0, MAX_KEYS)) {
		// A key can be data too: a map keyed by address.
		const safeKey = containsEmail(key) ? '<email>' : key;
		out[safeKey] =
			SENSITIVE_KEY.test(key) && item !== null && item !== undefined
				? '<redacted>'
				: summarize(item, depth + 1, seen);
	}
	if (entries.length > MAX_KEYS) {
		out['<more>'] = `<+${entries.length - MAX_KEYS} keys>`;
	}
	seen.delete(object);
	return out;
}

/**
 * A copy of an operation's input that is safe to log. Numbers, booleans, null
 * and short strings without spaces (ids, slugs, `owner/repo`) are kept. Longer
 * or spaced text becomes `<text, N chars>`, an address `<email>`, a key-shaped
 * value or one under a key named like a credential `<redacted>`, bytes
 * `<binary, N bytes>`. Arrays keep their first 10 items; nesting stops at 4
 * levels.
 */
export function summarizeForLog(value: unknown): unknown {
	return summarize(value, 0, new WeakSet());
}

/** An error message fit for a log line: one line, redacted, at most 500 chars. */
export function errorMessageForLog(message: string): string {
	const line = redactText(message).replace(/\s+/g, ' ').trim();
	return line.length > 500 ? `${line.slice(0, 499)}…` : line;
}
