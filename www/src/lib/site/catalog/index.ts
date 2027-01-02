import { unstable_cache } from 'next/cache';
import { cache } from 'react';

import { db } from '@/db';
import type { ComboSummary } from '@/lib/site/catalog/queries';
import {
	comboSetId,
	fetchComboById,
	fetchComboSummaries,
	fetchIntegrationById,
	fetchIntegrationsList,
} from '@/lib/site/catalog/queries';
import type {
	ComboData,
	ComboWorksWithItem,
	IntegrationCatalogEntry,
	IntegrationDetailData,
} from '@/lib/site/catalog/types';

// Cached reads of the catalog: a minute in Next's data cache, and once per request
// through React's cache. Without DATABASE_URL (a preview build) they return empty;
// with one, a failure is thrown so an outage shows instead of an empty catalog.

const REVALIDATE = 60;
export const CATALOG_COMBOS_CACHE_TAG = 'catalog-combos';

function hasDatabase() {
	return Boolean(process.env.DATABASE_URL);
}

async function orEmpty<T>(read: () => Promise<T>, empty: T): Promise<T> {
	if (!hasDatabase()) return empty;
	return read();
}

export const getIntegrations = cache(
	(): Promise<IntegrationCatalogEntry[]> =>
		orEmpty(
			unstable_cache(() => fetchIntegrationsList(db), ['site-integrations'], {
				revalidate: REVALIDATE,
			}),
			[],
		),
);

export const getIntegration = cache(
	(id: string): Promise<IntegrationDetailData | null> =>
		orEmpty(
			unstable_cache(
				() => fetchIntegrationById(db, id),
				['site-integration', id],
				{ revalidate: REVALIDATE },
			),
			null,
		),
);

export const getComboSummaries = cache(
	(): Promise<ComboSummary[]> =>
		orEmpty(
			unstable_cache(() => fetchComboSummaries(db), ['site-combo-summaries'], {
				revalidate: REVALIDATE,
				tags: [CATALOG_COMBOS_CACHE_TAG],
			}),
			[],
		),
);

export const getCombo = cache(
	(a: string, b: string): Promise<ComboData | null> => {
		const x = a.toLowerCase().trim();
		const y = b.toLowerCase().trim();
		if (!x || !y || x === y) return Promise.resolve(null);
		const id = comboSetId([x, y]);
		return orEmpty(
			unstable_cache(() => fetchComboById(db, id), ['site-combo', id], {
				revalidate: REVALIDATE,
			}),
			null,
		);
	},
);

export function comboPath(c: { slugA: string; slugB: string }) {
	return `/integrations/${c.slugA}/and/${c.slugB}`;
}

/** The apps an integration has a combo page with, and the line about each pairing. */
export async function getWorksWith(
	integrationId: string,
): Promise<ComboWorksWithItem[]> {
	const id = integrationId.toLowerCase().trim();
	if (!id) return [];
	const combos = await getComboSummaries();
	return combos.flatMap((c) =>
		c.slugA === id
			? [
					{
						id: c.slugB,
						displayName: c.displayB,
						href: comboPath(c),
						blurb: c.blurbA,
					},
				]
			: c.slugB === id
				? [
						{
							id: c.slugA,
							displayName: c.displayA,
							href: comboPath(c),
							blurb: c.blurbB,
						},
					]
				: [],
	);
}

/** Display names by catalog id, for places that only hold ids (skills). Falls back to the id. */
export async function getAppNames(): Promise<(id: string) => string> {
	const names = new Map(
		(await getIntegrations()).map((i) => [i.id, i.displayName] as const),
	);
	return (id) => names.get(id) ?? id;
}
