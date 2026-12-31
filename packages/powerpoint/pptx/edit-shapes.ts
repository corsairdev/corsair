import type { Deck } from './deck';
import type { Rect } from './shapes';
import { copiesOf, drawingProperties, EMU, ownRect, shapeById } from './shapes';
import { prune } from './slides';
import { removeAnimations } from './timing';
import type { Element, Node } from './xml';
import {
	below,
	int,
	is,
	isElement,
	kid,
	kids,
	make,
	ownerDoc,
	PptxFormatError,
	rAttr,
	relationshipIds,
	removeNode,
	rootOf,
} from './xml';

/** A box as callers give it, in inches, any side left out. */
export type Box = { x?: number; y?: number; width?: number; height?: number };

const emu = (inches: number) => Math.round(inches * EMU);

export function toRect(box: Box): Partial<Rect> {
	return {
		...(box.x !== undefined ? { x: emu(box.x) } : {}),
		...(box.y !== undefined ? { y: emu(box.y) } : {}),
		...(box.width !== undefined ? { w: emu(box.width) } : {}),
		...(box.height !== undefined ? { h: emu(box.height) } : {}),
	};
}

/** Moves or resizes a shape, or sets its alternative text. */
export function updateShape(
	deck: Deck,
	part: string,
	input: { shape: number; box?: Box; altText?: string },
): void {
	const shape = shapeById(deck, part, input.shape);
	const copies = copiesOf(shape.el);
	if (input.box) {
		if (shape.group !== undefined) {
			throw new PptxFormatError(
				`Shape ${shape.id} is part of group ${shape.group}. Move or resize the group.`,
			);
		}
		const from = shape.rect;
		const rect = { ...from, ...toRect(input.box) };
		const { x, y, w, h } = rect;
		if (
			x === undefined ||
			y === undefined ||
			w === undefined ||
			h === undefined
		) {
			throw new PptxFormatError(
				'That shape has no position of its own yet, so give x, y, width and height.',
			);
		}
		for (const el of copies) {
			setRect(el, { x, y, w, h });
			if (from?.w !== w) scaleTable(el, 'width', w);
			if (from?.h !== h) scaleTable(el, 'height', h);
		}
	}
	if (input.altText !== undefined)
		for (const el of copies)
			drawingProperties(el)?.setAttribute('descr', input.altText);
	deck.pkg.touch(part);
}

function setRect(el: Element, rect: Rect): void {
	const doc = ownerDoc(el);
	let xfrm = kid(el, 'p:xfrm');
	if (!xfrm) {
		const props = kid(el, 'p:spPr') ?? kid(el, 'p:grpSpPr');
		if (!props) throw new PptxFormatError('That shape cannot be moved.');
		xfrm = kid(props, 'a:xfrm');
		if (!xfrm) {
			xfrm = make(doc, 'a:xfrm');
			props.insertBefore(xfrm, props.firstChild);
		}
	}
	if (!ownRect(el)) {
		for (const child of kids(xfrm)) removeNode(child);
		xfrm.appendChild(make(doc, 'a:off'));
		xfrm.appendChild(make(doc, 'a:ext'));
	}
	const off = kid(xfrm, 'a:off');
	const ext = kid(xfrm, 'a:ext');
	off?.setAttribute('x', String(rect.x));
	off?.setAttribute('y', String(rect.y));
	ext?.setAttribute('cx', String(rect.w));
	ext?.setAttribute('cy', String(rect.h));
}

/** A table is as wide as its columns and as tall as its rows, whatever its frame says. */
function scaleTable(
	frame: Element,
	side: 'width' | 'height',
	size: number,
): void {
	const tbl = kid(frame, 'a:graphic', 'a:graphicData', 'a:tbl');
	if (!tbl) return;
	const [name, parts] =
		side === 'width'
			? ['w', kids(kid(tbl, 'a:tblGrid') ?? tbl, 'a:gridCol')]
			: ['h', kids(tbl, 'a:tr')];
	const total = parts.reduce((sum, el) => sum + (int(el, name) ?? 0), 0);
	if (total === 0) return;
	for (const el of parts)
		el.setAttribute(
			name,
			String(Math.round(((int(el, name) ?? 0) * size) / total)),
		);
}

/** The shapes directly in a group, or in one of the two copies kept for different versions. */
const membersOf = (parent: Element): Element[] =>
	kids(parent).filter(
		(el) =>
			drawingProperties(el) ||
			is(el, 'mc:AlternateContent') ||
			is(el, 'p:contentPart'),
	);

/**
 * The largest element that holds this shape and no other: a group left empty
 * goes with it, and so does a pair of copies when it is the newer copy's last.
 */
function wholeOf(el: Element, newer: boolean): Element {
	const parent: Node | null = el.parentNode;
	if (!isElement(parent)) return el;
	const pair = parent.parentNode;
	if (
		newer &&
		isElement(pair) &&
		is(pair, 'mc:AlternateContent') &&
		membersOf(parent).length === 1
	)
		return wholeOf(pair, newer);
	return is(parent, 'p:grpSp') && membersOf(parent).length === 1
		? wholeOf(parent, newer)
		: el;
}

/** The relationships to the drawings of the diagrams at or below an element. Each is named inside the diagram's data. */
function drawingsOf(deck: Deck, part: string, root: Element): Set<string> {
	const out = new Set<string>();
	for (const el of below(root, 'dgm:relIds')) {
		const data = deck.pkg.target(part, rAttr(el, 'dm'));
		const id = data
			? /<(?:\w+:)?dataModelExt\b[^>]*\brelId="([^"]+)"/.exec(
					deck.pkg.xml(data).toString(),
				)?.[1]
			: undefined;
		if (id) out.add(id);
	}
	return out;
}

/** Deletes a shape, its animations, and a picture or chart nothing else uses. */
export function deleteShape(deck: Deck, part: string, id: number): void {
	const { pkg } = deck;
	const shape = shapeById(deck, part, id);
	const before = pkg.reachable();
	const root = rootOf(pkg.xml(part));
	const whole = wholeOf(shape.el, true);
	// Taken out of a pair that keeps other shapes, it goes from both copies.
	const gone = copiesOf(whole).map((el, i) =>
		i === 0 ? el : wholeOf(el, false),
	);
	const ids = new Set(
		gone
			.flatMap((el) => below(el, 'p:cNvPr'))
			.map((el) => el.getAttribute('id') ?? ''),
	);
	const used = new Set(
		gone.flatMap((el) => [
			...relationshipIds(el),
			...drawingsOf(deck, part, el),
		]),
	);
	for (const el of gone) removeNode(el);
	// The two copies share ids: a group can be gone from one and still be in the other.
	for (const el of below(root, 'p:cNvPr'))
		ids.delete(el.getAttribute('id') ?? '');
	for (const id of ids) deck.retiredIds(part).add(Number(id));
	removeAnimations(root, ids);
	for (const name of ['a:stCxn', 'a:endCxn'] as const)
		for (const el of below(root, name))
			if (ids.has(el.getAttribute('id') ?? '')) removeNode(el);
	const left = new Set([
		...relationshipIds(root),
		...drawingsOf(deck, part, root),
	]);
	for (const rel of used) if (!left.has(rel)) pkg.unrelate(part, rel);
	pkg.touch(part);
	prune(deck, before);
}
