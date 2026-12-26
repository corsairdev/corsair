import { PptxPackage, REL } from './package';
import type { PlaceholderKind, Rect, ShapeView } from './shapes';
import {
	diagramParts,
	ownRect,
	placeholderKind,
	placeholderOf,
	shapesOf,
	viewShape,
} from './shapes';
import type { FindOptions } from './text';
import {
	matcher,
	PLACEHOLDER,
	paragraphText,
	replaceInParagraph,
	searchable,
} from './text';
import type { Element } from './xml';
import {
	below,
	int,
	is,
	kid,
	kids,
	PptxFormatError,
	rAttr,
	rootOf,
} from './xml';

/** Most text a call may add to a deck, in characters, all its edits together. */
export const MAX_TEXT_GROWTH = 2_000_000;

export type SlideView = {
	slide: number;
	layout: string;
	title?: string;
	hidden?: boolean;
	shapes: ShapeView[];
	notes?: string;
	comments?: number;
};

/** Where a search looks. */
export type Scope = {
	/** Only these slides, by their parts. The layouts are left out then. */
	slides?: string[];
	notes?: boolean;
};

export type Replacement = FindOptions &
	Scope & { find: string; replace: string };

/** Where a paragraph is: on a slide or in its notes, or in a layout when it is on no slide of its own. */
type Place = {
	/** More than one when slides share a chart or a diagram. */
	slides: string[];
	notes: boolean;
	/** False for the second copy of text PowerPoint keeps twice. */
	counted: boolean;
};

const covers = (scope: Scope, place: Place): boolean =>
	(!scope.slides || place.slides.some((s) => scope.slides?.includes(s))) &&
	(!place.notes || scope.notes !== false);

/** A PowerPoint presentation opened for reading and editing. */
export class Deck {
	readonly pkg: PptxPackage;

	constructor(pkg: PptxPackage) {
		this.pkg = pkg;
	}

	static open(bytes: Uint8Array): Deck {
		const deck = new Deck(PptxPackage.open(bytes));
		deck.slides();
		return deck;
	}

	/** p:presentation, the root of the main part. */
	get root(): Element {
		return rootOf(this.pkg.xml(this.pkg.mainPart));
	}

	touch(): void {
		this.pkg.touch(this.pkg.mainPart);
	}

	/** The slides in order, each by its part name, which stays the same while the deck is edited. */
	slides(): string[] {
		const targets = new Map(
			this.pkg.relationshipsOf(this.pkg.mainPart).map((r) => [r.id, r.target]),
		);
		const list = kid(this.root, 'p:sldIdLst');
		return (list ? kids(list, 'p:sldId') : []).map((el) => {
			const part = targets.get(rAttr(el) ?? '');
			if (!part || !this.pkg.has(part)) {
				throw new PptxFormatError(
					'The presentation lists a slide that is missing from the file, so it is damaged. Open it in PowerPoint, let it repair the file, and save it.',
				);
			}
			return part;
		});
	}

	/** Width and height of the slides. */
	size(): { w: number; h: number } {
		const el = kid(this.root, 'p:sldSz');
		return { w: int(el, 'cx') ?? 9_144_000, h: int(el, 'cy') ?? 6_858_000 };
	}

	/** The slides' masters, in order. */
	masters(): string[] {
		const list = kid(this.root, 'p:sldMasterIdLst');
		return (list ? kids(list, 'p:sldMasterId') : [])
			.map((el) => this.pkg.target(this.pkg.mainPart, rAttr(el)))
			.filter((part) => part !== null);
	}

	/** Every layout, master by master, with its name and type. */
	layouts(): { part: string; name: string; type: string }[] {
		return this.masters().flatMap((master) => {
			const list = kid(rootOf(this.pkg.xml(master)), 'p:sldLayoutIdLst');
			return (list ? kids(list, 'p:sldLayoutId') : []).flatMap((el) => {
				const part = this.pkg.target(master, rAttr(el));
				if (!part) return [];
				return [
					{
						part,
						name: this.nameOf(part),
						type: rootOf(this.pkg.xml(part)).getAttribute('type') ?? '',
					},
				];
			});
		});
	}

	private nameOf(layout: string): string {
		return (
			kid(rootOf(this.pkg.xml(layout)), 'p:cSld')?.getAttribute('name') ?? ''
		);
	}

	layoutOf(slide: string): string | null {
		return this.pkg.related(slide, REL.slideLayout);
	}

	// ── What a shape takes from its layout and master ───────────────────────

	/**
	 * The placeholders a slide's (or layout's) placeholder follows: the one in
	 * the layout with the same idx, then the master's of the same kind.
	 */
	parents(part: string, el: Element): Element[] {
		const ph = placeholderOf(el);
		if (!ph) return [];
		const layout = this.layoutOf(part);
		const onLayout = layout
			? findPlaceholder(rootOf(this.pkg.xml(layout)), ph)
			: null;
		const master = this.pkg.related(layout ?? part, REL.slideMaster);
		const kind = kindName(onLayout ? (placeholderOf(onLayout) ?? ph) : ph);
		const onMaster = master
			? slotsOf(rootOf(this.pkg.xml(master))).byKind.get(kind)
			: undefined;
		return [onLayout, onMaster].filter((sp) => !!sp);
	}

	/** The deck's first accent colour as RRGGBB, when its theme gives it that way. */
	accent(part: string): string | null {
		const master = this.pkg.related(
			this.layoutOf(part) ?? part,
			REL.slideMaster,
		);
		const theme = master ? this.pkg.related(master, REL.theme) : null;
		const color = theme
			? kid(
					rootOf(this.pkg.xml(theme)),
					'a:themeElements',
					'a:clrScheme',
					'a:accent1',
					'a:srgbClr',
				)
			: null;
		return color?.getAttribute('val') ?? null;
	}

	inheritedRect(part: string, el: Element): Rect | null {
		for (const sp of this.parents(part, el)) {
			const rect = ownRect(sp);
			if (rect) return rect;
		}
		return null;
	}

	/**
	 * The paragraph properties a shape's text at `level` takes, nearest first:
	 * its own list style, its layout's, its master's, and the master's style
	 * for that kind of text.
	 */
	levelStyles(part: string, el: Element, level: number): Element[] {
		const ph = placeholderOf(el);
		const lists = [el, ...this.parents(part, el)].map((sp) =>
			kid(sp, 'p:txBody', 'a:lstStyle'),
		);
		const layout = this.layoutOf(part);
		const master = this.pkg.related(layout ?? part, REL.slideMaster);
		const styles = master
			? kid(rootOf(this.pkg.xml(master)), 'p:txStyles')
			: null;
		const kind: PlaceholderKind = ph ? placeholderKind(ph) : 'other';
		lists.push(
			kid(
				styles,
				kind === 'title'
					? 'p:titleStyle'
					: kind === 'body'
						? 'p:bodyStyle'
						: 'p:otherStyle',
			),
		);
		if (!ph) lists.push(kid(this.root, 'p:defaultTextStyle'));
		return lists
			.map((list) => kid(list, `a:lvl${level + 1}pPr`))
			.filter((pPr) => pPr !== null);
	}

	// ── Reading ─────────────────────────────────────────────────────────────

	/** One slide, with its shapes, notes and number of comments. */
	view(part: string, slide: number): SlideView {
		const layout = this.layoutOf(part);
		const shapes = shapesOf(this, part);
		const title = shapes.find((s) => s.type === 'title');
		const text = title
			? below(title.el, 'a:p').map(paragraphText).join(' ').trim()
			: '';
		const notes = this.notes(part);
		const comments = this.commentCount(part);
		return {
			slide,
			layout: layout ? this.nameOf(layout) : '',
			...(text ? { title: text } : {}),
			...(/^(0|false)$/.test(
				rootOf(this.pkg.xml(part)).getAttribute('show') ?? '',
			)
				? { hidden: true }
				: {}),
			shapes: shapes.map((s) => viewShape(this, part, s)),
			...(notes ? { notes } : {}),
			...(comments ? { comments } : {}),
		};
	}

	private commentCount(part: string): number {
		return [REL.comments, REL.threadedComments].reduce((sum, type) => {
			const comments = this.pkg.related(part, type);
			return comments
				? sum + kids(rootOf(this.pkg.xml(comments))).filter(isComment).length
				: sum;
		}, 0);
	}

	/** The body of a slide's notes page that holds the speaker notes. */
	notesBody(part: string): { part: string; body: Element } | null {
		const notes = this.pkg.related(part, REL.notesSlide);
		if (!notes) return null;
		const sp = placeholders(rootOf(this.pkg.xml(notes))).find(
			(el) => placeholderOf(el)?.getAttribute('type') === 'body',
		);
		const body = kid(sp, 'p:txBody');
		return body ? { part: notes, body } : null;
	}

	notes(part: string): string {
		const found = this.notesBody(part);
		return found
			? kids(found.body, 'a:p').map(paragraphText).join('\n').trim()
			: '';
	}

	// ── Finding and replacing ───────────────────────────────────────────────

	private room = MAX_TEXT_GROWTH;

	/**
	 * Takes `characters` from what may still be added, before they are, so
	 * neither one edit that multiplies text nor many small ones can fill the
	 * memory before the deck is saved.
	 */
	reserve(characters: number): void {
		if (characters > this.room) {
			throw new PptxFormatError(
				`That would add more text than one call may: ${MAX_TEXT_GROWTH} characters in all. Split it over several calls.`,
			);
		}
		this.room -= Math.max(0, characters);
	}

	/**
	 * Runs `visit` on every paragraph of the slides, their notes and their
	 * layouts, one part at a time. It returns whether it changed the paragraph.
	 */
	private eachParagraph(visit: (p: Element, place: Place) => boolean): void {
		const run = (
			part: string,
			place: Place,
			skip?: (el: Element) => boolean,
		) => {
			const { paragraphs, fallback } = searchable(
				rootOf(this.pkg.xml(part)),
				skip,
			);
			const again = { ...place, counted: false };
			let changed = false;
			for (const p of paragraphs) if (visit(p, place)) changed = true;
			for (const p of fallback) if (visit(p, again)) changed = true;
			if (changed) this.pkg.touch(part);
		};
		const layouts = new Set<string>();
		const slides = this.slides();
		/** The slides each chart and diagram part is on: one that slides share is searched once. */
		const users = new Map<string, string[]>();
		const partsOf = (slide: string) => {
			const { data, drawings } = diagramParts(this, slide);
			const charts = this.pkg
				.relationshipsOf(slide)
				.filter((r) => r.type === REL.chart && this.pkg.has(r.target))
				.map((r) => r.target);
			return { data, drawings, charts };
		};
		for (const slide of slides) {
			const { data, drawings, charts } = partsOf(slide);
			for (const part of new Set([...data, ...drawings, ...charts]))
				users.set(part, [...(users.get(part) ?? []), slide]);
		}
		for (const slide of slides) {
			const on = { slides: [slide], notes: false, counted: true };
			run(slide, on);
			const { data, drawings, charts } = partsOf(slide);
			const shared = (part: string, counted: boolean) => {
				const on = users.get(part);
				if (on) run(part, { slides: on, notes: false, counted });
				users.delete(part);
			};
			for (const part of [...data, ...charts]) shared(part, true);
			for (const part of drawings) shared(part, data.length === 0);
			const notes = this.pkg.related(slide, REL.notesSlide);
			if (notes) run(notes, { ...on, notes: true });
			const layout = this.layoutOf(slide);
			if (layout) layouts.add(layout);
			// One slide at a time: a deck's slides are never all in memory at once.
			this.pkg.settle();
		}
		for (const layout of [...layouts]) {
			const master = this.pkg.related(layout, REL.slideMaster);
			if (master) layouts.add(master);
		}
		// "Click to add title" is a prompt, not text on the slides.
		for (const layout of layouts)
			run(
				layout,
				{ slides: [], notes: false, counted: true },
				(el) => is(el, 'p:sp') && placeholderOf(el) !== null,
			);
		this.pkg.settle();
	}

	/**
	 * Makes replacements in the order given, all in one walk through the deck.
	 * `count` is what a reader sees replaced; text only an older version of
	 * PowerPoint shows can change without it.
	 */
	replaceAll(list: Replacement[]): { count: number; changed: boolean }[] {
		const done = list.map(() => ({ count: 0, changed: false }));
		const patterns = list.map((r) => matcher(r.find, r));
		this.eachParagraph((p, place) => {
			let changed = false;
			list.forEach((r, i) => {
				if (!covers(r, place)) return;
				this.checkShared(r, place, p, patterns[i] as RegExp);
				const n = replaceInParagraph(p, patterns[i] as RegExp, (match) => {
					this.reserve(r.replace.length - match[0].length);
					return r.replace;
				});
				if (n === 0) return;
				changed = true;
				const entry = done[i];
				if (!entry) return;
				entry.changed = true;
				if (place.counted) entry.count += n;
			});
			return changed;
		});
		return done;
	}

	/** Refuses to change a chart or diagram for one slide when a slide that was not named shows the same one. */
	private checkShared(
		{ slides }: Scope,
		place: Place,
		p: Element,
		pattern: RegExp,
	): void {
		if (!slides || place.slides.every((slide) => slides.includes(slide)))
			return;
		pattern.lastIndex = 0;
		if (!pattern.test(paragraphText(p))) return;
		const order = this.slides();
		const numbers = place.slides.map((slide) => order.indexOf(slide) + 1);
		throw new PptxFormatError(
			`Slides ${numbers.join(', ')} share one chart or diagram with that text, so it cannot change on some of them only. Name all of them, or leave slides out.`,
		);
	}

	/** Replaces every match of `find`, and returns how many there were. */
	replaceText(
		find: string,
		replace: string,
		options: FindOptions & Scope = {},
	): number {
		return this.replaceAll([{ ...options, find, replace }])[0]?.count ?? 0;
	}

	/** Every distinct {{placeholder}} name in the deck. */
	placeholders(): string[] {
		const found = new Set<string>();
		this.eachParagraph((p) => {
			for (const match of paragraphText(p).matchAll(PLACEHOLDER)) {
				const name = (match[1] ?? '').trim();
				if (name) found.add(name);
			}
			return false;
		});
		return [...found];
	}

	/**
	 * Fills placeholders in one pass, so a value that itself contains
	 * "{{other}}" stays as written. A name may be given with its braces.
	 */
	fillPlaceholders(values: Record<string, string>): {
		filled: Record<string, number>;
		notFound: string[];
		changed: boolean;
	} {
		let changed = false;
		const wanted = new Map<
			string,
			{ name: string; value: string; count: number }
		>();
		for (const [name, value] of Object.entries(values)) {
			const key = name.replace(/^\s*\{\{|\}\}\s*$/g, '').trim();
			if (wanted.has(key)) {
				throw new PptxFormatError(
					'Two of the values are for the same placeholder. Give each name once.',
				);
			}
			wanted.set(key, { name, value, count: 0 });
		}
		this.eachParagraph(
			(p, { counted }) =>
				replaceInParagraph(p, PLACEHOLDER, (match) => {
					const entry = wanted.get((match[1] ?? '').trim());
					if (!entry) return null;
					this.reserve(entry.value.length - match[0].length);
					if (counted) entry.count += 1;
					changed = true;
					return entry.value;
				}) > 0,
		);
		const all = [...wanted.values()];
		return {
			filled: Object.fromEntries(
				all.filter((e) => e.count > 0).map((e) => [e.name, e.count]),
			),
			notFound: all.filter((e) => e.count === 0).map((e) => e.name),
			changed,
		};
	}

	/** The slide's own creation id, which threaded comments name it by. Shapes can have one too. */
	creationId(part: string): Element | null {
		const list = kid(rootOf(this.pkg.xml(part)), 'p:cSld', 'p:extLst');
		return list ? (below(list, 'p14:creationId')[0] ?? null) : null;
	}

	private readonly retiredShapes = new Map<string, Set<number>>();

	/**
	 * The ids of shapes deleted from a slide since the deck was opened. None is
	 * given to a new shape, so an id from a read never comes to mean another one.
	 */
	retiredIds(part: string): Set<number> {
		const ids = this.retiredShapes.get(part) ?? new Set<number>();
		this.retiredShapes.set(part, ids);
		return ids;
	}

	private readonly media: { bytes: Uint8Array; part: string }[] = [];

	/** The part for a picture. One already added in this call, a logo on every slide say, is kept once. */
	mediaPart(bytes: Uint8Array, extension: string): string {
		const same = this.media.find(
			(m) =>
				m.bytes === bytes ||
				(m.bytes.byteLength === bytes.byteLength &&
					m.bytes.every((byte, i) => byte === bytes[i])),
		);
		if (same && this.pkg.has(same.part)) return same.part;
		const part = this.pkg.newName(`ppt/media/image.${extension}`);
		this.pkg.addMedia(part, bytes, `image/${extension}`);
		this.media.push({ bytes, part });
		return part;
	}

	/** p:spTree, which holds a slide's shapes. */
	tree(part: string): Element {
		const tree = kid(rootOf(this.pkg.xml(part)), 'p:cSld', 'p:spTree');
		if (!tree) throw new PptxFormatError('The slide has no shape tree.');
		return tree;
	}

	save(): Uint8Array {
		return this.pkg.save();
	}
}

export function isComment(el: Element): boolean {
	return is(el, 'p:cm') || is(el, 'p188:cm');
}

/** The placeholders at the top of a slide, layout or master. */
export function placeholders(root: Element): Element[] {
	const tree = kid(root, 'p:cSld', 'p:spTree');
	return (tree ? kids(tree) : []).filter((el) => placeholderOf(el) !== null);
}

/** A master has one title and one body, whatever the layouts call theirs. */
function kindName(ph: Element): string {
	const kind = placeholderKind(ph);
	return kind === 'other' ? (ph.getAttribute('type') ?? '') : kind;
}

type SlotIndex = { byIdx: Map<string, Element>; byKind: Map<string, Element> };
/** The placeholders of layouts and masters by what a slide's name them with, kept while the part is in memory. */
const indexes = new WeakMap<Element, SlotIndex>();

function slotsOf(root: Element): SlotIndex {
	const known = indexes.get(root);
	if (known) return known;
	const index: SlotIndex = { byIdx: new Map(), byKind: new Map() };
	for (const el of placeholders(root)) {
		const ph = placeholderOf(el) as Element;
		const idx = ph.getAttribute('idx');
		if (idx && !index.byIdx.has(idx)) index.byIdx.set(idx, el);
		if (!index.byKind.has(kindName(ph))) index.byKind.set(kindName(ph), el);
	}
	indexes.set(root, index);
	return index;
}

/** The layout placeholder a slide's one belongs to: the same idx, or for a title the title. */
function findPlaceholder(layout: Element, ph: Element): Element | null {
	const { byIdx, byKind } = slotsOf(layout);
	return (
		byIdx.get(ph.getAttribute('idx') ?? '') ?? byKind.get(kindName(ph)) ?? null
	);
}
