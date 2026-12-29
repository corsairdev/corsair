import type { IntegrationCatalogEntry } from '@/lib/integrations-catalog.types';
import { partitionIntegrations } from '@/lib/popular-integrations';

/**
 * Apps per page of the /integrations listing. The listing used to render every
 * app on one page, so its HTML grew with the catalog (about 1.9 KB an app) until
 * it passed the 2 MB Googlebot reads. A page now holds at most this many cards,
 * so its size no longer depends on how many apps there are; more apps add pages.
 */
export const INTEGRATIONS_PAGE_SIZE = 200;

/** Only what a card, the search and the category filter read. */
export type IntegrationListItem = {
	id: string;
	displayName: string;
	description: string;
	npmPackageName: string;
	counts: { api: number; webhooks: number };
	category: string;
};

export function toListItem(
	entry: IntegrationCatalogEntry,
	category: string,
): IntegrationListItem {
	return {
		id: entry.id,
		displayName: entry.displayName,
		description: entry.description,
		npmPackageName: entry.npmPackageName,
		counts: { api: entry.counts.api, webhooks: entry.counts.webhooks },
		category,
	};
}

/** The listing's order: the popular apps first, then the rest by name. */
export function orderIntegrations<T extends IntegrationListItem>(
	items: T[],
): T[] {
	const { popular, rest } = partitionIntegrations(items);
	return [...popular, ...rest];
}

export function integrationsPageCount(total: number): number {
	return Math.max(1, Math.ceil(total / INTEGRATIONS_PAGE_SIZE));
}

/** The apps on page `page` (from 1) of the ordered listing. */
export function integrationsPageItems<T>(ordered: T[], page: number): T[] {
	const start = (page - 1) * INTEGRATIONS_PAGE_SIZE;
	return ordered.slice(start, start + INTEGRATIONS_PAGE_SIZE);
}

/** Page 1 is /integrations itself; the others are /integrations/page/<n>. */
export function integrationsPagePath(page: number): string {
	return page <= 1 ? '/integrations' : `/integrations/page/${page}`;
}

/** A page number from the address: digits only, no leading zero, at most 999. */
export function parseIntegrationsPage(value: string): number | null {
	return /^[1-9]\d{0,2}$/.test(value) ? Number(value) : null;
}

/** How many apps each category has, for the category list. */
export function countByCategory(
	items: IntegrationListItem[],
): Record<string, number> {
	const counts: Record<string, number> = {};
	for (const item of items) {
		counts[item.category] = (counts[item.category] ?? 0) + 1;
	}
	return counts;
}
