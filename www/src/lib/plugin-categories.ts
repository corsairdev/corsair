import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export type PluginCategory = { id: string; label: string };

type CategoriesFile = {
	categories: PluginCategory[];
	plugins: Record<string, string>;
};

let cached: CategoriesFile | null = null;

function readCategories(file: string): Partial<CategoriesFile> | null {
	try {
		return JSON.parse(readFileSync(file, 'utf8')) as Partial<CategoriesFile>;
	} catch {
		return null;
	}
}

/**
 * Each plugin's category. explorer/data/categories.json is what the catalog
 * build resolved (a plugin-docs.yaml `category:` over the map);
 * scripts/plugin-categories.json is the map itself, which fills in until the
 * catalog bot has written the resolved file. Both are small, so the site never
 * parses the 21 MB catalog for this. Paths are spelled out whole so the build
 * packs only these files (see vendor-links.ts and next.config.ts).
 */
export function pluginCategories(): CategoriesFile {
	if (!cached) {
		const map = readCategories(
			join(process.cwd(), '..', 'scripts', 'plugin-categories.json'),
		);
		const resolved = readCategories(
			join(process.cwd(), '..', 'explorer', 'data', 'categories.json'),
		);
		cached = {
			// The map is the list of categories (ids, labels, order); the resolved
			// file only mirrors it and can lag until the catalog bot reruns.
			categories: Array.isArray(map?.categories)
				? map.categories
				: Array.isArray(resolved?.categories)
					? resolved.categories
					: [],
			plugins: { ...(map?.plugins ?? {}), ...(resolved?.plugins ?? {}) },
		};
	}
	return cached;
}

/** The category a plugin is filed under; "other" when the map has none. */
export function categoryOf(pluginId: string): string {
	return pluginCategories().plugins[pluginId] ?? 'other';
}

/** A category's label, for a plugin's page. */
export function categoryLabel(categoryId: string): string | null {
	return (
		pluginCategories().categories.find((c) => c.id === categoryId)?.label ??
		null
	);
}
