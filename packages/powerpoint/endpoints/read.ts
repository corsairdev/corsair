import type { Deck } from '../pptx';
import { EMU, listComments } from '../pptx';

/** Most slides a read returns when the call does not say. */
const DEFAULT_MAX_SLIDES = 40;

/** One page of a deck's slides, with what a caller needs to edit it. */
export function readDeck(
	deck: Deck,
	input: { fromSlide?: number; maxSlides?: number },
) {
	const parts = deck.slides();
	const from = (input.fromSlide ?? 1) - 1;
	const to = from + (input.maxSlides ?? DEFAULT_MAX_SLIDES);
	const { w, h } = deck.size();
	const inches = (emu: number) => Math.round((emu / EMU) * 100) / 100;
	const layouts = [...new Set(deck.layouts().map((l) => l.name))];
	const slides = parts.slice(from, to).map((part, i) => {
		const view = deck.view(part, from + i + 1);
		// One slide in memory at a time.
		deck.pkg.settle();
		return view;
	});
	return {
		totalSlides: parts.length,
		size: { width: inches(w), height: inches(h) },
		layouts,
		slides,
		...(to < parts.length ? { nextSlide: to + 1 } : {}),
		placeholders: deck.placeholders(),
	};
}

export function allComments(deck: Deck) {
	return listComments(
		deck,
		deck.slides().map((part, i) => ({ part, slide: i + 1 })),
	);
}
