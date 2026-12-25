import { logEventFromContext } from 'corsair/core';
import type { WordEndpoints } from '..';
import { editDocument } from './edit';
import * as edits from './edits';

export const updateCell: WordEndpoints['tablesUpdateCell'] = async (
	ctx,
	input,
) => {
	const result = await editDocument(ctx.key, input, (doc) =>
		edits.updateCell(doc, input),
	);
	await logEventFromContext(
		ctx,
		'word.tables.updateCell',
		{ id: result.document.id },
		'completed',
	);
	return result;
};

export const addRows: WordEndpoints['tablesAddRows'] = async (ctx, input) => {
	const result = await editDocument(ctx.key, input, (doc) =>
		edits.addRows(doc, input),
	);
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
	const result = await editDocument(ctx.key, input, (doc) =>
		edits.deleteRows(doc, input),
	);
	await logEventFromContext(
		ctx,
		'word.tables.deleteRows',
		{ id: result.document.id },
		'completed',
	);
	return result;
};
