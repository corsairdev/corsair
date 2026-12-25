import { cache } from 'react';
import type { IntegrationListItem } from '@/lib/integrations-listing';
import {
	countByCategory,
	orderIntegrations,
	toListItem,
} from '@/lib/integrations-listing';
import type { PluginCategory } from '@/lib/plugin-categories';
import { categoryOf, pluginCategories } from '@/lib/plugin-categories';
import { catalogFileIntegrations } from '@/server/catalog-file-integrations';
import { getCatalogIntegrationsList } from '@/server/catalog-integration-cache';

export type IntegrationsListing = {
	/** Every listed app in the listing's order (popular first, then by name). */
	ordered: IntegrationListItem[];
	/** The categories that have at least one app, in the map's order. */
	categories: PluginCategory[];
	categoryCounts: Record<string, number>;
};

/** The whole /integrations listing, shared by its pages, the sitemap and /api/integrations. */
export const getIntegrationsListing = cache(
	async (): Promise<IntegrationsListing> => {
		const fromDb = await getCatalogIntegrationsList();
		// Without a database (previews, local runs) the list comes from the checked-in catalog.
		const listed = fromDb.length ? fromDb : await catalogFileIntegrations();
		const ordered = orderIntegrations(
			listed.map((entry) => toListItem(entry, categoryOf(entry.id))),
		);
		const categoryCounts = countByCategory(ordered);
		const categories = pluginCategories().categories.filter(
			(c) => categoryCounts[c.id],
		);
		return { ordered, categories, categoryCounts };
	},
);
