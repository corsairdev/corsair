/**
 * What is sure to hold for one part of a regular expression. Each fact comes from one alternative of
 * the part alone, never from two of them put together. What is not sure is left out.
 */
type Part = {
	/** `reach[n]`: the part takes every text of n signs up to that many, whatever the signs are. -1 when it does not. */
	reach: readonly number[];
	/** It fits around a dot, which every name has. */
	dots: readonly Place[];
	/** It fits around letters, and every name ends in two of them. They count as `after`. */
	letters: readonly Place[];
	/** An alternative with ^ or $ fits every name: from the first sign to the last, or with room around it. */
	whole?: boolean;
	loose?: boolean;
	/** The part is ^ or $ itself. */
	anchor?: '^' | '$';
	/** There is a ^ or $ in it. */
	fixed?: boolean;
	/** It fits a name only by taking nothing of it, or not at all. */
	blank?: boolean;
};
/** The signs needed before and after a place in a name, and whether any number of them can be taken there. */
type Place = { before: number; after: number; left: boolean; right: boolean };

const LETTERS = 'abcdefghijklmnopqrstuvwxyz';
const SIGNS = `${LETTERS}0123456789-.`;
const LONGEST = 253;
/** Every name has at least this many signs. */
const SHORTEST = 3;
const HERE: Place = { before: 0, after: 0, left: false, right: false };
const LETTER: Place = { ...HERE, after: 1 };
/** A part that needs something of its own, or that is not understood here. */
const UNSURE: Part = { reach: [-1, -1, -1, -1], dots: [], letters: [] };
const EMPTY: Part = { ...UNSURE, reach: [0, -1, -1, -1] };
const ANY: Part = { reach: [-1, 1, -1, -1], dots: [HERE], letters: [LETTER] };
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
		...UNSURE,
		dots: signs.includes('.') ? [HERE] : [],
		letters: all(signs, LETTERS) ? [LETTER] : [],
	};
}
const without = (signs: string) =>
	[...SIGNS].filter((sign) => !signs.includes(sign)).join('');
function escaped(sign: string) {
	const known = ESCAPES[sign.toLowerCase()];
	if (known === undefined) return /[A-Za-z0-9]/.test(sign) ? undefined : sign;
	return sign === sign.toLowerCase() ? known : without(known);
}
const empty = ({ reach }: Part) => reach[0]! >= 0;
const least = ({ reach }: Part) => {
	const low = reach.findIndex((high) => high >= 0);
	return low < 0 ? Number.POSITIVE_INFINITY : low;
};
const free = (part: Part) => (part.reach[least(part)] ?? -1) >= LONGEST;

/** Keeps the places that every name has, without those that another one makes needless. */
function places(found: Place[], most: number) {
	const kept: Place[] = [];
	for (const one of found) {
		const covers = (a: Place, b: Place) =>
			a.before <= b.before &&
			a.after <= b.after &&
			(a.left || !b.left) &&
			(a.right || !b.right);
		if (
			one.before > 1 ||
			one.after > most ||
			kept.some((other) => covers(other, one))
		)
			continue;
		kept.splice(
			0,
			kept.length,
			...kept.filter((other) => !covers(one, other)),
			one,
		);
	}
	return kept;
}

/** One part after the other. */
function joined(a: Part, b: Part): Part {
	const reach = [-1, -1, -1, -1];
	a.reach.forEach((high, low) => {
		b.reach.forEach((more, next) => {
			if (high >= 0 && more >= 0 && low + next <= SHORTEST)
				reach[low + next] = Math.max(
					reach[low + next]!,
					Math.min(high + more, LONGEST),
				);
		});
	});
	const both = (of: 'dots' | 'letters', most: number) =>
		places(
			[
				...a[of].map((one) => ({
					...one,
					after: one.after + least(b),
					right: one.right || free(b),
				})),
				...b[of].map((one) => ({
					...one,
					before: one.before + least(a),
					left: one.left || free(a),
				})),
			],
			most,
		);
	return {
		reach,
		dots: both('dots', 1),
		letters: both('letters', 2),
		whole: (a.whole && empty(b)) || (b.whole && empty(a)),
		loose: (a.loose && empty(b)) || (b.loose && empty(a)),
		fixed: a.fixed || b.fixed,
	};
}

/** Whether a part fits every name, when it has to begin with the first sign or end with the last. */
const fits = (
	{ reach, dots, letters, whole, loose }: Part,
	start: boolean,
	end: boolean,
) =>
	whole ||
	(loose && !start && !end) ||
	reach.some((high) => high >= (start && end ? LONGEST : 0)) ||
	dots.some(({ left, right }) => (left || !start) && (right || !end)) ||
	letters.some(({ left }) => left || !start);

/** One alternative, from its first part to its last. */
function row(parts: Part[]): Part {
	const start = parts[0]?.anchor === '^';
	const end = parts.length > Number(start) && parts.at(-1)?.anchor === '$';
	const inner = parts
		.slice(Number(start), end ? -1 : undefined)
		.reduce(
			(before, part) => joined(before, part.anchor ? UNSURE : part),
			EMPTY,
		);
	const [none = -1, ...more] = inner.reach;
	const blank = !fits(
		{ ...inner, reach: [none < LONGEST ? -1 : none, ...more] },
		start,
		end,
	);
	if (!start && !end) return { ...inner, blank };
	return {
		...UNSURE,
		fixed: true,
		blank,
		whole: fits(inner, true, true),
		loose: fits(inner, start, end),
	};
}

/** Any one of them. */
function choice(all: Part[]): Part {
	if (all.length === 1) return all[0]!;
	const fixed = all.some((one) => one.fixed);
	// Pi-hole can pass over an alternative that takes nothing when another one has ^ or $.
	const rows = all.filter((one) => !(fixed && one.blank));
	return {
		reach: UNSURE.reach.map((_, low) =>
			Math.max(-1, ...rows.map(({ reach }) => reach[low]!)),
		),
		dots: places(
			rows.flatMap(({ dots }) => dots),
			1,
		),
		letters: places(
			rows.flatMap(({ letters }) => letters),
			2,
		),
		whole: rows.some(({ whole }) => whole),
		loose: rows.some(({ loose }) => loose),
		fixed,
	};
}

function repeated(part: Part, min: number, max: number): Part {
	// Pi-hole does not repeat a ^ or $ as one would think.
	if (part.fixed) return { ...UNSURE, fixed: true };
	if (max === 0) return EMPTY;
	const reach = [min === 0 ? 0 : -1, -1, -1, -1];
	const take = (low: number, high: number) => {
		if (low <= SHORTEST)
			reach[low] = Math.max(reach[low]!, Math.min(high, LONGEST));
	};
	part.reach.forEach((high, low) => {
		if (high < 0) return;
		// With parts of one sign or none, every length up to the greatest can be put together.
		if (low <= 1) take(min * low, max * high);
		else take(Math.max(min, 1) * low, Math.max(min, 1) * high);
	});
	const once = min <= 1 || empty(part);
	return {
		reach,
		dots: once ? part.dots : [],
		letters: once
			? part.letters
			: places(
					part.letters
						.filter(({ before }) => before === 0)
						.map((one) => ({ ...one, after: one.after * min })),
					2,
				),
	};
}

/** Reads an expression from left to right, once. Gives undefined when it is not understood. */
function read(text: string): Part | undefined {
	// Between \\Q and \\E every sign stands for itself.
	if (text.includes('\\Q')) return undefined;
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
		} else if (sign === '^') part = { ...UNSURE, anchor: '^', fixed: true };
		else if (sign === '$') part = { ...UNSURE, anchor: '$', fixed: true };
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
			part = signs === undefined ? UNSURE : oneOf(signs);
		} else part = UNSURE;
		for (;;) {
			const times = /^(?:[*+?]|\{(\d*)(,?)(\d*)\})/.exec(
				text.slice(at, at + 24),
			);
			if (!times) break;
			at += times[0].length;
			const [whole, from, comma, to] = times;
			// A second ? only asks for the shortest text that fits.
			if (text[at] === '?') at += 1;
			if (whole === '*') part = repeated(part, 0, LONGEST);
			else if (whole === '+') part = repeated(part, 1, LONGEST);
			else if (whole === '?') part = repeated(part, 0, 1);
			else {
				const min = Number(from || 0);
				const max = !comma ? min : to ? Number(to) : LONGEST;
				if ((!from && !to) || max < min) return undefined;
				part = repeated(part, min, max);
			}
		}
		parts.push(part);
	}
	return open.length ? undefined : choice([...rows, row(parts)]);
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

/**
 * Whether an expression is sure to fit every name. It is read once and never run, as running one can take
 * forever. False can also mean that it is not sure.
 */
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
	const part = read(body);
	return part !== undefined && Boolean(fits(part, false, false));
}
