import type { Raw } from './transport';

// A parameter as Redash keeps it. It has passed no schema yet.
type Loose = Record<string, Raw>;

const NUMBER = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
const DAY =
	/^\d{4}-\d\d-\d\d(?:[ T]\d\d:\d\d(?::\d\d(?:\.\d{1,9})?)?)?(?:Z|[+-]\d\d:?\d\d)?$/;

const day = (value: Raw) => typeof value === 'string' && DAY.test(value);
const days = (value: Raw) => day(Object(value).start) && day(Object(value).end);
const among = (value: Raw, options: readonly Raw[], several: boolean) =>
	Array.isArray(value)
		? several && value.every((one) => options.includes(String(one)))
		: options.includes(String(value));

/**
 * Whether a value fits its parameter. Redash checks this for a saved query, but not for a text that
 * comes with the call. Undefined for a kind only Redash can check.
 */
export function fits(
	{ type, multiValuesOptions }: Loose,
	value: Raw,
	options: readonly Raw[],
): boolean | undefined {
	switch (type) {
		case 'text':
			return typeof value === 'string';
		case 'number':
			return (
				typeof value === 'number' ||
				(typeof value === 'string' && NUMBER.test(value.trim()))
			);
		case 'enum':
		case 'query':
			return among(
				value,
				options,
				Object(multiValuesOptions) === multiValuesOptions,
			);
		case 'date':
		case 'datetime-local':
		case 'datetime-with-seconds':
			return day(value);
		case 'date-range':
		case 'datetime-range':
		case 'datetime-range-with-seconds':
			return days(value);
		default:
			return undefined;
	}
}

/** What the page of Redash can put around each of several values. */
export const QUOTES: Record<string, string> = {
	none: '',
	single: "'",
	double: '"',
};
/**
 * Which of them a parameter has. Undefined for any other signs: they become part of the text, and
 * whoever approves a call would not see them in it.
 */
export function quotes({ multiValuesOptions }: Loose): string | undefined {
	const {
		prefix = '',
		suffix = '',
		separator = ',',
	} = Object(multiValuesOptions);
	return prefix === suffix && separator === ','
		? Object.keys(QUOTES).find((name) => QUOTES[name] === prefix)
		: undefined;
}

/** Several values as they stand in the text, such as 'a','b'. */
export function joined({ multiValuesOptions }: Loose, value: Raw): Raw {
	if (!Array.isArray(value)) return value;
	const {
		prefix = '',
		suffix = '',
		separator = ',',
	} = Object(multiValuesOptions);
	return value.map((one) => `${prefix}${one}${suffix}`).join(String(separator));
}

/** The text with its values, as Redash runs it. Undefined where that cannot be told from here. */
export function filled(text: string, values: Loose): string | undefined {
	if (/\{\{\s{0,20}[#^/>!=]/.test(text)) return undefined;
	let known = true;
	const whole = text.replace(
		/\{\{\{?&?([^{}]{1,300})\}?\}\}/g,
		(_, found: string) => {
			const name = found.trim();
			const dot = name.lastIndexOf('.');
			const value = Object.hasOwn(values, name)
				? values[name]
				: Object(values[name.slice(0, dot)])[name.slice(dot + 1)];
			const shown = String(value);
			// Python writes such a number in another way.
			if (
				!['string', 'number'].includes(typeof value) ||
				(typeof value === 'number' && shown.includes('e'))
			)
				known = false;
			return shown;
		},
	);
	return known ? whole : undefined;
}

/** A statement in a text: where it starts, where it can end, and where its last SELECT ends. */
interface Statement {
	start: number;
	/** The last is the end of all of it. The others leave out comments at its end. */
	ends: number[];
	/** The end of its last SELECT outside of brackets: Redash puts TOP there. */
	select?: number;
}

/** Spaces, comments, texts, names and words: a semicolon or a sign within them is no sign of its own. */
const PART =
	/\s+|--[^\r\n]*|\/\*[^]*?\*\/|'[^']*'|"[^"]*"|`[^`]*`|\[(?:[^\][]|\]\])*\](?!\])|\$(?:[\p{L}_][\p{L}\p{N}_]*)?\$|[\p{L}\p{N}_][\p{L}\p{N}_$]*|[^]/uy;

/** The statements of a text. Undefined where databases differ in how they read it, or it has no end. */
function statements(text: string): Statement[] | undefined {
	const all: Statement[] = [];
	// Joined once: in a template, V8 can put the text together anew for each part.
	const whole = [text, '\n;'].join('');
	let now: Statement | undefined;
	let last = 0;
	let depth = 0;
	for (let at = 0; at < whole.length; ) {
		PART.lastIndex = at;
		let [part = ''] = PART.exec(whole) ?? [];
		const next = whole[at + part.length] ?? '';
		// A text or comment without an end, a quote after a backslash, and # before a space, which Redash takes for a comment.
		if (
			/^['"`]$|\\['"]$/.test(part) ||
			(part === '/' && next === '*') ||
			(part === '#' && /\s/.test(next))
		)
			return undefined;
		if (part.startsWith('$') && part.length > 1) {
			const end = whole.indexOf(part, at + part.length);
			if (end < 0) return undefined;
			part = whole.slice(at, end + part.length);
		}
		if (part === ';') {
			if (now) {
				now.ends.push(last);
				if (now.ends[0] !== now.start) all.push(now);
			}
			now = undefined;
		} else if (part.trim()) {
			if (!now) {
				now = { start: at, ends: [] };
				last = at;
				depth = 0;
			}
			// MySQL runs what is in /*! */, and reads -- without a space as two signs.
			if (/^(?:--(?:[\s-]|$)|\/\*(?!!))/.test(part)) now.ends.push(last);
			else now.ends = [];
			last = at + part.trimEnd().length;
			if (part === '(') depth++;
			if (part === ')') depth--;
			if (!depth && part.toLowerCase() === 'select') now.select = last;
		}
		at += part.length;
	}
	return all;
}

/** The same for a text that is not taken apart. */
function single(text: string): Statement[] {
	let end = text.length;
	while (end && /[\s;]/.test(text.charAt(end - 1))) end--;
	return [{ start: text.length - text.trimStart().length, ends: [end] }];
}

/** What Redash adds to a statement so that it gives no more than 1,000 rows. */
const LIMITS = [' LIMIT 1000', ' FETCH NEXT 1000 ROWS ONLY'];
const TOP = ' TOP 1000';

/**
 * Whether the text of a result is the one that was sent. Redash trims each statement, takes the
 * comments at its end away and may add a limit to the last one. What is not sure counts as another.
 */
export function isSame(ran: string, sent: string, limited: boolean): boolean {
	if (ran === sent) return true;
	let found = statements(ran);
	let wanted = statements(sent);
	if (!found || !wanted) [found, wanted] = [single(ran), single(sent)];
	if (found.length !== wanted.length) return false;
	const count = found.length;
	return found.every(({ start, ends, select }, i) => {
		const other: Statement = wanted[i] ?? { start: 0, ends: [] };
		const end = ends.at(-1) ?? start;
		/** Whether it is the statement that was sent when the part between two places is left out. */
		const without = (from: number, to: number) => {
			const middle = other.start + from - start;
			const stop = middle + end - to;
			return (
				other.ends.includes(stop) &&
				sent.slice(other.start, middle) === ran.slice(start, from) &&
				sent.slice(middle, stop) === ran.slice(to, end)
			);
		};
		if (without(end, end)) return true;
		if (!limited || i < count - 1) return false;
		return (
			LIMITS.some(
				(words) => ran.endsWith(words, end) && without(end - words.length, end),
			) ||
			(select !== undefined &&
				ran.startsWith(TOP, select) &&
				without(select, select + TOP.length))
		);
	});
}
