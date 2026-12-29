import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { IntegrationDetailPage } from '@/components/integrations/detail/integration-detail-page';
import { ShutDownAppPage } from '@/components/integrations/detail/shut-down-app-page';
import { connectMethodFor, needsNothingFromVendor } from '@/lib/connect-method';
import {
	integrationMetaDescription,
	integrationMetaTitle,
} from '@/lib/integration-seo';
import { shutDownApp } from '@/lib/shut-down-apps';
import { getCatalogIntegrationById } from '@/server/catalog-integration-cache';
import { getConnectMethods } from '@/server/connect-methods';

type PageProps = {
	params: Promise<{ slug: string }>;
};

// Without this the route renders on every request, uncached. An empty list
// renders each app page on its first visit and caches it, without adding ~900
// pages to the build; it refreshes on the catalog data cache's 60 s window.
export function generateStaticParams(): { slug: string }[] {
	return [];
}

export async function generateMetadata({
	params,
}: PageProps): Promise<Metadata> {
	const { slug } = await params;
	const [integration, methods] = await Promise.all([
		getCatalogIntegrationById(slug),
		getConnectMethods(),
	]);

	if (!integration) {
		return { title: 'Integration not found' };
	}

	const method = connectMethodFor(
		integration.id,
		integration.authTypes,
		methods,
	);
	const closed = shutDownApp(integration.id);
	const title =
		closed?.metaTitle ??
		integrationMetaTitle(integration.displayName, integration.id);
	const description =
		closed?.metaDescription ??
		integrationMetaDescription(
			integration.displayName,
			integration.counts.api,
			method === 'corsair_account' ||
				method === 'corsair_account_free' ||
				method === 'contact'
				? 'no_account'
				: method === 'no_key'
					? 'no_key'
					: needsNothingFromVendor(method)
						? 'handled'
						: 'yours',
		);

	return {
		title,
		description,
		alternates: {
			canonical: `/integrations/${slug}`,
		},
		openGraph: {
			title: `${title} | Corsair`,
			description,
			url: `https://corsair.dev/integrations/${slug}`,
			images: [{ url: '/og-image.png', width: 1200, height: 630 }],
		},
		twitter: {
			card: 'summary_large_image',
			title: `${title} | Corsair`,
			description,
			images: ['/og-image.png'],
		},
	};
}

export default async function IntegrationDetailRoute({ params }: PageProps) {
	const { slug } = await params;
	const [integration, methods] = await Promise.all([
		getCatalogIntegrationById(slug),
		getConnectMethods(),
	]);

	if (!integration) {
		notFound();
	}

	const closed = shutDownApp(integration.id);
	if (closed) return <ShutDownAppPage id={integration.id} app={closed} />;

	return (
		<IntegrationDetailPage
			integration={integration}
			connectMethod={connectMethodFor(
				integration.id,
				integration.authTypes,
				methods,
			)}
		/>
	);
}
