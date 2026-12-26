import type { Element } from '@xmldom/xmldom';
import { resolveFileInput } from 'corsair/http';
import { PowerPointAPIError } from '../client';
import type { Deck, Picture, SlideContent } from '../pptx';
import {
	addComment,
	addPicture,
	addRows,
	addSlide,
	addTable,
	addTextBox,
	containIn,
	copiesOf,
	deleteRows,
	deleteShape,
	deleteSlide,
	duplicateSlide,
	EMU,
	fitText,
	hasText,
	MAX_IMAGE_BYTES,
	moveSlide,
	naturalSize,
	PptxFormatError,
	readPicture,
	setNotes,
	shapeById,
	tableFits,
	textOnly,
	toRect,
	updateCell,
	updateShape,
	writeText,
} from '../pptx';
import type { DeckInput, Edit, EditResult, SlideInput } from './types';

// What each edit does to an open deck, wherever the deck came from: the
// OneDrive operations save the result back, and files.edit returns it.

/** Our own refusals (a slide that is not there, a damaged file) as plugin errors with their message. */
// unknown: a catch clause can hold anything; only PptxFormatError is changed.
export function asPluginError(error: unknown): unknown {
	return error instanceof PptxFormatError
		? new PowerPointAPIError(error.message, 'presentation')
		: error;
}

type ImageFile = Extract<Edit, { action: 'addImage' }>['file'];
/** The pictures a call names, fetched before the deck is opened. */
export type Pictures = Map<ImageFile, Picture>;

/** Most bytes of pictures one call brings in: all are in memory at once. */
const MAX_PICTURES_BYTES = 20 * 1024 * 1024;

/** How many pictures are downloaded at a time. */
const AT_ONCE = 6;

/** What makes two inputs the same picture: a logo on ten slides is read once. */
function identity(file: ImageFile): unknown {
	// unknown: a TypeScript caller may pass a Blob, which the schema type leaves
	// out; it is only compared here.
	const given: unknown = file;
	if (typeof given !== 'object' || given === null || given instanceof Blob)
		return given;
	if ('url' in given && typeof given.url === 'string') return given.url;
	if ('base64' in given && typeof given.base64 === 'string')
		return given.base64;
	return given;
}

async function fetchPictures(files: ImageFile[]): Promise<Pictures> {
	const distinct = new Map<unknown, ImageFile>();
	for (const file of files)
		if (!distinct.has(identity(file))) distinct.set(identity(file), file);
	const read = new Map<unknown, Picture>();
	const queue = [...distinct];
	let total = 0;
	while (queue.length > 0) {
		await Promise.all(
			queue.splice(0, AT_ONCE).map(async ([key, file]) => {
				const { bytes } = await resolveFileInput(file, {
					maxBytes: MAX_IMAGE_BYTES,
					fallbackName: 'image.png',
				});
				total += bytes.byteLength;
				if (total > MAX_PICTURES_BYTES) {
					throw new PowerPointAPIError(
						`The pictures come to more than the ${MAX_PICTURES_BYTES} bytes one call takes. Add them over several calls.`,
						'too_large',
					);
				}
				read.set(key, readPicture(bytes));
			}),
		);
	}
	return new Map(
		files.map((file) => [file, read.get(identity(file)) as Picture]),
	);
}

export function picturesOfSlides(slides: SlideInput[]): Promise<Pictures> {
	return fetchPictures(slides.flatMap((s) => (s.image ? [s.image.file] : [])));
}

export function picturesOfEdits(list: Edit[]): Promise<Pictures> {
	return fetchPictures(
		list.flatMap((edit) => {
			if (edit.action === 'addImage') return [edit.file];
			return edit.action === 'addSlide' && edit.image ? [edit.image.file] : [];
		}),
	);
}

export function contentOf(input: SlideInput, pictures: Pictures): SlideContent {
	const { image, ...rest } = input;
	const picture = image ? pictures.get(image.file) : undefined;
	return {
		...rest,
		...(picture ? { image: { picture, altText: image?.altText } } : {}),
	};
}

export function slidesOf(input: DeckInput, pictures: Pictures): SlideContent[] {
	return input.slides.map((slide) => contentOf(slide, pictures));
}

type Outcome = Omit<EditResult, 'action' | 'slide'> & {
	/** The slide it added or changed, by its part. */
	part?: string;
};

/**
 * Applies edits in order. Every slide number means the deck as it was given,
 * so an added, moved or deleted slide never shifts the numbers the edits
 * after it use.
 */
export function applyEdits(
	deck: Deck,
	list: Edit[],
	pictures: Pictures,
	defaultAuthor: string,
): EditResult[] {
	const given = deck.slides();
	/** The place each slide was put after by this list: another slide, or null for the start. */
	const anchors = new Map<string, string | null>();

	const at = (slide: number): string => {
		const part = given[slide - 1];
		if (!part) {
			throw new PowerPointAPIError(
				given.length === 0
					? 'The presentation has no slides yet.'
					: `There is no slide ${slide}: the presentation has ${given.length} (1 to ${given.length}).`,
				'invalid',
			);
		}
		if (!deck.pkg.has(part)) {
			throw new PowerPointAPIError(
				`An earlier edit in this list deleted slide ${slide}.`,
				'invalid',
			);
		}
		return part;
	};
	/** Forgets what was said about a slide that leaves its place or the deck. */
	const forget = (part: string) => {
		anchors.delete(part);
		for (const [slide, anchor] of anchors)
			if (anchor === part) anchors.delete(slide);
	};
	/**
	 * The slide a new or moved one goes behind: the one named, or the last of
	 * those this list already put right behind it, so they stay in the order
	 * written. `after` left out is the end.
	 */
	const spot = (after: number | undefined, moving?: string): string | null => {
		const order = deck.slides().filter((part) => part !== moving);
		if (after === undefined) return order.at(-1) ?? null;
		const anchor = after === 0 ? null : at(after);
		let i = anchor === null ? -1 : order.indexOf(anchor);
		for (
			let next = order[i + 1];
			next !== undefined && anchors.get(next) === anchor;
			next = order[i + 1]
		)
			i += 1;
		return i < 0 ? null : (order[i] ?? null);
	};
	const remember = (after: number | undefined, part: string) => {
		if (after !== undefined) anchors.set(part, after === 0 ? null : at(after));
	};
	/** Runs a change of one shape, and says whether its XML is any different after it. */
	const differs = (el: Element, change: () => void): boolean => {
		const before = el.toString();
		change();
		return el.toString() !== before;
	};
	const crowded = (fits: boolean) => (fits ? {} : { crowded: true });

	/** Several searches in a row take one walk through the deck. */
	const replace = (edits: Extract<Edit, { action: 'replaceText' }>[]) =>
		deck
			.replaceAll(
				edits.map(({ slides, ...edit }) => ({
					...edit,
					...(slides ? { slides: slides.map(at) } : {}),
				})),
			)
			.map((replaced): Outcome => ({ changed: replaced > 0, replaced }));

	const apply = (edit: Edit): Outcome => {
		switch (edit.action) {
			case 'replaceText':
				return replace([edit])[0] ?? { changed: false };
			case 'fillTemplate': {
				const { filled, notFound } = deck.fillPlaceholders(edit.values);
				return { changed: Object.keys(filled).length > 0, filled, notFound };
			}
			case 'addSlide': {
				const { action: _action, after, ...content } = edit;
				const { part, fits } = addSlide(
					deck,
					contentOf(content, pictures),
					spot(after),
				);
				remember(after, part);
				return { changed: true, part, ...crowded(fits) };
			}
			case 'duplicateSlide': {
				const after = edit.after ?? edit.slide;
				const part = duplicateSlide(deck, at(edit.slide), spot(after));
				remember(after, part);
				return { changed: true, part };
			}
			case 'moveSlide': {
				const part = at(edit.slide);
				if (edit.after === edit.slide) return { changed: false, part };
				const target = spot(edit.after, part);
				forget(part);
				const changed = moveSlide(deck, part, target);
				remember(edit.after, part);
				return { changed, part };
			}
			case 'deleteSlide': {
				const part = at(edit.slide);
				forget(part);
				deleteSlide(deck, part);
				return { changed: true };
			}
			case 'setNotes': {
				const part = at(edit.slide);
				if (deck.notes(part) === edit.notes.trim())
					return { changed: false, part };
				deck.reserve(edit.notes.length);
				setNotes(deck, part, edit.notes);
				return { changed: true, part };
			}
			case 'setText': {
				const part = at(edit.slide);
				const { el } = shapeById(deck, part, edit.shape);
				deck.reserve(edit.text.length);
				const copies = copiesOf(el, hasText);
				let fits = true;
				const changed = differs(el, () => {
					for (const copy of copies) {
						writeText(deck, part, copy, textOnly(edit.text));
						fits = fitText(deck, part, copy) && fits;
					}
				});
				return { changed, part, ...crowded(fits) };
			}
			case 'addText': {
				const part = at(edit.slide);
				deck.reserve(edit.text.length);
				const { id, el } = addTextBox(
					deck,
					part,
					textOnly(edit.text),
					{
						x: Math.round(edit.x * EMU),
						y: Math.round(edit.y * EMU),
						w: Math.round(edit.width * EMU),
						...(edit.height !== undefined
							? { h: Math.round(edit.height * EMU) }
							: {}),
					},
					{ size: edit.fontSize, color: edit.color, align: edit.align },
				);
				const fits = fitText(deck, part, el);
				return {
					changed: true,
					part,
					shape: id,
					...crowded(fits),
				};
			}
			case 'addImage': {
				const part = at(edit.slide);
				const picture = pictures.get(edit.file);
				if (!picture)
					throw new PowerPointAPIError('The picture was not read.', 'internal');
				const shape = addPicture(
					deck,
					part,
					deck.tree(part),
					picture,
					pictureRect(deck, picture, edit),
					edit.altText,
				);
				return { changed: true, part, shape };
			}
			case 'updateShape': {
				const part = at(edit.slide);
				const { x, y, width, height } = edit;
				const box = { x, y, width, height };
				const moves = Object.values(box).some((v) => v !== undefined);
				if (!moves && edit.altText === undefined) {
					throw new PowerPointAPIError(
						'Give at least one of x, y, width, height or altText.',
						'invalid',
					);
				}
				const { el } = shapeById(deck, part, edit.shape);
				const changed = differs(el, () =>
					updateShape(deck, part, {
						shape: edit.shape,
						...(moves ? { box } : {}),
						altText: edit.altText,
					}),
				);
				return { changed, part };
			}
			case 'deleteShape': {
				const part = at(edit.slide);
				deleteShape(deck, part, edit.shape);
				return { changed: true, part };
			}
			case 'addTable': {
				const part = at(edit.slide);
				const slide = deck.size();
				const x = Math.round((edit.x ?? 0.75) * EMU);
				const y = Math.round((edit.y ?? 1.75) * EMU);
				const { id, fits } = addTable(deck, part, deck.tree(part), edit.rows, {
					x,
					y,
					w:
						edit.width !== undefined
							? Math.round(edit.width * EMU)
							: Math.max(slide.w - 2 * Math.max(x, 0), EMU),
					h: Math.max(slide.h - y - EMU / 2, EMU),
				});
				return { changed: true, part, shape: id, ...crowded(fits) };
			}
			case 'updateCell': {
				const part = at(edit.slide);
				deck.reserve(edit.text.length);
				const { el } = shapeById(deck, part, edit.table);
				const changed = differs(el, () =>
					updateCell(deck, part, { ...edit, shape: edit.table }),
				);
				const fits = tableFits(deck, part, edit.table);
				return { changed, part, ...crowded(fits) };
			}
			case 'addRows': {
				const part = at(edit.slide);
				deck.reserve(JSON.stringify(edit.rows).length);
				addRows(deck, part, { ...edit, shape: edit.table });
				const fits = tableFits(deck, part, edit.table);
				return {
					changed: true,
					part,
					added: edit.rows.length,
					...crowded(fits),
				};
			}
			case 'deleteRows': {
				const part = at(edit.slide);
				const deleted = deleteRows(deck, part, { ...edit, shape: edit.table });
				return { changed: true, part, deleted };
			}
			case 'addComment': {
				const part = at(edit.slide);
				deck.reserve(edit.comment.length);
				const commentId = addComment(deck, part, {
					comment: edit.comment,
					author: edit.author ?? defaultAuthor,
				});
				return { changed: true, part, commentId };
			}
		}
	};

	const outcomes: (Outcome & { action: string })[] = [];
	for (let i = 0; i < list.length; ) {
		const edit = list[i] as Edit;
		const { action } = edit;
		const searches: Extract<Edit, { action: 'replaceText' }>[] = [];
		for (
			let next: Edit | undefined = edit;
			next?.action === 'replaceText';
			next = list[i + searches.length]
		)
			searches.push(next);
		const count = Math.max(searches.length, 1);
		try {
			const done = count > 1 ? replace(searches) : [apply(edit)];
			// Packs the change and drops what was read for it, so a long list of edits needs no more memory than one.
			deck.pkg.settle();
			outcomes.push(...done.map((outcome) => ({ action, ...outcome })));
		} catch (error) {
			const known = asPluginError(error);
			if (list.length === 1 || !(known instanceof PowerPointAPIError))
				throw known;
			const which =
				count > 1 ? `Edits ${i + 1} to ${i + count}` : `Edit ${i + 1}`;
			throw new PowerPointAPIError(
				`${which} (${action}) failed, so none were saved. ${known.message}`,
				known.code,
			);
		}
		i += count;
	}
	const order = deck.slides();
	return outcomes.map(({ part, ...outcome }) => {
		const slide = part ? order.indexOf(part) + 1 : 0;
		return { ...outcome, ...(slide > 0 ? { slide } : {}) };
	});
}

/** Where a picture goes: the box asked for with its shape kept, or the middle of the slide. */
function pictureRect(
	deck: Deck,
	picture: Picture,
	box: { x?: number; y?: number; width?: number; height?: number },
) {
	const slide = deck.size();
	const { w: maxW, h: maxH } = toRect(box);
	const natural = naturalSize(picture, {
		w: slide.w * 0.8,
		h: slide.h * 0.8,
	});
	const fitted =
		maxW === undefined && maxH === undefined
			? natural
			: containIn(picture, {
					x: 0,
					y: 0,
					w: maxW ?? Number.MAX_SAFE_INTEGER,
					h: maxH ?? Number.MAX_SAFE_INTEGER,
				});
	const { w, h } = fitted;
	const { x, y } = toRect(box);
	return {
		x: x ?? Math.round((slide.w - w) / 2),
		y: y ?? Math.round((slide.h - h) / 2),
		w,
		h,
	};
}
