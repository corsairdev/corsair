import type { Deck } from './deck';
import type { Paragraph, Run } from './markdown';
import { readMarkdown } from './markdown';
import { REL } from './package';
import { drawingProperties, ownRect } from './shapes';
import { bodyHolds, clearBody, paragraphText } from './text';
import { trimAnimations } from './timing';
import type { Document, Element, QName } from './xml';
import {
	cleanText,
	insertBeforeAny,
	int,
	is,
	kid,
	kids,
	make,
	ownerDoc,
	PptxFormatError,
	removeNode,
	rootOf,
	setText,
} from './xml';

const BULLETS: readonly QName[] = [
	'a:buNone',
	'a:buAutoNum',
	'a:buChar',
	'a:buBlip',
];
const AFTER_BULLET: readonly QName[] = ['a:tabLst', 'a:defRPr', 'a:extLst'];
const AFTER_LATIN: readonly QName[] = [
	'a:ea',
	'a:cs',
	'a:sym',
	'a:hlinkClick',
	'a:hlinkMouseOver',
	'a:rtl',
	'a:extLst',
];
/** How far a list with no indent of its own steps in, per level, in EMU. */
const LIST_INDENT = 342_900;

/** The look new text takes, for text boxes the plugin adds. */
export type TextStyle = {
	/** In points. */
	size?: number;
	/** RRGGBB. */
	color?: string;
	align?: 'left' | 'center' | 'right';
};

/** Markdown that has to be text only: a table is a shape of its own on a slide. */
export function textOnly(markdown: string): Paragraph[] {
	return readMarkdown(markdown).flatMap((block) => {
		if (block.type === 'table') {
			throw new PptxFormatError(
				'A text shape cannot hold a table. Add the table on its own.',
			);
		}
		return block.paragraphs;
	});
}

/** One paragraph for each line, with no Markdown read: for titles and table cells. */
export function plain(text: string): Paragraph[] {
	return cleanText(text)
		.split('\n')
		.map((line) => ({ level: 0, runs: line ? [{ text: line }] : [] }));
}

/**
 * Writes paragraphs into a shape's text body in place of what is there. The
 * new text looks like the old: each indent level keeps the paragraph and
 * font settings its first paragraph had, and everything unset still comes
 * from the layout.
 */
export function writeText(
	deck: Deck,
	part: string,
	el: Element,
	paragraphs: Paragraph[],
	style: TextStyle = {},
): void {
	const body = kid(el, 'p:txBody') ?? addBody(el);
	const holds = bodyHolds(body);
	if (holds.length > 0) {
		throw new PptxFormatError(
			`That shape's text holds ${holds.map((h) => (h === 'field' ? 'a field PowerPoint fills in, such as the slide number' : 'an equation')).join(' and ')}, which new text would remove. Change its words with replaceText instead.`,
		);
	}
	writeBody(deck, part, body, paragraphs, {
		style,
		inherits: (level) => bulletIn(deck.levelStyles(part, el, level)),
	});
	const written = kids(body, 'a:p').map(paragraphText);
	trimAnimations(
		rootOf(deck.pkg.xml(part)),
		drawingProperties(el)?.getAttribute('id') ?? '',
		{
			paragraphs: written.length,
			// A paragraph's end counts as one.
			characters: written.join('\n').length,
		},
	);
}

/** The text body of a shape that has none yet, a rectangle say. */
function addBody(el: Element): Element {
	if (!is(el, 'p:sp'))
		throw new PptxFormatError('Only a text shape can hold text.');
	const doc = ownerDoc(el);
	const body = make(doc, 'p:txBody', {}, [
		make(doc, 'a:bodyPr'),
		make(doc, 'a:lstStyle'),
	]);
	insertBeforeAny(el, body, ['p:extLst']);
	return body;
}

/** writeText for any text body: a shape's, a table cell's or a notes page's. */
export function writeBody(
	deck: Deck,
	part: string,
	body: Element,
	paragraphs: Paragraph[],
	options: { style?: TextStyle; inherits?: (level: number) => boolean } = {},
): void {
	const doc = ownerDoc(body);
	const looks = looksOf(body);
	const anyList = paragraphs.some((p) => p.list);
	const { style = {}, inherits = () => false } = options;
	clearBody(body);
	for (const paragraph of paragraphs.length > 0
		? paragraphs
		: [{ level: 0, runs: [] }]) {
		const same = looks.get(paragraph.level);
		const look = same ?? looks.get(0);
		const pPr = (look?.pPr?.cloneNode(true) as Element) ?? make(doc, 'a:pPr');
		const inherited = inherits(paragraph.level);
		if (!same && paragraph.level > 0) stepIn(pPr, paragraph.level, inherited);
		if (paragraph.level > 0) pPr.setAttribute('lvl', String(paragraph.level));
		else pPr.removeAttribute('lvl');
		if (style.align)
			pPr.setAttribute(
				'algn',
				{ left: 'l', center: 'ctr', right: 'r' }[style.align],
			);
		// Lines with no list among them keep the shape's own look, bullets or not.
		if (paragraph.list || anyList || looks.size === 0)
			setBullet(pPr, paragraph, inherited);
		const p = make(doc, 'a:p', {}, [
			pPr.attributes.length > 0 || pPr.firstChild ? pPr : null,
		]);
		for (const run of paragraph.runs)
			p.appendChild(runOf(deck, part, doc, run, look?.rPr ?? null, style));
		if (paragraph.runs.length === 0 && look?.rPr) {
			const end = make(doc, 'a:endParaRPr');
			for (const name of ['lang', 'sz']) {
				const value = look.rPr.getAttribute(name);
				if (value) end.setAttribute(name, value);
			}
			p.appendChild(end);
		}
		body.appendChild(p);
	}
	deck.pkg.touch(part);
}

/** Turns the top level's indent into a deeper level's: the layout's when it has one, or a step more for each level. */
function stepIn(pPr: Element, level: number, inherited: boolean): void {
	const margin = int(pPr, 'marL');
	if (inherited) {
		pPr.removeAttribute('marL');
		pPr.removeAttribute('indent');
	} else if (margin !== null)
		pPr.setAttribute('marL', String(margin + LIST_INDENT * level));
}

type Look = { pPr: Element | null; rPr: Element | null };

/** The paragraph and font settings of the first paragraph at each level, one with text before an empty one. */
function looksOf(body: Element): Map<number, Look> {
	const out = new Map<number, Look>();
	const all = kids(body, 'a:p');
	const filled = all.filter((p) => kid(p, 'a:r'));
	for (const p of [...filled, ...all]) {
		const pPr = kid(p, 'a:pPr');
		const level = int(pPr, 'lvl') ?? 0;
		if (out.has(level)) continue;
		const runs = kids(p, 'a:r');
		const first = runs[0];
		if (!first) {
			// What was typed here last keeps its font at the paragraph's end.
			const end = kid(p, 'a:endParaRPr');
			if (pPr || (end && (end.attributes.length > 0 || end.firstChild)))
				out.set(level, { pPr, rPr: end ? asRunFont(end) : null });
			continue;
		}
		const rPr = kid(first, 'a:rPr')?.cloneNode(true) as Element | undefined;
		if (rPr) {
			// Bold on every run is the paragraph's look; on one of them it is emphasis.
			for (const name of ['b', 'i', 'u', 'strike', 'baseline']) {
				const value = rPr.getAttribute(name);
				if (runs.some((r) => kid(r, 'a:rPr')?.getAttribute(name) !== value))
					rPr.removeAttribute(name);
			}
			for (const name of [
				'a:highlight',
				'a:hlinkClick',
				'a:hlinkMouseOver',
				'a:extLst',
			] as const) {
				const el = kid(rPr, name);
				if (el) rPr.removeChild(el);
			}
		}
		out.set(level, { pPr, rPr: rPr ?? null });
	}
	return out;
}

/** The font of a paragraph's end, as a run has it. */
function asRunFont(end: Element): Element {
	const rPr = make(ownerDoc(end), 'a:rPr');
	for (let i = 0; i < end.attributes.length; i += 1) {
		const attr = end.attributes.item(i);
		if (attr && !attr.namespaceURI) rPr.setAttribute(attr.name, attr.value);
	}
	for (const el of kids(end))
		if (!/^(hlinkClick|hlinkMouseOver|extLst)$/.test(el.localName ?? ''))
			rPr.appendChild(el.cloneNode(true));
	return rPr;
}

/** Whether text with these settings, nearest first, gets a bullet or a number. */
export function bulletIn(styles: Element[]): boolean {
	for (const pPr of styles) {
		const mark = kids(pPr).find((el) => BULLETS.some((name) => is(el, name)));
		if (mark) return !is(mark, 'a:buNone');
	}
	return false;
}

function setBullet(
	pPr: Element,
	paragraph: Paragraph,
	inherited: boolean,
): void {
	const doc = ownerDoc(pPr);
	const own = kids(pPr).find((el) => BULLETS.some((name) => is(el, name)));
	const { list, level } = paragraph;
	const has = own ? !is(own, 'a:buNone') : inherited;
	if (!list) {
		if (!has) return;
		if (own) removeNode(own);
		insertBeforeAny(pPr, make(doc, 'a:buNone'), AFTER_BULLET);
		pPr.setAttribute('marL', String(LIST_INDENT * level));
		pPr.setAttribute('indent', '0');
		return;
	}
	if (has && !list.ordered && !(own && is(own, 'a:buAutoNum'))) return;
	if (own) removeNode(own);
	for (const name of ['a:buFont', 'a:buFontTx'] as const) {
		const font = kid(pPr, name);
		if (font) removeNode(font);
	}
	insertBeforeAny(
		pPr,
		make(doc, 'a:buFont', { typeface: list.ordered ? '+mj-lt' : 'Arial' }),
		AFTER_BULLET,
	);
	insertBeforeAny(
		pPr,
		list.ordered
			? make(doc, 'a:buAutoNum', {
					type: level % 2 === 0 ? 'arabicPeriod' : 'alphaLcPeriod',
					startAt: list.start,
				})
			: make(doc, 'a:buChar', { char: '•' }),
		AFTER_BULLET,
	);
	if (!has) {
		pPr.setAttribute('marL', String(LIST_INDENT * (level + 1)));
		pPr.setAttribute('indent', String(-LIST_INDENT));
	}
}

function runOf(
	deck: Deck,
	part: string,
	doc: Document,
	run: Run,
	look: Element | null,
	style: TextStyle,
): Element {
	const rPr = (look?.cloneNode(true) as Element) ?? make(doc, 'a:rPr');
	if (style.size) rPr.setAttribute('sz', String(Math.round(style.size * 100)));
	if (run.bold) rPr.setAttribute('b', '1');
	if (run.italic) rPr.setAttribute('i', '1');
	if (run.strike) rPr.setAttribute('strike', 'sngStrike');
	if (style.color && !run.link) {
		rPr.insertBefore(
			make(doc, 'a:solidFill', {}, [
				make(doc, 'a:srgbClr', { val: style.color.toUpperCase() }),
			]),
			rPr.firstChild,
		);
	}
	if (run.code) {
		const latin = kid(rPr, 'a:latin');
		if (latin) removeNode(latin);
		insertBeforeAny(
			rPr,
			make(doc, 'a:latin', { typeface: 'Consolas' }),
			AFTER_LATIN,
		);
	}
	if (run.link) {
		rPr.appendChild(
			make(doc, 'a:hlinkClick', {
				'r:id': deck.pkg.relate(part, REL.hyperlink, run.link, true),
			}),
		);
	}
	const t = make(doc, 'a:t');
	setText(t, run.text);
	return make(doc, 'a:r', {}, [
		rPr.attributes.length > 0 || rPr.firstChild ? rPr : null,
		t,
	]);
}

// ── Making text fit ───────────────────────────────────────────────────────

const POINT = 12_700;
/** PowerPoint itself goes no smaller than this when it shrinks text. */
const SMALLEST = 0.5;

type Autofit = 'shrink' | 'grow' | 'none';

/** How a shape's text is laid out: the room it has, and the height it needs at a scale. */
function measure(
	deck: Deck,
	part: string,
	el: Element,
	body: Element,
	outerWidth: number,
): {
	insets: number;
	autofit: Autofit;
	own: Element | null;
	heightAt: (scale: number) => number;
} {
	const bodies = [el, ...deck.parents(part, el)].map((sp) =>
		kid(sp, 'p:txBody', 'a:bodyPr'),
	);
	const inset = (name: string, fallback: number) =>
		bodies.map((b) => int(b, name)).find((v) => v !== null) ?? fallback;
	const width = outerWidth - inset('lIns', 91_440) - inset('rIns', 91_440);
	const fits = bodies
		.flatMap((b) => (b ? kids(b) : []))
		.find((c) => /^(normAutofit|spAutoFit|noAutofit)$/.test(c.localName ?? ''));

	const lines = kids(body, 'a:p').map((p) => {
		const pPr = kid(p, 'a:pPr');
		const styles = deck.levelStyles(part, el, int(pPr, 'lvl') ?? 0);
		const first = <T>(read: (style: Element) => T | null) =>
			styles.map(read).find((v) => v !== null);
		const size =
			(kids(p, 'a:r')
				.map((r) => int(kid(r, 'a:rPr'), 'sz'))
				.find((v) => v !== null) ??
				first((s) => int(kid(s, 'a:defRPr'), 'sz')) ??
				1800) / 100;
		return {
			units: textUnits(p.textContent ?? ''),
			size,
			margin: int(pPr, 'marL') ?? first((s) => int(s, 'marL')) ?? 0,
			before:
				(first((s) => int(kid(s, 'a:spcBef', 'a:spcPts'), 'val')) ?? 0) / 100,
		};
	});
	return {
		insets: inset('tIns', 45_720) + inset('bIns', 45_720),
		autofit: !fits
			? 'none'
			: is(fits, 'a:normAutofit')
				? 'shrink'
				: is(fits, 'a:spAutoFit')
					? 'grow'
					: 'none',
		own: bodies[0] ?? null,
		heightAt: (scale) =>
			lines.reduce((sum, line, i) => {
				const size = line.size * scale;
				const room = Math.max((width - line.margin) / POINT, size);
				const rows = Math.max(1, Math.ceil((line.units * size) / room));
				// Shrunk text is set tighter too, as PowerPoint does.
				const leading = scale < 1 ? 1.08 : 1.2;
				return sum + rows * size * leading + (i > 0 ? line.before : 0);
			}, 0) * POINT,
	};
}

/** The height a text box of this width needs for its text, in EMU. */
export function textHeight(
	deck: Deck,
	part: string,
	el: Element,
	width: number,
): number {
	const body = kid(el, 'p:txBody');
	if (!body) return 0;
	const { insets, heightAt } = measure(deck, part, el, body, width);
	return Math.round(heightAt(1) + insets);
}

/**
 * Shrinks a shape's text to fit when its layout asks for that, as PowerPoint
 * does while someone types. PowerPoint only redoes this when the text is next
 * edited, so a deck made here has to say the size itself. The height is an
 * estimate: it knows the font size, not the font. Returns false when the text
 * is still too long for the shape.
 */
export function fitText(deck: Deck, part: string, el: Element): boolean {
	const body = kid(el, 'p:txBody');
	const rect = ownRect(el) ?? deck.inheritedRect(part, el);
	if (!body || !rect) return true;
	const { insets, autofit, own, heightAt } = measure(
		deck,
		part,
		el,
		body,
		rect.w,
	);
	// A shape that grows with its text always fits it.
	if (autofit === 'grow') return true;
	const height = rect.h - insets;
	let scale = 1;
	while (autofit === 'shrink' && scale > SMALLEST && heightAt(scale) > height)
		scale = Math.round((scale - 0.025) * 1000) / 1000;
	if (autofit === 'shrink' && own) {
		for (const c of kids(own, 'a:normAutofit')) removeNode(c);
		own.insertBefore(
			make(
				ownerDoc(own),
				'a:normAutofit',
				scale < 1
					? {
							fontScale: Math.round(scale * 100_000),
							lnSpcReduction: 10_000,
						}
					: {},
			),
			kids(own).find((c) => !is(c, 'a:prstTxWarp')) ?? null,
		);
		deck.pkg.touch(part);
	}
	return heightAt(scale) <= height * 1.05;
}

/** A text's width in ems: about half an em a letter, a whole one for Chinese, Japanese and Korean. */
export function textUnits(text: string): number {
	let units = 0;
	for (const char of text)
		units +=
			/[\u1100-\u11ff\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\uff00-\uff60]/.test(
				char,
			)
				? 1
				: 0.5;
	return units;
}
