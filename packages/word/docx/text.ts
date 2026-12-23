import type { Element, Node } from '@xmldom/xmldom';
import {
	childElements,
	descendantsW,
	firstW,
	isElement,
	isW,
	W_NS,
	wAttr,
} from './xml';

/**
 * One piece of a paragraph's visible text, in order. `t` is the w:t that
 * holds it and can be edited; a tab or line break has none.
 */
export type Segment = { t: Element | null; text: string };

// Subtrees whose text is not part of the paragraph as it reads: deleted or
// moved-away text in tracked changes, field codes, and text boxes, which are
// paragraphs of their own.
const SKIP = new Set([
	'del',
	'moveFrom',
	'instrText',
	'delInstrText',
	'txbxContent',
	'pPr',
	'rPr',
	'commentReference',
	'footnoteReference',
	'endnoteReference',
]);

/** A paragraph's visible text as segments. */
export function segmentsOf(p: Element): Segment[] {
	const out: Segment[] = [];
	const walk = (node: Node) => {
		for (let n = node.firstChild; n; n = n.nextSibling) {
			if (!isElement(n)) continue;
			if (n.namespaceURI === W_NS) {
				const name = n.localName ?? '';
				if (SKIP.has(name)) continue;
				if (name === 't') {
					out.push({ t: n, text: n.textContent ?? '' });
					continue;
				}
				if (name === 'tab' && n.parentNode && isW(n.parentNode, 'r')) {
					out.push({ t: null, text: '\t' });
					continue;
				}
				if (name === 'br' || name === 'cr') {
					out.push({ t: null, text: '\n' });
					continue;
				}
				if (name === 'noBreakHyphen') {
					out.push({ t: null, text: '-' });
					continue;
				}
			}
			// mc:AlternateContent carries the same content twice; read the fallback only.
			if (n.localName === 'Choice') continue;
			walk(n);
		}
	};
	walk(p);
	return out;
}

export function paragraphText(p: Element): string {
	return segmentsOf(p)
		.map((s) => s.text)
		.join('');
}

/** The style id on a paragraph (Heading1, ListParagraph, ...), if any. */
export function paragraphStyleId(p: Element): string | null {
	const pPr = firstW(p, 'pPr');
	return pPr ? wAttr(firstW(pPr, 'pStyle')) : null;
}

/** List level and numbering id, when the paragraph is in a list. */
export function paragraphList(
	p: Element,
): { numId: string; level: number } | null {
	const pPr = firstW(p, 'pPr');
	const numPr = pPr ? firstW(pPr, 'numPr') : null;
	if (!numPr) return null;
	const numId = wAttr(firstW(numPr, 'numId'));
	if (!numId || numId === '0') return null;
	return { numId, level: Number(wAttr(firstW(numPr, 'ilvl')) ?? '0') || 0 };
}

/** A table as rows of cell text. Merged cells (gridSpan) appear once. */
export function tableRows(tbl: Element): string[][] {
	return childElements(tbl, 'tr').map((tr) =>
		cellsOf(tr).map((tc) =>
			descendantsW(tc, 'p')
				.filter((p) => !insideTextBox(p, tc))
				.map(paragraphText)
				.join('\n'),
		),
	);
}

/** A row's cells, including those wrapped in a content control. */
export function cellsOf(tr: Element): Element[] {
	const out: Element[] = [];
	for (const el of childElements(tr)) {
		if (isW(el, 'tc')) out.push(el);
		else if (isW(el, 'sdt')) {
			const content = firstW(el, 'sdtContent');
			if (content) out.push(...childElements(content, 'tc'));
		}
	}
	return out;
}

function insideTextBox(node: Node, stop: Node): boolean {
	for (let n = node.parentNode; n && n !== stop; n = n.parentNode) {
		if (isW(n, 'txbxContent')) return true;
	}
	return false;
}

export type Holding =
	| 'image'
	| 'sectionBreak'
	| 'pageBreak'
	| 'field'
	| 'footnote'
	| 'contentControl';

/**
 * What a paragraph holds besides text, which an edit of its text would lose
 * and which documents.read shows so an empty-looking paragraph isn't taken
 * for an empty one.
 */
export function paragraphHolds(p: Element): Holding[] {
	const found = new Set<Holding>();
	const pPr = firstW(p, 'pPr');
	if (pPr && firstW(pPr, 'sectPr')) found.add('sectionBreak');
	const walk = (node: Node) => {
		for (let n = node.firstChild; n; n = n.nextSibling) {
			if (
				!isElement(n) ||
				n.localName === 'pPr' ||
				n.localName === 'txbxContent'
			)
				continue;
			const name = n.namespaceURI === W_NS ? n.localName : null;
			if (name === 'drawing' || name === 'pict' || name === 'object')
				found.add('image');
			else if (name === 'fldChar' || name === 'fldSimple') found.add('field');
			else if (name === 'footnoteReference' || name === 'endnoteReference')
				found.add('footnote');
			else if (name === 'sdt') found.add('contentControl');
			else if (
				name === 'br' &&
				(n.getAttributeNS(W_NS, 'type') ?? n.getAttribute('w:type')) === 'page'
			) {
				found.add('pageBreak');
			}
			if (name === 'drawing' || name === 'pict' || name === 'object') continue;
			walk(n);
		}
	};
	walk(p);
	return [...found];
}

/** The net field nesting a set of elements opens (begin minus end). */
export function fieldBalance(nodes: Element[]): number {
	let balance = 0;
	for (const node of nodes) {
		for (const fld of descendantsW(node, 'fldChar')) {
			const type =
				fld.getAttributeNS(W_NS, 'fldCharType') ??
				fld.getAttribute('w:fldCharType');
			if (type === 'begin') balance += 1;
			else if (type === 'end') balance -= 1;
		}
	}
	return balance;
}
