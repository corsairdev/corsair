// Placement of a plugin in docs/docs.json. Split out of
// generate-plugin-docs.ts so it can be tested.

import type {
	DocsAnchor,
	DocsGroup,
	DocsNavEntry,
	DocsTab,
} from './api-docs-split.ts';

/**
 * Where a new plugin goes in a list that is mostly, not strictly, alphabetical.
 * main has entries out of place (2Captcha filed under T as twocaptcha, a group
 * renamed in place), so "before the first larger key" or "after the last
 * smaller key" both follow a stray entry to the wrong letter. This picks the
 * gap with the fewest entries on the wrong side of it: larger keys before
 * it plus smaller keys after it. Ties go to the earliest gap.
 */
export function navInsertIndex(keys: string[], key: string): number {
	const collator = new Intl.Collator(undefined, {
		sensitivity: 'base',
		numeric: true,
	});
	const compare = (other: string) => collator.compare(other, key);
	let misplaced = keys.filter((other) => compare(other) < 0).length;
	let best = 0;
	let bestMisplaced = misplaced;
	keys.forEach((other, index) => {
		const order = compare(other);
		if (order > 0) misplaced += 1;
		if (order < 0) misplaced -= 1;
		if (misplaced < bestMisplaced) {
			bestMisplaced = misplaced;
			best = index + 1;
		}
	});
	return best;
}

/** A category from scripts/plugin-categories.json. */
export type PluginCategory = { id: string; label: string };

/** The Plugins tab's first anchor: the plugin guides. */
export const PLUGINS_OVERVIEW_ANCHOR = 'Overview';

/** Sidebar icons (Font Awesome) for the Plugins tab's category anchors. */
const CATEGORY_ICONS: Record<string, string> = {
	ai: 'sparkles',
	chat: 'comments',
	email: 'envelope',
	calendar: 'calendar',
	projects: 'list-check',
	docs: 'book',
	files: 'folder',
	crm: 'handshake',
	marketing: 'bullhorn',
	social: 'share-nodes',
	support: 'headset',
	developer: 'code',
	cloud: 'cloud',
	databases: 'database',
	analytics: 'chart-line',
	web: 'globe',
	commerce: 'cart-shopping',
	finance: 'credit-card',
	hr: 'users',
	design: 'palette',
	forms: 'clipboard-list',
	security: 'shield-halved',
	health: 'heart-pulse',
	travel: 'map-location-dot',
	entertainment: 'music',
	home: 'house-signal',
	data: 'table',
	education: 'graduation-cap',
	other: 'puzzle-piece',
};

function pagesOf(entry: DocsNavEntry): string[] {
	if (typeof entry === 'string') return [entry];
	return (entry.pages ?? []).flatMap(pagesOf);
}

/** The plugin a Plugins-tab entry belongs to, from its `plugins/<id>/` pages. */
export function navEntryPluginId(entry: DocsNavEntry): string | undefined {
	for (const page of pagesOf(entry)) {
		const m = /^plugins\/([^/]+)\//.exec(page);
		if (m) return m[1];
	}
	return undefined;
}

/** A plugin entry's sort key: its group title, or its page's plugin id. */
export function navEntrySortKey(entry: DocsNavEntry): string {
	if (typeof entry === 'string') return navEntryPluginId(entry) ?? entry;
	return entry.group;
}

function categoryAnchor(category: PluginCategory): DocsAnchor {
	return {
		anchor: category.label,
		icon: CATEGORY_ICONS[category.id] ?? 'puzzle-piece',
		groups: [{ group: category.label, pages: [] }],
	};
}

/**
 * Turns a Plugins tab of two groups (Overview, then every plugin in one
 * "Plugins" group) into anchors: Overview, then one per category with that
 * category's plugins. Mintlify renders the whole sidebar of a page's tab, or
 * of its anchor when the tab has anchors, before the page's content. With
 * every plugin in one sidebar that was ~1 MB on each plugin page at 1,094
 * plugins (12-09), growing ~1 KB per plugin, and Googlebot reads only the
 * first 2 MB. A tab already in anchors is left as it is.
 */
export function groupPluginsTabByCategory(
	tab: DocsTab,
	categories: PluginCategory[],
	categoryOf: (pluginId: string) => string | undefined,
): void {
	if (!tab.groups) return;
	const overview = tab.groups.filter((g) => g.group !== 'Plugins');
	const plugins = tab.groups.find((g) => g.group === 'Plugins')?.pages ?? [];
	tab.anchors = [
		{ anchor: PLUGINS_OVERVIEW_ANCHOR, icon: 'compass', groups: overview },
	];
	tab.groups = undefined;
	for (const entry of plugins) {
		const pluginId = navEntryPluginId(entry);
		if (!pluginId) continue;
		placePluginInCategory(
			tab,
			pluginId,
			entry,
			categoryOf(pluginId),
			categories,
		);
	}
}

/**
 * Puts a plugin's entry in its category's anchor of the Plugins tab, at its
 * alphabetical place, and takes it out of any other category (a plugin whose
 * category changed). An existing entry in the right category keeps its place.
 * A category with no anchor yet gets one, in scripts/plugin-categories.json
 * order; an unknown or missing category goes under "other".
 */
export function placePluginInCategory(
	tab: DocsTab,
	pluginId: string,
	entry: DocsNavEntry,
	categoryId: string | undefined,
	categories: PluginCategory[],
): void {
	const anchors = (tab.anchors ??= []);
	const category =
		categories.find((c) => c.id === categoryId) ??
		categories.find((c) => c.id === 'other') ??
		categories[categories.length - 1];
	if (!category) throw new Error('No plugin categories');

	const isCategoryAnchor = (a: DocsAnchor) =>
		a.anchor !== PLUGINS_OVERVIEW_ANCHOR && !a.href;
	let kept = false;
	for (const anchor of anchors.filter(isCategoryAnchor)) {
		for (const group of anchor.groups ?? []) {
			const at = group.pages.findIndex((e) => navEntryPluginId(e) === pluginId);
			if (at === -1) continue;
			if (anchor.anchor === category.label && !kept) {
				group.pages[at] = entry;
				kept = true;
			} else {
				group.pages.splice(at, 1);
			}
		}
	}
	// A category left empty by a move goes away with its last plugin.
	tab.anchors = anchors.filter(
		(a) =>
			!isCategoryAnchor(a) || (a.groups ?? []).some((g) => g.pages.length > 0),
	);
	if (kept) return;

	let anchor = tab.anchors.find((a) => a.anchor === category.label);
	if (!anchor) {
		anchor = categoryAnchor(category);
		const rank = (a: DocsAnchor) =>
			a.anchor === PLUGINS_OVERVIEW_ANCHOR
				? -1
				: categories.findIndex((c) => c.label === a.anchor);
		const mine = categories.indexOf(category);
		const at = tab.anchors.findIndex((a) => rank(a) > mine);
		tab.anchors.splice(at === -1 ? tab.anchors.length : at, 0, anchor);
	}
	const groups = (anchor.groups ??= []);
	let group: DocsGroup | undefined = groups[0];
	if (!group) {
		group = { group: category.label, pages: [] };
		groups.push(group);
	}
	group.pages.splice(
		navInsertIndex(group.pages.map(navEntrySortKey), navEntrySortKey(entry)),
		0,
		entry,
	);
}
