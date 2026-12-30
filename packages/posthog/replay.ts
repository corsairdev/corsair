// Reads PostHog session recordings. A recording is a list of rrweb events
// (page snapshots, DOM changes, clicks); this file unpacks them and turns them
// into steps a person or an agent can read.

import { gunzipSync } from 'node:zlib';

/** A page node as rrweb records it. */
export type RecordedNode = {
	id?: number;
	type?: number;
	tagName?: string;
	// unknown: rrweb writes strings, numbers and booleans here, and new kinds in new versions.
	attributes?: Record<string, unknown> | null;
	textContent?: string;
	isStyle?: boolean;
	childNodes?: RecordedNode[];
};

/** A node added to the page, before its sibling `nextId`. */
type RecordedAdd = {
	parentId?: number;
	nextId?: number | null;
	node?: RecordedNode;
};

/** A request as PostHog's network recorder lists it. */
type RecordedRequest = {
	name?: string;
	responseStatus?: number;
	status?: number;
	duration?: number;
	timestamp?: number;
};

/**
 * The fields of rrweb's event payloads that are read here; which ones are set
 * depends on the event. A damaged recording can hold anything in them, so a
 * reader checks a value before relying on it.
 */
export type ReplayData = {
	href?: string;
	node?: RecordedNode;
	source?: number;
	type?: number;
	id?: number;
	x?: number;
	y?: number;
	text?: string;
	isChecked?: boolean;
	adds?: RecordedAdd[];
	removes?: Array<{ id: number }>;
	// unknown: the same attribute values as in RecordedNode.
	attributes?: Array<{ id: number; attributes?: Record<string, unknown> }>;
	texts?: Array<{ id: number; value?: string | null }>;
	tag?: string;
	plugin?: string;
	payload?: {
		href?: string;
		level?: string;
		payload?: string | string[];
		requests?: RecordedRequest[];
	};
};

/** One rrweb event. */
export type ReplayEvent = {
	type: number;
	timestamp: number;
	data?: ReplayData;
	/** Set when PostHog gzipped parts of `data`. */
	cv?: string;
};

export type ReplayPart = {
	/** Events in file order, with the browser tab each one came from. */
	events: Array<{ window_id: string; event: ReplayEvent }>;
	/** Lines or events that could not be read. */
	skipped: number;
};

export type ReplayStep = {
	at: string;
	/** Seconds since the recording started. */
	seconds: number;
	/** Browser tab, numbered in the order the tabs first appear. */
	tab: number;
	type:
		| 'page'
		| 'screen'
		| 'click'
		| 'input'
		| 'tab_hidden'
		| 'tab_visible'
		| 'console'
		| 'request_failed'
		| 'request_slow';
	text?: string;
	element?: string;
	x?: number;
	y?: number;
	status?: number;
	ms?: number;
};

// rrweb's numbers for the event types and sources used here.
const FULL_SNAPSHOT = 2;
const INCREMENTAL = 3;
const META = 4;
const CUSTOM = 5;
const PLUGIN = 6;
const MUTATION = 0;
const MOUSE_INTERACTION = 2;
const INPUT = 5;
const CLICK = 2;
const ELEMENT = 2;
const TEXT = 3;

// For one downloaded range, all its events together. A first snapshot is a few
// MB unpacked, so only a broken or hostile recording comes near this.
const MAX_UNPACKED_BYTES = 96 * 1024 * 1024;
const SLOW_REQUEST_MS = 3000;
const PAGE_TEXT = 400;
const CHANGE_TEXT = 200;
const LABEL_TEXT = 80;

/** What is left of MAX_UNPACKED_BYTES while a range is read. */
type Budget = { left: number };

/**
 * PostHog stores gzipped bytes as a string with one character per byte.
 * unknown: it is a whole payload or one field of it, and the caller knows which.
 */
function unpack(value: string, budget: Budget): unknown {
	if (budget.left < 1) throw new Error('recording range is too large');
	let bytes: Buffer;
	try {
		bytes = gunzipSync(Buffer.from(value, 'latin1'), {
			maxOutputLength: budget.left,
		});
	} catch (error) {
		// Too big for what is left: don't unpack that much again for each event after it.
		if ((error as NodeJS.ErrnoException).code === 'ERR_BUFFER_TOO_LARGE')
			budget.left = 0;
		throw error;
	}
	budget.left -= bytes.length;
	return JSON.parse(bytes.toString('utf8'));
}

const isPacked = (value: unknown): value is string =>
	typeof value === 'string' && value.startsWith('\u001f\u008b');

function unpackEvent(event: ReplayEvent, budget: Budget): ReplayEvent {
	const { cv, ...rest } = event;
	if (!cv) return event;
	// Readers check each field they use, so unpacked JSON is taken as ReplayData.
	if (isPacked(rest.data))
		return { ...rest, data: unpack(rest.data, budget) as ReplayData };
	if (!rest.data || typeof rest.data !== 'object') return rest;
	return {
		...rest,
		data: Object.fromEntries(
			Object.entries(rest.data).map(([key, value]) => [
				key,
				isPacked(value) ? unpack(value, budget) : value,
			]),
		),
	};
}

/** A JSON line as `[window_id, event]`; throws when it is anything else. */
function readLine(line: string): [string, ReplayEvent] {
	// unknown: a line is whatever PostHog sent until the checks below pass.
	const value: unknown = JSON.parse(line);
	const [windowId, event] = Array.isArray(value) ? value : [];
	if (
		typeof windowId !== 'string' ||
		typeof event?.type !== 'number' ||
		!Number.isFinite(event.timestamp)
	)
		throw new Error('not a recording event');
	return [windowId, event];
}

/** Reads one downloaded range: JSON lines of `[window_id, event]`. */
export function readReplayPart(bytes: Uint8Array): ReplayPart {
	const part: ReplayPart = { events: [], skipped: 0 };
	const budget: Budget = { left: MAX_UNPACKED_BYTES };
	for (const line of Buffer.from(bytes).toString('utf8').split('\n')) {
		if (!line.trim()) continue;
		try {
			const [windowId, event] = readLine(line);
			part.events.push({
				window_id: windowId,
				event: unpackEvent(event, budget),
			});
		} catch {
			part.skipped += 1;
		}
	}
	return part;
}

type PageNode = {
	tag?: string;
	// unknown: the values of RecordedNode's attributes.
	attributes: Record<string, unknown>;
	text?: string;
	parent?: number;
	children: number[];
};

const UNSEEN_TAGS = new Set([
	'script',
	'style',
	'noscript',
	'template',
	'head',
]);

const clean = (value: string) => value.replace(/\s+/g, ' ').trim();
const cut = (value: string, max: number) =>
	value.length > max ? `${value.slice(0, max - 1)}…` : value;

/** The page in one tab, rebuilt far enough to name what was clicked. */
class Page {
	private nodes = new Map<number, PageNode>();
	private html?: number;
	/** A node inside an added one had no place on the page. */
	private lostChild = false;

	constructor(private readonly foreign: Set<string>) {}

	get isLoaded(): boolean {
		return this.html !== undefined;
	}

	/** False when a part of the page could not be read. */
	reset(root: RecordedNode): boolean {
		this.nodes.clear();
		this.html = undefined;
		this.lostChild = false;
		return this.add(root) && !this.lostChild;
	}

	/**
	 * Adds the nodes of one change. A child listed before its parent waits for
	 * it. False when some never found their place.
	 */
	addAll(adds: RecordedAdd[]): boolean {
		this.lostChild = false;
		const waiting = new Map<number, RecordedAdd[]>();
		const place = (add: RecordedAdd) => {
			const parent = add.parentId ?? -1;
			if (!this.add(add.node, parent, add.nextId)) {
				const others = waiting.get(parent) ?? [];
				others.push(add);
				waiting.set(parent, others);
				return;
			}
			const id = add.node?.id ?? -1;
			const children = waiting.get(id) ?? [];
			waiting.delete(id);
			children.forEach(place);
		};
		adds.forEach(place);
		return !waiting.size && !this.lostChild;
	}

	/**
	 * Adds a node and everything in it, before `next` when that is given. False
	 * when its parent isn't on the page. That check also keeps this a tree: a
	 * node put inside itself has just been removed, so nothing here can loop.
	 */
	private add(
		node?: RecordedNode,
		parent?: number,
		next?: number | null,
	): boolean {
		if (typeof node?.id !== 'number') return false;
		// A moved node is sent as an add with the id it already had.
		this.remove(node.id);
		if (parent !== undefined && !this.nodes.has(parent)) return false;
		const tag = node.type === ELEMENT ? String(node.tagName) : undefined;
		if (tag === 'html') this.html = node.id;
		this.nodes.set(node.id, {
			tag,
			attributes: node.attributes ?? {},
			text:
				node.type === TEXT &&
				!node.isStyle &&
				typeof node.textContent === 'string'
					? node.textContent
					: undefined,
			parent,
			children: [],
		});
		const siblings = this.nodes.get(parent ?? -1)?.children;
		const before = typeof next === 'number' ? siblings?.indexOf(next) : -1;
		if (before === undefined || before < 0) siblings?.push(node.id);
		else siblings?.splice(before, 0, node.id);
		if (tag && this.isForeign(node.id)) this.foreign.add(this.label(node.id));
		for (const child of node.childNodes ?? [])
			if (!this.add(child, node.id)) this.lostChild = true;
		return true;
	}

	remove(id: number): void {
		const node = this.nodes.get(id);
		if (!node) return;
		const siblings = this.nodes.get(node.parent ?? -1)?.children;
		if (siblings?.includes(id)) siblings.splice(siblings.indexOf(id), 1);
		for (const child of [...node.children]) this.remove(child);
		this.nodes.delete(id);
	}

	setText(id: number, text: string): void {
		const node = this.nodes.get(id);
		if (node) node.text = text;
	}

	// unknown: the values of RecordedNode's attributes.
	setAttributes(id: number, attributes: Record<string, unknown>): void {
		const node = this.nodes.get(id);
		if (node) node.attributes = { ...node.attributes, ...attributes };
	}

	/** An element as a selector would name it. */
	private label(id: number): string {
		const node = this.nodes.get(id);
		const tag = node?.tag;
		const { id: name, class: classes } = node?.attributes ?? {};
		return cut(
			name ? `${tag}#${name}` : classes ? `${tag}.${classes}` : `${tag}`,
			60,
		);
	}

	/** Browsers put only <head> and <body> in <html>; scripts add the rest, nearly always an extension's. */
	private isForeign(id: number): boolean {
		const node = this.nodes.get(id);
		return (
			node?.parent === this.html &&
			this.html !== undefined &&
			node?.tag !== 'head' &&
			node?.tag !== 'body'
		);
	}

	/** The element outside <body> that a node is in, or undefined for the page itself. */
	outside(id: number): string | undefined {
		for (
			let at: number | undefined = id;
			at !== undefined;
			at = this.nodes.get(at)?.parent
		)
			if (this.nodes.get(at)?.tag && this.isForeign(at)) return this.label(at);
		return undefined;
	}

	/** Elements outside <body>, for reading each one's text apart from the page's. */
	outsiders(): number[] {
		const html =
			this.html === undefined ? undefined : this.nodes.get(this.html);
		return (html?.children ?? []).filter(
			(id) => this.nodes.get(id)?.tag && this.isForeign(id),
		);
	}

	/** False inside scripts and styles. */
	private isReadable(id: number): boolean {
		for (
			let at: number | undefined = id;
			at !== undefined;
			at = this.nodes.get(at)?.parent
		) {
			const node = this.nodes.get(at);
			if (!node || UNSEEN_TAGS.has(node.tag ?? '')) return false;
		}
		return true;
	}

	/** Readable text inside a node, in page order. */
	textIn(id: number, max: number): string {
		if (!this.isReadable(id)) return '';
		const parts: string[] = [];
		let length = 0;
		const walk = (at: number) => {
			const node = this.nodes.get(at);
			if (!node || length > max || UNSEEN_TAGS.has(node.tag ?? '')) return;
			// The page's text leaves out what isn't in <body>; that is read on its own.
			if (at !== id && this.isForeign(at)) return;
			if (node.text && clean(node.text)) {
				parts.push(clean(node.text));
				length += node.text.length;
			}
			node.children.forEach(walk);
		};
		walk(id);
		return cut(clean(parts.join(' ')), max);
	}

	pageText(): string {
		return this.html === undefined ? '' : this.textIn(this.html, PAGE_TEXT);
	}

	/** What a person would call an element: its text, or the label it carries. */
	name(id: number): { text?: string; element?: string } {
		const node = this.nodes.get(id);
		if (!node) return {};
		const { attributes } = node;
		const label = [
			this.textIn(id, LABEL_TEXT),
			attributes['aria-label'],
			attributes.placeholder,
			attributes.title,
			attributes.alt,
			attributes.name,
		].find((value) => typeof value === 'string' && clean(value));
		return {
			...(label ? { text: cut(clean(String(label)), LABEL_TEXT) } : {}),
			...(node.tag ? { element: node.tag } : {}),
		};
	}

	/** The button or link around a click, so an icon inside it isn't the answer. */
	control(id: number): number {
		for (
			let at: number | undefined = id;
			at !== undefined;
			at = this.nodes.get(at)?.parent
		) {
			const node = this.nodes.get(at);
			if (!node) break;
			if (
				[
					'a',
					'button',
					'input',
					'select',
					'textarea',
					'label',
					'summary',
				].includes(node.tag ?? '') ||
				node.attributes.role === 'button'
			)
				return at;
		}
		return id;
	}
}

type TabEvent = ReplayPart['events'][number];

/**
 * Tabs whose page changes in these events before any snapshot of it: the page
 * they start from is in an earlier part.
 */
export function tabsWithoutPage(events: TabEvent[]): Set<string> {
	const first = new Map<string, number>();
	for (const { window_id, event } of events)
		if (
			(event.type === FULL_SNAPSHOT || event.type === INCREMENTAL) &&
			!first.has(window_id)
		)
			first.set(window_id, event.type);
	return new Set(
		[...first].filter(([, type]) => type === INCREMENTAL).map(([tab]) => tab),
	);
}

/** One tab's events from its last snapshot on, with the address before it; undefined without one. */
export function sinceLastPage(events: TabEvent[]): TabEvent[] | undefined {
	const at = events.map(({ event }) => event.type).lastIndexOf(FULL_SNAPSHOT);
	if (at < 0) return undefined;
	return events.slice(events[at - 1]?.event.type === META ? at - 1 : at);
}

/**
 * Turns recording events into steps. Feed it parts in order; it keeps each
 * tab's page between them, so clicks can be named by the text on the button.
 */
export class ReplayTimeline {
	readonly steps: ReplayStep[] = [];
	/** Elements outside <body>, nearly always added by a browser extension. */
	readonly foreignElements = new Set<string>();
	/** Page changes that could not be read, because no snapshot of the page came before them. */
	unreadChanges = 0;
	private readonly tabs = new Map<
		string,
		{
			number: number;
			page: Page;
			url?: string;
			/** The last text shown by the page ('') and by each element outside it, so a redraw isn't a step. */
			shown: Map<string, string>;
			input?: { id: number; step: ReplayStep };
		}
	>();

	constructor(private readonly startedAt: number) {}

	/** True once the tab's page is known, so changes to it can be read. */
	knows(windowId: string): boolean {
		return this.tabs.get(windowId)?.page.isLoaded ?? false;
	}

	/**
	 * Throws on an event it can't read. `quiet` follows the page without adding
	 * steps, for events before the first one asked for.
	 */
	add(windowId: string, event: ReplayEvent, quiet = false): void {
		let tab = this.tabs.get(windowId);
		if (!tab) {
			tab = {
				number: this.tabs.size + 1,
				page: new Page(this.foreignElements),
				shown: new Map(),
			};
			this.tabs.set(windowId, tab);
		}
		const { page } = tab;
		const { data } = event;
		// Without these two fields the event says nothing: the caller counts it.
		if (event.type === META && typeof data?.href !== 'string')
			throw new Error('page event without an address');
		if (event.type === FULL_SNAPSHOT && typeof data?.node?.id !== 'number')
			throw new Error('snapshot without a page');
		if (!data) return;

		const time = (at: number) => ({
			at: new Date(at).toISOString(),
			seconds: Math.max(0, Math.round((at - this.startedAt) / 100) / 10),
		});
		const push = (
			type: ReplayStep['type'],
			rest: Partial<ReplayStep> = {},
			at = event.timestamp,
		) => {
			const step: ReplayStep = {
				...time(at),
				tab: tab.number,
				type,
				// One bad number would fail the output check, and every step with it.
				...Object.fromEntries(
					Object.entries(rest).filter(
						([, value]) => typeof value !== 'number' || Number.isFinite(value),
					),
				),
			};
			if (!quiet) this.steps.push(step);
			return step;
		};
		const visit = (url: unknown) => {
			if (typeof url !== 'string' || url === tab.url) return;
			tab.url = url;
			tab.input = undefined;
			push('page', { text: url });
		};

		/** `outside` names the element when the text isn't the page's own. */
		const show = (text: string, outside?: string) => {
			if (text.length < 3 || text === tab.shown.get(outside ?? '')) return;
			tab.shown.set(outside ?? '', text);
			push('screen', { text, ...(outside ? { element: outside } : {}) });
		};

		if (event.type === META) return visit(data.href);

		if (event.type === FULL_SNAPSHOT) {
			const before = page.pageText();
			if (data.node && !page.reset(data.node)) this.unreadChanges += 1;
			const text = page.pageText();
			if (text !== before) show(text);
			for (const id of page.outsiders())
				show(page.textIn(id, CHANGE_TEXT), page.outside(id));
			return;
		}

		if (event.type === CUSTOM) {
			if (data.tag === '$pageview') visit(data.payload?.href);
			if (data.tag === 'window hidden') push('tab_hidden');
			if (data.tag === 'window visible') push('tab_visible');
			return;
		}

		if (event.type === PLUGIN) {
			if (data.plugin === 'rrweb/console@1') {
				const { level, payload } = data.payload ?? {};
				if (level === 'error' || level === 'warn') {
					const text = Array.isArray(payload)
						? payload.join(' ')
						: String(payload ?? '');
					push('console', { text: cut(`${level}: ${clean(text)}`, 300) });
				}
			}
			if (data.plugin === 'rrweb/network@1') {
				for (const request of data.payload?.requests ?? []) {
					const status = request.responseStatus ?? request.status;
					const ms = Number.isFinite(request.duration)
						? Math.round(request.duration ?? 0)
						: 0;
					const failed = typeof status === 'number' && status >= 400;
					if (!failed && ms < SLOW_REQUEST_MS) continue;
					push(
						failed ? 'request_failed' : 'request_slow',
						{
							text: cut(String(request.name ?? ''), 200),
							...(typeof status === 'number' ? { status } : {}),
							ms,
						},
						typeof request.timestamp === 'number'
							? request.timestamp
							: event.timestamp,
					);
				}
			}
			return;
		}

		if (event.type !== INCREMENTAL) return;

		if (data.source === MUTATION) {
			if (!page.isLoaded) {
				this.unreadChanges += 1;
				return;
			}
			for (const removed of data.removes ?? []) page.remove(removed.id);
			const adds = (data.adds ?? []).filter(
				(add) => typeof add?.node?.id === 'number',
			);
			if (!page.addAll(adds)) this.unreadChanges += 1;
			// rrweb lists a new element's children as adds of their own: reading
			// only the outermost ones gives each text once, in page order.
			const ids = new Set(adds.map((add) => add.node?.id));
			const changed: number[] = adds
				.filter((add) => !ids.has(add.parentId))
				.map((add) => add.node?.id ?? -1);
			for (const { id, attributes } of data.attributes ?? [])
				page.setAttributes(id, attributes ?? {});
			for (const { id, value } of data.texts ?? []) {
				page.setText(id, typeof value === 'string' ? value : '');
				changed.push(id);
			}
			const texts = new Map<string | undefined, string[]>();
			for (const id of changed) {
				const outside = page.outside(id);
				const parts = texts.get(outside) ?? [];
				parts.push(page.textIn(id, CHANGE_TEXT));
				texts.set(outside, parts);
			}
			for (const [outside, parts] of texts)
				show(cut(clean(parts.join(' ')), CHANGE_TEXT), outside);
			return;
		}

		if (data.source === MOUSE_INTERACTION && data.type === CLICK) {
			tab.input = undefined;
			push('click', {
				...page.name(page.control(data.id ?? -1)),
				...(typeof data.x === 'number' && typeof data.y === 'number'
					? { x: Math.round(data.x), y: Math.round(data.y) }
					: {}),
			});
			return;
		}

		if (data.source === INPUT && typeof data.id === 'number' && data.id > 0) {
			// One step per field, not one per key.
			const typed = cut(String(data.text ?? ''), LABEL_TEXT);
			if (tab.input?.id === data.id) {
				// The time of the text shown: what came before it stays before it.
				Object.assign(tab.input!.step, {
					text: typed,
					...time(event.timestamp),
				});
				return;
			}
			if (!typed && !data.isChecked) return;
			const { text, element } = page.name(data.id);
			const step = push('input', {
				text: typed,
				element: text ? `${element}: ${text}` : element,
			});
			// A quiet step is never returned, so typing after it starts its own.
			if (!quiet) tab.input = { id: data.id, step };
		}
	}
}
