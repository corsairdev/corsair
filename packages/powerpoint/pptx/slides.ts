import type { Deck } from './deck';
import { placeholders } from './deck';
import type { Picture } from './images';
import { addPicture, containIn } from './images';
import type { Paragraph } from './markdown';
import { readMarkdown } from './markdown';
import { CONTENT_TYPE, REL } from './package';
import type { Rect } from './shapes';
import {
	drawingProperties,
	EMU,
	nextShapeId,
	ownRect,
	placeholderKind,
	placeholderOf,
} from './shapes';
import { addTable } from './tables';
import { NOTES_MASTER, NOTES_SLIDE } from './template';
import { bodyHolds, clearBody } from './text';
import type { TextStyle } from './write';
import {
	fitText,
	plain,
	textHeight,
	textOnly,
	writeBody,
	writeText,
} from './write';
import type { Document, Element } from './xml';
import {
	below,
	insertAfter,
	insertBeforeAny,
	int,
	kid,
	kids,
	make,
	NS,
	ownerDoc,
	PptxFormatError,
	rAttr,
	relationshipIds,
	removeNode,
	rootOf,
	XML_HEAD,
} from './xml';

export type SlideContent = {
	layout?: string;
	title?: string;
	subtitle?: string;
	body?: string;
	rightBody?: string;
	table?: string[][];
	image?: { picture: Picture; altText?: string };
	notes?: string;
};

const GAP = EMU / 4;

// ── The list of slides ────────────────────────────────────────────────────

const AFTER_SLIDE_LIST = [
	'p:sldSz',
	'p:notesSz',
	'p:embeddedFontLst',
	'p:custShowLst',
	'p:photoAlbum',
	'p:custDataLst',
	'p:kinsoku',
	'p:defaultTextStyle',
	'p:modifyVerifier',
	'p:extLst',
] as const;

/** The p:sldId of a slide: its entry in the deck's list. */
function entryOf(deck: Deck, part: string): Element {
	const rel = deck.pkg
		.relationshipsOf(deck.pkg.mainPart)
		.filter((r) => r.type === REL.slide && r.target === part)
		.map((r) => r.id);
	const list = kid(deck.root, 'p:sldIdLst');
	const entry = (list ? kids(list, 'p:sldId') : []).find((el) =>
		rel.includes(rAttr(el) ?? ''),
	);
	if (!entry) throw new PptxFormatError('That slide is not in the deck.');
	return entry;
}

/** Puts an entry after another slide, or first when `after` is null. */
function place(deck: Deck, entry: Element, after: string | null): void {
	let list = kid(deck.root, 'p:sldIdLst');
	if (!list) {
		list = make(ownerDoc(deck.root), 'p:sldIdLst');
		insertBeforeAny(deck.root, list, AFTER_SLIDE_LIST);
	}
	if (after === null) list.insertBefore(entry, list.firstChild);
	else insertAfter(entry, entryOf(deck, after));
	keepSections(deck, entry.getAttribute('id') ?? '');
	deck.touch();
}

/**
 * Rewrites the deck's sections to match the order of its slides. The slide
 * that was added or moved joins the section of the one before it.
 */
function keepSections(deck: Deck, placed?: string): void {
	const sections = below(deck.root, 'p14:section');
	if (sections.length === 0) return;
	const home = new Map<string, number>();
	sections.forEach((section, i) => {
		for (const el of below(section, 'p14:sldId'))
			home.set(el.getAttribute('id') ?? '', i);
	});
	if (placed) home.delete(placed);
	const members: string[][] = sections.map(() => []);
	let current = 0;
	const list = kid(deck.root, 'p:sldIdLst');
	for (const el of list ? kids(list, 'p:sldId') : []) {
		const id = el.getAttribute('id') ?? '';
		current = home.get(id) ?? current;
		members[current]?.push(id);
	}
	sections.forEach((section, i) => {
		const doc = ownerDoc(section);
		let ids = kid(section, 'p14:sldIdLst');
		if (!ids) {
			ids = make(doc, 'p14:sldIdLst');
			section.insertBefore(ids, section.firstChild);
		}
		while (ids.firstChild) ids.removeChild(ids.firstChild);
		for (const id of members[i] ?? [])
			ids.appendChild(make(doc, 'p14:sldId', { id }));
	});
}

/** Lists a new slide part in the deck. */
function enlist(deck: Deck, part: string, after: string | null): void {
	const rel = deck.pkg.relate(deck.pkg.mainPart, REL.slide, part);
	const list = kid(deck.root, 'p:sldIdLst');
	const used = new Set(
		(list ? kids(list, 'p:sldId') : []).map((el) => int(el, 'id') ?? 0),
	);
	// Slide ids start at 256, and layouts' ids at 2^31.
	let id = Math.max(255, ...used) + 1;
	if (id >= 2 ** 31) for (id = 256; used.has(id); ) id += 1;
	place(deck, make(ownerDoc(deck.root), 'p:sldId', { id, 'r:id': rel }), after);
}

export function moveSlide(
	deck: Deck,
	part: string,
	after: string | null,
): boolean {
	const order = deck.slides();
	const at = order.indexOf(part);
	if (after === part || (order[at - 1] ?? null) === after) return false;
	const entry = entryOf(deck, part);
	removeNode(entry);
	place(deck, entry, after);
	return true;
}

/** Deletes a slide with everything only it used: its notes, pictures, charts and comments. */
export function deleteSlide(deck: Deck, part: string): void {
	const { pkg } = deck;
	const before = pkg.reachable();
	const entry = entryOf(deck, part);
	const rel = rAttr(entry) ?? '';
	// A link or button elsewhere that jumps here would point at nothing. The
	// outline view lists slides too, so every part is looked at.
	for (const other of before) {
		if (other === part || other === pkg.mainPart) continue;
		for (const r of pkg.relationshipsOf(other)) {
			if (r.external || r.target !== part) continue;
			// The slide's own notes go with it.
			if (pkg.related(part, REL.notesSlide) === other) continue;
			removeUses(rootOf(pkg.xml(other)), r.id);
			pkg.touch(other);
			pkg.unrelate(other, r.id);
		}
	}
	const shows = kid(deck.root, 'p:custShowLst');
	for (const el of shows ? below(shows, 'p:sld') : [])
		if (rAttr(el) === rel) removeNode(el);
	removeNode(entry);
	keepSections(deck);
	deck.touch();
	pkg.unrelate(pkg.mainPart, rel);
	prune(deck, before);
}

/** Removes every element that names relationship `id`. */
function removeUses(root: Element, id: string): void {
	for (const el of kids(root)) {
		let names = false;
		for (let i = 0; i < el.attributes.length; i += 1) {
			const attr = el.attributes.item(i);
			if (attr?.namespaceURI === NS.r && attr.value === id) names = true;
		}
		if (names) removeNode(el);
		else removeUses(el, id);
	}
}

/** Removes the parts that were in use before and no longer are. */
export function prune(deck: Deck, before: Set<string>): void {
	const now = deck.pkg.reachable();
	for (const part of before) if (!now.has(part)) deck.pkg.remove(part);
}

/** What a copied slide shares with the original. The rest, charts and notes for instance, is copied with it. */
const SHARED = new Set<string>([
	REL.slide,
	REL.slideLayout,
	REL.slideMaster,
	REL.notesMaster,
	REL.theme,
	REL.image,
	REL.audio,
	REL.video,
	REL.media,
]);
const DROPPED = new Set<string>([REL.comments, REL.threadedComments]);

/** Copies a slide and puts the copy after `after`. Its comments stay with the original. */
export function duplicateSlide(
	deck: Deck,
	part: string,
	after: string | null,
): string {
	const { pkg } = deck;
	const copies = new Map<string, string>();
	const copy = (from: string): string => {
		const to = pkg.newName(from);
		copies.set(from, to);
		pkg.copyPart(from, to);
		for (const r of pkg.relationshipsOf(to)) {
			if (r.external) continue;
			if (DROPPED.has(r.type)) {
				pkg.unrelate(to, r.id);
				continue;
			}
			// Notes point back at their slide: at the copy, for the copy's.
			const known = copies.get(r.target);
			if (known) pkg.retarget(to, r.id, known);
			else if (!SHARED.has(r.type) && pkg.has(r.target))
				pkg.retarget(to, r.id, copy(r.target));
		}
		return to;
	};
	const slide = copy(part);
	deck
		.creationId(slide)
		?.setAttribute(
			'val',
			String(crypto.getRandomValues(new Uint32Array(1))[0]),
		);
	pkg.touch(slide);
	enlist(deck, slide, after);
	return slide;
}

// ── A new slide ───────────────────────────────────────────────────────────

type Layout = {
	part: string;
	name: string;
	type: string;
	title: Element | null;
	subtitle: Element | null;
	/** The slots for text, tables and pictures, in reading order. */
	bodies: { el: Element; rect: Rect }[];
};

function describeLayout(
	deck: Deck,
	layout: { part: string; name: string; type: string },
): Layout {
	const all = placeholders(rootOf(deck.pkg.xml(layout.part)));
	const type = (el: Element) =>
		placeholderOf(el)?.getAttribute('type') ?? 'obj';
	const bodies = all.flatMap((el) => {
		const ph = placeholderOf(el) as Element;
		if (placeholderKind(ph) !== 'body' || type(el) === 'subTitle') return [];
		const rect = ownRect(el) ?? deck.inheritedRect(layout.part, el);
		return rect ? [{ el, rect }] : [];
	});
	return {
		...layout,
		title: all.find((el) => /^(title|ctrTitle)$/.test(type(el))) ?? null,
		subtitle: all.find((el) => type(el) === 'subTitle') ?? null,
		bodies,
	};
}

/** The layout for a new slide: the one asked for, or the one made for this kind of content. */
function pickLayout(
	deck: Deck,
	content: SlideContent,
	columns: number,
	neighbour: string | undefined,
): Layout {
	const all = deck.layouts();
	if (all.length === 0)
		throw new PptxFormatError('The presentation has no slide layouts.');
	if (content.layout !== undefined) {
		const wanted = content.layout.trim().toLowerCase();
		const found = all.find((l) => l.name.toLowerCase() === wanted);
		if (found) return describeLayout(deck, found);
		throw new PptxFormatError(
			`The presentation has no layout with that name. It has: ${[...new Set(all.map((l) => l.name))].join(', ')}.`,
		);
	}
	// A deck can hold several designs: stay with the one of the slide before.
	const design = (part: string | null | undefined) =>
		part ? deck.pkg.related(part, REL.slideMaster) : null;
	const current = design(neighbour ? deck.layoutOf(neighbour) : null);
	const near = all.filter((l) => design(l.part) === current);
	const pool = near.length > 0 ? near : all;
	const opening =
		content.subtitle !== undefined || (columns === 0 && !neighbour);
	const types = opening
		? ['title', 'secHead']
		: columns === 0
			? ['titleOnly']
			: columns === 2
				? ['twoObj', 'obj', 'tx']
				: ['obj', 'tx'];
	for (const type of types) {
		const found = pool.find((l) => l.type === type);
		if (found) return describeLayout(deck, found);
	}
	// A company template often names no types: go by the slots each layout has.
	const known = pool.map((l) => describeLayout(deck, l));
	const titled = known.filter((l) => l.title || content.title === undefined);
	return (
		titled.find((l) =>
			opening
				? l.subtitle !== null
				: !l.subtitle && l.bodies.length === columns,
		) ??
		titled.find((l) => l.bodies.length >= columns) ??
		titled[0] ??
		(known[0] as Layout)
	);
}

/** The space kept free at the edges when the layout says nothing, as a part of the slide's width. */
const MARGIN = 0.06;
/** The least height content can be put in, as a part of the slide's. */
const LEAST_ROOM = 0.08;

function looseTitleRect(deck: Deck): Rect {
	const { w, h } = deck.size();
	const margin = Math.round(w * MARGIN);
	return {
		x: margin,
		y: Math.round(h * 0.06),
		w: w - 2 * margin,
		h: Math.round(h * 0.14),
	};
}

const slotRect = (deck: Deck, layout: Layout, slot: Element): Rect | null =>
	ownRect(slot) ?? deck.inheritedRect(layout.part, slot);

const area = (rect: Rect) => rect.w * rect.h;

/** Where content goes: the layout's largest slots, or the space under the title. */
function regionsOf(
	deck: Deck,
	layout: Layout,
	columns: number,
	above: (Rect | null)[],
): { el: Element | null; rect: Rect }[] {
	const slots = [...layout.bodies]
		.sort((a, b) => area(b.rect) - area(a.rect))
		.slice(0, columns)
		.sort((a, b) => a.rect.x - b.rect.x || a.rect.y - b.rect.y);
	if (columns === 0 || slots.length === columns) return slots;
	const only = slots[0];
	const size = deck.size();
	const margin = Math.round(size.w * MARGIN);
	const bottoms = above.flatMap((rect) => (rect ? [rect.y + rect.h] : []));
	const top = bottoms.length > 0 ? Math.max(...bottoms) + GAP / 2 : margin;
	if (!only && size.h - top - margin < size.h * LEAST_ROOM) {
		throw new PptxFormatError(
			`The layout "${layout.name}" has no room for content under its title. Name another layout.`,
		);
	}
	const whole = only?.rect ?? {
		x: margin,
		y: top,
		w: size.w - 2 * margin,
		h: size.h - top - margin,
	};
	if (columns < 2) return [{ el: null, rect: whole }];
	const w = Math.floor((whole.w - GAP) / 2);
	return [
		{ el: only?.el ?? null, rect: { ...whole, w } },
		{ el: null, rect: { ...whole, x: whole.x + w + GAP, w } },
	];
}

/** Adds a slide with content and returns its part, and whether its text fits. */
export function addSlide(
	deck: Deck,
	content: SlideContent,
	after: string | null,
): { part: string; fits: boolean } {
	const { pkg } = deck;
	for (const text of [
		content.title,
		content.subtitle,
		content.body,
		content.rightBody,
		content.notes,
	])
		deck.reserve(text?.length ?? 0);
	let table = content.table;
	const text: Paragraph[] = [];
	for (const block of content.body ? readMarkdown(content.body) : []) {
		if (block.type === 'text') text.push(...block.paragraphs);
		else if (table) {
			throw new PptxFormatError(
				'A slide takes one table. Put the others on slides of their own, or add them with addTable.',
			);
		} else table = block.rows;
	}
	const right = content.rightBody ? textOnly(content.rightBody) : null;
	if (right && (table || content.image)) {
		throw new PptxFormatError(
			'rightBody fills the right half of the slide, so it cannot go with a table or an image.',
		);
	}
	if (table && content.image) {
		throw new PptxFormatError(
			'A slide takes a table or an image. Add the other one afterwards, with its own box.',
		);
	}
	// Only an opening slide has a place under the title for it. Beside other
	// content it is the first line, unless the layout asked for has the place.
	let { subtitle } = content;
	const fuller = text.length > 0 || right || table || content.image;
	const hasPlace =
		content.layout !== undefined &&
		pickLayout(deck, content, 0, undefined).subtitle !== null;
	if (subtitle !== undefined && fuller && !hasPlace) {
		text.unshift(...plain(subtitle));
		subtitle = undefined;
	}
	const hasText = text.length > 0;
	const columns =
		right || (hasText && content.image)
			? 2
			: hasText || table || content.image
				? 1
				: 0;
	const order = deck.slides();
	const neighbour = after ?? order[0];
	const layout = pickLayout(deck, { ...content, subtitle }, columns, neighbour);
	/** Decks with only blank layouts exist: the title is then a text box where one would be. */
	const looseTitle =
		content.title !== undefined && !layout.title && content.layout === undefined
			? looseTitleRect(deck)
			: null;
	const missing = (what: string) =>
		new PptxFormatError(
			`The layout "${layout.name}" has no place for a ${what}. Leave it out or name another layout.`,
		);
	if (content.title !== undefined && !layout.title && !looseTitle)
		throw missing('title');

	const part = pkg.newName(order[0] ?? 'ppt/slides/slide1.xml');
	pkg.addXml(part, BLANK_SLIDE, CONTENT_TYPE.slide);
	pkg.relate(part, REL.slideLayout, layout.part);
	const checks: boolean[] = [];
	const put = (slot: Element, paragraphs: Paragraph[], rect?: Rect) => {
		const el = addPlaceholder(deck, part, slot, rect);
		writeText(deck, part, el, paragraphs);
		checks.push(fitText(deck, part, el));
	};
	if (content.title !== undefined && layout.title)
		put(layout.title, plain(content.title));
	if (content.title !== undefined && looseTitle) {
		const { el } = addTextBox(
			deck,
			part,
			[{ level: 0, runs: [{ text: content.title, bold: true }] }],
			looseTitle,
			{ size: 28 },
		);
		checks.push(fitText(deck, part, el));
	}
	let free = layout;
	/** What the content has to stay below: the title, and a subtitle under it. */
	const above: (Rect | null)[] = [
		looseTitle ?? (layout.title ? slotRect(deck, layout, layout.title) : null),
	];
	if (subtitle !== undefined) {
		const slot = layout.subtitle ?? layout.bodies[0]?.el;
		if (!slot) throw missing('subtitle');
		free = {
			...layout,
			bodies: layout.bodies.filter((b) => b.el !== slot),
		};
		put(slot, plain(subtitle));
		above.push(slotRect(deck, layout, slot));
	}
	const [first, second] = regionsOf(deck, free, columns, above);
	const write = (
		region: { el: Element | null; rect: Rect },
		paragraphs: Paragraph[],
	) => {
		if (region.el) put(region.el, paragraphs, region.rect);
		else {
			const { el } = addTextBox(deck, part, paragraphs, region.rect, {});
			checks.push(fitText(deck, part, el));
		}
	};
	if (first && hasText) {
		const rect = { ...first.rect };
		if (table) {
			// The text keeps the height it needs, and the table takes the rest.
			const needs = text.length * 0.42 * EMU + 0.1 * EMU;
			rect.h = Math.round(Math.min(needs, first.rect.h * 0.5));
		}
		write({ el: first.el, rect }, text);
		if (table) {
			const top = rect.h + GAP / 2;
			checks.push(
				addTable(deck, part, deck.tree(part), table, {
					...first.rect,
					y: first.rect.y + top,
					h: first.rect.h - top,
				}).fits,
			);
		}
	} else if (first && table)
		checks.push(addTable(deck, part, deck.tree(part), table, first.rect).fits);
	if (second && right) write(second, right);
	const pictureRegion = second ?? first;
	if (content.image && pictureRegion) {
		const { picture, altText } = content.image;
		const rect = containIn(picture, pictureRegion.rect);
		// Beside text, the picture starts where the text does.
		if (hasText) rect.y = pictureRegion.rect.y;
		addPicture(deck, part, deck.tree(part), picture, rect, altText);
	}
	copyFooters(deck, part, layout.part, neighbour);
	enlist(deck, part, after);
	if (content.notes) setNotes(deck, part, content.notes);
	return { part, fits: checks.every(Boolean) };
}

const BLANK_SLIDE = `${XML_HEAD}<p:sld xmlns:a="${NS.a}" xmlns:r="${NS.r}" xmlns:p="${NS.p}"><p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>`;

function transform(el: Element, rect: Rect): Element {
	const doc = ownerDoc(el);
	return make(doc, 'a:xfrm', {}, [
		make(doc, 'a:off', { x: rect.x, y: rect.y }),
		make(doc, 'a:ext', { cx: rect.w, cy: rect.h }),
	]);
}

/**
 * Whether a layout leaves its text slots without an idx, as LibreOffice's do.
 * PowerPoint cannot tell then which slot a shape on the slide fills, and
 * gives it no place and no font.
 */
function isLoose(layout: Element): boolean {
	return placeholders(layout).some((el) => {
		const ph = placeholderOf(el);
		return !!ph && placeholderKind(ph) === 'body' && !ph.getAttribute('idx');
	});
}

/** A paragraph whose look is the one the slot's own first paragraph shows. */
function sampleOf(slot: Element, doc: Document): Element | null {
	const p = kid(slot, 'p:txBody', 'a:p');
	const font = kid(p, 'a:r', 'a:rPr') ?? kid(p, 'a:endParaRPr');
	if (!p || !font) return null;
	const rPr = make(doc, 'a:rPr');
	for (const name of ['sz', 'b', 'i', 'spc']) {
		const value = font.getAttribute(name);
		if (value) rPr.setAttribute(name, value);
	}
	for (const name of ['a:solidFill', 'a:latin'] as const) {
		const el = kid(font, name);
		if (el) rPr.appendChild(doc.importNode(el, true));
	}
	const pPr = kid(p, 'a:pPr');
	return make(doc, 'a:p', {}, [
		pPr ? doc.importNode(pPr, true) : null,
		make(doc, 'a:r', {}, [rPr, make(doc, 'a:t')]),
	]);
}

/** A shape that fills a slot of the slide's layout, and so takes its place and look from there. */
function addPlaceholder(
	deck: Deck,
	part: string,
	slot: Element,
	rect?: Rect,
): Element {
	const tree = deck.tree(part);
	const doc = ownerDoc(tree);
	const from = placeholderOf(slot) as Element;
	const ph = make(doc, 'p:ph');
	for (const name of ['type', 'orient', 'sz', 'idx']) {
		const value = from.getAttribute(name);
		if (value) ph.setAttribute(name, value);
	}
	const id = nextShapeId(deck, part);
	const loose = isLoose(rootOf(ownerDoc(slot)));
	const el = make(doc, 'p:sp', {}, [
		make(doc, 'p:nvSpPr', {}, [
			make(doc, 'p:cNvPr', {
				id,
				name: drawingProperties(slot)?.getAttribute('name') || `Text ${id}`,
			}),
			make(doc, 'p:cNvSpPr', {}, [make(doc, 'a:spLocks', { noGrp: 1 })]),
			make(doc, 'p:nvPr', {}, [ph]),
		]),
		make(doc, 'p:spPr'),
		make(doc, 'p:txBody', {}, [
			make(doc, 'a:bodyPr'),
			make(doc, 'a:lstStyle'),
			loose ? sampleOf(slot, doc) : null,
		]),
	]);
	tree.appendChild(el);
	const place = rect ?? (loose ? ownRect(slot) : null);
	const own = loose ? null : deck.inheritedRect(part, el);
	const same =
		own &&
		place &&
		own.x === place.x &&
		own.y === place.y &&
		own.w === place.w &&
		own.h === place.h;
	if (place && !same) kid(el, 'p:spPr')?.appendChild(transform(el, place));
	return el;
}

/** A text box. With no height given, it is as tall as its text. */
export function addTextBox(
	deck: Deck,
	part: string,
	paragraphs: Paragraph[],
	rect: Omit<Rect, 'h'> & { h?: number },
	style: TextStyle,
): { id: number; el: Element } {
	const tree = deck.tree(part);
	const doc = ownerDoc(tree);
	const id = nextShapeId(deck, part);
	const spPr = make(doc, 'p:spPr');
	const el = make(doc, 'p:sp', {}, [
		make(doc, 'p:nvSpPr', {}, [
			make(doc, 'p:cNvPr', { id, name: `TextBox ${id}` }),
			make(doc, 'p:cNvSpPr', { txBox: 1 }),
			make(doc, 'p:nvPr'),
		]),
		spPr,
		make(doc, 'p:txBody', {}, [
			make(doc, 'a:bodyPr', { wrap: 'square', rtlCol: 0 }, [
				make(doc, rect.h === undefined ? 'a:spAutoFit' : 'a:normAutofit'),
			]),
			make(doc, 'a:lstStyle'),
		]),
	]);
	tree.appendChild(el);
	writeText(deck, part, el, paragraphs, style);
	const h = rect.h ?? textHeight(deck, part, el, rect.w);
	for (const child of [
		transform(el, { ...rect, h }),
		make(doc, 'a:prstGeom', { prst: 'rect' }, [make(doc, 'a:avLst')]),
		make(doc, 'a:noFill'),
	])
		spPr.appendChild(child);
	return { id, el };
}

const FOOTERS = ['dt', 'ftr', 'sldNum'];

/**
 * Gives a new slide the date, footer and slide number its neighbours show:
 * from a slide with the same layout, or else from the one before it.
 */
function copyFooters(
	deck: Deck,
	part: string,
	layout: string,
	neighbour: string | undefined,
): void {
	const model =
		deck.slides().find((slide) => deck.layoutOf(slide) === layout) ?? neighbour;
	if (!model) return;
	const type = (el: Element) => placeholderOf(el)?.getAttribute('type') ?? '';
	const slots = placeholders(rootOf(deck.pkg.xml(layout)));
	const tree = deck.tree(part);
	for (const el of placeholders(rootOf(deck.pkg.xml(model)))) {
		if (!FOOTERS.includes(type(el))) continue;
		const slot = slots.find((s) => type(s) === type(el));
		// A link or picture in a footer names a relationship the new slide does not have.
		if (!slot || relationshipIds(el).size > 0) continue;
		const copy = ownerDoc(tree).importNode(el, true) as Element;
		drawingProperties(copy)?.setAttribute(
			'id',
			String(nextShapeId(deck, part)),
		);
		const idx = placeholderOf(slot)?.getAttribute('idx');
		if (idx) placeholderOf(copy)?.setAttribute('idx', idx);
		tree.appendChild(copy);
	}
}

// ── Speaker notes ─────────────────────────────────────────────────────────

/** Replaces a slide's speaker notes. Empty text clears them. */
export function setNotes(deck: Deck, part: string, text: string): void {
	const { pkg } = deck;
	let found = deck.notesBody(part);
	if (!found) {
		if (!text) return;
		if (pkg.related(part, REL.notesSlide)) {
			throw new PptxFormatError(
				"That slide's notes page has no text area. Add one in PowerPoint (View, Notes Page) first.",
			);
		}
		const master = notesMaster(deck);
		const notes = pkg.newName('ppt/notesSlides/notesSlide1.xml');
		pkg.addXml(notes, NOTES_SLIDE, CONTENT_TYPE.notesSlide);
		pkg.relate(notes, REL.notesMaster, master);
		pkg.relate(notes, REL.slide, part);
		pkg.relate(part, REL.notesSlide, notes);
		found = deck.notesBody(part);
	}
	if (!found) return;
	if (bodyHolds(found.body).length > 0) {
		throw new PptxFormatError(
			'Those notes hold a field PowerPoint fills in, such as a date, or an equation, which new notes would remove. Change their words with replaceText instead.',
		);
	}
	clearBody(found.body);
	writeBody(deck, found.part, found.body, plain(text));
}

/** The master every notes page needs, added to a deck that has none. */
function notesMaster(deck: Deck): string {
	const { pkg } = deck;
	const existing = pkg.related(pkg.mainPart, REL.notesMaster);
	if (existing) return existing;
	const slides = deck.masters()[0];
	const theme = slides ? pkg.related(slides, REL.theme) : null;
	if (!theme) throw new PptxFormatError('The presentation has no theme.');
	const ownTheme = pkg.newName(theme);
	pkg.copyPart(theme, ownTheme);
	const part = pkg.newName('ppt/notesMasters/notesMaster1.xml');
	pkg.addXml(part, NOTES_MASTER, CONTENT_TYPE.notesMaster);
	pkg.relate(part, REL.theme, ownTheme);
	const doc = ownerDoc(deck.root);
	insertBeforeAny(
		deck.root,
		make(doc, 'p:notesMasterIdLst', {}, [
			make(doc, 'p:notesMasterId', {
				'r:id': pkg.relate(pkg.mainPart, REL.notesMaster, part),
			}),
		]),
		['p:handoutMasterIdLst', 'p:sldIdLst', ...AFTER_SLIDE_LIST],
	);
	deck.touch();
	return part;
}
