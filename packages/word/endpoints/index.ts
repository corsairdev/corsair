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
	create as filesCreate,
	edit as filesEdit,
	read as filesRead,
} from './files';
import {
	addRows as tablesAddRows,
	deleteRows as tablesDeleteRows,
	updateCell as tablesUpdateCell,
} from './tables';
import type { WordEndpointInputs } from './types';
import { WordEndpointInputSchemas, WordEndpointOutputSchemas } from './types';

/**
 * Checks a handler's result against its output schema, so a result that
 * drifts from what the catalog promises fails here, not in a caller. The
 * result is returned as it was: parsing would drop fields zod doesn't list.
 * unknown: each operation returns its own shape, checked by its own schema.
 */
function checkOutput(key: keyof WordEndpointInputs, result: unknown): unknown {
	const parsed = WordEndpointOutputSchemas[key].safeParse(result);
	if (!parsed.success) {
		const fields = [
			...new Set(
				parsed.error.issues.map((issue) => String(issue.path[0] ?? 'result')),
			),
		];
		throw new WordAPIError(
			`The plugin built a result that does not match its schema (${fields.join(', ')}). This is a bug in the plugin.`,
			'internal',
		);
	}
	return result;
}

/** Where a problem is, as edits[1].text. The names under `values` are the caller's own data, so they stay out. */
function placeOf(path: PropertyKey[]): string {
	const end = path.indexOf('values');
	const known = end < 0 ? path : path.slice(0, end + 1);
	return known.length === 0
		? 'input'
		: known
				.map((key, i) =>
					typeof key === 'number'
						? `[${key}]`
						: `${i > 0 ? '.' : ''}${String(key)}`,
				)
				.join('');
}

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
	// unknown: one wrapper serves every handler, each with its own input and
	// output types; the schemas check both, and the cast back keeps each
	// handler's own type for callers.
	const run = handler as unknown as (ctx: unknown, input: unknown) => unknown;
	return (async (ctx: unknown, input: unknown) => {
		// TypeScript callers may hand over a Blob, which has no JSON form and so
		// isn't in the schema; resolveFileInput reads it as it is.
		// unknown: checked with instanceof on the next line.
		const file = (input as { file?: unknown } | null)?.file;
		if (file instanceof Blob) {
			const rest = schema.safeParse({
				...(input as object),
				file: 'blob:placeholder',
			});
			if (rest.success)
				return checkOutput(key, await run(ctx, { ...rest.data, file }));
		}
		const parsed = schema.safeParse(input);
		if (!parsed.success) {
			const problems = parsed.error.issues
				.slice(0, 5)
				.map((issue) => `${placeOf(issue.path)}: ${issue.message}`)
				.join('; ');
			throw new WordAPIError(`Invalid input. ${problems}`, 'invalid');
		}
		return checkOutput(key, await run(ctx, parsed.data));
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

export const Files = {
	read: checked('filesRead', filesRead),
	create: checked('filesCreate', filesCreate),
	edit: checked('filesEdit', filesEdit),
};

export * from './types';
