// Reads PostHog session recordings. A recording is a list of rrweb events
// (page snapshots, DOM changes, clicks); this file unpacks them and turns them
// into steps a person or an agent can read.

import { gunzipSync } from 'node:zlib';

/** One rrweb event. `data` depends on `type`, so it is read field by field. */
export type ReplayEvent = {
	type: number;
	timestamp: number;
	// Any rrweb payload; every reader below checks the fields it uses.
	data?: any;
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

// A first snapshot is a few MB unpacked; this only stops a broken or hostile one.
const MAX_UNPACKED_BYTES = 64 * 1024 * 1024;
const SLOW_REQUEST_MS = 3000;
const PAGE_TEXT = 400;
const CHANGE_TEXT = 200;
const LABEL_TEXT = 80;

/** PostHog stores gzipped bytes as a string with one character per byte. */
function unpack(value: string): unknown {
	return JSON.parse(
		gunzipSync(Buffer.from(value, 'latin1'), {
			maxOutputLength: MAX_UNPACKED_BYTES,
		}).toString('utf8'),
	);
}

const isPacked = (value: unknown): value is string =>
	typeof value === 'string' && value.startsWith('\u001f\u008b');

function unpackEvent(event: ReplayEvent): ReplayEvent {
	const { cv, ...rest } = event;
	if (!cv) return event;
	if (isPacked(rest.data)) return { ...rest, data: unpack(rest.data) };
	if (!rest.data || typeof rest.data !== 'object') return rest;
	return {
		...rest,
		data: Object.fromEntries(
			Object.entries(rest.data).map(([key, value]) => [
				key,
				isPacked(value) ? unpack(value) : value,
			]),
		),
	};
}

/** Reads one downloaded range: JSON lines of `[window_id, event]`. */
export function readReplayPart(bytes: Uint8Array): ReplayPart {
	const part: ReplayPart = { events: [], skipped: 0 };
	for (const line of Buffer.from(bytes).toString('utf8').split('\n')) {
		if (!line.trim()) continue;
		try {
			const [windowId, event] = JSON.parse(line) as [string, ReplayEvent];
			part.events.push({ window_id: windowId, event: unpackEvent(event) });
		} catch {
			part.skipped += 1;
		}
	}
	return part;
}

type PageNode = {
	tag?: string;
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

	constructor(private readonly foreign: Set<string>) {}

	reset(root: any): void {
		this.nodes.clear();
		this.html = undefined;
		this.add(root);
	}

	/** Adds a node and everything in it, before `next` when that is given. */
	add(node: any, parent?: number, next?: number | null): void {
		if (typeof node?.id !== 'number') return;
		// A moved node is sent as an add with the id it already had.
		this.remove(node.id);
		const tag = node.type === ELEMENT ? String(node.tagName) : undefined;
		if (tag === 'html') this.html = node.id;
		this.nodes.set(node.id, {
			tag,
			attributes: node.attributes ?? {},
			text: node.type === TEXT && !node.isStyle ? node.textContent : undefined,
			parent,
			children: [],
		});
		const siblings = this.nodes.get(parent ?? -1)?.children;
		const before = siblings?.indexOf(next ?? -1) ?? -1;
		siblings?.splice(before < 0 ? siblings.length : before, 0, node.id);
		// Browsers only put <head> and <body> in <html>: the rest is an extension's.
		if (tag && this.isForeign(node.id)) {
			const { id, class: name } = node.attributes ?? {};
			this.foreign.add(
				cut(id ? `${tag}#${id}` : name ? `${tag}.${name}` : tag, 60),
			);
		}
		for (const child of node.childNodes ?? []) this.add(child, node.id);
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

	setAttributes(id: number, attributes: Record<string, unknown>): void {
		const node = this.nodes.get(id);
		if (node) node.attributes = { ...node.attributes, ...attributes };
	}

	private isForeign(id: number): boolean {
		const node = this.nodes.get(id);
		return (
			node?.parent === this.html &&
			this.html !== undefined &&
			node?.tag !== 'head' &&
			node?.tag !== 'body'
		);
	}

	/** False for scripts, styles and anything a browser extension put on the page. */
	private isPageText(id: number): boolean {
		for (
			let at: number | undefined = id;
			at !== undefined;
			at = this.nodes.get(at)?.parent
		) {
			const node = this.nodes.get(at);
			if (!node || UNSEEN_TAGS.has(node.tag ?? '') || this.isForeign(at))
				return false;
		}
		return true;
	}

	/** Readable text inside a node, in page order. */
	textIn(id: number, max: number): string {
		if (!this.isPageText(id)) return '';
		const parts: string[] = [];
		let length = 0;
		const walk = (at: number) => {
			const node = this.nodes.get(at);
			if (!node || length > max || UNSEEN_TAGS.has(node.tag ?? '')) return;
			if (this.isForeign(at)) return;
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

/**
 * Turns recording events into steps. Feed it parts in order; it keeps each
 * tab's page between them, so clicks can be named by the text on the button.
 */
export class ReplayTimeline {
	readonly steps: ReplayStep[] = [];
	/** Elements a browser extension added next to the page itself. */
	readonly foreignElements = new Set<string>();
	private readonly tabs = new Map<
		string,
		{
			number: number;
			page: Page;
			url?: string;
			/** The last text shown, so a redraw of it isn't a step. */
			screen?: string;
			input?: { id: number; step: ReplayStep };
		}
	>();

	constructor(private readonly startedAt: number) {}

	add(windowId: string, event: ReplayEvent): void {
		let tab = this.tabs.get(windowId);
		if (!tab) {
			tab = {
				number: this.tabs.size + 1,
				page: new Page(this.foreignElements),
			};
			this.tabs.set(windowId, tab);
		}
		const { page } = tab;
		const { data } = event;
		if (!data) return;

		const push = (
			type: ReplayStep['type'],
			rest: Partial<ReplayStep> = {},
			at = event.timestamp,
		) => {
			const step: ReplayStep = {
				at: new Date(at).toISOString(),
				seconds: Math.max(0, Math.round((at - this.startedAt) / 100) / 10),
				tab: tab.number,
				type,
				...rest,
			};
			this.steps.push(step);
			return step;
		};
		const visit = (url: unknown) => {
			if (typeof url !== 'string' || url === tab.url) return;
			tab.url = url;
			tab.input = undefined;
			push('page', { text: url });
		};

		const show = (text: string) => {
			if (text === tab.screen) return;
			tab.screen = text;
			push('screen', { text });
		};

		if (event.type === META) return visit(data.href);

		if (event.type === FULL_SNAPSHOT) {
			const before = page.pageText();
			page.reset(data.node);
			const text = page.pageText();
			if (text && text !== before) show(text);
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
					const ms = Math.round(request.duration ?? 0);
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
			for (const removed of data.removes ?? []) page.remove(removed.id);
			const adds = (data.adds ?? []).filter(
				(add: any) => typeof add?.node?.id === 'number',
			);
			for (const { parentId, nextId, node } of adds)
				page.add(node, parentId, nextId);
			// rrweb lists a new element's children as adds of their own: reading
			// only the outermost ones gives each text once, in page order.
			const ids = new Set(adds.map((add: any) => add.node.id));
			const changed: number[] = adds
				.filter((add: any) => !ids.has(add.parentId))
				.map((add: any) => add.node.id);
			for (const { id, attributes } of data.attributes ?? [])
				page.setAttributes(id, attributes ?? {});
			for (const { id, value } of data.texts ?? []) {
				page.setText(id, value ?? '');
				changed.push(id);
			}
			const text = clean(
				changed.map((id) => page.textIn(id, CHANGE_TEXT)).join(' '),
			);
			if (text.length > 2) show(cut(text, CHANGE_TEXT));
			return;
		}

		if (data.source === MOUSE_INTERACTION && data.type === CLICK) {
			tab.input = undefined;
			push('click', {
				...page.name(page.control(data.id)),
				...(typeof data.x === 'number'
					? { x: Math.round(data.x), y: Math.round(data.y) }
					: {}),
			});
			return;
		}

		if (data.source === INPUT && typeof data.id === 'number' && data.id > 0) {
			// One step per field, not one per key.
			const typed = cut(String(data.text ?? ''), LABEL_TEXT);
			if (tab.input?.id === data.id) {
				tab.input!.step.text = typed;
				return;
			}
			if (!typed && !data.isChecked) return;
			const { text, element } = page.name(data.id);
			tab.input = {
				id: data.id,
				step: push('input', {
					text: typed,
					element: text ? `${element}: ${text}` : element,
				}),
			};
		}
	}
}
