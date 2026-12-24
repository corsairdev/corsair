import { logEventFromContext } from 'corsair/core';
import type { WordEndpoints } from '..';
import { addComment, listComments } from '../docx';
import { displayName, openDocument } from '../drive';
import { asPluginError, editDocument, targetOf } from './edit';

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
	const result = await editDocument(ctx.key, input, (doc) => {
		const commentId = addComment(doc, {
			paragraph: doc.paragraph(input.block),
			comment: input.comment,
			author,
			...(input.anchorText ? { anchorText: input.anchorText } : {}),
		});
		return { result: { commentId }, changed: true };
	});
	await logEventFromContext(
		ctx,
		'word.comments.add',
		{ id: result.document.id },
		'completed',
	);
	return result;
};
