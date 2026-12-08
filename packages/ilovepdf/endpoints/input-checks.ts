/**
 * Checks the input schema can't express: which `tasks.process` fields go with
 * which tool, and the one upload source `files.upload` takes.
 */

/**
 * The fields each tasks.process tool takes beyond the shared ones, and those it
 * requires. iLovePDF's process body has one member per tool (`oneOf` on
 * `tool`, https://www.iloveapi.com/openapi/iloveapi.json); the input schema
 * merges them into one object, so a field the chosen tool doesn't take is
 * refused here instead of being sent and ignored.
 */
export const ILOVEPDF_PROCESS_TOOLS: Readonly<
	Record<string, { fields: readonly string[]; required: readonly string[] }>
> = {
	blurfaceimage: { fields: ['face', 'level'], required: ['level'] },
	compress: { fields: ['compression_level'], required: [] },
	compressimage: {
		fields: ['compression_level'],
		required: ['compression_level'],
	},
	convertimage: {
		fields: ['convert_to', 'gif_loop', 'gif_time', 'high_res', 'to'],
		required: [],
	},
	cropimage: {
		fields: ['height', 'width', 'x', 'y'],
		required: ['height', 'width', 'x', 'y'],
	},
	editpdf: { fields: ['elements'], required: ['elements'] },
	extract: { fields: ['detailed'], required: [] },
	formsdetect: { fields: [], required: [] },
	htmlimage: {
		fields: [
			'block_ads',
			'delay',
			'page_margin',
			'page_orientation',
			'page_size',
			'remove_popups',
			'single_page',
			'to_format',
			'view_height',
			'view_width',
		],
		required: [],
	},
	htmlpdf: {
		fields: [
			'block_ads',
			'delay',
			'page_margin',
			'page_orientation',
			'page_size',
			'remove_popups',
			'single_page',
			'to_format',
			'view_height',
			'view_width',
		],
		required: [],
	},
	imagepdf: {
		fields: ['margin', 'merge_after', 'orientation', 'pagesize'],
		required: [],
	},
	merge: { fields: [], required: [] },
	officepdf: { fields: [], required: [] },
	organize: {
		fields: ['files_organize', 'options'],
		required: ['files_organize', 'options'],
	},
	pagenumber: {
		fields: [
			'elements',
			'facing_pages',
			'first_cover',
			'font_color',
			'font_family',
			'font_size',
			'font_style',
			'horizontal_position',
			'horizontal_position_adjustment',
			'mode',
			'pages',
			'starting_number',
			'text',
			'vertical_position',
			'vertical_position_adjustment',
		],
		required: [],
	},
	pdfa: { fields: ['allow_downgrade', 'conformance'], required: [] },
	pdfjpg: { fields: ['dpi', 'pdfjpg_mode'], required: [] },
	pdfmarkdown: { fields: [], required: [] },
	pdfocr: {
		fields: [
			'auto_rotate',
			'color',
			'deskew',
			'dewarp',
			'dpi',
			'ocr_languages',
			'ocr_mode',
			'textline_orientation',
		],
		required: [],
	},
	protect: {
		fields: [
			'allow_accessibility',
			'allow_annotate',
			'allow_assemble',
			'allow_copy',
			'allow_fill',
			'allow_modify',
			'allow_nothing',
			'allow_print',
			'owner_password',
			'password',
		],
		required: [],
	},
	removebackgroundimage: { fields: [], required: [] },
	repair: { fields: [], required: [] },
	repairimage: { fields: [], required: [] },
	resizeimage: {
		fields: [
			'maintain_ratio',
			'no_enlarge_if_smaller',
			'percentage',
			'pixels_height',
			'pixels_width',
			'resize_mode',
		],
		required: [],
	},
	rotate: { fields: [], required: [] },
	rotateimage: { fields: [], required: [] },
	split: {
		fields: [
			'allow_compress',
			'filesize',
			'fixed_range',
			'merge_after',
			'ranges',
			'remove_pages',
			'split_mode',
		],
		required: [],
	},
	splitsmart: { fields: ['prompt'], required: ['prompt'] },
	summarize: {
		fields: [
			'ai_tier',
			'language',
			'output_format',
			'summarize_length',
			'summarize_tone',
		],
		required: ['language'],
	},
	translate: {
		fields: ['ai_tier', 'language_input', 'language_output', 'translate_mode'],
		required: ['language_output'],
	},
	unlock: { fields: [], required: [] },
	upscaleimage: { fields: ['multiplier'], required: ['multiplier'] },
	validatepdfa: { fields: ['allow_downgrade', 'conformance'], required: [] },
	watermark: {
		fields: [
			'bold',
			'elements',
			'font_color',
			'font_family',
			'font_size',
			'font_style',
			'horizontal_position',
			'horizontal_position_adjustment',
			'image',
			'image_resize',
			'layer',
			'mode',
			'mosaic',
			'pages',
			'rotation',
			'text',
			'transparency',
			'vertical_position',
			'vertical_position_adjustment',
		],
		required: [],
	},
	watermarkimage: {
		fields: ['elements', 'extra_north', 'extra_south', 'mode'],
		required: ['elements'],
	},
};

/** Fields every tool takes (`ProcessBase`), plus the task's `server`. */
const SHARED_PROCESS_FIELDS: ReadonlySet<string> = new Set([
	'custom_int',
	'custom_string',
	'files',
	'ignore_errors',
	'ignore_password',
	'meta',
	'output_filename',
	'packaged_filename',
	'server',
	'task',
	'tool',
	'try_pdf_repair',
	'webhook',
]);

// `unknown` because the input fields were validated by the operation's schema.
function present(input: Record<string, unknown>, name: string): boolean {
	return input[name] !== undefined && input[name] !== null;
}

/** Refuses fields the chosen tool doesn't take, and asks for the ones it requires. */
// `unknown` because the input fields were validated by the operation's schema.
export function checkProcessInput(input: Record<string, unknown>): void {
	const tool = input.tool;
	if (typeof tool !== 'string') return;
	const spec = ILOVEPDF_PROCESS_TOOLS[tool];
	if (!spec) {
		throw new Error(
			`Invalid input for ilovepdf tasks.process: tool: ${tool} is not a process tool`,
		);
	}
	const takes = new Set(spec.fields);
	const extra = Object.keys(input).filter(
		(name) =>
			present(input, name) &&
			!SHARED_PROCESS_FIELDS.has(name) &&
			!takes.has(name),
	);
	if (extra.length > 0) {
		throw new Error(
			`Invalid input for ilovepdf tasks.process: ${tool} does not take ${extra.join(', ')}; ${
				spec.fields.length > 0
					? `its own fields are ${spec.fields.join(', ')}`
					: 'it has no fields of its own'
			}`,
		);
	}
	const missing = spec.required.filter((name) => !present(input, name));
	if (missing.length > 0) {
		throw new Error(
			`Invalid input for ilovepdf tasks.process: ${tool} needs ${missing.join(', ')}`,
		);
	}
}

/** files.upload takes the file's content (`file`) or a public URL (`cloud_file`): exactly one. */
// `unknown` because the input fields were validated by the operation's schema.
export function checkUploadInput(input: Record<string, unknown>): void {
	const sources = ['file', 'cloud_file'].filter((name) => present(input, name));
	if (sources.length !== 1) {
		throw new Error(
			'Invalid input for ilovepdf files.upload: send `file` (the content) or `cloud_file` (a public URL), exactly one',
		);
	}
}

/** The checks for the operation, after its schema has passed. */
// `unknown` because the input fields were validated by the operation's schema.
export function checkIlovepdfInput(
	id: string,
	input: Record<string, unknown>,
): void {
	if (id === 'tasks.process') checkProcessInput(input);
	if (id === 'files.upload') checkUploadInput(input);
}
