import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// ── Which presentation ──────────────────────────────────────────────────────

const targetShape = {
	itemId: z
		.string()
		.min(1)
		.optional()
		.describe(
			"The presentation's drive item id, as presentations.list or presentations.create return it.",
		),
	path: z
		.string()
		.min(1)
		.optional()
		.describe('Path from the root of the drive, e.g. "Decks/Q3 review.pptx".'),
	url: z
		.string()
		.url()
		.optional()
		.describe(
			"A OneDrive link to the presentation: a sharing link, or the address of the deck open in the browser. The plugin reaches the signed-in user's own files.",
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
			message: 'Name the presentation with exactly one of itemId, path or url.',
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
		"The eTag from your last read. The edit is refused if the presentation changed since, so it never overwrites someone else's work.",
	);

function onPresentation<T extends z.ZodRawShape>(extra: T) {
	// Strict: a misspelt field is refused by name, not left out of what is done.
	return z.strictObject({ ...targetShape, ...extra }).superRefine(oneTarget);
}

/** An edit of one presentation, with the version it is meant for. */
function editOf<T extends z.ZodRawShape>(extra: T) {
	return onPresentation({ ...extra, eTag });
}

const conflictBehavior = z
	.enum(['fail', 'rename', 'replace'])
	.optional()
	.describe(
		'When a file with that name exists: fail (default), rename the new one, or replace the old one (OneDrive keeps its earlier versions).',
	);

// ── Pieces of a deck ────────────────────────────────────────────────────────

const slideNumber = z
	.number()
	.int()
	.min(1)
	.describe('Slide number as PowerPoint shows it: the first slide is 1.');
const afterSlide = z
	.number()
	.int()
	.min(0)
	.optional()
	.describe(
		'Put it after this slide number; 0 puts it first (default: at the end).',
	);
const shapeId = z
	.number()
	.int()
	.nonnegative()
	.describe("The shape's id on its slide, from reading the presentation.");
const rowIndex = z.number().int().nonnegative();
const inches = z.number().min(-100).max(100);
const size = z.number().positive().max(100);
const hexColor = z
	.string()
	.regex(
		/^#?[0-9a-fA-F]{6}$/,
		'Give the colour as six hex digits, e.g. 2F5DA8.',
	)
	.transform((v) => v.replace('#', ''));
const altText = z
	.string()
	.max(2000)
	.describe('What the picture shows, for people who cannot see it.');
const IMAGE_HELP =
	'The picture: a fileId, or a link to it. PNG, JPEG or GIF, up to 10 MB.';

const BoxSchema = z
	.object({
		x: z.number(),
		y: z.number(),
		width: z.number(),
		height: z.number(),
	})
	.describe('Place and size in inches, from the top left of the slide.');

/** Most characters of Markdown in one text: far more than a slide can show. */
const MAX_TEXT = 10_000;

const cells = z
	.array(z.array(z.string().max(5000)).max(75))
	.min(1)
	.max(75);

const slideContentShape = {
	layout: z
		.string()
		.min(1)
		.optional()
		.describe(
			'Name of the slide layout to use, from the layouts in a read. Left out, the layout that suits the content is picked.',
		),
	title: z.string().max(1000).optional(),
	subtitle: z
		.string()
		.max(2000)
		.optional()
		.describe(
			'For an opening slide: the line under the title. On a slide with other content it becomes the first line of its text, unless you name a layout that has a place for a subtitle.',
		),
	body: z
		.string()
		.max(MAX_TEXT)
		.optional()
		.describe(
			'The main text as Markdown: - bullets and 1. numbers (nested too), **bold**, *italic*, [links](https://...), ## for a bold line. Each line is a paragraph. It may hold one table.',
		),
	rightBody: z
		.string()
		.max(MAX_TEXT)
		.optional()
		.describe(
			'A second column of Markdown text, on the right. Not with a table or an image, which need that space.',
		),
	table: cells
		.optional()
		.describe(
			'A table, row by row, under the body text if there is any. The first row is its header. Up to 75 rows and columns; about 12 rows read well. Not with an image.',
		),
	image: z
		.strictObject({
			file: FileInputSchema.describe(IMAGE_HELP),
			altText: altText.optional(),
		})
		.optional()
		.describe(
			'A picture. It fills the space under the title, or the right half when there is body text. Not with a table or rightBody.',
		),
	notes: z.string().max(50_000).optional().describe('Speaker notes.'),
};
const SlideContentSchema = z.strictObject(slideContentShape);

const deckShape = {
	slides: z
		.array(SlideContentSchema)
		.max(200)
		.describe(
			'The slides in order. A first slide with only a title, or a slide with only a title and a subtitle, becomes an opening slide.',
		),
	title: z
		.string()
		.max(1000)
		.optional()
		.describe("The presentation's title in its properties."),
	style: z
		.strictObject({
			accent: hexColor
				.optional()
				.describe('Main colour as hex, e.g. a brand colour.'),
			font: z.string().min(1).max(100).optional().describe('Default Calibri.'),
			dark: z.boolean().optional().describe('Light text on dark slides.'),
		})
		.optional()
		.describe('How the deck looks (default: a plain light design, 16:9).'),
};

// ── Outputs ─────────────────────────────────────────────────────────────────

export const PresentationRefSchema = z.object({
	id: z.string(),
	driveId: z.string().optional(),
	name: z.string(),
	webUrl: z.string().optional(),
	eTag: z
		.string()
		.optional()
		.describe(
			'Pass it to an edit to make sure nobody changed the presentation in between.',
		),
	size: z.number().optional(),
	lastModifiedDateTime: z.string().optional(),
	lastModifiedBy: z.string().optional(),
});
export type PresentationRef = z.infer<typeof PresentationRefSchema>;

const ShapeSchema = z.object({
	id: z.number().describe('Edits name the shape by this, with its slide.'),
	name: z.string(),
	type: z
		.enum([
			'title',
			'subtitle',
			'body',
			'text',
			'shape',
			'image',
			'table',
			'chart',
			'diagram',
			'media',
			'group',
			'line',
			'other',
		])
		.describe(
			'text is a text box, shape a drawn shape with no text, diagram a SmartArt graphic.',
		),
	paragraphs: z
		.array(
			z.object({
				text: z.string(),
				level: z.number().optional().describe('Indent level, when indented.'),
			}),
		)
		.optional(),
	rows: z
		.array(z.array(z.string()))
		.optional()
		.describe("A table's cell text, row by row."),
	chart: z
		.object({
			types: z.array(z.string()),
			title: z.string().optional(),
			categories: z.array(z.string()),
			series: z.array(
				z.object({
					name: z.string(),
					x: z
						.array(z.number().nullable())
						.optional()
						.describe('For scatter and bubble charts.'),
					values: z.array(z.number().nullable()),
				}),
			),
			truncated: z.boolean().optional(),
		})
		.optional()
		.describe("A chart's numbers."),
	altText: z.string().optional(),
	box: BoxSchema.optional(),
	group: z.number().optional().describe('The group shape it is in.'),
});

const SlideSchema = z.object({
	slide: z.number().describe('Slide number, the first is 1.'),
	layout: z.string(),
	title: z.string().optional(),
	hidden: z.boolean().optional(),
	shapes: z.array(ShapeSchema).describe('Back to front.'),
	notes: z.string().optional().describe('Speaker notes.'),
	comments: z.number().optional().describe('How many comments it has.'),
});

const readShape = {
	fromSlide: slideNumber
		.optional()
		.describe('First slide to return (default 1).'),
	maxSlides: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'Most slides to return (default 40). A long deck comes in pages: pass nextSlide as fromSlide.',
		),
};
const deckOutput = {
	totalSlides: z.number(),
	size: z
		.object({ width: z.number(), height: z.number() })
		.describe('Slide size in inches.'),
	layouts: z.array(z.string()).describe('Layout names, for adding a slide.'),
	slides: z.array(SlideSchema),
	nextSlide: z
		.number()
		.optional()
		.describe('Where the next page starts, when there is more.'),
	placeholders: z
		.array(z.string())
		.describe('{{placeholder}} names found, for filling a template.'),
};

const CommentSchema = z.object({
	id: z.string(),
	slide: z.number(),
	author: z.string(),
	date: z.string().optional(),
	text: z.string(),
	parentId: z.string().optional().describe('The comment this one replies to.'),
	resolved: z.boolean().optional(),
});

const crowdedSlides = z
	.array(z.number())
	.optional()
	.describe(
		'Slides whose text or table is too long even at the smallest size. Shorten it or split the slide.',
	);

const editOutput = {
	changed: z.boolean().describe('False when it found nothing to change.'),
	replaced: z.number().optional(),
	filled: z
		.record(z.string(), z.number())
		.optional()
		.describe('How many times each placeholder was filled.'),
	notFound: z
		.array(z.string())
		.optional()
		.describe('Values given whose placeholder is not in the presentation.'),
	slide: z
		.number()
		.optional()
		.describe(
			'The number of the slide this added or changed, after all edits.',
		),
	shape: z.number().optional().describe('The id of the shape this added.'),
	added: z.number().optional(),
	deleted: z.number().optional(),
	commentId: z.string().optional(),
	crowded: z
		.boolean()
		.optional()
		.describe(
			'True when the text or table this edit wrote is too long for its place even at the smallest size. Shorten it or split it. Not measured for replaceText and fillTemplate.',
		),
};
const EditResultSchema = z.object({ action: z.string(), ...editOutput });
export type EditResult = z.infer<typeof EditResultSchema>;

const PresentationEditedSchema = z.object({
	presentation: PresentationRefSchema.describe(
		'The presentation after the edit, with its new eTag.',
	),
	...editOutput,
});

// ── Edits ───────────────────────────────────────────────────────────────────
// Each edit is an operation of its own on a presentation in OneDrive, and an
// action in presentations.edit and files.edit.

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
	slides: z
		.array(slideNumber)
		.min(1)
		.optional()
		.describe(
			'Only on these slides (default: all, and fixed text such as a footer in the layouts).',
		),
	notes: z
		.boolean()
		.optional()
		.describe('Also replace in speaker notes (default true).'),
};
const fillTemplateShape = {
	values: z
		.record(z.string(), z.string().max(100_000))
		.describe(
			'Placeholder name to text: { "name": "Ana" } fills {{name}} everywhere, speaker notes and layouts included.',
		),
};
const addSlideShape = { ...slideContentShape, after: afterSlide };
const duplicateSlideShape = {
	slide: slideNumber,
	after: afterSlide.describe(
		'Put the copy after this slide number (default: after the original).',
	),
};
const moveSlideShape = {
	slide: slideNumber,
	after: z
		.number()
		.int()
		.min(0)
		.describe('Move it after this slide number; 0 moves it first.'),
};
const deleteSlideShape = { slide: slideNumber };
const setNotesShape = {
	slide: slideNumber,
	notes: z
		.string()
		.max(50_000)
		.describe('The new speaker notes as plain text. Empty text clears them.'),
};
const setTextShape = {
	slide: slideNumber,
	shape: shapeId,
	text: z
		.string()
		.max(MAX_TEXT)
		.describe(
			'The new text as Markdown, in place of all the old. Each line is a paragraph. It keeps the look of the old text.',
		),
};
const addTextShape = {
	slide: slideNumber,
	text: z.string().min(1).max(MAX_TEXT).describe('The text as Markdown.'),
	x: inches.describe('Left edge, in inches from the left of the slide.'),
	y: inches.describe('Top edge, in inches from the top of the slide.'),
	width: size.describe('In inches.'),
	height: size.optional().describe('In inches (default: as tall as the text).'),
	fontSize: z
		.number()
		.min(1)
		.max(400)
		.optional()
		.describe('In points (default 18).'),
	color: hexColor.optional().describe('Text colour as hex.'),
	align: z.enum(['left', 'center', 'right']).optional(),
};
const addImageShape = {
	slide: slideNumber,
	file: FileInputSchema.describe(IMAGE_HELP),
	altText: altText.optional(),
	x: inches.optional().describe('Left edge in inches (default: centred).'),
	y: inches.optional().describe('Top edge in inches (default: centred).'),
	width: size
		.optional()
		.describe(
			'In inches. With width or height alone the other follows; with both, the picture fits inside them. It is never stretched.',
		),
	height: size.optional().describe('In inches.'),
};
const updateShapeShape = {
	slide: slideNumber,
	shape: shapeId,
	x: inches.optional().describe('New left edge in inches.'),
	y: inches.optional().describe('New top edge in inches.'),
	width: size.optional().describe('New width in inches.'),
	height: size.optional().describe('New height in inches.'),
	altText: altText.optional(),
};
const deleteShapeShape = { slide: slideNumber, shape: shapeId };
const addTableShape = {
	slide: slideNumber,
	rows: cells.describe('Cell text, row by row. The first row is the header.'),
	x: inches.optional().describe('Left edge in inches (default 0.75).'),
	y: inches.optional().describe('Top edge in inches (default 1.75).'),
	width: size
		.optional()
		.describe('In inches (default: to the same margin on the right).'),
};
const tableShape = {
	slide: slideNumber,
	table: shapeId.describe("The table's shape id on its slide."),
};
const updateCellShape = {
	...tableShape,
	row: rowIndex.describe('0 is the first row, usually the header.'),
	column: rowIndex.describe('0 is the first column.'),
	text: z
		.string()
		.max(5000)
		.describe("The cell's new text. \\n starts a new line."),
};
const addRowsShape = {
	...tableShape,
	rows: cells.describe('Cell text for each new row.'),
	afterRow: rowIndex
		.optional()
		.describe(
			'Add below this row, 0 being the first (default: after the last). New rows copy its look.',
		),
};
const deleteRowsShape = {
	...tableShape,
	fromRow: rowIndex.describe('First row to delete, 0 being the first.'),
	toRow: rowIndex.optional().describe('Last row to delete (default fromRow).'),
};
const addCommentShape = {
	slide: slideNumber,
	comment: z.string().min(1).max(20_000),
	author: z.string().min(1).max(200).optional(),
};

const EditSchema = z.discriminatedUnion('action', [
	z.strictObject({ action: z.literal('replaceText'), ...replaceTextShape }),
	z.strictObject({ action: z.literal('fillTemplate'), ...fillTemplateShape }),
	z.strictObject({ action: z.literal('addSlide'), ...addSlideShape }),
	z.strictObject({
		action: z.literal('duplicateSlide'),
		...duplicateSlideShape,
	}),
	z.strictObject({ action: z.literal('moveSlide'), ...moveSlideShape }),
	z.strictObject({ action: z.literal('deleteSlide'), ...deleteSlideShape }),
	z.strictObject({ action: z.literal('setNotes'), ...setNotesShape }),
	z.strictObject({ action: z.literal('setText'), ...setTextShape }),
	z.strictObject({ action: z.literal('addText'), ...addTextShape }),
	z.strictObject({ action: z.literal('addImage'), ...addImageShape }),
	z.strictObject({ action: z.literal('updateShape'), ...updateShapeShape }),
	z.strictObject({ action: z.literal('deleteShape'), ...deleteShapeShape }),
	z.strictObject({ action: z.literal('addTable'), ...addTableShape }),
	z.strictObject({ action: z.literal('updateCell'), ...updateCellShape }),
	z.strictObject({ action: z.literal('addRows'), ...addRowsShape }),
	z.strictObject({ action: z.literal('deleteRows'), ...deleteRowsShape }),
	z.strictObject({ action: z.literal('addComment'), ...addCommentShape }),
]);
export type Edit = z.infer<typeof EditSchema>;

const edits = z
	.array(EditSchema)
	.min(1)
	.max(200)
	.describe(
		'The edits, applied in order, all or none. Slide numbers are the ones a read gave, even after an edit in the list adds, moves or deletes slides. A slide the list itself adds has no number yet, so give its text, table and picture in addSlide.',
	);

// ── presentations ───────────────────────────────────────────────────────────

const PresentationsListInputSchema = z.strictObject({
	query: z
		.string()
		.min(1)
		.optional()
		.describe(
			'Words in the name or text of the presentations, through OneDrive search. Search covers the files OneDrive has indexed, so a new file can take a while to appear; list its folder to see it at once.',
		),
	folder: z
		.string()
		.optional()
		.describe(
			'Without query: the folder to list, from the root of the drive, e.g. "Decks/2026" (default: the root). Its subfolders come back too.',
		),
	driveId: targetShape.driveId,
	top: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Most items to look at in one page (default 25). Only .pptx files and folders are returned.',
		),
	cursor: z.string().optional().describe('nextCursor from the previous page.'),
});
const PresentationsListResponseSchema = z.object({
	presentations: z.array(PresentationRefSchema),
	folders: z
		.array(z.object({ name: z.string(), path: z.string() }))
		.optional()
		.describe(
			'Subfolders of the folder listed: pass a path as folder to look inside.',
		),
	nextCursor: z.string().optional(),
});

const PresentationsReadInputSchema = onPresentation(readShape);
const PresentationsReadResponseSchema = z.object({
	presentation: PresentationRefSchema,
	...deckOutput,
});

const newPath = z
	.string()
	.min(1)
	.describe(
		'Where to save it, from the root of the drive, e.g. "Decks/Q3 review.pptx". ".pptx" is added when missing.',
	);
const PresentationsCreateInputSchema = z.strictObject({
	path: newPath,
	...deckShape,
	driveId: targetShape.driveId,
	conflictBehavior,
});
const PresentationsCreateResponseSchema = PresentationRefSchema.extend({
	crowdedSlides,
});

const PresentationsUploadInputSchema = z.strictObject({
	file: FileInputSchema.describe('The .pptx file: a fileId or a link.'),
	path: newPath,
	driveId: targetShape.driveId,
	conflictBehavior,
});

const PresentationsDownloadInputSchema = onPresentation({});
const PresentationsExportPdfInputSchema = onPresentation({});
const FileResponseSchema = z.object({
	presentation: PresentationRefSchema,
	file: FileOutputSchema,
});

const PresentationsEditInputSchema = editOf({ edits });
const PresentationsEditResponseSchema = z.object({
	presentation: PresentationRefSchema.describe(
		'The presentation after the edits, with its new eTag.',
	),
	changed: z
		.boolean()
		.describe(
			'False when no edit found anything to change, so it was not saved.',
		),
	results: z.array(EditResultSchema).describe('One per edit, in order.'),
});

const PresentationsFillTemplateInputSchema = editOf({
	...fillTemplateShape,
	saveAs: z
		.strictObject({
			path: z
				.string()
				.min(1)
				.describe('Path of the new presentation, e.g. "Pitches/Acme.pptx".'),
			conflictBehavior,
		})
		.optional()
		.describe(
			'Save the filled copy as a new presentation and leave the template as it is. Without it, the presentation itself is filled.',
		),
});
const PresentationsFillTemplateResponseSchema = PresentationEditedSchema.extend(
	{
		unfilled: z
			.array(z.string())
			.describe('Placeholders still in the presentation.'),
	},
);

// ── comments ────────────────────────────────────────────────────────────────

const CommentsListInputSchema = onPresentation({});
const CommentsListResponseSchema = z.object({
	presentation: PresentationRefSchema,
	comments: z.array(CommentSchema),
});

// ── files ───────────────────────────────────────────────────────────────────

const FileSchema = FileInputSchema.describe(
	'The .pptx file: a fileId, or a link to it. Up to 25 MB.',
);
const newFilename = z
	.string()
	.min(1)
	.max(200)
	.optional()
	.describe('Name of the new file. ".pptx" is added when missing.');

const FilesReadInputSchema = z.strictObject({ file: FileSchema, ...readShape });
const FilesReadResponseSchema = z.object({
	filename: z.string(),
	...deckOutput,
	comments: z
		.array(CommentSchema)
		.describe('The comments on the slides returned.'),
});
const FilesCreateInputSchema = z.strictObject({
	...deckShape,
	filename: newFilename,
});
const FilesCreateResponseSchema = z.object({
	file: FileOutputSchema,
	crowdedSlides,
});
const FilesEditInputSchema = z.strictObject({
	file: FileSchema,
	edits,
	filename: newFilename,
});
const FilesEditResponseSchema = z.object({
	file: FileOutputSchema.describe(
		'The edited presentation as a new file. The one you gave is not changed.',
	),
	changed: z.boolean().describe('False when no edit found anything to change.'),
	results: z.array(EditResultSchema).describe('One per edit, in order.'),
	unfilled: z
		.array(z.string())
		.describe('Placeholders still in the presentation.'),
});

// ── Maps ────────────────────────────────────────────────────────────────────

export const PowerPointEndpointInputSchemas = {
	presentationsList: PresentationsListInputSchema,
	presentationsRead: PresentationsReadInputSchema,
	presentationsCreate: PresentationsCreateInputSchema,
	presentationsUpload: PresentationsUploadInputSchema,
	presentationsDownload: PresentationsDownloadInputSchema,
	presentationsExportPdf: PresentationsExportPdfInputSchema,
	presentationsEdit: PresentationsEditInputSchema,
	presentationsReplaceText: editOf(replaceTextShape),
	presentationsFillTemplate: PresentationsFillTemplateInputSchema,
	slidesAdd: editOf(addSlideShape),
	slidesDuplicate: editOf(duplicateSlideShape),
	slidesMove: editOf(moveSlideShape),
	slidesDelete: editOf(deleteSlideShape),
	slidesSetNotes: editOf(setNotesShape),
	shapesSetText: editOf(setTextShape),
	shapesAddText: editOf(addTextShape),
	shapesAddImage: editOf(addImageShape),
	shapesUpdate: editOf(updateShapeShape),
	shapesDelete: editOf(deleteShapeShape),
	tablesAdd: editOf(addTableShape),
	tablesUpdateCell: editOf(updateCellShape),
	tablesAddRows: editOf(addRowsShape),
	tablesDeleteRows: editOf(deleteRowsShape),
	commentsList: CommentsListInputSchema,
	commentsAdd: editOf(addCommentShape),
	filesRead: FilesReadInputSchema,
	filesCreate: FilesCreateInputSchema,
	filesEdit: FilesEditInputSchema,
} as const;

export const PowerPointEndpointOutputSchemas = {
	presentationsList: PresentationsListResponseSchema,
	presentationsRead: PresentationsReadResponseSchema,
	presentationsCreate: PresentationsCreateResponseSchema,
	presentationsUpload: PresentationRefSchema,
	presentationsDownload: FileResponseSchema,
	presentationsExportPdf: FileResponseSchema,
	presentationsEdit: PresentationsEditResponseSchema,
	presentationsReplaceText: PresentationEditedSchema,
	presentationsFillTemplate: PresentationsFillTemplateResponseSchema,
	slidesAdd: PresentationEditedSchema,
	slidesDuplicate: PresentationEditedSchema,
	slidesMove: PresentationEditedSchema,
	slidesDelete: PresentationEditedSchema,
	slidesSetNotes: PresentationEditedSchema,
	shapesSetText: PresentationEditedSchema,
	shapesAddText: PresentationEditedSchema,
	shapesAddImage: PresentationEditedSchema,
	shapesUpdate: PresentationEditedSchema,
	shapesDelete: PresentationEditedSchema,
	tablesAdd: PresentationEditedSchema,
	tablesUpdateCell: PresentationEditedSchema,
	tablesAddRows: PresentationEditedSchema,
	tablesDeleteRows: PresentationEditedSchema,
	commentsList: CommentsListResponseSchema,
	commentsAdd: PresentationEditedSchema,
	filesRead: FilesReadResponseSchema,
	filesCreate: FilesCreateResponseSchema,
	filesEdit: FilesEditResponseSchema,
} as const;

/** What callers pass: colours before they are normalised. */
export type PowerPointEndpointInputs = {
	[K in keyof typeof PowerPointEndpointInputSchemas]: z.input<
		(typeof PowerPointEndpointInputSchemas)[K]
	>;
};
export type PowerPointEndpointOutputs = {
	[K in keyof typeof PowerPointEndpointOutputSchemas]: z.infer<
		(typeof PowerPointEndpointOutputSchemas)[K]
	>;
};
export type SlideInput = z.infer<typeof SlideContentSchema>;
export type DeckInput = Pick<
	z.infer<typeof FilesCreateInputSchema>,
	'slides' | 'title' | 'style'
>;
