import type { ChartView } from './charts';
import { chartView } from './charts';
import type { Deck } from './deck';
import { REL } from './package';
import { tableRows } from './tables';
import type { ParagraphView } from './text';
import { paragraphsOf } from './text';
import type { Element, Node } from './xml';
import {
	below,
	int,
	is,
	kid,
	kids,
	NS,
	PptxFormatError,
	rAttr,
	rootOf,
} from './xml';

/** English Metric Units, DrawingML's length: 914,400 to an inch. */
export const EMU = 914_400;

/** A place on a slide, in EMU. */
export type Rect = { x: number; y: number; w: number; h: number };

export type ShapeType =
	| 'title'
	| 'subtitle'
	| 'body'
	| 'text'
	| 'shape'
	| 'image'
	| 'table'
	| 'chart'
	| 'diagram'
	| 'media'
	| 'group'
	| 'line'
	| 'other';

/** One shape on a slide, with the element that holds it and where it is. */
export type Shape = {
	id: number;
	name: string;
	type: ShapeType;
	el: Element;
	rect: Rect | null;
	/** The group it is in. */
	group?: number;
};

export type ShapeView = {
	id: number;
	name: string;
	type: ShapeType;
	paragraphs?: ParagraphView[];
	rows?: string[][];
	chart?: ChartView;
	altText?: string;
	box?: { x: number; y: number; width: number; height: number };
	group?: number;
};

/** The p:nvPr of a shape, whichever kind it is. */
function nonVisual(el: Element): Element | null {
	const nv = kids(el).find((c) => /^nv.*Pr$/.test(c.localName ?? ''));
	return nv ?? null;
}

/** The shape's placeholder mark: the slot of its layout it fills. */
export function placeholderOf(el: Element): Element | null {
	const nv = nonVisual(el);
	return nv ? kid(nv, 'p:nvPr', 'p:ph') : null;
}

export function drawingProperties(el: Element): Element | null {
	const nv = nonVisual(el);
	return nv ? kid(nv, 'p:cNvPr') : null;
}

export type PlaceholderKind = 'title' | 'body' | 'other';

/** Which of the master's text styles a placeholder follows. */
export function placeholderKind(ph: Element): PlaceholderKind {
	const type = ph.getAttribute('type') ?? 'obj';
	if (type === 'title' || type === 'ctrTitle') return 'title';
	if (['body', 'subTitle', 'obj', 'half', 'tbl', 'chart'].includes(type))
		return 'body';
	return 'other';
}

/** A shape's own position and size, or null when it takes its layout's. */
export function ownRect(el: Element): Rect | null {
	const xfrm =
		kid(el, 'p:spPr', 'a:xfrm') ??
		kid(el, 'p:grpSpPr', 'a:xfrm') ??
		kid(el, 'p:xfrm');
	const off = kid(xfrm, 'a:off');
	const ext = kid(xfrm, 'a:ext');
	const [x, y, w, h] = [
		int(off, 'x'),
		int(off, 'y'),
		int(ext, 'cx'),
		int(ext, 'cy'),
	];
	return x === null || y === null || w === null || h === null
		? null
		: { x, y, w, h };
}

/** A slide's shapes in drawing order, back to front, the ones in groups after their group. */
export function shapesOf(deck: Deck, part: string): Shape[] {
	const out: Shape[] = [];
	const tree = kid(rootOf(deck.pkg.xml(part)), 'p:cSld', 'p:spTree');
	const walk = (
		parent: Element,
		place: (rect: Rect) => Rect,
		group?: number,
	) => {
		for (const child of kids(parent)) {
			if (is(child, 'mc:AlternateContent')) {
				// The same shape for newer and for older versions: the newer one is read.
				const choice = kid(child, 'mc:Choice') ?? kid(child, 'mc:Fallback');
				if (choice) walk(choice, place, group);
				continue;
			}
			const props = drawingProperties(child);
			const id = int(props, 'id');
			if (!props || id === null) continue;
			const own = ownRect(child) ?? deck.inheritedRect(part, child);
			const rect = own ? place(own) : null;
			out.push({
				id,
				name: props.getAttribute('name') ?? '',
				type: typeOf(child),
				el: child,
				rect,
				...(group !== undefined ? { group } : {}),
			});
			if (is(child, 'p:grpSp')) walk(child, inGroup(child, rect, place), id);
		}
	};
	if (tree) walk(tree, (rect) => rect);
	return out;
}

/** From a group's own coordinates to the slide's. */
function inGroup(
	el: Element,
	rect: Rect | null,
	place: (rect: Rect) => Rect,
): (rect: Rect) => Rect {
	const xfrm = kid(el, 'p:grpSpPr', 'a:xfrm');
	const off = kid(xfrm, 'a:chOff');
	const ext = kid(xfrm, 'a:chExt');
	const [cx, cy, cw, ch] = [
		int(off, 'x'),
		int(off, 'y'),
		int(ext, 'cx'),
		int(ext, 'cy'),
	];
	if (!rect || cx === null || cy === null || !cw || !ch) return place;
	const [sx, sy] = [rect.w / cw, rect.h / ch];
	return (r) => ({
		x: Math.round(rect.x + (r.x - cx) * sx),
		y: Math.round(rect.y + (r.y - cy) * sy),
		w: Math.round(r.w * sx),
		h: Math.round(r.h * sy),
	});
}

function typeOf(el: Element): ShapeType {
	if (is(el, 'p:grpSp')) return 'group';
	if (is(el, 'p:cxnSp')) return 'line';
	if (is(el, 'p:pic')) {
		const nvPr = kid(nonVisual(el), 'p:nvPr');
		const media = nvPr
			? kids(nvPr).some((c) => /^(video|audio|wav)/.test(c.localName ?? ''))
			: false;
		return media ? 'media' : 'image';
	}
	if (is(el, 'p:graphicFrame')) {
		const uri =
			kid(el, 'a:graphic', 'a:graphicData')?.getAttribute('uri') ?? '';
		if (uri.endsWith('/table')) return 'table';
		if (/\/chart(ex)?$/.test(uri)) return 'chart';
		if (uri.endsWith('/diagram')) return 'diagram';
		return 'other';
	}
	if (!is(el, 'p:sp')) return 'other';
	const ph = placeholderOf(el);
	if (ph) {
		const type = ph.getAttribute('type');
		if (type === 'subTitle') return 'subtitle';
		const kind = placeholderKind(ph);
		return kind === 'other' ? 'text' : kind;
	}
	return kid(el, 'p:txBody') && paragraphsOf(kid(el, 'p:txBody')).length > 0
		? 'text'
		: 'shape';
}

/** The shape with an id, on one slide. */
export function shapeById(deck: Deck, part: string, id: number): Shape {
	const all = shapesOf(deck, part);
	const found = all.filter((s) => s.id === id);
	if (found.length === 0) {
		throw new PptxFormatError(
			`That slide has no shape ${id}. Its shapes are ${all.map((s) => s.id).join(', ') || 'none'}.`,
		);
	}
	if (found.length > 1) {
		throw new PptxFormatError(
			`That slide has ${found.length} shapes numbered ${id}, so it is not clear which one is meant. Change its words with replaceText instead.`,
		);
	}
	return found[0] as Shape;
}

/**
 * The elements an edit of a shape has to change: the shape, and the copy of
 * it older versions of PowerPoint show, when the slide keeps one. `takes`
 * says whether an element can take the edit; a copy that cannot, a picture of
 * the text say, would go on showing the old content, so the edit is refused.
 */
export function copiesOf(
	el: Element,
	takes: (el: Element) => boolean = () => true,
): Element[] {
	let choice: Node | null = el.parentNode;
	while (choice && !is(choice, 'mc:Choice')) choice = choice.parentNode;
	const fallback = kid(choice?.parentNode, 'mc:Fallback');
	if (!choice || !fallback) return [el];
	const drawn: Element[] = [];
	const walk = (node: Element) => {
		for (const child of kids(node)) {
			if (!drawingProperties(child)) continue;
			drawn.push(child);
			walk(child);
		}
	};
	walk(fallback);
	if (drawn.length === 0) return [el];
	const id = drawingProperties(el)?.getAttribute('id');
	// A picture of the one shape there is has an id of its own.
	const alone =
		drawn.length === 1 &&
		el.parentNode === choice &&
		kids(choice).filter((child) => drawingProperties(child)).length === 1;
	const twin =
		drawn.find((copy) => drawingProperties(copy)?.getAttribute('id') === id) ??
		(alone ? drawn[0] : undefined);
	if (!twin || !takes(twin)) {
		throw new PptxFormatError(
			'The slide keeps a second copy of that shape for older versions of PowerPoint, which this edit cannot change, so the two would differ. Change it in PowerPoint instead.',
		);
	}
	return [el, twin];
}

/** Whether a shape has text of its own to set. */
export const hasText = (el: Element): boolean => kid(el, 'p:txBody') !== null;

/** The highest shape id PowerPoint takes. */
const MAX_ID = 2 ** 31 - 1;

/** An id no shape on the slide has yet. */
export function nextShapeId(deck: Deck, part: string): number {
	const used = new Set([
		...below(rootOf(deck.pkg.xml(part)), 'p:cNvPr').map((el) => int(el, 'id')),
		...deck.retiredIds(part),
	]);
	let id = 2;
	for (const n of used) if (n !== null && n >= id && n < MAX_ID) id = n + 1;
	while (used.has(id)) id = id === MAX_ID ? 2 : id + 1;
	return id;
}

const inches = (emu: number) => Math.round((emu / EMU) * 100) / 100;

export function viewShape(deck: Deck, part: string, shape: Shape): ShapeView {
	const { el, rect } = shape;
	const altText = drawingProperties(el)?.getAttribute('descr');
	const paragraphs =
		shape.type === 'diagram'
			? diagramText(deck, part, el)
			: paragraphsOf(kid(el, 'p:txBody'));
	const table =
		shape.type === 'table'
			? kid(el, 'a:graphic', 'a:graphicData', 'a:tbl')
			: null;
	const chart = shape.type === 'chart' ? chartView(deck, part, el) : null;
	return {
		id: shape.id,
		name: shape.name,
		type: shape.type,
		...(paragraphs.length > 0 ? { paragraphs } : {}),
		...(table ? { rows: tableRows(table) } : {}),
		...(chart ? { chart } : {}),
		...(altText ? { altText } : {}),
		...(rect
			? {
					box: {
						x: inches(rect.x),
						y: inches(rect.y),
						width: inches(rect.w),
						height: inches(rect.h),
					},
				}
			: {}),
		...(shape.group !== undefined ? { group: shape.group } : {}),
	};
}

/** The words of a SmartArt diagram, which are in a part of their own. */
function diagramText(deck: Deck, part: string, el: Element): ParagraphView[] {
	const ids = kid(el, 'a:graphic', 'a:graphicData', 'dgm:relIds');
	const data = deck.pkg.target(part, rAttr(ids, 'dm'));
	if (!data) return [];
	return below(rootOf(deck.pkg.xml(data)), 'dgm:pt').flatMap((pt) => {
		const body = kid(pt, 'dgm:t');
		return body ? paragraphsOf(body).filter((p) => p.text) : [];
	});
}

/** The parts that hold the text of a slide's diagrams: the data, and the drawing made from it. */
export function diagramParts(
	deck: Deck,
	part: string,
): { data: string[]; drawings: string[] } {
	const of = (type: string) =>
		deck.pkg
			.relationshipsOf(part)
			.filter((r) => r.type === type && !r.external && deck.pkg.has(r.target))
			.map((r) => r.target);
	return { data: of(REL.diagramData), drawings: of(REL.diagramDrawing) };
}

export { NS };
