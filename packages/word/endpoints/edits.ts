import type { Element, Node } from '@xmldom/xmldom';
import { WordAPIError } from '../client';
import type { Position, WordDocument } from '../docx';
import { addComment, cellsOf, insertAfter, MarkdownWriter } from '../docx';

// What each edit does to an open document, wherever the document came from:
// the OneDrive operations save the result back, and files.edit returns it.

export type Edited<R> = { result: R; changed: boolean };

export function replaceText(
	doc: WordDocument,
	input: {
		find: string;
		replace: string;
		matchCase?: boolean;
		wholeWord?: boolean;
		headersAndFooters?: boolean;
	},
): Edited<{ replaced: number }> {
	const replaced = doc.replaceText(input.find, input.replace, {
		matchCase: input.matchCase,
		wholeWord: input.wholeWord,
		headersAndFooters: input.headersAndFooters,
	});
	return { result: { replaced }, changed: replaced > 0 };
}

export function fillTemplate(
	doc: WordDocument,
	input: { values: Record<string, string> },
): Edited<{
	filled: Record<string, number>;
	notFound: string[];
	unfilled: string[];
}> {
	const { filled, notFound } = doc.fillPlaceholders(input.values);
	return {
		result: { filled, notFound, unfilled: doc.placeholders() },
		changed: Object.values(filled).some((n) => n > 0),
	};
}

export function positionOf(input: {
	position?: 'start' | 'end' | 'after' | 'before';
	block?: number;
}): Position {
	const position = input.position ?? 'end';
	if (position === 'start' || position === 'end') return { at: position };
	if (input.block === undefined) {
		throw new WordAPIError(`position ${position} needs block.`, 'invalid');
	}
	return position === 'after'
		? { after: input.block }
		: { before: input.block };
}

/** Writes Markdown into the document and returns the blocks it added. */
export function insertMarkdown(
	doc: WordDocument,
	markdown: string,
	position: Position,
): Node[] {
	doc.reserve(markdown.length);
	const nodes = new MarkdownWriter(doc).blocks(markdown);
	if (nodes.length > 0) doc.insertNodes(nodes, position);
	return nodes;
}

export function updateParagraph(
	doc: WordDocument,
	input: { block: number; text: string },
): Edited<object> {
	const p = doc.paragraph(input.block);
	doc.reserve(input.text.length);
	const runs = new MarkdownWriter(doc, doc.baseRunProperties(p)).inline(
		input.text,
	);
	doc.replaceParagraphContent(p, runs);
	return { result: {}, changed: true };
}

export function deleteBlocks(
	doc: WordDocument,
	input: { fromBlock: number; toBlock?: number },
): Edited<{ deleted: number }> {
	const deleted = doc.deleteBlocks(
		input.fromBlock,
		input.toBlock ?? input.fromBlock,
	);
	return { result: { deleted }, changed: true };
}

export function updateCell(
	doc: WordDocument,
	input: { table: number; row: number; column: number; text: string },
): Edited<object> {
	const cell = doc.cell(doc.table(input.table), input.row, input.column);
	doc.reserve(input.text.length);
	doc.setCellText(cell, input.text);
	return { result: {}, changed: true };
}

export function addRows(
	doc: WordDocument,
	input: { table: number; rows: string[][]; afterRow?: number },
): Edited<{ added: number }> {
	const tbl = doc.table(input.table);
	const rows = doc.rowsOf(tbl);
	const at = input.afterRow ?? rows.length - 1;
	const template = rows[at];
	if (!template) {
		throw new WordAPIError(
			`The table has ${rows.length} rows (0 to ${rows.length - 1}); there is no row ${at}.`,
			'invalid',
		);
	}
	const width = cellsOf(template).length;
	const tooWide = input.rows.find((values) => values.length > width);
	if (tooWide) {
		throw new WordAPIError(
			`A new row has ${tooWide.length} values but row ${at} has ${width} cells.`,
			'invalid',
		);
	}
	doc.reserve(input.rows.flat().reduce((sum, text) => sum + text.length, 0));
	let ref: Element = template;
	for (const values of input.rows) {
		// The row's borders, shading and widths, without its text, comments or ids.
		const row = doc.blankRow(template);
		insertAfter(row, ref);
		cellsOf(row).forEach((tc, c) => doc.setCellText(tc, values[c] ?? ''));
		ref = row;
	}
	return { result: { added: input.rows.length }, changed: true };
}

export function deleteRows(
	doc: WordDocument,
	input: { table: number; fromRow: number; toRow?: number },
): Edited<{ deleted: number }> {
	const tbl = doc.table(input.table);
	const rows = doc.rowsOf(tbl);
	const to = input.toRow ?? input.fromRow;
	if (input.fromRow > to || to >= rows.length) {
		throw new WordAPIError(
			`Rows ${input.fromRow} to ${to} are out of range: the table has ${rows.length} (0 to ${rows.length - 1}).`,
			'invalid',
		);
	}
	if (to - input.fromRow + 1 === rows.length) {
		throw new WordAPIError(
			'That would delete every row. Delete the table with deleteBlocks instead.',
			'invalid',
		);
	}
	doc.checkRowFields(tbl, input.fromRow, to);
	for (const tr of rows.slice(input.fromRow, to + 1)) tbl.removeChild(tr);
	doc.touch();
	return { result: { deleted: to - input.fromRow + 1 }, changed: true };
}

export function comment(
	doc: WordDocument,
	input: { block: number; comment: string; anchorText?: string },
	author: string,
): Edited<{ commentId: string }> {
	const paragraph = doc.paragraph(input.block);
	doc.reserve(input.comment.length);
	const commentId = addComment(doc, {
		paragraph,
		comment: input.comment,
		author,
		...(input.anchorText ? { anchorText: input.anchorText } : {}),
	});
	return { result: { commentId }, changed: true };
}
