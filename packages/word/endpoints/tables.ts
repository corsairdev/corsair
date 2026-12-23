import type { Element } from '@xmldom/xmldom';
import { logEventFromContext } from 'corsair/core';
import type { WordEndpoints } from '..';
import { WordAPIError } from '../client';
import { cellsOf, childElements, insertAfter } from '../docx';
import { editDocument } from './edit';

export const updateCell: WordEndpoints['tablesUpdateCell'] = async (
	ctx,
	input,
) => {
	const result = await editDocument(ctx.key, input, (doc) => {
		const tbl = doc.table(input.table);
		doc.setCellText(doc.cell(tbl, input.row, input.column), input.text);
		return { result: {}, changed: true };
	});
	await logEventFromContext(
		ctx,
		'word.tables.updateCell',
		{ id: result.document.id },
		'completed',
	);
	return result;
};

export const addRows: WordEndpoints['tablesAddRows'] = async (ctx, input) => {
	const result = await editDocument(ctx.key, input, (doc) => {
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
		let ref: Element = template;
		for (const values of input.rows) {
			// A copy of the row keeps its borders, shading and cell widths.
			const row = template.cloneNode(true) as Element;
			// A copied header row would repeat on every page.
			for (const trPr of childElements(row, 'trPr')) {
				for (const header of childElements(trPr, 'tblHeader'))
					trPr.removeChild(header);
			}
			insertAfter(row, ref);
			cellsOf(row).forEach((tc, c) => doc.setCellText(tc, values[c] ?? ''));
			ref = row;
		}
		return { result: { added: input.rows.length }, changed: true };
	});
	await logEventFromContext(
		ctx,
		'word.tables.addRows',
		{ id: result.document.id },
		'completed',
	);
	return result;
};

export const deleteRows: WordEndpoints['tablesDeleteRows'] = async (
	ctx,
	input,
) => {
	const result = await editDocument(ctx.key, input, (doc) => {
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
				'That would delete every row. Delete the table with documents.deleteBlocks instead.',
				'invalid',
			);
		}
		for (const tr of rows.slice(input.fromRow, to + 1)) tbl.removeChild(tr);
		doc.touch();
		return { result: { deleted: to - input.fromRow + 1 }, changed: true };
	});
	await logEventFromContext(
		ctx,
		'word.tables.deleteRows',
		{ id: result.document.id },
		'completed',
	);
	return result;
};
