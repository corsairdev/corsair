import type { PowerPointEndpoints } from '..';
import { PowerPointAPIError } from '../client';
import {
	create as filesCreate,
	edit as filesEdit,
	read as filesRead,
} from './files';
import {
	create,
	download,
	edit,
	exportPdf,
	fillTemplate,
	list,
	listComments,
	read,
	upload,
} from './presentations';
import { single } from './single';
import type { PowerPointEndpointInputs } from './types';
import {
	PowerPointEndpointInputSchemas,
	PowerPointEndpointOutputSchemas,
} from './types';

/**
 * Checks a handler's result against its output schema, so a result that
 * drifts from what the catalog promises fails here, not in a caller. The
 * result is returned as it was: parsing would drop fields zod doesn't list.
 * unknown: each operation returns its own shape, checked by its own schema.
 */
function checkOutput(
	key: keyof PowerPointEndpointInputs,
	result: unknown,
): unknown {
	const parsed = PowerPointEndpointOutputSchemas[key].safeParse(result);
	if (!parsed.success) {
		const fields = [
			...new Set(
				parsed.error.issues.map((issue) => String(issue.path[0] ?? 'result')),
			),
		];
		throw new PowerPointAPIError(
			`The plugin built a result that does not match its schema (${fields.join(', ')}). This is a bug in the plugin.`,
			'internal',
		);
	}
	return result;
}

/**
 * Core hands a call's arguments straight to the handler, so each handler
 * checks them against its schema first: a JavaScript caller passing
 * slide: "1" is refused instead of editing the wrong one. The handler gets
 * the parsed input, which TypeScript callers see in its unparsed form.
 */
function checked<
	K extends keyof PowerPointEndpointInputs & keyof PowerPointEndpoints,
>(
	key: K,
	// unknown: one wrapper serves every handler, each with its own input and
	// output types; the schemas check both, and the cast back keeps each
	// handler's own type for callers.
	handler: unknown,
): PowerPointEndpoints[K] {
	const schema = PowerPointEndpointInputSchemas[key];
	const run = handler as (ctx: unknown, input: unknown) => unknown;
	return (async (ctx: unknown, input: unknown) => {
		const { value, restore } = withoutBlobs(input);
		const parsed = schema.safeParse(value);
		if (!parsed.success) {
			const problems = parsed.error.issues
				.slice(0, 5)
				.map((issue) => `${placeOf(issue.path)}: ${issue.message}`)
				.join('; ');
			throw new PowerPointAPIError(`Invalid input. ${problems}`, 'invalid');
		}
		return checkOutput(key, await run(ctx, restore(parsed.data)));
	}) as unknown as PowerPointEndpoints[K];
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

/** A Blob goes no deeper than edits[0].image.file. */
const MAX_INPUT_DEPTH = 8;

/**
 * TypeScript callers may hand over a Blob where a file goes, which has no
 * JSON form and so isn't in the schema: a stand-in is checked in its place,
 * and resolveFileInput reads the Blob itself.
 * unknown: the input is whatever the caller passed, not checked yet.
 */
function withoutBlobs(input: unknown): {
	value: unknown;
	restore: (parsed: unknown) => unknown;
} {
	const blobs = new Map<string, Blob>();
	const swap = (
		value: unknown,
		to: (v: unknown) => unknown,
		depth = 0,
	): unknown => {
		const swapped = to(value);
		if (swapped !== value) return swapped;
		if (
			value === null ||
			typeof value !== 'object' ||
			value instanceof Blob ||
			depth >= MAX_INPUT_DEPTH
		)
			return value;
		if (Array.isArray(value)) return value.map((v) => swap(v, to, depth + 1));
		return Object.fromEntries(
			Object.entries(value).map(([k, v]) => [k, swap(v, to, depth + 1)]),
		);
	};
	const value = swap(input, (v) => {
		if (!(v instanceof Blob)) return v;
		// Random, so no text of the caller's can be taken for one.
		const name = `blob:${crypto.randomUUID()}`;
		blobs.set(name, v);
		return name;
	});
	return {
		value,
		restore: (parsed) =>
			blobs.size === 0
				? parsed
				: swap(parsed, (v) =>
						typeof v === 'string' ? (blobs.get(v) ?? v) : v,
					),
	};
}

export const Presentations = {
	list: checked('presentationsList', list),
	read: checked('presentationsRead', read),
	create: checked('presentationsCreate', create),
	upload: checked('presentationsUpload', upload),
	download: checked('presentationsDownload', download),
	exportPdf: checked('presentationsExportPdf', exportPdf),
	edit: checked('presentationsEdit', edit),
	replaceText: checked(
		'presentationsReplaceText',
		single('presentations.replaceText', 'replaceText'),
	),
	fillTemplate: checked('presentationsFillTemplate', fillTemplate),
};

export const Slides = {
	add: checked('slidesAdd', single('slides.add', 'addSlide')),
	duplicate: checked(
		'slidesDuplicate',
		single('slides.duplicate', 'duplicateSlide'),
	),
	move: checked('slidesMove', single('slides.move', 'moveSlide')),
	delete: checked('slidesDelete', single('slides.delete', 'deleteSlide')),
	setNotes: checked('slidesSetNotes', single('slides.setNotes', 'setNotes')),
};

export const Shapes = {
	setText: checked('shapesSetText', single('shapes.setText', 'setText')),
	addText: checked('shapesAddText', single('shapes.addText', 'addText')),
	addImage: checked('shapesAddImage', single('shapes.addImage', 'addImage')),
	update: checked('shapesUpdate', single('shapes.update', 'updateShape')),
	delete: checked('shapesDelete', single('shapes.delete', 'deleteShape')),
};

export const Tables = {
	add: checked('tablesAdd', single('tables.add', 'addTable')),
	updateCell: checked(
		'tablesUpdateCell',
		single('tables.updateCell', 'updateCell'),
	),
	addRows: checked('tablesAddRows', single('tables.addRows', 'addRows')),
	deleteRows: checked(
		'tablesDeleteRows',
		single('tables.deleteRows', 'deleteRows'),
	),
};

export const Comments = {
	list: checked('commentsList', listComments),
	add: checked('commentsAdd', single('comments.add', 'addComment')),
};

export const Files = {
	read: checked('filesRead', filesRead),
	create: checked('filesCreate', filesCreate),
	edit: checked('filesEdit', filesEdit),
};
