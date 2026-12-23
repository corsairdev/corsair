import type { Document, Element, Node } from '@xmldom/xmldom';
import { DocxPackage, REL_TYPE } from './package';
import type { Segment } from './text';
import {
	cellsOf,
	paragraphList,
	paragraphStyleId,
	paragraphText,
	segmentsOf,
	tableRows,
} from './text';
import {
	childElements,
	DocxFormatError,
	descendantsW,
	firstW,
	insertAfter,
	isW,
	ownerDoc,
	removeNode,
	setText,
	W_NS,
	wAttr,
	wEl,
	wText,
} from './xml';

export type Block =
	| { index: number; type: 'paragraph'; el: Element }
	| { index: number; type: 'table'; el: Element };

export type BlockView =
	| {
			index: number;
			type: 'paragraph';
			text: string;
			style?: string;
			list?: { level: number; ordered: boolean };
	  }
	| { index: number; type: 'table'; rows: string[][] };

export type FindOptions = { matchCase?: boolean; wholeWord?: boolean };

export type Position =
	| { at: 'start' | 'end' }
	| { after: number }
	| { before: number };

/** A Word document opened for reading and editing. */
export class WordDocument {
	readonly pkg: DocxPackage;
	private styleNames: Map<string, string> | null = null;
	private numberingFormats: Map<string, boolean> | null = null;

	constructor(pkg: DocxPackage) {
		this.pkg = pkg;
	}

	static open(bytes: Uint8Array): WordDocument {
		return new WordDocument(DocxPackage.open(bytes));
	}

	get xml(): Document {
		return this.pkg.xml(this.pkg.mainPart);
	}

	body(): Element {
		const root = this.xml.documentElement;
		const body = root ? firstW(root, 'body') : null;
		if (!body) throw new DocxFormatError('The document has no body.');
		return body;
	}

	touch(): void {
		this.pkg.touch(this.pkg.mainPart);
	}

	/**
	 * The body's paragraphs and tables in reading order. Content controls at
	 * body level (cover pages, tables of contents) are read through.
	 */
	blocks(): Block[] {
		const out: Block[] = [];
		const walk = (parent: Node) => {
			for (const el of childElements(parent)) {
				if (isW(el, 'p'))
					out.push({ index: out.length, type: 'paragraph', el });
				else if (isW(el, 'tbl'))
					out.push({ index: out.length, type: 'table', el });
				else if (isW(el, 'sdt')) {
					const content = firstW(el, 'sdtContent');
					if (content) walk(content);
				} else if (isW(el, 'customXml')) walk(el);
			}
		};
		walk(this.body());
		return out;
	}

	block(index: number): Block {
		const all = this.blocks();
		const found = all[index];
		if (!found) {
			throw new DocxFormatError(
				`There is no block ${index}: the document has ${all.length} (0 to ${all.length - 1}).`,
			);
		}
		return found;
	}

	view(block: Block): BlockView {
		if (block.type === 'table') {
			return { index: block.index, type: 'table', rows: tableRows(block.el) };
		}
		const styleId = paragraphStyleId(block.el);
		const list = paragraphList(block.el);
		return {
			index: block.index,
			type: 'paragraph',
			text: paragraphText(block.el),
			...(styleId ? { style: this.styleName(styleId) } : {}),
			...(list
				? {
						list: {
							level: list.level,
							ordered: this.isOrdered(list.numId, list.level),
						},
					}
				: {}),
		};
	}

	/** The style's name as Word shows it ("Heading 1"), or its id when styles.xml lacks it. */
	styleName(styleId: string): string {
		if (!this.styleNames) {
			this.styleNames = new Map();
			const part = this.pkg.relatedPart(this.pkg.mainPart, REL_TYPE.styles);
			if (part && this.pkg.has(part)) {
				const root = this.pkg.xml(part).documentElement;
				for (const style of root ? childElements(root, 'style') : []) {
					const id = wAttr(style, 'styleId');
					const name = wAttr(firstW(style, 'name'));
					if (id && name) this.styleNames.set(id, name);
				}
			}
		}
		const name = this.styleNames.get(styleId) ?? styleId;
		return name.charAt(0).toUpperCase() + name.slice(1);
	}

	/** The id of the paragraph style named `name` (any case), if the document defines it. */
	styleIdByName(name: string): string | null {
		this.styleName('');
		const wanted = name.toLowerCase();
		for (const [id, styleName] of this.styleNames ?? []) {
			if (styleName.toLowerCase() === wanted) return id;
		}
		return null;
	}

	private isOrdered(numId: string, level: number): boolean {
		if (!this.numberingFormats) {
			this.numberingFormats = new Map();
			const part = this.pkg.relatedPart(this.pkg.mainPart, REL_TYPE.numbering);
			if (part && this.pkg.has(part)) {
				const root = this.pkg.xml(part).documentElement;
				if (root) {
					const abstract = new Map<string, Element>();
					for (const a of childElements(root, 'abstractNum')) {
						abstract.set(wAttr(a, 'abstractNumId') ?? '', a);
					}
					for (const num of childElements(root, 'num')) {
						const a = abstract.get(wAttr(firstW(num, 'abstractNumId')) ?? '');
						if (!a) continue;
						for (const lvl of childElements(a, 'lvl')) {
							const fmt = wAttr(firstW(lvl, 'numFmt'));
							this.numberingFormats.set(
								`${wAttr(num, 'numId')}:${wAttr(lvl, 'ilvl')}`,
								!!fmt && fmt !== 'bullet' && fmt !== 'none',
							);
						}
					}
				}
			}
		}
		return this.numberingFormats.get(`${numId}:${level}`) ?? false;
	}

	/** Header and footer parts, which hold text (letterheads, placeholders) too. */
	headerFooterParts(): string[] {
		return this.pkg
			.relationshipsOf(this.pkg.mainPart)
			.filter(
				(r) =>
					!r.external &&
					(r.type === REL_TYPE.header || r.type === REL_TYPE.footer),
			)
			.map((r) => resolve(this.pkg.mainPart, r.target))
			.filter((part) => this.pkg.has(part));
	}

	/**
	 * Replaces every match of `find` with `replacement`. A match may span
	 * several runs; the replacement takes the formatting of the run the match
	 * starts in. Returns how many were replaced.
	 */
	replaceText(
		find: string,
		replacement: string,
		options: FindOptions & { headersAndFooters?: boolean; limit?: number } = {},
	): number {
		if (find === '') throw new DocxFormatError('The text to find is empty.');
		const pattern = matcher(find, options);
		const parts = [
			this.pkg.mainPart,
			...(options.headersAndFooters === false ? [] : this.headerFooterParts()),
		];
		let count = 0;
		const limit = options.limit ?? Number.POSITIVE_INFINITY;
		for (const part of parts) {
			const root = this.pkg.xml(part).documentElement;
			if (!root) continue;
			let changed = 0;
			for (const p of descendantsW(root, 'p')) {
				if (count >= limit) break;
				const n = replaceInParagraph(p, pattern, replacement, limit - count);
				changed += n;
				count += n;
			}
			if (changed > 0) this.pkg.touch(part);
		}
		return count;
	}

	/** How many times `find` appears, without changing anything. */
	count(
		find: string,
		options: FindOptions & { headersAndFooters?: boolean } = {},
	): number {
		if (find === '') return 0;
		const pattern = matcher(find, options);
		const parts = [
			this.pkg.mainPart,
			...(options.headersAndFooters === false ? [] : this.headerFooterParts()),
		];
		let count = 0;
		for (const part of parts) {
			const root = this.pkg.xml(part).documentElement;
			if (!root) continue;
			for (const p of descendantsW(root, 'p')) {
				const text = paragraphText(p);
				pattern.lastIndex = 0;
				count += [...text.matchAll(pattern)].length;
			}
		}
		return count;
	}

	/** Every distinct {{placeholder}} name in the document, headers and footers included. */
	placeholders(): string[] {
		const found = new Set<string>();
		const parts = [this.pkg.mainPart, ...this.headerFooterParts()];
		for (const part of parts) {
			const root = this.pkg.xml(part).documentElement;
			if (!root) continue;
			for (const p of descendantsW(root, 'p')) {
				for (const m of paragraphText(p).matchAll(/\{\{\s*([^{}]+?)\s*\}\}/g)) {
					if (m[1]) found.add(m[1]);
				}
			}
		}
		return [...found];
	}

	/** Inserts nodes at a position in the body. */
	insertNodes(nodes: Node[], position: Position): void {
		const body = this.body();
		if ('at' in position) {
			if (position.at === 'start') {
				const first = this.blocks()[0];
				const before = first ? first.el : (firstW(body, 'sectPr') ?? null);
				for (const node of nodes) {
					if (before) before.parentNode?.insertBefore(node, before);
					else body.appendChild(node);
				}
			} else {
				const sectPr = childElements(body)
					.filter((el) => isW(el, 'sectPr'))
					.pop();
				for (const node of nodes) {
					if (sectPr) body.insertBefore(node, sectPr);
					else body.appendChild(node);
				}
			}
		} else if ('after' in position) {
			let ref: Node = this.block(position.after).el;
			for (const node of nodes) {
				insertAfter(node, ref);
				ref = node;
			}
		} else {
			const ref = this.block(position.before).el;
			for (const node of nodes) ref.parentNode?.insertBefore(node, ref);
		}
		this.touch();
	}

	/** Deletes blocks `from` to `to` (inclusive). A body is never left without a paragraph. */
	deleteBlocks(from: number, to: number): number {
		const all = this.blocks();
		if (from < 0 || to < from || to >= all.length) {
			throw new DocxFormatError(
				`Blocks ${from} to ${to} are out of range: the document has ${all.length} (0 to ${all.length - 1}).`,
			);
		}
		for (const block of all.slice(from, to + 1)) removeNode(block.el);
		if (this.blocks().length === 0)
			this.insertNodes([wEl(this.xml, 'p')], { at: 'end' });
		this.touch();
		return to - from + 1;
	}

	/**
	 * Replaces a paragraph's content with `runs`, keeping its paragraph
	 * formatting, bookmarks and comment anchors.
	 */
	replaceParagraphContent(p: Element, runs: Node[]): void {
		const startMarkers: Node[] = [];
		const endMarkers: Node[] = [];
		for (const child of childElements(p)) {
			if (isW(child, 'pPr')) continue;
			if (isW(child, 'bookmarkStart') || isW(child, 'commentRangeStart')) {
				startMarkers.push(child);
			} else if (
				isW(child, 'bookmarkEnd') ||
				isW(child, 'commentRangeEnd') ||
				(isW(child, 'r') && firstW(child, 'commentReference'))
			) {
				endMarkers.push(child);
			}
			removeNode(child);
		}
		for (const node of [...startMarkers, ...runs, ...endMarkers])
			p.appendChild(node);
		this.touch();
	}

	/** The formatting of a paragraph's first text run, to give new text the same look. */
	firstRunProperties(p: Element): Element | null {
		for (const r of descendantsW(p, 'r')) {
			if (!firstW(r, 't')) continue;
			const rPr = firstW(r, 'rPr');
			return rPr ? (rPr.cloneNode(true) as Element) : null;
		}
		return null;
	}

	/** Sets a table cell's text, keeping the cell's first paragraph formatting. Lines become paragraphs. */
	setCellText(tc: Element, text: string): void {
		const paragraphs = childElements(tc, 'p');
		const first =
			paragraphs[0] ?? (tc.appendChild(wEl(this.xml, 'p')) as Element);
		const rPr = this.firstRunProperties(first);
		for (const p of paragraphs.slice(1)) removeNode(p);
		const lines = text.split('\n');
		this.replaceParagraphContent(first, [run(this.xml, lines[0] ?? '', rPr)]);
		let ref: Element = first;
		for (const line of lines.slice(1)) {
			const p = first.cloneNode(false) as Element;
			const pPr = firstW(first, 'pPr');
			if (pPr) p.appendChild(pPr.cloneNode(true));
			p.appendChild(run(this.xml, line, rPr));
			insertAfter(p, ref);
			ref = p;
		}
		this.touch();
	}

	table(index: number): Element {
		const block = this.block(index);
		if (block.type !== 'table') {
			throw new DocxFormatError(`Block ${index} is a paragraph, not a table.`);
		}
		return block.el;
	}

	paragraph(index: number): Element {
		const block = this.block(index);
		if (block.type !== 'paragraph') {
			throw new DocxFormatError(`Block ${index} is a table, not a paragraph.`);
		}
		return block.el;
	}

	rowsOf(tbl: Element): Element[] {
		return childElements(tbl, 'tr');
	}

	cell(tbl: Element, row: number, column: number): Element {
		const rows = this.rowsOf(tbl);
		const tr = rows[row];
		if (!tr) {
			throw new DocxFormatError(
				`The table has ${rows.length} rows (0 to ${rows.length - 1}); there is no row ${row}.`,
			);
		}
		const cells = cellsOf(tr);
		const tc = cells[column];
		if (!tc) {
			throw new DocxFormatError(
				`Row ${row} has ${cells.length} cells (0 to ${cells.length - 1}); there is no column ${column}.`,
			);
		}
		return tc;
	}

	save(): Uint8Array {
		return this.pkg.save();
	}
}

function resolve(source: string, target: string): string {
	if (target.startsWith('/')) return target.slice(1);
	const dir = source.slice(0, source.lastIndexOf('/') + 1);
	const parts = `${dir}${target}`.split('/');
	const out: string[] = [];
	for (const part of parts) {
		if (part === '..') out.pop();
		else if (part !== '.') out.push(part);
	}
	return out.join('/');
}

/** A run with text, tabs and line breaks, optionally with formatting. */
export function run(
	doc: Document,
	text: string,
	rPr: Element | null = null,
): Element {
	const r = wEl(doc, 'r');
	if (rPr) r.appendChild(rPr.cloneNode(true));
	appendText(doc, r, text);
	return r;
}

/** Appends text to a run, as w:t pieces with w:tab and w:br for tabs and line breaks. */
export function appendText(doc: Document, r: Element, text: string): void {
	const pieces = text.split(/(\t|\n)/);
	for (const piece of pieces) {
		if (piece === '\t') r.appendChild(wEl(doc, 'tab'));
		else if (piece === '\n') r.appendChild(wEl(doc, 'br'));
		else if (piece !== '') r.appendChild(wText(doc, piece));
	}
	if (!r.lastChild || (pieces.length === 1 && pieces[0] === '')) {
		r.appendChild(wText(doc, ''));
	}
}

function escapeRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function matcher(find: string, options: FindOptions): RegExp {
	const body = escapeRegExp(find);
	const source = options.wholeWord
		? `(?<![\\p{L}\\p{N}_])${body}(?![\\p{L}\\p{N}_])`
		: body;
	return new RegExp(source, options.matchCase === false ? 'giu' : 'gu');
}

/**
 * Replaces matches inside one paragraph, right to left so the offsets of
 * earlier matches stay valid. A match that crosses a tab or line break is
 * left alone: there is no run to put its replacement in.
 */
function replaceInParagraph(
	p: Element,
	pattern: RegExp,
	replacement: string,
	limit: number,
): number {
	const segments = segmentsOf(p);
	const full = segments.map((s) => s.text).join('');
	pattern.lastIndex = 0;
	const matches = [...full.matchAll(pattern)].slice(0, limit);
	if (matches.length === 0) return 0;

	const starts: number[] = [];
	let offset = 0;
	for (const s of segments) {
		starts.push(offset);
		offset += s.text.length;
	}

	let replaced = 0;
	for (const m of matches.reverse()) {
		const start = m.index ?? 0;
		const end = start + m[0].length;
		const hit: { seg: Segment; from: number; to: number }[] = [];
		segments.forEach((seg, i) => {
			const segStart = starts[i] ?? 0;
			const segEnd = segStart + seg.text.length;
			if (segEnd <= start || segStart >= end) return;
			hit.push({
				seg,
				from: Math.max(start, segStart) - segStart,
				to: Math.min(end, segEnd) - segStart,
			});
		});
		if (hit.length === 0 || hit.some((h) => h.seg.t === null)) continue;
		hit.forEach((h, i) => {
			const t = h.seg.t as Element;
			const before = h.seg.text.slice(0, h.from);
			const after = h.seg.text.slice(h.to);
			const text =
				i === 0 ? `${before}${replacement}${after}` : `${before}${after}`;
			h.seg.text = text;
			setText(t, text);
		});
		replaced += 1;
	}
	if (replaced > 0) splitControlCharacters(p);
	return replaced;
}

/** A w:t whose text gained a tab or line break is split into w:t, w:tab and w:br in its run. */
function splitControlCharacters(p: Element): void {
	const doc = ownerDoc(p);
	for (const t of descendantsW(p, 't')) {
		const text = t.textContent ?? '';
		if (!/[\t\n]/.test(text)) continue;
		const pieces = text.split(/(\t|\n)/).filter((piece) => piece !== '');
		const parent = t.parentNode;
		if (!parent) continue;
		for (const piece of pieces) {
			const node =
				piece === '\t'
					? wEl(doc, 'tab')
					: piece === '\n'
						? wEl(doc, 'br')
						: wText(doc, piece);
			parent.insertBefore(node, t);
		}
		removeNode(t);
	}
}

export { W_NS };
