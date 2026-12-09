/**
 * Checks the input schema can't express: which `tasks.process` fields go with
 * which tool, and the one upload source `files.upload` takes.
 */

/** What one tasks.process tool takes and needs, from its member of the spec's `oneOf`. */
export type IlovepdfProcessTool = {
	/** Its own fields, beyond the shared ones. */
	fields: readonly string[];
	/** Fields it always needs. */
	required: readonly string[];
	/** Groups of which at least one field is needed (`protect`: a password or an owner password). */
	either?: readonly (readonly string[])[];
	/** Fields a mode needs ("Required if `split_mode` is `ranges`"). */
	modes?: readonly { mode: string; value: string; needs: readonly string[] }[];
	/** The mode a call without one gets. */
	modeDefaults?: Readonly<Record<string, string>>;
	/** Bounds of a numeric field tools share with different bounds (`dpi`). */
	ranges?: Readonly<Record<string, readonly [number | null, number | null]>>;
	/** Values of an enum field tools share with different values (`mode`). */
	values?: Readonly<Record<string, readonly string[]>>;
	/** Map fields that also come as a JSON string, which must decode to the same map of strings. */
	jsonMaps?: readonly string[];
	/** Fields every item of its `elements` needs. */
	elementFields?: readonly string[];
};

/**
 * The fields each tasks.process tool takes beyond the shared ones, and what it
 * needs. iLovePDF's process body has one member per tool (`oneOf` on `tool`,
 * https://www.iloveapi.com/openapi/iloveapi.json); the input schema merges
 * them into one object, so a field the chosen tool doesn't take is refused
 * here instead of being sent and ignored, and each tool's own rules (its
 * modes, its `dpi` bounds, its element fields) are checked here.
 */
export const ILOVEPDF_PROCESS_TOOLS: Readonly<
	Record<string, IlovepdfProcessTool>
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
	editpdf: {
		fields: ['elements'],
		required: ['elements'],
		elementFields: ['type', 'pages', 'zindex', 'dimensions', 'coordinates'],
	},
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
		values: { to_format: ['svg', 'jpg', 'pdf'] },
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
		values: { to_format: ['pdf', 'jpg', 'svg'] },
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
		jsonMaps: ['files_organize'],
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
		modes: [{ mode: 'mode', value: 'multi', needs: ['elements'] }],
		modeDefaults: { mode: 'text' },
		values: {
			mode: ['text', 'multi'],
			vertical_position: ['bottom', 'top', 'center'],
		},
	},
	pdfa: { fields: ['allow_downgrade', 'conformance'], required: [] },
	pdfjpg: {
		fields: ['dpi', 'pdfjpg_mode'],
		required: [],
		ranges: { dpi: [24, 500] },
	},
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
		ranges: { dpi: [72, 600] },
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
		either: [['password', 'owner_password']],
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
		modes: [
			{
				mode: 'resize_mode',
				value: 'pixels',
				needs: ['pixels_width', 'pixels_height'],
			},
			{ mode: 'resize_mode', value: 'percentage', needs: ['percentage'] },
		],
		modeDefaults: { resize_mode: 'pixels' },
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
		modes: [
			{ mode: 'split_mode', value: 'ranges', needs: ['ranges'] },
			{ mode: 'split_mode', value: 'remove_pages', needs: ['remove_pages'] },
			{ mode: 'split_mode', value: 'filesize', needs: ['filesize'] },
		],
		modeDefaults: { split_mode: 'ranges' },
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
		modes: [
			{ mode: 'mode', value: 'multi', needs: ['elements'] },
			{ mode: 'mode', value: 'text', needs: ['text'] },
			{ mode: 'mode', value: 'image', needs: ['image'] },
		],
		modeDefaults: { mode: 'text' },
		values: {
			mode: ['text', 'image', 'multi'],
			vertical_position: ['bottom', 'top', 'middle', 'center'],
		},
	},
	watermarkimage: {
		fields: ['elements', 'extra_north', 'extra_south', 'mode'],
		required: ['elements'],
		values: { mode: ['inside', 'outside'] },
		elementFields: [
			'type',
			'x_pos_percent',
			'y_pos_percent',
			'width_percent',
			'height_percent',
		],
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
	// A null counts as sent: the JSON body keeps it.
	const extra = Object.keys(input).filter(
		(name) =>
			input[name] !== undefined &&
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
	checkToolRules(tool, spec, input);
}

/** A tool's own rules: one of a group, what a mode needs, `dpi` bounds, element fields. */
// `unknown` because the input fields were validated by the operation's schema.
function checkToolRules(
	tool: string,
	spec: IlovepdfProcessTool,
	input: Record<string, unknown>,
): void {
	const refuse = (problem: string): never => {
		throw new Error(
			`Invalid input for ilovepdf tasks.process: ${tool} ${problem}`,
		);
	};
	for (const [name, allowed] of Object.entries(spec.values ?? {})) {
		if (present(input, name) && !allowed.includes(String(input[name]))) {
			refuse(
				`takes ${name} ${allowed.map((value) => `\`${value}\``).join(' or ')}`,
			);
		}
	}
	for (const name of spec.jsonMaps ?? []) {
		const raw = input[name];
		if (typeof raw !== 'string') continue;
		// `unknown` because the string is caller JSON, checked below.
		let map: unknown;
		try {
			map = JSON.parse(raw);
		} catch {
			map = undefined;
		}
		if (
			typeof map !== 'object' ||
			map === null ||
			Array.isArray(map) ||
			Object.values(map).some((value) => typeof value !== 'string')
		) {
			refuse(`takes ${name} as a JSON object whose values are strings`);
		}
	}
	for (const group of spec.either ?? []) {
		if (!group.some((name) => present(input, name))) {
			refuse(`needs ${group.join(' or ')}`);
		}
	}
	for (const rule of spec.modes ?? []) {
		const chosen = present(input, rule.mode)
			? String(input[rule.mode])
			: spec.modeDefaults?.[rule.mode];
		if (chosen !== rule.value) continue;
		const needs = rule.needs.filter((name) => !present(input, name));
		if (needs.length > 0) {
			refuse(`with ${rule.mode} \`${rule.value}\` needs ${needs.join(', ')}`);
		}
	}
	for (const [name, [min, max]] of Object.entries(spec.ranges ?? {})) {
		const value = input[name];
		if (typeof value !== 'number') continue;
		if ((min !== null && value < min) || (max !== null && value > max)) {
			refuse(
				min !== null && max !== null
					? `takes ${name} from ${min} to ${max}`
					: min !== null
						? `takes ${name} of at least ${min}`
						: `takes ${name} of at most ${max}`,
			);
		}
	}
	const elements = input.elements;
	if (spec.elementFields && Array.isArray(elements)) {
		elements.forEach((element, index) => {
			// `unknown` because an element's fields depend on the tool.
			const fields =
				typeof element === 'object' && element !== null
					? (element as Record<string, unknown>)
					: {};
			const needs = (spec.elementFields ?? []).filter(
				(name) => fields[name] === undefined,
			);
			if (needs.length > 0)
				refuse(`elements[${index}] needs ${needs.join(', ')}`);
		});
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

/**
 * The aliases and file names inside a map field sent as a JSON string
 * (`files_organize: '{"A":"x.pdf"}'`), so the error scrub sees each one, as
 * it does for the object form, not only the whole string.
 */
// `unknown` because the input fields were validated by the operation's schema.
export function jsonMapStrings(
	id: string,
	input: Record<string, unknown>,
): string[] {
	if (id !== 'tasks.process' || typeof input.tool !== 'string') return [];
	const found: string[] = [];
	for (const name of ILOVEPDF_PROCESS_TOOLS[input.tool]?.jsonMaps ?? []) {
		const raw = input[name];
		if (typeof raw !== 'string') continue;
		// `unknown` because the string is caller JSON; checkProcessInput has
		// refused anything but a map of strings.
		let map: unknown;
		try {
			map = JSON.parse(raw);
		} catch {
			continue;
		}
		if (typeof map !== 'object' || map === null || Array.isArray(map)) continue;
		for (const [key, value] of Object.entries(map)) {
			found.push(key);
			if (typeof value === 'string') found.push(value);
		}
	}
	return found;
}
