export const CATALOG_INTEGRATIONS_CACHE_TAG = 'catalog-integrations';

export function catalogIntegrationCacheTag(id: string) {
	return `catalog-integration:${id}`;
}
