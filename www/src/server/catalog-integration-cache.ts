import { unstable_cache } from 'next/cache';
import { cache } from 'react';

import { db } from '@/db';
import {
	CATALOG_INTEGRATIONS_CACHE_TAG,
	catalogIntegrationCacheTag,
} from '@/lib/catalog-cache-tags';
import type { IntegrationDetailData } from '@/lib/integration-page.types';
import type { IntegrationCatalogEntry } from '@/lib/integrations-catalog.types';
import { isRedirectedIntegration } from '@/lib/redirected-integrations';
import { markSignInTools, signInTools } from '@/lib/sign-in-tools';
import { nullIfNotFound } from '@/server/api/null-if-not-found';
import { appRouter } from '@/server/api/root';
import { getConnectMethods } from '@/server/connect-methods';

export { CATALOG_INTEGRATIONS_CACHE_TAG, catalogIntegrationCacheTag };

function createPublicCaller() {
	return appRouter.createCaller({ db, session: null });
}

function getCachedCatalogIntegrationsList() {
	return unstable_cache(
		async () => createPublicCaller().catalogIntegrations.list(),
		['catalog-integrations-list'],
		{
			revalidate: 60,
			tags: [CATALOG_INTEGRATIONS_CACHE_TAG],
		},
	)();
}

function getCachedCatalogIntegrationIds() {
	return unstable_cache(
		async () => createPublicCaller().catalogIntegrations.ids(),
		['catalog-integration-ids'],
		{
			revalidate: 60,
			tags: [CATALOG_INTEGRATIONS_CACHE_TAG],
		},
	)();
}

function getCachedCatalogIntegrationById(id: string) {
	return unstable_cache(
		async () =>
			nullIfNotFound(createPublicCaller().catalogIntegrations.getById({ id })),
		['catalog-integration-detail', id],
		{
			revalidate: 60,
			tags: [catalogIntegrationCacheTag(id), CATALOG_INTEGRATIONS_CACHE_TAG],
		},
	)();
}

// At build time Vercel preview environments have no DATABASE_URL, so the
// catalog queries fail. Fall back to empty only when no database is configured;
// when a DB is configured, propagate the error so runtime outages surface.
const noDB = !process.env.DATABASE_URL;

export const getCatalogIntegrationsList = cache(
	async (): Promise<IntegrationCatalogEntry[]> => {
		try {
			// A redirected id's page points elsewhere, so don't list it.
			return (await getCachedCatalogIntegrationsList()).filter(
				(entry) => !isRedirectedIntegration(entry.id),
			);
		} catch (err) {
			if (noDB) return [];
			throw err;
		}
	},
);

export const getCatalogIntegrationIds = cache(async (): Promise<string[]> => {
	try {
		return (await getCachedCatalogIntegrationIds()).filter(
			(id) => !isRedirectedIntegration(id),
		);
	} catch (err) {
		if (noDB) return [];
		throw err;
	}
});

export const getCatalogIntegrationById = cache(
	async (id: string): Promise<IntegrationDetailData | null> => {
		try {
			const integration = await getCachedCatalogIntegrationById(id);
			const tools = signInTools(id);
			if (!integration || !tools) return integration;
			const methods = await getConnectMethods();
			if (!methods) return integration;
			return markSignInTools(integration, tools, {
				signInOn: methods.oneClick.has(id),
				needsKey: !methods.corsairAccount.has(id),
			});
		} catch (err) {
			if (noDB) return null;
			throw err;
		}
	},
);
