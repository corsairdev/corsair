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

// Fields that hold what a person wrote: summarised even when the value is one
// word ("Confidential" as a title is the customer's text, not an id).
const FREE_TEXT_KEY =
	/^(title|body|text|content|contents|message|messages|description|note|notes|comment|comments|subject|summary|prompt|query|q|search|caption|bio|reason|html|markdown|answer|question|instructions|value|data)$/i;

// A plain word is kept only under a key that names an id or a choice from a
// list (`status: "open"`, `type: "basketball_game"`); elsewhere a word
// without a digit or separator reads as text.
const IDENTIFIER_KEY =
	/(^|_|[a-z])(id|ids|Id|Ids|slug|ticker|tickers|owner|repo|repository|handle|username|status|state|type|kind|side|mode|format|locale|language|currency|country|region|environment|env|method|sort|order|direction|scope|role|plan|tier|category|channel|event|source|destination|field|unit|interval|period|labels?|assignees?|reviewers?|tags?|topics?|users?|members?|teams?|login|branch|ref)$/;

const PLAIN_WORD = /^[\p{L}\p{M}']+$/u;

const summarizeString = (value: string, key: string | undefined): string => {
	if (value.length > MAX_KEPT_STRING || /\s/.test(value)) {
		return `<text, ${value.length} chars>`;
	}
	if (containsEmail(value)) return '<email>';
	if (looksLikeSecret(value)) return '<redacted>';
	if (key !== undefined && FREE_TEXT_KEY.test(key)) {
		return `<text, ${value.length} chars>`;
	}
	if (
		PLAIN_WORD.test(value) &&
		!(key !== undefined && IDENTIFIER_KEY.test(key))
	) {
		return `<text, ${value.length} chars>`;
	}
	// A signed link's query (`?sig=…`) or a key inside an id-like string.
	return redactText(value);
};

function summarize(
	value: unknown,
	depth: number,
	seen: WeakSet<object>,
	key?: string,
): unknown {
	if (value === null || value === undefined) return value;
	switch (typeof value) {
		case 'number':
		case 'boolean':
			return value;
		case 'bigint':
			return value.toString();
		case 'string':
			return summarizeString(value, key);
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
			.map((item) => summarize(item, depth + 1, seen, key));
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
				: summarize(item, depth + 1, seen, key);
	}
	if (entries.length > MAX_KEYS) {
		out['<more>'] = `<+${entries.length - MAX_KEYS} keys>`;
	}
	seen.delete(object);
	return out;
}

/**
 * A copy of an operation's input that is safe to log. Numbers, booleans, null
 * and short strings without spaces that read as ids (`owner/repo`, a slug, a
 * ticker, something with a digit or separator, or a plain word under a key
 * that names an id or a choice such as `status`) are kept, with any URL query
 * redacted. Longer or spaced text, a field that holds what a person wrote
 * (`title`, `body`, `message`, ...) and a plain word elsewhere become
 * `<text, N chars>`; an address `<email>`, a key-shaped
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
