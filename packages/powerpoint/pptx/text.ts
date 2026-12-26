import type { Element } from './xml';
import {
	below,
	insertAfter,
	int,
	is,
	isElement,
	kid,
	kids,
	make,
	ownerDoc,
	removeNode,
	setText,
} from './xml';

/**
 * One piece of a paragraph's text, in order. `t` is the a:t that holds it
 * and can be edited; a line break, or a field PowerPoint fills in itself
 * such as the slide number, has none.
 */
type Segment = { t: Element | null; text: string };

function segmentsOf(p: Element): Segment[] {
	const out: Segment[] = [];
	for (const el of kids(p)) {
		if (is(el, 'a:r')) {
			const t = kid(el, 'a:t');
			if (t) out.push({ t, text: t.textContent ?? '' });
		} else if (is(el, 'a:br')) out.push({ t: null, text: '\n' });
		else if (is(el, 'a:fld'))
			out.push({ t: null, text: kid(el, 'a:t')?.textContent ?? '' });
	}
	return out;
}

export function paragraphText(p: Element): string {
	return segmentsOf(p)
		.map((s) => s.text)
		.join('');
}

export type ParagraphView = {
	text: string;
	/** Indent level, left out at the top level. */
	level?: number;
};

/** The paragraphs of a text body (p:txBody, a:txBody), empty trailing ones left out. */
export function paragraphsOf(body: Element | null): ParagraphView[] {
	const out = (body ? kids(body, 'a:p') : []).map((p) => {
		const level = int(kid(p, 'a:pPr'), 'lvl');
		return { text: paragraphText(p), ...(level ? { level } : {}) };
	});
	while (out.length > 0 && !out[out.length - 1]?.text) out.pop();
	return out;
}

/** What a text body holds that rewriting its text would lose. */
export function bodyHolds(body: Element): ('field' | 'equation')[] {
	const paragraphs = kids(body, 'a:p');
	return [
		...(paragraphs.some((p) => kid(p, 'a:fld')) ? (['field'] as const) : []),
		...(paragraphs.some((p) =>
			kids(p).some(
				(el) => is(el, 'mc:AlternateContent') || el.localName === 'm',
			),
		)
			? (['equation'] as const)
			: []),
	];
}

export type FindOptions = { matchCase?: boolean; wholeWord?: boolean };

/** `find` as a pattern that matches it literally. */
export function matcher(find: string, options: FindOptions): RegExp {
	const body = find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
	const source = options.wholeWord
		? `(?<![\\p{L}\\p{N}_])${body}(?![\\p{L}\\p{N}_])`
		: body;
	return new RegExp(source, options.matchCase === false ? 'giu' : 'gu');
}

/** No nested quantifier: text full of "{{" and spaces stays linear. */
export const PLACEHOLDER = /\{\{([^{}]*)\}\}/g;

/**
 * Replaces every match in one paragraph and returns how many there were. A
 * match may span several runs; its replacement takes the formatting of the
 * run it starts in. `replace` returns null to leave a match as it is. A
 * match that crosses a line break or a field is left alone too: there is no
 * run to put its replacement in.
 */
export function replaceInParagraph(
	p: Element,
	pattern: RegExp,
	replace: (match: RegExpMatchArray) => string | null,
): number {
	const segments = segmentsOf(p);
	const full = segments.map((s) => s.text).join('');
	pattern.lastIndex = 0;
	const matches = [...full.matchAll(pattern)];
	if (matches.length === 0) return 0;

	const pieces: string[][] = segments.map(() => []);
	let index = 0;
	/** Where segment `index` starts in the paragraph's text. */
	let base = 0;
	let at = 0;
	const lengthOf = (i: number) => segments[i]?.text.length ?? 0;
	/** Moves to `to`, keeping the text on the way when `keep` is set. */
	const advance = (to: number, keep: boolean) => {
		while (index < segments.length) {
			const end = base + lengthOf(index);
			const stop = Math.min(end, to);
			if (keep && stop > at)
				pieces[index]?.push(
					(segments[index] as Segment).text.slice(at - base, stop - base),
				);
			at = Math.max(at, stop);
			// Stay in this segment when `to` is inside it.
			if (to < end) return;
			base = end;
			index += 1;
		}
	};

	let replaced = 0;
	for (const match of matches) {
		const start = match.index ?? 0;
		const end = start + match[0].length;
		advance(start, true);
		let editable = true;
		for (let i = index, b = base; i < segments.length && b < end; i += 1) {
			if (lengthOf(i) > 0 && segments[i]?.t === null) editable = false;
			b += lengthOf(i);
		}
		const text = editable ? replace(match) : null;
		if (text === null) continue;
		pieces[index]?.push(text);
		advance(end, false);
		replaced += 1;
	}
	if (replaced === 0) return 0;
	advance(full.length, true);
	segments.forEach((segment, i) => {
		const text = (pieces[i] ?? []).join('');
		if (segment.t && text !== segment.text) {
			setText(segment.t, text);
			breakLines(segment.t);
		}
	});
	return replaced;
}

/** Splits a run whose text gained line feeds into runs with a:br between them. */
function breakLines(t: Element): void {
	const run = t.parentNode;
	const lines = (t.textContent ?? '').split('\n');
	if (lines.length === 1 || !isElement(run)) return;
	const doc = ownerDoc(t);
	const rPr = kid(run, 'a:rPr');
	setText(t, lines[0] ?? '');
	let ref = run;
	const add = (el: Element) => {
		insertAfter(el, ref);
		ref = el;
	};
	for (const line of lines.slice(1)) {
		add(make(doc, 'a:br', {}, [rPr?.cloneNode(true) ?? null]));
		if (!line) continue;
		const next = run.cloneNode(true) as Element;
		setText(kid(next, 'a:t') as Element, line);
		add(next);
	}
}

/**
 * The paragraphs of a part that a search covers. Content PowerPoint keeps
 * twice (mc:Choice, and a mc:Fallback for older versions) is given as two
 * lists, so a match in both counts once.
 */
export function searchable(
	root: Element,
	skip?: (el: Element) => boolean,
): { paragraphs: Element[]; fallback: Element[] } {
	const paragraphs = below(
		root,
		'a:p',
		(el) => is(el, 'mc:Fallback') || !!skip?.(el),
	);
	const fallback = below(root, 'mc:Fallback', skip).flatMap((el) =>
		below(el, 'a:p', skip),
	);
	return { paragraphs, fallback };
}

/** Empties a text body of its paragraphs. */
export function clearBody(body: Element): void {
	for (const p of kids(body, 'a:p')) removeNode(p);
}
