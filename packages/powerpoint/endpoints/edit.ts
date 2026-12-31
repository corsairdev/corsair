import type { PresentationTarget } from '../drive';
import { displayName, openPresentation, savePresentation } from '../drive';
import type { Deck } from '../pptx';
import { applyEdits, asPluginError, picturesOfEdits } from './apply';
import type { Edit, EditResult, PresentationRef } from './types';

export function targetOf(input: PresentationTarget): PresentationTarget {
	return {
		...(input.itemId !== undefined ? { itemId: input.itemId } : {}),
		...(input.path !== undefined ? { path: input.path } : {}),
		...(input.url !== undefined ? { url: input.url } : {}),
		...(input.driveId !== undefined ? { driveId: input.driveId } : {}),
	};
}

/**
 * Downloads a presentation, applies the edits and saves it back when they
 * changed something. `after` reads from the edited deck before it is saved.
 */
export async function editPresentation<R = undefined>(
	token: string,
	input: PresentationTarget & { eTag?: string },
	edits: Edit[],
	after?: (deck: Deck) => R,
): Promise<{
	presentation: PresentationRef;
	changed: boolean;
	results: EditResult[];
	extra: R | undefined;
}> {
	try {
		// Before the deck, so a picture that cannot be read costs no download.
		const pictures = await picturesOfEdits(edits);
		const unsigned = edits.some((e) => e.action === 'addComment' && !e.author);
		const author = (unsigned ? await displayName(token) : null) ?? 'Corsair';
		const { ref, deck } = await openPresentation(
			token,
			targetOf(input),
			input.eTag,
		);
		const results = applyEdits(deck, edits, pictures, author);
		const changed = results.some((r) => r.changed);
		const extra = after?.(deck);
		const presentation = changed
			? await savePresentation(token, ref, deck.save())
			: ref;
		return { presentation, changed, results, extra };
	} catch (error) {
		throw asPluginError(error);
	}
}
