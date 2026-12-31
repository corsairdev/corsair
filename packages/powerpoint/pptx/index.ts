import { Deck } from './deck';
import type { SlideContent } from './slides';
import { addSlide } from './slides';
import type { DeckStyle } from './template';
import { blankDeck } from './template';
import { PptxFormatError } from './xml';

export type { CommentView } from './comments';
export { addComment, listComments } from './comments';
export type { Replacement, SlideView } from './deck';
export { Deck } from './deck';
export type { Box } from './edit-shapes';
export { deleteShape, toRect, updateShape } from './edit-shapes';
export type { Picture } from './images';
export {
	addPicture,
	containIn,
	MAX_IMAGE_BYTES,
	naturalSize,
	readPicture,
} from './images';
export { MAX_PPTX_BYTES, PPTX_MIME } from './package';
export { copiesOf, EMU, hasText, shapeById } from './shapes';
export type { SlideContent } from './slides';
export {
	addSlide,
	addTextBox,
	deleteSlide,
	duplicateSlide,
	moveSlide,
	setNotes,
} from './slides';
export {
	addRows,
	addTable,
	deleteRows,
	tableFits,
	updateCell,
} from './tables';
export type { DeckStyle } from './template';
export type { FindOptions } from './text';
export type { TextStyle } from './write';
export { fitText, plain, textOnly, writeText } from './write';
export { PptxFormatError } from './xml';

/** A new deck with these slides. Returns the numbers of slides whose text is too long for them. */
export function createDeck(
	slides: SlideContent[],
	options: { title?: string; style?: DeckStyle } = {},
): { deck: Deck; crowded: number[] } {
	const deck = new Deck(blankDeck(options.title, options.style));
	const crowded: number[] = [];
	let last: string | null = null;
	slides.forEach((content, i) => {
		try {
			const { part, fits } = addSlide(deck, content, last);
			if (!fits) crowded.push(i + 1);
			last = part;
			deck.pkg.settle();
		} catch (error) {
			if (!(error instanceof PptxFormatError)) throw error;
			throw new PptxFormatError(`Slide ${i + 1}: ${error.message}`);
		}
	});
	return { deck, crowded };
}
