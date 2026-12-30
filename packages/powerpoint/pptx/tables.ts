import type { Deck } from './deck';
import { checkTableSize } from './markdown';
import type { Rect } from './shapes';
import { copiesOf, nextShapeId, shapeById } from './shapes';
import { DARK_TEXT, textOn } from './template';
import { bodyHolds, paragraphText } from './text';
import { plain, textUnits, writeBody } from './write';
import type { Document, Element } from './xml';
import {
	below,
	cleanText,
	insertAfter,
	int,
	kid,
	kids,
	make,
	ownerDoc,
	PptxFormatError,
	removeNode,
	setText,
} from './xml';

const TABLE_URI = 'http://schemas.openxmlformats.org/drawingml/2006/table';
/** PowerPoint's own default look for a new table, in the deck's first accent colour. */
const TABLE_STYLE = '{5C22544A-7EE6-4342-B048-85BDC9FD1C3A}';
const ROW_HEIGHT = 370_840;
/** Font sizes a new table is tried at, in points. */
const FONT_SIZES = [16, 14, 12, 10];
const SMALLEST_FONT = 10;
/** What an empty cell counts as in characters: its markup takes memory too. */
const CELL_COST = 20;

/** A table's cell text, row by row. A cell merged into another is empty. */
export function tableRows(tbl: Element): string[][] {
	return kids(tbl, 'a:tr').map(rowText);
}

function rowText(tr: Element): string[] {
	return kids(tr, 'a:tc').map((tc) => {
		const body = merged(tc) ? null : kid(tc, 'a:txBody');
		return body ? kids(body, 'a:p').map(paragraphText).join('\n') : '';
	});
}

type Table = { frame: Element; rows: Element[] };

const tableIn = (frame: Element): Element | null =>
	kid(frame, 'a:graphic', 'a:graphicData', 'a:tbl');

/** The table with this shape id, and the copy of it for older versions when the slide keeps one. */
function tablesOf(deck: Deck, part: string, id: number): Table[] {
	const shape = shapeById(deck, part, id);
	if (!tableIn(shape.el))
		throw new PptxFormatError(`Shape ${id} is not a table (${shape.type}).`);
	return copiesOf(shape.el, (el) => tableIn(el) !== null).map((frame) => ({
		frame,
		rows: kids(tableIn(frame) as Element, 'a:tr'),
	}));
}

function noRow(rows: Element[], row: number): PptxFormatError {
	return new PptxFormatError(
		`The table has ${rows.length} rows (0 to ${rows.length - 1}); there is no row ${row}.`,
	);
}

const merged = (tc: Element) =>
	['hMerge', 'vMerge'].some((name) => isOn(tc.getAttribute(name)));
const isOn = (value: string | null) => value === '1' || value === 'true';

/** Refuses a cell whose new text would remove something, before any is changed. */
function checkCell(tc: Element): void {
	const body = kid(tc, 'a:txBody');
	if (body && bodyHolds(body).length > 0) {
		throw new PptxFormatError(
			'That cell holds a field or an equation, which setting its text would remove. Change its words with replaceText instead.',
		);
	}
}

function setCell(deck: Deck, part: string, tc: Element, text: string): void {
	const doc = ownerDoc(tc);
	let body = kid(tc, 'a:txBody');
	if (!body) {
		body = make(doc, 'a:txBody', {}, [
			make(doc, 'a:bodyPr'),
			make(doc, 'a:lstStyle'),
			make(doc, 'a:p'),
		]);
		tc.insertBefore(body, tc.firstChild);
	}
	writeBody(deck, part, body, plain(text));
}

export function updateCell(
	deck: Deck,
	part: string,
	input: { shape: number; row: number; column: number; text: string },
): void {
	const cells = tablesOf(deck, part, input.shape).map((table) =>
		cellAt(table, input),
	);
	for (const tc of cells) setCell(deck, part, tc, input.text);
}

/** The cell at a place, when its text can be set. */
function cellAt(
	{ rows }: Table,
	input: { row: number; column: number },
): Element {
	const tr = rows[input.row];
	if (!tr) throw noRow(rows, input.row);
	const cells = kids(tr, 'a:tc');
	const tc = cells[input.column];
	if (!tc) {
		throw new PptxFormatError(
			`Row ${input.row} has ${cells.length} cells (0 to ${cells.length - 1}); there is no column ${input.column}.`,
		);
	}
	if (merged(tc)) {
		throw new PptxFormatError(
			'That cell is merged into the one before or above it, so it shows no text of its own. Set the text of the first cell of the merge.',
		);
	}
	checkCell(tc);
	return tc;
}

/** Changes the height the frame keeps for its table by `change`. */
function resize(frame: Element, change: number): void {
	const ext = kid(frame, 'p:xfrm', 'a:ext');
	const height = int(ext, 'cy');
	if (ext && height !== null)
		ext.setAttribute('cy', String(Math.max(0, height + change)));
}

export function addRows(
	deck: Deck,
	part: string,
	input: { shape: number; rows: string[][]; afterRow?: number },
): void {
	for (const table of tablesOf(deck, part, input.shape))
		addRowsTo(deck, part, table, input);
}

function addRowsTo(
	deck: Deck,
	part: string,
	{ frame, rows }: Table,
	input: { rows: string[][]; afterRow?: number },
): void {
	const at = input.afterRow ?? rows.length - 1;
	const model = rows[at];
	if (!model) throw noRow(rows, at);
	const width = kids(model, 'a:tc').length;
	const wide = input.rows.find((values) => values.length > width);
	if (wide) {
		throw new PptxFormatError(
			`A new row has ${wide.length} values but row ${at} has ${width} cells.`,
		);
	}
	checkTableSize([...rows, ...input.rows].map(() => ({ length: width })));
	deck.reserve(input.rows.length * width * CELL_COST);
	const next = rows[at + 1];
	if (
		next &&
		kids(next, 'a:tc').some((tc) => isOn(tc.getAttribute('vMerge')))
	) {
		throw new PptxFormatError(
			`Rows ${at} and ${at + 1} share a merged cell, so no row can go between them. Pick another afterRow.`,
		);
	}
	let ref: Element = model;
	for (const values of input.rows) {
		// The row's fills, borders and fonts, without its merges or its id.
		const row = model.cloneNode(true) as Element;
		const ext = kid(row, 'a:extLst');
		if (ext) removeNode(ext);
		insertAfter(row, ref);
		ref = row;
		kids(row, 'a:tc').forEach((tc, i) => {
			for (const name of ['rowSpan', 'vMerge', 'gridSpan', 'hMerge'])
				tc.removeAttribute(name);
			const body = kid(tc, 'a:txBody');
			// A slide number or an equation is not carried into the new row.
			for (const p of body ? kids(body, 'a:p') : [])
				for (const el of kids(p))
					if (!['pPr', 'r', 'endParaRPr'].includes(el.localName ?? ''))
						removeNode(el);
			setCell(deck, part, tc, values[i] ?? '');
		});
	}
	resize(frame, (int(model, 'h') ?? ROW_HEIGHT) * input.rows.length);
	deck.pkg.touch(part);
}

export function deleteRows(
	deck: Deck,
	part: string,
	input: { shape: number; fromRow: number; toRow?: number },
): number {
	const deleted = tablesOf(deck, part, input.shape).map((table) =>
		deleteRowsFrom(table, input),
	);
	deck.pkg.touch(part);
	return deleted[0] ?? 0;
}

function deleteRowsFrom(
	{ frame, rows }: Table,
	input: { fromRow: number; toRow?: number },
): number {
	const { fromRow: from, toRow: to = from } = input;
	if (from > to || to >= rows.length) {
		throw new PptxFormatError(
			`Rows ${from} to ${to} are out of range: the table has ${rows.length} (0 to ${rows.length - 1}).`,
		);
	}
	if (to - from + 1 === rows.length) {
		throw new PptxFormatError(
			'That would delete every row. Delete the table itself instead.',
		);
	}
	rows.forEach((tr, r) => {
		for (const tc of kids(tr, 'a:tc')) {
			const last = r + (int(tc, 'rowSpan') ?? 1) - 1;
			if (last === r || last < from || r > to) continue;
			if (r < from || last > to) {
				throw new PptxFormatError(
					`A cell is merged across rows ${r} to ${last}, and deleting only some of them would break the table. Delete all of them or none.`,
				);
			}
		}
	});
	const gone = rows.slice(from, to + 1);
	resize(frame, -gone.reduce((sum, tr) => sum + (int(tr, 'h') ?? 0), 0));
	for (const tr of gone) removeNode(tr);
	return gone.length;
}

const CELL_MARGIN = 91_440;
const POINT = 12_700;
const LINE = 1.2;

/** The height a row needs for its text at a font size, in EMU. */
function rowHeight(cells: string[], widths: number[], size: number): number {
	const lines = cells.map((text, i) => {
		const room = Math.max(((widths[i] ?? 0) - 2 * CELL_MARGIN) / POINT, size);
		return text
			.split('\n')
			.reduce(
				(sum, line) =>
					sum + Math.max(1, Math.ceil((textUnits(line) * size) / room)),
				0,
			);
	});
	return Math.max(1, ...lines) * size * LINE * POINT + CELL_MARGIN;
}

/** Whether a table still ends on its slide, going by the text in it. */
export function tableFits(deck: Deck, part: string, id: number): boolean {
	const [table] = tablesOf(deck, part, id);
	if (!table) return true;
	const { frame, rows } = table;
	const tbl = rows[0]?.parentNode as Element | undefined;
	const grid = tbl ? kid(tbl, 'a:tblGrid') : null;
	const widths = (grid ? kids(grid, 'a:gridCol') : []).map(
		(col) => int(col, 'w') ?? 0,
	);
	const top = int(kid(frame, 'p:xfrm', 'a:off'), 'y') ?? 0;
	const height = rows.reduce((sum, tr) => {
		const size =
			below(tr, 'a:rPr')
				.map((rPr) => int(rPr, 'sz'))
				.find((v) => v !== null) ?? 1800;
		const height = rowHeight(rowText(tr), widths, size / 100);
		return sum + Math.max(int(tr, 'h') ?? 0, height);
	}, 0);
	return top + height <= deck.size().h;
}

/** A new table on a slide, as wide as `rect`. Its first row is the header. */
export function addTable(
	deck: Deck,
	part: string,
	tree: Element,
	rows: string[][],
	rect: Rect,
): { id: number; fits: boolean } {
	checkTableSize(rows);
	const columns = Math.max(...rows.map((row) => row.length));
	if (columns === 0) throw new PptxFormatError('The table has no cells.');
	deck.reserve(rows.length * columns * CELL_COST + rows.flat().join('').length);
	const doc: Document = ownerDoc(tree);
	const id = nextShapeId(deck, part);
	const width = Math.floor(rect.w / columns);
	const text = rows.map((row) => row.map((value) => cleanText(value)));
	const widths = Array.from({ length: columns }, () => width);
	const heightsAt = (points: number) =>
		text.map((row) => rowHeight(row, widths, points));
	const total = (list: number[]) => list.reduce((sum, h) => sum + h, 0);
	// The largest of these sizes the whole table fits in.
	const points =
		FONT_SIZES.find((size) => total(heightsAt(size)) <= rect.h) ??
		SMALLEST_FONT;
	const needs = heightsAt(points);
	const fits = total(needs) <= rect.h;
	// A short table gets rows with some air, not rows stretched over the slide.
	const air = Math.min(rect.h / rows.length, ROW_HEIGHT * 1.3);
	const heights = needs.map((h) =>
		Math.round(
			fits && total(needs.map((n) => Math.max(n, air))) <= rect.h
				? Math.max(h, air)
				: h,
		),
	);
	const size = points * 100;
	// The table's style writes its header in white, which a light accent colour hides.
	const accent = deck.accent(part);
	const darkHeader =
		accent !== null &&
		/^[0-9a-f]{6}$/i.test(accent) &&
		textOn(accent) === 'dark';
	const font = (header: boolean) =>
		header && darkHeader
			? [
					make(doc, 'a:solidFill', {}, [
						make(doc, 'a:srgbClr', { val: DARK_TEXT }),
					]),
				]
			: [];
	const cell = (text: string, header: boolean) =>
		make(doc, 'a:tc', {}, [
			make(doc, 'a:txBody', {}, [
				make(doc, 'a:bodyPr'),
				make(doc, 'a:lstStyle'),
				...text.split('\n').map((line) => {
					const t = make(doc, 'a:t');
					setText(t, line);
					return make(doc, 'a:p', {}, [
						line
							? make(doc, 'a:r', {}, [
									make(doc, 'a:rPr', { sz: size }, font(header)),
									t,
								])
							: make(doc, 'a:endParaRPr', { sz: size }),
					]);
				}),
			]),
			make(doc, 'a:tcPr', { anchor: 'ctr' }),
		]);
	tree.appendChild(
		make(doc, 'p:graphicFrame', {}, [
			make(doc, 'p:nvGraphicFramePr', {}, [
				make(doc, 'p:cNvPr', { id, name: `Table ${id}` }),
				make(doc, 'p:cNvGraphicFramePr', {}, [
					make(doc, 'a:graphicFrameLocks', { noGrp: 1 }),
				]),
				make(doc, 'p:nvPr'),
			]),
			make(doc, 'p:xfrm', {}, [
				make(doc, 'a:off', { x: rect.x, y: rect.y }),
				make(doc, 'a:ext', {
					cx: width * columns,
					cy: total(heights),
				}),
			]),
			make(doc, 'a:graphic', {}, [
				make(doc, 'a:graphicData', { uri: TABLE_URI }, [
					make(doc, 'a:tbl', {}, [
						make(doc, 'a:tblPr', { firstRow: 1, bandRow: 1 }, [styleId(doc)]),
						make(
							doc,
							'a:tblGrid',
							{},
							Array.from({ length: columns }, () =>
								make(doc, 'a:gridCol', { w: width }),
							),
						),
						...text.map((row, r) =>
							make(
								doc,
								'a:tr',
								{ h: heights[r] ?? 0 },
								Array.from({ length: columns }, (_, i) =>
									cell(row[i] ?? '', r === 0),
								),
							),
						),
					]),
				]),
			]),
		]),
	);
	deck.pkg.touch(part);
	return { id, fits };
}

function styleId(doc: Document): Element {
	const el = make(doc, 'a:tableStyleId');
	el.appendChild(doc.createTextNode(TABLE_STYLE));
	return el;
}
