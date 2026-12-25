/**
 * What one part of a regular expression can stand for. `low` and `high` say that it takes any text of
 * a length between them, whatever the signs are. `dot` says that it takes a dot, and `letters` how many
 * letters in a row it takes, 0 for none: every name has a dot, with a sign before it, and ends in two letters.
 */
type Part = {
	low: number;
	high: number;
	dot: boolean;
	letters: number;
	start?: boolean;
	end?: boolean;
};

const LETTERS = 'abcdefghijklmnopqrstuvwxyz';
const SIGNS = `${LETTERS}0123456789-.`;
const LONGEST = 253;
const NOTHING: Part = { low: 0, high: 0, dot: false, letters: 0 };
/** A part that needs something of its own, or that is not understood here. */
const OTHER: Part = { ...NOTHING, low: Number.POSITIVE_INFINITY };
const ANY: Part = { low: 1, high: 1, dot: true, letters: 1 };
const CLASSES: Record<string, string> = {
	alnum: `${LETTERS}0123456789`,
	alpha: LETTERS,
	digit: '0123456789',
	graph: SIGNS,
	lower: LETTERS,
	print: SIGNS,
	punct: '-.',
	upper: LETTERS,
	xdigit: 'abcdef0123456789',
};
const ESCAPES: Record<string, string> = {
	d: CLASSES.digit!,
	w: CLASSES.alnum!,
	s: '',
};

const all = (signs: string, wanted: string) =>
	[...wanted].every((sign) => signs.includes(sign));
function oneOf(signs: string): Part {
	if (all(signs, SIGNS)) return ANY;
	return {
		...OTHER,
		dot: signs.includes('.'),
		letters: all(signs, LETTERS) ? 1 : 0,
	};
}
const without = (signs: string) =>
	[...SIGNS].filter((sign) => !signs.includes(sign)).join('');
function escaped(sign: string) {
	const known = ESCAPES[sign.toLowerCase()];
	if (known === undefined) return /[A-Za-z0-9]/.test(sign) ? undefined : sign;
	return sign === sign.toLowerCase() ? known : without(known);
}
const free = ({ low, high }: Part) => low === 0 && high >= LONGEST;

const least = (parts: Part[]) => parts.reduce((sum, { low }) => sum + low, 0);
const anchor = (part?: Part) =>
	part !== undefined &&
	part.low + part.high === 0 &&
	!part.dot &&
	!part.letters;

/** One part after the other. */
function row(parts: Part[]): Part {
	if (parts.length === 1) return parts[0]!;
	const from = parts[0]?.start && anchor(parts[0]) ? 1 : 0;
	const to =
		parts.at(-1)?.end && anchor(parts.at(-1)) ? parts.length - 1 : parts.length;
	const inner = parts.slice(from, Math.max(from, to));
	if (inner.some((part) => part.start || part.end)) return OTHER;
	const start = from === 1;
	const end = to < parts.length;
	// One part is found in every name, and there is room for the others around it.
	const found = (
		wanted: (part: Part, after: number, room: boolean) => boolean,
	) =>
		inner.some((part, at) => {
			const before = inner.slice(0, at);
			const after = inner.slice(at + 1);
			return (
				least(before) <= 1 &&
				(!start || before.some(free)) &&
				wanted(part, least(after), !end || after.some(free))
			);
		});
	const low = least(inner);
	return {
		low,
		high:
			low === Number.POSITIVE_INFINITY
				? 0
				: inner.reduce((sum, part) => sum + part.high, 0),
		dot: found((part, after, room) => part.dot && after <= 1 && room),
		letters: found(
			(part, after) => part.letters > 0 && part.letters + after <= 2,
		)
			? 2
			: 0,
		start,
		end,
	};
}

/** Any one of them. */
function choice(rows: Part[]): Part {
	if (rows.length === 1) return rows[0]!;
	const loose = rows.map((one) => (one.start || one.end ? OTHER : one));
	const wide = loose.reduce((best, one) =>
		one.high - one.low > best.high - best.low ? one : best,
	);
	return {
		low: loose.some((one) => one.low === 0) ? 0 : wide.low,
		high: wide.high,
		dot: loose.some((one) => one.dot),
		letters: Math.min(...loose.map((one) => one.letters || 9)) % 9,
	};
}

function repeated(part: Part, min: number, max: number): Part {
	if (part.start || part.end) return min === 0 ? NOTHING : OTHER;
	const letters = max > 0 && part.letters ? part.letters * Math.max(min, 1) : 0;
	const hits = {
		dot: part.dot && min < 2 && max > 0,
		letters: letters > 2 ? 0 : letters,
	};
	const low = min === 0 ? 0 : min * part.low;
	if (part.low > 1) return { ...(min === 0 ? NOTHING : OTHER), ...hits };
	return {
		low,
		high: max === 0 || part.high === 0 ? 0 : max * part.high,
		...hits,
	};
}

/** Reads an expression from left to right, once. Gives undefined when it is not understood. */
function read(text: string): Part[] | undefined {
	const open: { rows: Part[]; parts: Part[] }[] = [];
	let rows: Part[] = [];
	let parts: Part[] = [];
	let at = 0;
	while (at < text.length) {
		const sign = text[at]!;
		at += 1;
		if (sign === '(') {
			open.push({ rows, parts });
			rows = [];
			parts = [];
			if (text.startsWith('?:', at)) at += 2;
			else if (text[at] === '?') return undefined;
			continue;
		}
		if (sign === '|') {
			rows.push(row(parts));
			parts = [];
			continue;
		}
		let part: Part;
		if (sign === ')') {
			const outer = open.pop();
			if (!outer) return undefined;
			part = choice([...rows, row(parts)]);
			({ rows, parts } = outer);
		} else if (sign === '^') part = { ...NOTHING, start: true };
		else if (sign === '$') part = { ...NOTHING, end: true };
		else if (sign === '.') part = ANY;
		else if (sign === '[') {
			const set = /^(\^?)(\]?(?:\[:\w+:\]|[^\]])*)\]/.exec(text.slice(at));
			if (!set) return undefined;
			at += set[0].length;
			const signs = members(set[2]!);
			part = oneOf(set[1] ? without(signs) : signs);
		} else if (sign === '\\') {
			const signs = escaped(text[at] ?? '');
			at += 1;
			part = signs === undefined ? OTHER : oneOf(signs);
		} else part = OTHER;
		for (;;) {
			const times = /^(?:[*+?]|\{(\d*)(,?)(\d*)\})/.exec(
				text.slice(at, at + 24),
			);
			if (!times) break;
			at += times[0].length;
			const [whole, from, comma, to] = times;
			if (whole === '*') part = repeated(part, 0, LONGEST);
			else if (whole === '+') part = repeated(part, 1, LONGEST);
			else if (whole === '?') part = repeated(part, 0, 1);
			else
				part = repeated(
					part,
					Number(from || 0),
					comma ? (to ? Number(to) : LONGEST) : Number(from || 0),
				);
		}
		parts.push(part);
	}
	return open.length ? undefined : [...rows, row(parts)];
}

/** The signs of a set such as [a-z.], as far as a name can have them. */
function members(set: string) {
	let signs = '';
	const text = set.toLowerCase().replace(/\[:(\w+):\]/g, (_, name) => {
		signs += CLASSES[name] ?? '';
		return '';
	});
	for (let at = 0; at < text.length; at += 1) {
		const from = text[at]!;
		const to = text[at + 1] === '-' ? text[at + 2] : undefined;
		if (to === undefined) {
			signs += from;
			continue;
		}
		signs += [...SIGNS].filter((sign) => sign >= from && sign <= to).join('');
		at += 2;
	}
	return signs;
}

/** Whether an expression is sure to fit every name. It is read and never run, as running one can take forever. */
export function fitsAll(expression: string) {
	const [body = '', ...extras] = expression.split(';');
	if (extras.some((extra) => /^\s*invert\s*$/i.test(extra))) return false;
	const types = extras
		.map((extra) => /^\s*querytype=(!?)(.*)$/i.exec(extra))
		.find(Boolean);
	// For some types of query only: it is about every name when that holds for A, the usual one.
	if (
		types &&
		types[2]!.split(',').some((one) => one.trim().toUpperCase() === 'A') ===
			Boolean(types[1])
	)
		return false;
	// Names have three signs or more.
	return (read(body) ?? []).some(
		({ low, high, dot, letters, start, end }) =>
			dot || letters > 0 || (low <= 3 && (high >= LONGEST || !start || !end)),
	);
}
