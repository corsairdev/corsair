import type { WordEndpoints } from '..';
import { WordAPIError } from '../client';
import { add as commentsAdd, list as commentsList } from './comments';
import {
	create as documentsCreate,
	deleteBlocks as documentsDeleteBlocks,
	download as documentsDownload,
	exportPdf as documentsExportPdf,
	fillTemplate as documentsFillTemplate,
	insertContent as documentsInsertContent,
	list as documentsList,
	read as documentsRead,
	replaceText as documentsReplaceText,
	updateParagraph as documentsUpdateParagraph,
	upload as documentsUpload,
} from './documents';
import {
	addRows as tablesAddRows,
	deleteRows as tablesDeleteRows,
	updateCell as tablesUpdateCell,
} from './tables';
import type { WordEndpointInputs } from './types';
import { WordEndpointInputSchemas } from './types';

/**
 * Core hands a call's arguments straight to the handler, so each handler
 * checks them against its schema first: a JavaScript caller passing
 * fromRow: "1" is refused instead of deleting the wrong rows.
 */
function checked<K extends keyof WordEndpointInputs & keyof WordEndpoints>(
	key: K,
	handler: WordEndpoints[K],
): WordEndpoints[K] {
	const schema = WordEndpointInputSchemas[key];
	const run = handler as unknown as (ctx: unknown, input: unknown) => unknown;
	return (async (ctx: unknown, input: unknown) => {
		// TypeScript callers may hand upload a Blob, which has no JSON form and so
		// isn't in the schema; resolveFileInput reads it as it is.
		const file = (input as { file?: unknown } | null)?.file;
		if (file instanceof Blob) {
			const rest = schema.safeParse({
				...(input as object),
				file: 'blob:placeholder',
			});
			if (rest.success) return run(ctx, { ...rest.data, file });
		}
		const parsed = schema.safeParse(input);
		if (!parsed.success) {
			const problems = parsed.error.issues
				.map(
					// Only the top-level field name: deeper path parts can be caller
					// data, such as a placeholder name in values.
					(issue) => `${String(issue.path[0] ?? 'input')}: ${issue.message}`,
				)
				.join('; ');
			throw new WordAPIError(`Invalid input. ${problems}`, 'invalid');
		}
		return run(ctx, parsed.data);
	}) as unknown as WordEndpoints[K];
}

export const Documents = {
	list: checked('documentsList', documentsList),
	read: checked('documentsRead', documentsRead),
	create: checked('documentsCreate', documentsCreate),
	upload: checked('documentsUpload', documentsUpload),
	download: checked('documentsDownload', documentsDownload),
	exportPdf: checked('documentsExportPdf', documentsExportPdf),
	replaceText: checked('documentsReplaceText', documentsReplaceText),
	fillTemplate: checked('documentsFillTemplate', documentsFillTemplate),
	insertContent: checked('documentsInsertContent', documentsInsertContent),
	updateParagraph: checked(
		'documentsUpdateParagraph',
		documentsUpdateParagraph,
	),
	deleteBlocks: checked('documentsDeleteBlocks', documentsDeleteBlocks),
};

export const Tables = {
	updateCell: checked('tablesUpdateCell', tablesUpdateCell),
	addRows: checked('tablesAddRows', tablesAddRows),
	deleteRows: checked('tablesDeleteRows', tablesDeleteRows),
};

export const Comments = {
	list: checked('commentsList', commentsList),
	add: checked('commentsAdd', commentsAdd),
};

export * from './types';
