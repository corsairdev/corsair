import { cache } from 'react';
import type { IntegrationListItem } from '@/lib/integrations-listing';
import {
	countByCategory,
	orderIntegrations,
	toListItem,
} from '@/lib/integrations-listing';
import type { PluginCategory } from '@/lib/plugin-categories';
import { categoryOf, pluginCategories } from '@/lib/plugin-categories';
import { usableToolCount } from '@/lib/sign-in-tools';
import { catalogFileIntegrations } from '@/server/catalog-file-integrations';
import { getCatalogIntegrationsList } from '@/server/catalog-integration-cache';
import { getConnectMethods } from '@/server/connect-methods';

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
		const [fromDb, methods] = await Promise.all([
			getCatalogIntegrationsList(),
			getConnectMethods(),
		]);
		// Without a database (previews, local runs) the list comes from the checked-in catalog.
		const listed = fromDb.length ? fromDb : await catalogFileIntegrations();
		const ordered = orderIntegrations(
			listed.map((entry) => {
				// Hub didn't answer: count everything, as the app's own page does.
				const signInOn = !methods || methods.oneClick.has(entry.id);
				const api = usableToolCount(entry.id, entry.counts.api, signInOn);
				return toListItem(
					{ ...entry, counts: { ...entry.counts, api } },
					categoryOf(entry.id),
				);
			}),
		);
		const categoryCounts = countByCategory(ordered);
		const categories = pluginCategories().categories.filter(
			(c) => categoryCounts[c.id],
		);
		return { ordered, categories, categoryCounts };
	},
);
