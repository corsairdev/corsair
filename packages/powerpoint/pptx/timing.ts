import type { Element, Node } from './xml';
import { below, int, is, isElement, kid, kids, removeNode } from './xml';

// A slide's animations name shapes by id, and paragraphs by position. One
// that names something that is gone makes PowerPoint report the file as
// damaged, so it goes with what it animates.

/** A step of the timing tree that can be taken out whole: an effect, a click, a trigger's sequence, a video's track. */
const isStep = (node: Node | null): node is Element =>
	(['p:par', 'p:seq', 'p:video', 'p:audio'] as const).some((name) =>
		is(node, name),
	);

function stepAbove(node: Node): Element | null {
	let at = node.parentNode;
	while (at && !isStep(at)) at = at.parentNode;
	return isStep(at) ? at : null;
}

/** Removes the animations whose target `gone` picks, and the steps left empty by that. */
function removeSteps(root: Element, gone: (target: Element) => boolean): void {
	const timing = kid(root, 'p:timing');
	if (!timing) return;
	for (const target of below(timing, 'p:spTgt')) {
		if (!gone(target)) continue;
		let step = stepAbove(target);
		while (step) {
			const parent: Node | null = step.parentNode;
			// Taken out already, with an earlier target of the same step.
			if (!parent) break;
			removeNode(step);
			if (is(parent, 'p:tnLst')) {
				removeNode(timing);
				return;
			}
			if (!isElement(parent) || kids(parent).length > 0) break;
			step = stepAbove(parent);
		}
	}
}

/** Removes the animations of shapes that are gone. */
export function removeAnimations(root: Element, ids: Set<string>): void {
	const isGone = (el: Element) => ids.has(el.getAttribute('spid') ?? '');
	removeSteps(root, isGone);
	const builds = kid(root, 'p:timing', 'p:bldLst');
	if (!builds) return;
	for (const el of kids(builds)) if (isGone(el)) removeNode(el);
	if (kids(builds).length === 0) removeNode(builds);
}

/** Removes the animations of a shape's paragraphs and characters past the end of its text. */
export function trimAnimations(
	root: Element,
	id: string,
	text: { paragraphs: number; characters: number },
): void {
	removeSteps(root, (target) => {
		if (target.getAttribute('spid') !== id) return false;
		const range = kid(target, 'p:txEl');
		const endOf = (name: 'p:pRg' | 'p:charRg') =>
			int(kid(range, name), 'end') ?? -1;
		// A paragraph range ends at its last paragraph, a character range behind its last character.
		return (
			endOf('p:pRg') >= text.paragraphs || endOf('p:charRg') > text.characters
		);
	});
}
