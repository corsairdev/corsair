import type { MetadataRoute } from 'next';
import { journal } from '@/components/site/blog/journal';
import appCatalogData from '@/components/site/catalog/catalog.json';
import { pairKeys } from '@/components/site/integrations/pairs';
import { unavailable } from '@/components/site/integrations/unavailable';
import { postLastModified } from '@/lib/blog-seo';
import { indexableClientPageParams } from '@/lib/client-pages';
import { getComboCanonicalUrls } from '@/lib/combined-integrations';
import { isIndexableCombo } from '@/lib/combo-types';
import { COMPARE_SLUGS } from '@/lib/compare-pages';
import { getGatewayContent } from '@/lib/gateway-content';
import {
	integrationsPageCount,
	integrationsPagePath,
} from '@/lib/integrations-listing';
import { isRedirectedIntegration } from '@/lib/redirected-integrations';
import { USE_CASES } from '@/lib/use-cases';
import { getCatalogIntegrationIds } from '@/server/catalog-integration-cache';

const { apps } = appCatalogData;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const [posts, ids, gateway, pairs] = await Promise.all([
		journal(),
		getCatalogIntegrationIds(),
		getGatewayContent(),
		getComboCanonicalUrls(),
	]);
	// Local development serves the bundled catalog without a database.
	const local =
		process.env.NODE_ENV === 'development' && !process.env.DATABASE_URL;
	const integrationIds =
		local && !ids.length
			? apps.map((app) => app.id).filter((id) => !isRedirectedIntegration(id))
			: ids;
	// The listing shows the same catalog rows as these ids.
	const listingPages = integrationsPageCount(integrationIds.length);
	const combos =
		local && !pairs.length
			? (await pairKeys())
					.filter(isIndexableCombo)
					.map(({ slugA, slugB }) => `/integrations/${slugA}/and/${slugB}`)
			: pairs;

	return [
		{
			url: 'https://corsair.dev',
			changeFrequency: 'weekly',
			priority: 1.0,
		},
		// The MCP gateway pages, moved here from lug.dev.
		...[
			'/mcp-gateway',
			'/pricing',
			'/connect',
			'/skills',
			'/compare',
			'/agents',
			'/apps',
			'/approvals',
			'/board',
			'/team',
			'/files',
			'/history',
			'/paid-apis',
			'/paid-tools',
			'/paid-tools/people',
			'/paid-tools/social',
			'/paid-tools/phone',
			'/paid-tools/x',
			'/reminders',
			'/search',
			'/sign-in',
			'/webhooks',
			'/terms-of-service',
			'/use-cases/agents',
			'/use-cases/build',
			'/use-cases/customer-success',
			'/use-cases/dashboards',
			'/use-cases/engineering',
			'/use-cases/go-to-market',
			'/use-cases/knowledge-base',
			'/use-cases/sales',
			'/use-cases/workflows',
		].map((path) => ({
			url: `https://corsair.dev${path}`,
			changeFrequency: 'weekly' as const,
			priority: 0.9,
		})),
		...gateway.skills.map((skill) => ({
			url: `https://corsair.dev/skills/${skill.slug}`,
			changeFrequency: 'monthly' as const,
			priority: 0.7,
		})),
		{
			url: 'https://corsair.dev/blog',
			changeFrequency: 'weekly',
			priority: 0.8,
		},
		{
			url: 'https://corsair.dev/privacy-policy',
			changeFrequency: 'yearly',
			priority: 0.3,
		},
		{
			url: 'https://corsair.dev/security',
			changeFrequency: 'monthly',
			priority: 0.5,
		},
		{
			url: 'https://corsair.dev/partners',
			changeFrequency: 'monthly',
			priority: 0.5,
		},
		...['startups', 'yc'].map((path) => ({
			url: `https://corsair.dev/${path}`,
			changeFrequency: 'monthly' as const,
			priority: 0.6,
		})),
		{
			url: 'https://corsair.dev/brand',
			changeFrequency: 'monthly',
			priority: 0.4,
		},
		...COMPARE_SLUGS.map((slug) => ({
			url: `https://corsair.dev/compare/${slug}`,
			changeFrequency: 'monthly' as const,
			priority: 0.7,
		})),
		{
			url: 'https://corsair.dev/integrations',
			changeFrequency: 'weekly',
			priority: 0.9,
		},
		// The listing's later pages (/integrations/page/2 and on).
		...Array.from({ length: listingPages - 1 }, (_, i) => ({
			url: `https://corsair.dev${integrationsPagePath(i + 2)}`,
			changeFrequency: 'weekly' as const,
			priority: 0.6,
		})),
		{
			url: 'https://corsair.dev/developers',
			changeFrequency: 'monthly',
			priority: 0.7,
		},
		{
			url: 'https://corsair.dev/use-cases',
			changeFrequency: 'weekly',
			priority: 0.8,
		},
		{
			url: 'https://corsair.dev/built-with',
			changeFrequency: 'weekly',
			priority: 0.7,
		},
		...USE_CASES.map((useCase) => ({
			url: `https://corsair.dev/use-cases/${useCase.slug}`,
			changeFrequency: 'monthly' as const,
			priority: 0.7,
		})),
		...integrationIds.map((id) => ({
			url: `https://corsair.dev/integrations/${id}`,
			changeFrequency: 'weekly' as const,
			priority: 0.8,
		})),
		...combos.map((combo) => ({
			url: `https://corsair.dev${combo}`,
			changeFrequency: 'weekly' as const,
			priority: 0.8,
		})),
		...indexableClientPageParams()
			.filter(({ slug }) => !unavailable.has(slug))
			.map(({ slug, client }) => ({
				url: `https://corsair.dev/integrations/${slug}/${client}`,
				changeFrequency: 'monthly' as const,
				priority: 0.7,
			})),
		...posts.map((post) => ({
			url: `https://corsair.dev/blog/${post.slug}`,
			lastModified: postLastModified(post),
			images: post.images.map((src) => `https://corsair.dev${src}`),
			changeFrequency: 'monthly' as const,
			priority: 0.6,
		})),
	];
}
