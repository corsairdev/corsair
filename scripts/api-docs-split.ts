// Splits a plugin's API or webhooks reference across several pages when one
// page would be too big. Split out of generate-plugin-docs.ts so it can be
// tested.
//
// Two limits, both measured on docs.corsair.dev (Mintlify) on 12-09:
// - Render time grows with line count, about 10 s per 80,000 lines. Every API
//   page over ~125,000 lines timed out or returned 500 (aws, stripe, baserow,
//   github, elasticsearch, twitter).
// - Googlebot reads only the first 2 MB of a page's HTML (Google, March 2026).
//   A page in the Plugins tab spends ~1 MB of that on the sidebar before its
//   content starts; a page in a plugin's own reference tab, ~0.1 MB. MDX size
//   is a poor guide to the content's HTML size (4x to 11x, mostly by tables,
//   accordions and headings), so pages are sized by `estimateHtmlBytes`.

/** A page is split when it would pass either limit. */
export type ApiPageLimits = { maxLines: number; maxHtmlBytes: number };

/**
 * A page in the Plugins tab: `api.mdx`, `webhooks.mdx`, and the index of a
 * split reference. 0.7 MB of content after ~1.05 MB of sidebar, with room for
 * the estimate to be 1.2x short.
 */
export const API_PAGE_LIMITS: ApiPageLimits = {
	maxLines: 10_000,
	maxHtmlBytes: 700_000,
};

/** A page of a split reference, in the plugin's own tab (~0.1 MB sidebar). */
export const SPLIT_PAGE_LIMITS: ApiPageLimits = {
	maxLines: 10_000,
	maxHtmlBytes: 1_500_000,
};

/**
 * Rough size of the HTML Mintlify renders for a stretch of generated MDX.
 * Weights fitted on the API pages of the PR preview on 12-09 (content from
 * `id="content-area"` to the footer); on pages over 50 KB the real size was
 * 0.74x to 1.12x the estimate. Every line costs its own bytes; on top of
 * that a table row costs ~50 bytes, a `text` line ~43, a heading ~2.5 KB
 * (anchor link and copy button), an accordion ~4.3 KB, and each highlighted
 * token in a `ts` block ~150.
 */
export function estimateHtmlBytes(text: string): number {
	let html = 0;
	let fence: 'text' | 'code' | undefined;
	for (const line of text.split('\n')) {
		if (line.startsWith('```')) {
			if (fence) fence = undefined;
			else fence = line.startsWith('```text') ? 'text' : 'code';
			continue;
		}
		if (fence === 'code') {
			html += 150 * (line.match(TS_TOKEN) ?? []).length;
			continue;
		}
		html += Buffer.byteLength(line, 'utf8') + 1;
		if (fence === 'text') html += 43;
		else if (line.startsWith('|')) html += 50;
		else if (line.startsWith('#')) html += 2_500;
		else if (line.startsWith('<Accordion ')) html += 4_300;
	}
	return html;
}

const TS_TOKEN = /[A-Za-z_$][\w$]*|\d+|"[^"]*"|'[^']*'|[^\s\w]/g;

/** One operation's rendered reference. */
export type ApiDocSection = {
	/** Resource key: the part of the short path before the first dot. */
	group: string;
	/** The rest of the short path, e.g. `create` or `items.list`. */
	method: string;
	/** Rendered MDX for the operation. */
	text: string;
};

/** One page of a split reference: a resource, or one part of a big resource. */
export type ApiDocPage = {
	/** File name under `docs/plugins/<id>/api/`, without `.mdx`. */
	slug: string;
	group: string;
	/** 1-based; `parts` is 1 when the resource fits on one page. */
	part: number;
	parts: number;
	sections: ApiDocSection[];
};

export function textSize(text: string): { lines: number; html: number } {
	let lines = 1;
	for (let i = 0; i < text.length; i++) {
		if (text.charCodeAt(i) === 10) lines += 1;
	}
	return { lines, html: estimateHtmlBytes(text) };
}

export function fitsOnePage(text: string, limits: ApiPageLimits): boolean {
	const { lines, html } = textSize(text);
	return lines <= limits.maxLines && html <= limits.maxHtmlBytes;
}

/** `paymentIntents` → `payment-intents`, `test_helpers` → `test-helpers`. */
export function groupSlug(group: string): string {
	const slug = group
		.replace(/([a-z0-9])([A-Z])/g, '$1-$2')
		.replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
	return slug || 'operations';
}

/**
 * The id Mintlify gives a heading: lowercased, with dots and spaces turned
 * into dashes (`redemptions.acceptMany` → `redemptions-acceptmany`,
 * `Auto Dismissed` → `auto-dismissed`). Underscores stay. Checked against
 * live pages on 12-09.
 */
export function headingAnchor(heading: string): string {
	return heading
		.toLowerCase()
		.replace(/[.\s]/g, '-')
		.replace(/[^a-z0-9_-]+/g, '');
}

/**
 * Anchors for headings in page order. Mintlify gives a repeated id `-2`, `-3`,
 * … in order of appearance.
 */
export function pageAnchors(headings: string[]): string[] {
	const seen = new Map<string, number>();
	return headings.map((h) => {
		const base = headingAnchor(h);
		const n = (seen.get(base) ?? 0) + 1;
		seen.set(base, n);
		return n === 1 ? base : `${base}-${n}`;
	});
}

/**
 * One page per resource, in the order the sections come in (the caller sorts
 * them). A resource over the limits is cut into numbered parts at operation
 * boundaries; an operation over the limits by itself gets a part of its own.
 */
export function planApiPages(
	sections: ApiDocSection[],
	limits: ApiPageLimits,
): ApiDocPage[] {
	const groups = new Map<string, ApiDocSection[]>();
	for (const s of sections) {
		const list = groups.get(s.group);
		if (list) list.push(s);
		else groups.set(s.group, [s]);
	}

	const used = new Set<string>();
	const uniqueSlug = (base: string): string => {
		// `api/index.mdx` would clash with `api.mdx` for the URL /api.
		let slug = base === 'index' ? 'index-operations' : base;
		for (let n = 2; used.has(slug); n++) slug = `${base}-${n}`;
		used.add(slug);
		return slug;
	};

	const pages: ApiDocPage[] = [];
	for (const [group, list] of groups) {
		const chunks: ApiDocSection[][] = [];
		let current: ApiDocSection[] = [];
		let lines = 0;
		let html = 0;
		for (const s of list) {
			const size = textSize(s.text);
			if (
				current.length > 0 &&
				(lines + size.lines > limits.maxLines ||
					html + size.html > limits.maxHtmlBytes)
			) {
				chunks.push(current);
				current = [];
				lines = 0;
				html = 0;
			}
			current.push(s);
			lines += size.lines;
			html += size.html;
		}
		if (current.length > 0) chunks.push(current);

		const base = groupSlug(group);
		chunks.forEach((chunk, i) => {
			pages.push({
				slug: uniqueSlug(chunks.length === 1 ? base : `${base}-part-${i + 1}`),
				group,
				part: i + 1,
				parts: chunks.length,
				sections: chunk,
			});
		});
	}
	return pages;
}

/**
 * The first sentence of an operation description, cut to `max` characters at
 * a word boundary. Works on the raw text, before MDX escaping, so a cut never
 * splits an escape sequence.
 */
export function shortSummary(
	description: string | undefined,
	max = 140,
): string {
	if (!description) return '';
	const oneLine = description.replace(/\s+/g, ' ').trim();
	const sentence = /^(.+?[.!?])(?:\s|$)/.exec(oneLine)?.[1] ?? oneLine;
	if (sentence.length <= max) return sentence;
	const cut = sentence.slice(0, max);
	const space = cut.lastIndexOf(' ');
	return `${(space > max / 2 ? cut.slice(0, space) : cut).replace(/[\s,;:]+$/, '')}…`;
}

/**
 * A "full type" block longer than this is cut at a line. The biggest ran to
 * 467 KB (baserow's automation node output type), past the page limit on its
 * own, and nobody reads 10,000 lines of type in a docs page. 30 KB is about
 * 900 lines.
 */
export const TYPE_BLOCK_MAX_BYTES = 30_000;

export function capTypeBlock(
	text: string,
	maxBytes = TYPE_BLOCK_MAX_BYTES,
): string {
	if (Buffer.byteLength(text, 'utf8') <= maxBytes) return text;
	const lines = text.split('\n');
	let bytes = 0;
	let kept = 0;
	for (const line of lines) {
		const size = Buffer.byteLength(line, 'utf8') + 1;
		if (bytes + size > maxBytes) break;
		bytes += size;
		kept += 1;
	}
	// One line longer than the limit (a long literal union): cut inside it.
	const head =
		kept === 0
			? `${lines[0]!.slice(0, maxBytes)} …`
			: lines.slice(0, kept).join('\n');
	const rest = lines.length - Math.max(kept, 1);
	const more =
		rest > 0
			? `${rest.toLocaleString('en-US')} more line${rest === 1 ? '' : 's'}. `
			: '';
	return `${head}\n… ${more}The plugin package's TypeScript types have the full type.`;
}

/** A `docs.json` navigation entry: a page path or a group of entries. */
export type DocsNavEntry = string | { group: string; pages: DocsNavEntry[] };

export type DocsGroup = { group: string; pages: DocsNavEntry[] };

/** A sidebar section, or with `href` only, a link at the top of the sidebar. */
export type DocsAnchor = {
	anchor: string;
	icon?: string;
	href?: string;
	groups?: DocsGroup[];
};

/** A tab holds groups or anchors, not both. */
export type DocsTab = {
	tab: string;
	hidden?: boolean;
	searchable?: boolean;
	groups?: DocsGroup[];
	anchors?: DocsAnchor[];
};

export type DocsJson = { navigation: { tabs: DocsTab[] } };

/** Every page path in a nav entry, nested groups included. */
export function navEntryPages(entry: DocsNavEntry): string[] {
	if (typeof entry === 'string') return [entry];
	if (entry && typeof entry === 'object' && Array.isArray(entry.pages)) {
		return entry.pages.flatMap(navEntryPages);
	}
	return [];
}

function tabPages(tab: DocsTab): string[] {
	const groups = [
		...(tab.groups ?? []),
		...(tab.anchors ?? []).flatMap((a) => a.groups ?? []),
	];
	return groups.flatMap((g) => (g.pages ?? []).flatMap(navEntryPages));
}

/** The hidden tab that holds a plugin's `api/<slug>` and `webhooks/<slug>` pages. */
export function isPluginReferenceTab(tab: DocsTab, pluginId?: string): boolean {
	const prefix = new RegExp(
		`^plugins/${pluginId ?? '[^/]+'}/(api|sign-in|webhooks)/`,
	);
	const pages = tabPages(tab);
	return (
		tab.hidden === true &&
		pages.length > 0 &&
		pages.every((p) => prefix.test(p))
	);
}

/** The pages of a split reference, as slugs in order. */
export type ReferenceSubpages = {
	api: string[];
	webhooks: string[];
	/** Pages under `sign-in/`: the operations a sign-in has instead. */
	signIn?: string[];
};

/**
 * Puts the pages of a split API or webhooks reference in a hidden tab of
 * their own, one per plugin, with `searchable: true` so they stay in the
 * sitemap, site search, llms.txt and search engines. Not under the plugin in
 * the Plugins tab: Mintlify renders that tab's whole sidebar (~1 MB of HTML on
 * 12-09) before the content of every page in it, and Googlebot reads only the
 * first 2 MB. A page in the plugin's own tab gets a sidebar of just these
 * pages, under a link back to the plugin's overview. Plugin reference tabs
 * come after the other tabs, in alphabetical order; an existing one keeps its
 * place. No pages removes the plugin's tab.
 */
export function syncPluginReferenceTab(
	doc: DocsJson,
	pluginId: string,
	displayTitle: string,
	subpages: ReferenceSubpages,
	insertIndex: (keys: string[], key: string) => number,
): void {
	const tabs = doc.navigation.tabs;
	const existing = tabs.findIndex((t) => isPluginReferenceTab(t, pluginId));
	if (existing !== -1) tabs.splice(existing, 1);

	const groups: DocsGroup[] = [];
	if (subpages.api.length > 0) {
		groups.push({
			group: 'API',
			pages: subpages.api.map((s) => `plugins/${pluginId}/api/${s}`),
		});
	}
	if (subpages.signIn?.length) {
		groups.push({
			group: 'With a sign-in',
			pages: subpages.signIn.map((s) => `plugins/${pluginId}/sign-in/${s}`),
		});
	}
	if (subpages.webhooks.length > 0) {
		groups.push({
			group: 'Webhooks',
			pages: subpages.webhooks.map((s) => `plugins/${pluginId}/webhooks/${s}`),
		});
	}
	if (groups.length === 0) return;

	const tab: DocsTab = {
		tab: `${displayTitle} reference`,
		hidden: true,
		searchable: true,
		anchors: [
			{
				anchor: `Back to ${displayTitle}`,
				icon: 'arrow-left',
				href: `/plugins/${pluginId}/overview`,
			},
			{ anchor: `${displayTitle} reference`, icon: 'book-open', groups },
		],
	};
	let at = existing;
	if (at === -1) {
		const first = tabs.findIndex((t) => isPluginReferenceTab(t));
		const start = first === -1 ? tabs.length : first;
		at =
			start +
			insertIndex(
				tabs.slice(start).map((t) => t.tab),
				tab.tab,
			);
	}
	tabs.splice(at, 0, tab);
}
