import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// ── Which document ──────────────────────────────────────────────────────────

const targetShape = {
	itemId: z
		.string()
		.min(1)
		.optional()
		.describe(
			"The document's drive item id, as documents.list or documents.create return it.",
		),
	path: z
		.string()
		.min(1)
		.optional()
		.describe('Path from the root of the drive, e.g. "Reports/Q3.docx".'),
	url: z
		.string()
		.url()
		.optional()
		.describe(
			"A OneDrive link to the document: a sharing link, or the address of the document open in the browser. The plugin reaches the signed-in user's own files.",
		),
	driveId: z
		.string()
		.min(1)
		.optional()
		.describe(
			"The drive holding itemId or path. Defaults to the signed-in user's own OneDrive.",
		),
};

// unknown: zod's superRefine hands over the raw value before it is typed,
// so the field is read without assuming its shape.
function field(value: unknown, key: string): unknown {
	if (value === null || typeof value !== 'object') return undefined;
	return Object.entries(value).find(([k]) => k === key)?.[1];
}

// unknown: superRefine's value is untyped here; field() reads it safely.
function oneTarget(value: unknown, ctx: z.RefinementCtx): void {
	const given = ['itemId', 'path', 'url'].filter(
		(k) => field(value, k) !== undefined,
	);
	if (given.length !== 1) {
		ctx.addIssue({
			code: 'custom',
			message: 'Name the document with exactly one of itemId, path or url.',
			path: ['itemId'],
		});
	}
	if (
		field(value, 'url') !== undefined &&
		field(value, 'driveId') !== undefined
	) {
		ctx.addIssue({
			code: 'custom',
			message: 'A url already names its drive; leave driveId out.',
			path: ['driveId'],
		});
	}
}

const eTag = z
	.string()
	.min(1)
	.optional()
	.describe(
		"The eTag from your last read. The edit is refused if the document changed since, so it never overwrites someone else's work.",
	);

function onDocument<T extends z.ZodRawShape>(extra: T) {
	// Strict: a misspelt field is refused by name, not left out of what is done.
	return z.strictObject({ ...targetShape, ...extra }).superRefine(oneTarget);
}

const conflictBehavior = z
	.enum(['fail', 'rename', 'replace'])
	.optional()
	.describe(
		'When a file with that name exists: fail (default), rename the new one, or replace the old one (OneDrive keeps its earlier versions).',
	);

const blockIndex = z.number().int().nonnegative();

// ── Outputs ─────────────────────────────────────────────────────────────────

export const DocumentRefSchema = z.object({
	id: z.string(),
	driveId: z.string().optional(),
	name: z.string(),
	webUrl: z.string().optional(),
	eTag: z
		.string()
		.optional()
		.describe(
			'Pass it to an edit to make sure nobody changed the document in between.',
		),
	size: z.number().optional(),
	lastModifiedDateTime: z.string().optional(),
	lastModifiedBy: z.string().optional(),
});
export type DocumentRef = z.infer<typeof DocumentRefSchema>;

const BlockSchema = z.union([
	z.object({
		index: z.number(),
		type: z.literal('paragraph'),
		text: z.string(),
		style: z
			.string()
			.optional()
			.describe(
				'The paragraph style, e.g. "Heading 1", "Title", "List Paragraph".',
			),
		list: z.object({ level: z.number(), ordered: z.boolean() }).optional(),
		holds: z
			.array(
				z.enum([
					'image',
					'sectionBreak',
					'pageBreak',
					'field',
					'footnote',
					'contentControl',
				]),
			)
			.optional()
			.describe(
				'What the paragraph holds besides text. A paragraph with no text may still hold an image or end a section, so check this before deleting it. updateParagraph refuses one that holds any of these but sectionBreak; replaceText still works.',
			),
	}),
	z.object({
		index: z.number(),
		type: z.literal('table'),
		rows: z.array(z.array(z.string())).describe('Cell text, row by row.'),
	}),
]);

const CommentSchema = z.object({
	id: z.string(),
	author: z.string(),
	initials: z.string().optional(),
	date: z.string().optional(),
	text: z.string(),
	anchorText: z
		.string()
		.optional()
		.describe('The document text the comment is attached to.'),
	parentId: z.string().optional().describe('The comment this one replies to.'),
	resolved: z.boolean().optional(),
});

const EditResultSchema = z.object({
	document: DocumentRefSchema.describe(
		'The document after the edit, with its new eTag.',
	),
	changed: z
		.boolean()
		.describe(
			'False when there was nothing to change, so the file was not saved.',
		),
});

// ── documents ───────────────────────────────────────────────────────────────

const DocumentsListInputSchema = z.strictObject({
	query: z
		.string()
		.min(1)
		.optional()
		.describe(
			'Words in the name or text of the documents, through OneDrive search. Search covers the files OneDrive has indexed, so a new file can take a while to appear; list its folder to see it at once.',
		),
	folder: z
		.string()
		.optional()
		.describe(
			'Without query: the folder to list, from the root of the drive, e.g. "Reports/2026" (default: the root). Its subfolders come back too.',
		),
	driveId: targetShape.driveId,
	top: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Most items to look at in one page (default 25). Only .docx files and folders are returned.',
		),
	cursor: z.string().optional().describe('nextCursor from the previous page.'),
});
const DocumentsListResponseSchema = z.object({
	documents: z.array(DocumentRefSchema),
	folders: z
		.array(z.object({ name: z.string(), path: z.string() }))
		.optional()
		.describe(
			'Subfolders of the folder listed: pass a path as folder to look inside.',
		),
	nextCursor: z.string().optional(),
});

const readShape = {
	fromBlock: blockIndex
		.optional()
		.describe('First block to return (default 0).'),
	maxBlocks: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Most blocks to return (default 200). A long document comes in pages: pass nextBlock as fromBlock.',
		),
};
const DocumentsReadInputSchema = onDocument(readShape);
const DocumentsReadResponseSchema = z.object({
	document: DocumentRefSchema,
	totalBlocks: z.number(),
	blocks: z
		.array(BlockSchema)
		.describe(
			'Paragraphs and tables in reading order. Edits address them by index.',
		),
	nextBlock: z
		.number()
		.optional()
		.describe('Where the next page starts, when there is more.'),
	comments: z
		.number()
		.describe('How many comments the document has: comments.list reads them.'),
	placeholders: z
		.array(z.string())
		.describe('{{placeholder}} names found, for documents.fillTemplate.'),
});

const DocumentsCreateInputSchema = z.strictObject({
	path: z
		.string()
		.min(1)
		.describe(
			'Where to save it, from the root of the drive, e.g. "Reports/Q3 summary.docx". ".docx" is added when missing.',
		),
	markdown: z
		.string()
		.max(1_000_000)
		.optional()
		.describe(
			'The content as Markdown: # headings, paragraphs, **bold**, *italic*, `code`, [links](https://...), - and 1. lists (nested too), tables, > quotes and code blocks. Leave out for an empty document.',
		),
	title: z
		.string()
		.optional()
		.describe('The document title in its properties.'),
	driveId: targetShape.driveId,
	conflictBehavior,
});

const DocumentsUploadInputSchema = z.strictObject({
	file: FileInputSchema.describe('The .docx file: a fileId or a link.'),
	path: z
		.string()
		.min(1)
		.describe(
			'Where to save it, from the root of the drive, e.g. "Contracts/NDA.docx".',
		),
	driveId: targetShape.driveId,
	conflictBehavior,
});

const DocumentsDownloadInputSchema = onDocument({});
const FileResponseSchema = z.object({
	document: DocumentRefSchema,
	file: FileOutputSchema,
});

const DocumentsExportPdfInputSchema = onDocument({});

const replaceTextShape = {
	find: z
		.string()
		.min(1)
		.describe('The exact text to find. It may span formatting changes.'),
	replace: z
		.string()
		.max(100_000)
		.describe(
			'The new text. It takes the formatting of the text it replaces. \\n starts a new line.',
		),
	matchCase: z.boolean().optional().describe('Default true.'),
	wholeWord: z
		.boolean()
		.optional()
		.describe('Only whole words (default false).'),
	headersAndFooters: z
		.boolean()
		.optional()
		.describe('Also replace in headers and footers (default true).'),
};
const DocumentsReplaceTextInputSchema = onDocument({
	...replaceTextShape,
	eTag,
});
const DocumentsReplaceTextResponseSchema = EditResultSchema.extend({
	replaced: z.number(),
});

const fillTemplateShape = {
	values: z
		.record(z.string(), z.string().max(100_000))
		.describe(
			'Placeholder name to text: { "name": "Ana" } fills {{name}} everywhere, headers and footers included.',
		),
};
const DocumentsFillTemplateInputSchema = onDocument({
	...fillTemplateShape,
	saveAs: z
		.strictObject({
			path: z
				.string()
				.min(1)
				.describe('Path of the new document, e.g. "Offers/Ana.docx".'),
			conflictBehavior,
		})
		.optional()
		.describe(
			'Save the filled copy as a new document and leave the template as it is. Without it, the document itself is filled.',
		),
	eTag,
});
const DocumentsFillTemplateResponseSchema = EditResultSchema.extend({
	filled: z
		.record(z.string(), z.number())
		.describe('How many times each placeholder was filled.'),
	notFound: z
		.array(z.string())
		.describe('Values given whose placeholder is not in the document.'),
	unfilled: z.array(z.string()).describe('Placeholders still in the document.'),
});

const positionShape = {
	position: z
		.enum(['start', 'end', 'after', 'before'])
		.optional()
		.describe('Where to put it (default end). after and before need block.'),
	block: blockIndex
		.optional()
		.describe(
			'The block index for after or before, from reading the document.',
		),
};

// unknown: superRefine's value is untyped here; field() reads it safely.
function needsBlock(value: unknown, ctx: z.RefinementCtx): void {
	const position = field(value, 'position');
	if (
		(position === 'after' || position === 'before') &&
		field(value, 'block') === undefined
	) {
		ctx.addIssue({
			code: 'custom',
			message: `position ${position} needs block.`,
			path: ['block'],
		});
	}
}

const insertContentShape = {
	markdown: z
		.string()
		.min(1)
		.max(1_000_000)
		.describe(
			"The content as Markdown: headings, paragraphs, lists, tables, links, quotes. Headings use the document's own heading styles.",
		),
	...positionShape,
};
const DocumentsInsertContentInputSchema = z
	.strictObject({
		...targetShape,
		...insertContentShape,
		eTag,
	})
	.superRefine(oneTarget)
	.superRefine(needsBlock);
const DocumentsInsertContentResponseSchema = EditResultSchema.extend({
	inserted: z.number().describe('How many blocks were added.'),
	firstBlock: z.number().describe('Index of the first added block.'),
});

const updateParagraphShape = {
	block: blockIndex.describe(
		"The paragraph's block index, from reading the document.",
	),
	text: z
		.string()
		.describe(
			'The new text. **bold**, *italic*, `code` and [links](https://...) are applied; the paragraph keeps its style.',
		),
};
const DocumentsUpdateParagraphInputSchema = onDocument({
	...updateParagraphShape,
	eTag,
});

const deleteBlocksShape = {
	fromBlock: blockIndex,
	toBlock: blockIndex
		.optional()
		.describe('Last block to delete (default fromBlock).'),
};
const DocumentsDeleteBlocksInputSchema = onDocument({
	...deleteBlocksShape,
	eTag,
});
const DocumentsDeleteBlocksResponseSchema = EditResultSchema.extend({
	deleted: z.number(),
});

// ── tables ──────────────────────────────────────────────────────────────────

const tableShape = {
	table: blockIndex.describe(
		"The table's block index, from reading the document.",
	),
};

const updateCellShape = {
	...tableShape,
	row: blockIndex,
	column: blockIndex,
	text: z
		.string()
		.describe("The cell's new text. \\n starts a new paragraph in the cell."),
};
const TablesUpdateCellInputSchema = onDocument({
	...updateCellShape,
	eTag,
});

const addRowsShape = {
	...tableShape,
	rows: z
		.array(z.array(z.string()))
		.min(1)
		.describe('Cell text for each new row.'),
	afterRow: blockIndex
		.optional()
		.describe(
			'Add below this row (default: after the last). New rows copy its formatting.',
		),
};
const TablesAddRowsInputSchema = onDocument({
	...addRowsShape,
	eTag,
});
const TablesAddRowsResponseSchema = EditResultSchema.extend({
	added: z.number(),
});

const deleteRowsShape = {
	...tableShape,
	fromRow: blockIndex,
	toRow: blockIndex
		.optional()
		.describe('Last row to delete (default fromRow).'),
};
const TablesDeleteRowsInputSchema = onDocument({
	...deleteRowsShape,
	eTag,
});
const TablesDeleteRowsResponseSchema = EditResultSchema.extend({
	deleted: z.number(),
});

// ── comments ────────────────────────────────────────────────────────────────

const CommentsListInputSchema = onDocument({});
const CommentsListResponseSchema = z.object({
	document: DocumentRefSchema,
	comments: z.array(CommentSchema),
});

const addCommentShape = {
	block: blockIndex.describe(
		'The paragraph to comment on: its block index, from reading the document.',
	),
	comment: z.string().min(1),
	anchorText: z
		.string()
		.min(1)
		.optional()
		.describe(
			'Attach the comment to this text in the paragraph instead of the whole paragraph.',
		),
};
const CommentsAddInputSchema = onDocument({
	...addCommentShape,
	author: z
		.string()
		.min(1)
		.optional()
		.describe(
			"Name shown on the comment (default: the signed-in user's name).",
		),
	eTag,
});
const CommentsAddResponseSchema = EditResultSchema.extend({
	commentId: z.string(),
});

// ── files ───────────────────────────────────────────────────────────────────

const FileSchema = FileInputSchema.describe(
	'The .docx file: a fileId, or a link to it. Up to 10 MB.',
);

const FilesReadInputSchema = z.strictObject({ file: FileSchema, ...readShape });
const FilesReadResponseSchema = z.object({
	filename: z.string(),
	totalBlocks: z.number(),
	blocks: z
		.array(BlockSchema)
		.describe(
			'Paragraphs and tables in reading order. files.edit addresses them by index.',
		),
	nextBlock: z
		.number()
		.optional()
		.describe('Where the next page starts, when there is more.'),
	comments: z.array(CommentSchema),
	placeholders: z
		.array(z.string())
		.describe('{{placeholder}} names found, for a fillTemplate edit.'),
});

const newFilename = z
	.string()
	.min(1)
	.max(200)
	.optional()
	.describe('Name of the new file. ".docx" is added when missing.');

const FilesCreateInputSchema = z.strictObject({
	markdown: z
		.string()
		.max(1_000_000)
		.describe(
			'The content as Markdown: # headings, paragraphs, **bold**, *italic*, `code`, [links](https://...), - and 1. lists (nested too), tables, > quotes and code blocks.',
		),
	title: z
		.string()
		.optional()
		.describe('The document title in its properties.'),
	filename: newFilename,
});
const FilesCreateResponseSchema = z.object({ file: FileOutputSchema });

const FileEditSchema = z
	.discriminatedUnion('action', [
		z.strictObject({ action: z.literal('replaceText'), ...replaceTextShape }),
		z.strictObject({ action: z.literal('fillTemplate'), ...fillTemplateShape }),
		z.strictObject({
			action: z.literal('insertContent'),
			...insertContentShape,
		}),
		z.strictObject({
			action: z.literal('updateParagraph'),
			...updateParagraphShape,
		}),
		z.strictObject({ action: z.literal('deleteBlocks'), ...deleteBlocksShape }),
		z.strictObject({ action: z.literal('updateCell'), ...updateCellShape }),
		z.strictObject({ action: z.literal('addRows'), ...addRowsShape }),
		z.strictObject({ action: z.literal('deleteRows'), ...deleteRowsShape }),
		z.strictObject({
			action: z.literal('addComment'),
			...addCommentShape,
			author: z
				.string()
				.min(1)
				.optional()
				.describe('Name shown on the comment (default: Corsair).'),
		}),
	])
	.superRefine(needsBlock);

const FilesEditInputSchema = z.strictObject({
	file: FileSchema,
	edits: z
		.array(FileEditSchema)
		.min(1)
		.max(200)
		.describe(
			'The edits, applied in order, all or none. Block and table numbers are the ones files.read gave for this file, even after an edit in the list adds or deletes blocks. Row numbers inside a table do move when an earlier edit adds or deletes rows.',
		),
	filename: newFilename,
});
const FileEditResultSchema = z.object({
	action: z.string(),
	changed: z.boolean(),
	replaced: z.number().optional(),
	filled: z
		.record(z.string(), z.number())
		.optional()
		.describe('How many times each placeholder was filled.'),
	notFound: z
		.array(z.string())
		.optional()
		.describe('Values given whose placeholder is not in the document.'),
	inserted: z.number().optional(),
	deleted: z.number().optional(),
	added: z.number().optional(),
	commentId: z.string().optional(),
});
const FilesEditResponseSchema = z.object({
	file: FileOutputSchema.describe(
		'The edited document as a new file. The one you gave is not changed.',
	),
	changed: z.boolean().describe('False when no edit found anything to change.'),
	results: z.array(FileEditResultSchema).describe('One per edit, in order.'),
	unfilled: z.array(z.string()).describe('Placeholders still in the document.'),
});

// ── Maps ────────────────────────────────────────────────────────────────────

export type DocumentsListInput = z.infer<typeof DocumentsListInputSchema>;
export type DocumentsListResponse = z.infer<typeof DocumentsListResponseSchema>;
export type DocumentsReadInput = z.infer<typeof DocumentsReadInputSchema>;
export type DocumentsReadResponse = z.infer<typeof DocumentsReadResponseSchema>;
export type DocumentsCreateInput = z.infer<typeof DocumentsCreateInputSchema>;
export type DocumentsUploadInput = z.infer<typeof DocumentsUploadInputSchema>;
export type DocumentsDownloadInput = z.infer<
	typeof DocumentsDownloadInputSchema
>;
export type DocumentsExportPdfInput = z.infer<
	typeof DocumentsExportPdfInputSchema
>;
export type FileResponse = z.infer<typeof FileResponseSchema>;
export type DocumentsReplaceTextInput = z.infer<
	typeof DocumentsReplaceTextInputSchema
>;
export type DocumentsReplaceTextResponse = z.infer<
	typeof DocumentsReplaceTextResponseSchema
>;
export type DocumentsFillTemplateInput = z.infer<
	typeof DocumentsFillTemplateInputSchema
>;
export type DocumentsFillTemplateResponse = z.infer<
	typeof DocumentsFillTemplateResponseSchema
>;
export type DocumentsInsertContentInput = z.infer<
	typeof DocumentsInsertContentInputSchema
>;
export type DocumentsInsertContentResponse = z.infer<
	typeof DocumentsInsertContentResponseSchema
>;
export type DocumentsUpdateParagraphInput = z.infer<
	typeof DocumentsUpdateParagraphInputSchema
>;
export type DocumentsDeleteBlocksInput = z.infer<
	typeof DocumentsDeleteBlocksInputSchema
>;
export type DocumentsDeleteBlocksResponse = z.infer<
	typeof DocumentsDeleteBlocksResponseSchema
>;
export type EditResult = z.infer<typeof EditResultSchema>;
export type TablesUpdateCellInput = z.infer<typeof TablesUpdateCellInputSchema>;
export type TablesAddRowsInput = z.infer<typeof TablesAddRowsInputSchema>;
export type TablesAddRowsResponse = z.infer<typeof TablesAddRowsResponseSchema>;
export type TablesDeleteRowsInput = z.infer<typeof TablesDeleteRowsInputSchema>;
export type TablesDeleteRowsResponse = z.infer<
	typeof TablesDeleteRowsResponseSchema
>;
export type CommentsListInput = z.infer<typeof CommentsListInputSchema>;
export type CommentsListResponse = z.infer<typeof CommentsListResponseSchema>;
export type CommentsAddInput = z.infer<typeof CommentsAddInputSchema>;
export type CommentsAddResponse = z.infer<typeof CommentsAddResponseSchema>;

export type FilesReadInput = z.infer<typeof FilesReadInputSchema>;
export type FilesReadResponse = z.infer<typeof FilesReadResponseSchema>;
export type FilesCreateInput = z.infer<typeof FilesCreateInputSchema>;
export type FilesCreateResponse = z.infer<typeof FilesCreateResponseSchema>;
export type FileEdit = z.infer<typeof FileEditSchema>;
export type FileEditResult = z.infer<typeof FileEditResultSchema>;
export type FilesEditInput = z.infer<typeof FilesEditInputSchema>;
export type FilesEditResponse = z.infer<typeof FilesEditResponseSchema>;

export type WordEndpointInputs = {
	documentsList: DocumentsListInput;
	documentsRead: DocumentsReadInput;
	documentsCreate: DocumentsCreateInput;
	documentsUpload: DocumentsUploadInput;
	documentsDownload: DocumentsDownloadInput;
	documentsExportPdf: DocumentsExportPdfInput;
	documentsReplaceText: DocumentsReplaceTextInput;
	documentsFillTemplate: DocumentsFillTemplateInput;
	documentsInsertContent: DocumentsInsertContentInput;
	documentsUpdateParagraph: DocumentsUpdateParagraphInput;
	documentsDeleteBlocks: DocumentsDeleteBlocksInput;
	tablesUpdateCell: TablesUpdateCellInput;
	tablesAddRows: TablesAddRowsInput;
	tablesDeleteRows: TablesDeleteRowsInput;
	commentsList: CommentsListInput;
	commentsAdd: CommentsAddInput;
	filesRead: FilesReadInput;
	filesCreate: FilesCreateInput;
	filesEdit: FilesEditInput;
};

export type WordEndpointOutputs = {
	documentsList: DocumentsListResponse;
	documentsRead: DocumentsReadResponse;
	documentsCreate: DocumentRef;
	documentsUpload: DocumentRef;
	documentsDownload: FileResponse;
	documentsExportPdf: FileResponse;
	documentsReplaceText: DocumentsReplaceTextResponse;
	documentsFillTemplate: DocumentsFillTemplateResponse;
	documentsInsertContent: DocumentsInsertContentResponse;
	documentsUpdateParagraph: EditResult;
	documentsDeleteBlocks: DocumentsDeleteBlocksResponse;
	tablesUpdateCell: EditResult;
	tablesAddRows: TablesAddRowsResponse;
	tablesDeleteRows: TablesDeleteRowsResponse;
	commentsList: CommentsListResponse;
	commentsAdd: CommentsAddResponse;
	filesRead: FilesReadResponse;
	filesCreate: FilesCreateResponse;
	filesEdit: FilesEditResponse;
};

export const WordEndpointInputSchemas = {
	documentsList: DocumentsListInputSchema,
	documentsRead: DocumentsReadInputSchema,
	documentsCreate: DocumentsCreateInputSchema,
	documentsUpload: DocumentsUploadInputSchema,
	documentsDownload: DocumentsDownloadInputSchema,
	documentsExportPdf: DocumentsExportPdfInputSchema,
	documentsReplaceText: DocumentsReplaceTextInputSchema,
	documentsFillTemplate: DocumentsFillTemplateInputSchema,
	documentsInsertContent: DocumentsInsertContentInputSchema,
	documentsUpdateParagraph: DocumentsUpdateParagraphInputSchema,
	documentsDeleteBlocks: DocumentsDeleteBlocksInputSchema,
	tablesUpdateCell: TablesUpdateCellInputSchema,
	tablesAddRows: TablesAddRowsInputSchema,
	tablesDeleteRows: TablesDeleteRowsInputSchema,
	commentsList: CommentsListInputSchema,
	commentsAdd: CommentsAddInputSchema,
	filesRead: FilesReadInputSchema,
	filesCreate: FilesCreateInputSchema,
	filesEdit: FilesEditInputSchema,
} as const;

export const WordEndpointOutputSchemas = {
	documentsList: DocumentsListResponseSchema,
	documentsRead: DocumentsReadResponseSchema,
	documentsCreate: DocumentRefSchema,
	documentsUpload: DocumentRefSchema,
	documentsDownload: FileResponseSchema,
	documentsExportPdf: FileResponseSchema,
	documentsReplaceText: DocumentsReplaceTextResponseSchema,
	documentsFillTemplate: DocumentsFillTemplateResponseSchema,
	documentsInsertContent: DocumentsInsertContentResponseSchema,
	documentsUpdateParagraph: EditResultSchema,
	documentsDeleteBlocks: DocumentsDeleteBlocksResponseSchema,
	tablesUpdateCell: EditResultSchema,
	tablesAddRows: TablesAddRowsResponseSchema,
	tablesDeleteRows: TablesDeleteRowsResponseSchema,
	commentsList: CommentsListResponseSchema,
	commentsAdd: CommentsAddResponseSchema,
	filesRead: FilesReadResponseSchema,
	filesCreate: FilesCreateResponseSchema,
	filesEdit: FilesEditResponseSchema,
} as const;
