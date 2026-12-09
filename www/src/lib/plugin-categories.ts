import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export type PluginCategory = { id: string; label: string };

type CategoriesFile = {
	categories: PluginCategory[];
	plugins: Record<string, string>;
};

let cached: CategoriesFile | null = null;

/**
 * scripts/plugin-categories.json, the one list of categories and each plugin's
 * category. The catalog build copies the same values into catalog.json for
 * Hub; this site reads the small source file rather than the 21 MB catalog.
 * The path is spelled out whole so the build packs only this file (see
 * vendor-links.ts and next.config.ts).
 */
export function pluginCategories(): CategoriesFile {
	if (!cached) {
		try {
			const file = JSON.parse(
				readFileSync(
					join(process.cwd(), '..', 'scripts', 'plugin-categories.json'),
					'utf8',
				),
			) as Partial<CategoriesFile>;
			cached = {
				categories: Array.isArray(file.categories) ? file.categories : [],
				plugins: file.plugins ?? {},
			};
		} catch {
			cached = { categories: [], plugins: {} };
		}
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
