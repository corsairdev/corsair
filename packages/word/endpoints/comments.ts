import { logEventFromContext } from 'corsair/core';
import type { WordEndpoints } from '..';
import { listComments } from '../docx';
import { displayName, openDocument } from '../drive';
import { asPluginError, editDocument, targetOf } from './edit';
import * as edits from './edits';

export const list: WordEndpoints['commentsList'] = async (ctx, input) => {
	try {
		const { ref, doc } = await openDocument(ctx.key, targetOf(input));
		const comments = listComments(doc);
		await logEventFromContext(
			ctx,
			'word.comments.list',
			{ id: ref.id },
			'completed',
		);
		return { document: ref, comments };
	} catch (error) {
		throw asPluginError(error);
	}
};

export const add: WordEndpoints['commentsAdd'] = async (ctx, input) => {
	const author = input.author ?? (await displayName(ctx.key)) ?? 'Corsair';
	const result = await editDocument(ctx.key, input, (doc) =>
		edits.comment(doc, input, author),
	);
	await logEventFromContext(
		ctx,
		'word.comments.add',
		{ id: result.document.id },
		'completed',
	);
	return result;
};
