import type { Document, Element, Node } from '@xmldom/xmldom';
import { DocxPackage, REL_TYPE } from './package';
import type { Holding, Segment } from './text';
import {
	cellsOf,
	paragraphHolds,
	paragraphList,
	paragraphStyleId,
	paragraphText,
	segmentsOf,
	tableRows,
} from './text';
import {
	childElements,
	cleanText,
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

/** Most text a call may add to a document, in characters, all its edits together. */
export const MAX_TEXT_GROWTH = 2_000_000;

function previousElement(node: Node): Element | null {
	let s = node.previousSibling;
	while (s && s.nodeType !== 1) s = s.previousSibling;
	return (s as Element | null) ?? null;
}

function nextElement(node: Node): Element | null {
	let s = node.nextSibling;
	while (s && s.nodeType !== 1) s = s.nextSibling;
	return (s as Element | null) ?? null;
}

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
			holds?: Holding[];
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
		const holds = paragraphHolds(block.el);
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
			...(holds.length > 0 ? { holds } : {}),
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

	/**
	 * Every part whose text a find or fill covers: the body, then (unless left
	 * out) headers, footers, footnotes and endnotes.
	 */
	textParts(includeOthers = true): string[] {
		if (!includeOthers) return [this.pkg.mainPart];
		const notes = [REL_TYPE.footnotes, REL_TYPE.endnotes]
			.map((type) => this.pkg.relatedPart(this.pkg.mainPart, type))
			.filter((part): part is string => !!part && this.pkg.has(part));
		return [this.pkg.mainPart, ...this.headerFooterParts(), ...notes];
	}

	/** Header and footer parts, which hold text (letterheads, placeholders) too. */
	headerFooterParts(): string[] {
		return (
			this.pkg
				.relationshipsOf(this.pkg.mainPart)
				.filter(
					(r) =>
						!r.external &&
						(r.type === REL_TYPE.header || r.type === REL_TYPE.footer),
				)
				.map((r) => resolve(this.pkg.mainPart, r.target))
				// Two relationships can point at one part; edit it once.
				.filter((part, i, all) => this.pkg.has(part) && all.indexOf(part) === i)
		);
	}

	private room = MAX_TEXT_GROWTH;

	/**
	 * Takes `characters` from what may still be added, before they are. Every
	 * edit asks here first, so neither one that multiplies text nor many small
	 * ones can fill the memory before the document is saved.
	 */
	reserve(characters: number): void {
		if (characters > this.room) {
			throw new DocxFormatError(
				`That would add ${characters} characters. One call may add ${MAX_TEXT_GROWTH} in all, and ${this.room} are left. Split it over several calls.`,
			);
		}
		this.room -= characters;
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
		// Bound the work before doing it: many matches times a long replacement
		// could grow the document past what can be held, edited and saved.
		const grows = replacement.length - find.length;
		if (grows > 0) {
			const n = Math.min(
				this.count(find, options),
				options.limit ?? Number.POSITIVE_INFINITY,
			);
			this.reserve(n * grows);
		}
		const pattern = matcher(find, options);
		const parts = this.textParts(options.headersAndFooters !== false);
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
		const parts = this.textParts(options.headersAndFooters !== false);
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

	/** Every distinct {{placeholder}} name, with each way it is written ({{name}}, {{ name }}). */
	placeholderSpellings(): Map<string, Set<string>> {
		const found = new Map<string, Set<string>>();
		for (const part of this.textParts()) {
			const root = this.pkg.xml(part).documentElement;
			if (!root) continue;
			for (const p of descendantsW(root, 'p')) {
				// No nested quantifier: text full of "{{" and spaces stays linear.
				for (const m of paragraphText(p).matchAll(/\{\{([^{}]*)\}\}/g)) {
					const name = (m[1] ?? '').trim();
					if (!name) continue;
					const set = found.get(name) ?? new Set<string>();
					set.add(m[0]);
					found.set(name, set);
				}
			}
		}
		return found;
	}

	/** Every distinct {{placeholder}} name in the document, headers, footers and notes included. */
	placeholders(): string[] {
		return [...this.placeholderSpellings().keys()];
	}

	/**
	 * Fills placeholders all at once, so a value that itself contains
	 * "{{other}}" stays as written instead of being filled by a later value.
	 */
	fillPlaceholders(values: Record<string, string>): {
		filled: Record<string, number>;
		notFound: string[];
	} {
		const spellings = this.placeholderSpellings();
		// A private-use character found nowhere in the document or the values
		// marks filled spots, so no marker can match text or another value.
		const corpus = [...Object.values(values)];
		for (const part of this.textParts()) {
			const root = this.pkg.xml(part).documentElement;
			if (root) corpus.push(root.textContent ?? '');
		}
		let code = 0xe000;
		while (
			code <= 0xf8ff &&
			corpus.some((t) => t.includes(String.fromCharCode(code)))
		) {
			code += 1;
		}
		if (code > 0xf8ff)
			throw new DocxFormatError('The values could not be filled safely.');
		const mark = String.fromCharCode(code);
		const filled: Record<string, number> = {};
		const notFound: string[] = [];
		const pending: [string, string][] = [];
		let i = 0;
		for (const [name, value] of Object.entries(values)) {
			const forms = spellings.get(name.trim());
			let n = 0;
			const marker = `${mark}${i++}${mark}`;
			for (const raw of forms ?? []) n += this.replaceText(raw, marker);
			if (n === 0) {
				notFound.push(name);
				continue;
			}
			filled[name] = n;
			pending.push([marker, value]);
		}
		for (const [marker, value] of pending) this.replaceText(marker, value);
		return { filled, notFound };
	}

	/** Inserts nodes at a position in the body. */
	insertNodes(nodes: Node[], position: Position): void {
		const body = this.body();
		if ('at' in position) {
			if (position.at === 'start') {
				const first = this.blocks()[0];
				// Before the body-level element that holds the first block, so new
				// content never lands inside a cover page or contents control.
				const before = first
					? this.topLevel(first.el)
					: (firstW(body, 'sectPr') ?? null);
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
		this.separateTables(nodes);
		this.touch();
	}

	/**
	 * Each field that spans blocks, as [first block, last block]: a table of
	 * contents, say, from its begin mark to its end mark. A field left open
	 * runs to the last block.
	 */
	private fieldSpans(blocks: Block[]): [number, number][] {
		const open: number[] = [];
		const spans: [number, number][] = [];
		for (const block of blocks) {
			for (const fld of descendantsW(block.el, 'fldChar')) {
				const type = wAttr(fld, 'fldCharType');
				if (type === 'begin') open.push(block.index);
				else if (type === 'end') {
					const start = open.pop();
					if (start !== undefined) spans.push([start, block.index]);
				}
			}
		}
		for (const start of open) spans.push([start, blocks.length - 1]);
		return spans;
	}

	/** Refuses deleting rows `from` to `to` when that would keep only one end of a field. */
	checkRowFields(tbl: Element, from: number, to: number): void {
		const rows = this.rowsOf(tbl);
		// Every field mark in the document, in order, placed by row: -1 before
		// the table, rows.length after it, so a field that starts before the
		// table and ends in a row is caught too.
		const open: number[] = [];
		const spans: [number, number][] = [];
		let passed = false;
		const mark = (fld: Element, at: number) => {
			const type = wAttr(fld, 'fldCharType');
			if (type === 'begin') open.push(at);
			else if (type === 'end') {
				const start = open.pop();
				if (start !== undefined) spans.push([start, at]);
			}
		};
		const walk = (node: Node) => {
			for (const el of childElements(node)) {
				if (el === tbl) {
					rows.forEach((tr, i) => {
						for (const fld of descendantsW(tr, 'fldChar')) mark(fld, i);
					});
					passed = true;
				} else if (isW(el, 'fldChar')) mark(el, passed ? rows.length : -1);
				else walk(el);
			}
		};
		walk(this.body());
		for (const start of open) spans.push([start, rows.length]);
		const cut = spans.some(
			([s, e]) => s !== e && (s >= from && s <= to) !== (e >= from && e <= to),
		);
		if (cut) {
			throw new DocxFormatError(
				'Those rows cut through a field, which would leave it broken. Delete the rows that hold the whole field, or none of it.',
			);
		}
	}

	/** The child of the body that holds `el`. */
	private topLevel(el: Element): Element {
		const body = this.body();
		let node: Element = el;
		while (node.parentNode && node.parentNode !== body) {
			node = node.parentNode as Element;
		}
		return node;
	}

	/** Word merges two tables that touch into one, so a new table always gets a paragraph beside another. */
	private separateTables(nodes: Node[]): void {
		const next = (n: Node) => {
			let s = n.nextSibling;
			while (s && s.nodeType !== 1) s = s.nextSibling;
			return s;
		};
		for (const node of nodes) {
			if (!isW(node, 'tbl')) continue;
			const after = next(node);
			if (after && isW(after, 'tbl')) insertAfter(wEl(this.xml, 'p'), node);
			let before = node.previousSibling;
			while (before && before.nodeType !== 1) before = before.previousSibling;
			if (before && isW(before, 'tbl'))
				node.parentNode?.insertBefore(wEl(this.xml, 'p'), node);
		}
	}

	/** Deletes blocks `from` to `to` (inclusive). A body is never left without a paragraph. */
	deleteBlocks(from: number, to: number): number {
		const all = this.blocks();
		if (from < 0 || to < from || to >= all.length) {
			throw new DocxFormatError(
				`Blocks ${from} to ${to} are out of range: the document has ${all.length} (0 to ${all.length - 1}).`,
			);
		}
		const doomed = all.slice(from, to + 1);
		const section = doomed.find(
			(b) =>
				b.type === 'paragraph' && paragraphHolds(b.el).includes('sectionBreak'),
		);
		if (section) {
			throw new DocxFormatError(
				`Block ${section.index} ends a section (its page layout, headers and footers), so deleting it would change the pages before it. Leave it out of the range.`,
			);
		}
		const cut = this.fieldSpans(all).some(
			([start, end]) =>
				start !== end &&
				(start >= from && start <= to) !== (end >= from && end <= to),
		);
		if (cut) {
			throw new DocxFormatError(
				'That range cuts through a field such as a table of contents, which would leave it broken. Widen or narrow the range to cover the whole field or none of it.',
			);
		}
		// The elements on either side of the deleted run, to keep two tables apart.
		const before = previousElement(this.topLevel(doomed[0]?.el as Element));
		const after = nextElement(
			this.topLevel(doomed[doomed.length - 1]?.el as Element),
		);
		for (const block of doomed) {
			const parent = block.el.parentNode;
			removeNode(block.el);
			// A content control left with nothing in it goes too.
			if (
				parent &&
				isW(parent, 'sdtContent') &&
				childElements(parent).length === 0
			) {
				const sdt = parent.parentNode;
				if (sdt && isW(sdt, 'sdt')) removeNode(sdt);
			}
		}
		// Word reads two tables that touch as one, so a paragraph stays between them.
		if (
			before &&
			after &&
			isW(before, 'tbl') &&
			isW(after, 'tbl') &&
			nextElement(before) === after
		) {
			insertAfter(wEl(this.xml, 'p'), before);
		}
		if (this.blocks().length === 0)
			this.insertNodes([wEl(this.xml, 'p')], { at: 'end' });
		this.touch();
		return to - from + 1;
	}

	/**
	 * Replaces a paragraph's text with `runs`, keeping its paragraph
	 * formatting, bookmarks and comment anchors. A paragraph that also holds
	 * an image, a field, a footnote, a content control or a page break is
	 * refused: its text can still be changed with replaceText.
	 */
	replaceParagraphContent(p: Element, runs: Node[]): void {
		const holds = paragraphHolds(p).filter((h) => h !== 'sectionBreak');
		if (holds.length > 0) {
			throw new DocxFormatError(
				`That paragraph also holds ${holds.join(', ')}, which rewriting it would remove. Change its words with replaceText instead.`,
			);
		}
		const startMarkers: Node[] = [];
		const endMarkers: Node[] = [];
		for (const name of ['bookmarkStart', 'commentRangeStart']) {
			startMarkers.push(...descendantsW(p, name));
		}
		for (const name of ['bookmarkEnd', 'commentRangeEnd']) {
			endMarkers.push(...descendantsW(p, name));
		}
		for (const ref of descendantsW(p, 'commentReference')) {
			const r = ref.parentNode;
			if (r && isW(r, 'r')) endMarkers.push(r);
		}
		for (const node of [...startMarkers, ...endMarkers]) removeNode(node);
		for (const child of childElements(p)) {
			if (!isW(child, 'pPr')) removeNode(child);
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

	/**
	 * The first run's font, size and colour without its emphasis or link
	 * style, as the base for text whose own Markdown says what is bold.
	 */
	baseRunProperties(p: Element): Element | null {
		const rPr = this.firstRunProperties(p);
		if (!rPr) return null;
		const emphasis = new Set([
			'rStyle',
			'b',
			'bCs',
			'i',
			'iCs',
			'u',
			'strike',
			'dstrike',
			'vertAlign',
			'highlight',
			'rPrChange',
		]);
		for (const child of childElements(rPr)) {
			if (emphasis.has(child.localName ?? '')) rPr.removeChild(child);
		}
		return rPr.firstChild ? rPr : null;
	}

	/** Sets a table cell's text, keeping the cell's first paragraph formatting. Lines become paragraphs. */
	setCellText(tc: Element, text: string): void {
		const other = childElements(tc).find(
			(el) => !isW(el, 'tcPr') && !isW(el, 'p'),
		);
		if (other) {
			throw new DocxFormatError(
				`That cell holds a ${other.localName === 'tbl' ? 'table' : 'content control'} as well as text, which setting its text would remove.`,
			);
		}
		const paragraphs = childElements(tc, 'p');
		// Check every paragraph before changing any, so nothing is half done.
		for (const p of paragraphs) {
			const holds = paragraphHolds(p).filter((h) => h !== 'sectionBreak');
			if (holds.length > 0) {
				throw new DocxFormatError(
					`That cell also holds ${holds.join(', ')}, which setting its text would remove. Change its words with replaceText instead.`,
				);
			}
		}
		const first =
			paragraphs[0] ?? (tc.appendChild(wEl(this.xml, 'p')) as Element);
		const rPr = this.baseRunProperties(first);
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

	/**
	 * A copy of a row with its cells' formatting and nothing else: no text,
	 * comments, bookmarks, ids or vertical merges, ready for new values.
	 */
	blankRow(tr: Element): Element {
		const row = tr.cloneNode(false) as Element;
		for (const child of childElements(tr)) {
			if (isW(child, 'trPr')) {
				const trPr = child.cloneNode(true) as Element;
				// A copied header row would repeat on every page.
				for (const h of childElements(trPr, 'tblHeader')) trPr.removeChild(h);
				row.appendChild(trPr);
			} else if (isW(child, 'tblPrEx')) row.appendChild(child.cloneNode(true));
		}
		for (const tc of cellsOf(tr)) {
			const cell = wEl(this.xml, 'tc');
			const tcPr = firstW(tc, 'tcPr');
			if (tcPr) {
				const copy = tcPr.cloneNode(true) as Element;
				for (const m of childElements(copy, 'vMerge')) copy.removeChild(m);
				cell.appendChild(copy);
			}
			const firstP = childElements(tc, 'p')[0];
			const p = wEl(this.xml, 'p');
			const pPr = firstP ? firstW(firstP, 'pPr') : null;
			if (pPr) {
				const copy = pPr.cloneNode(true) as Element;
				for (const name of ['rPr', 'sectPr', 'pPrChange']) {
					for (const el of childElements(copy, name)) copy.removeChild(el);
				}
				p.appendChild(copy);
			}
			p.appendChild(
				run(this.xml, '', firstP ? this.baseRunProperties(firstP) : null),
			);
			cell.appendChild(p);
			row.appendChild(cell);
		}
		return row;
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
	const pieces = cleanText(text).split(/(\t|\n)/);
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
