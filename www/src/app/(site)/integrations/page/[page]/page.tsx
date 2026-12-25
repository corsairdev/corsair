import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';

import { IntegrationsListPage } from '@/components/integrations/integrations-list-page';
import {
	integrationsPageCount,
	integrationsPagePath,
	parseIntegrationsPage,
} from '@/lib/integrations-listing';
import { socialMetadata } from '@/lib/social-metadata';
import { getIntegrationsListing } from '@/server/integrations-listing';

type Props = { params: Promise<{ page: string }> };

/** Pages 2 and up; page 1 is /integrations. Later pages render on their first visit. */
export async function generateStaticParams() {
	const { ordered } = await getIntegrationsListing();
	const count = integrationsPageCount(ordered.length);
	return Array.from({ length: Math.max(0, count - 1) }, (_, i) => ({
		page: String(i + 2),
	}));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const page = parseIntegrationsPage((await params).page);
	if (!page || page === 1) return {};
	const { ordered } = await getIntegrationsListing();
	if (page > integrationsPageCount(ordered.length)) return {};
	const title = `Integrations · Page ${page}`;
	const description = `Page ${page} of Corsair's typed integrations for AI agents: OAuth, webhooks, MCP, and local DB sync for every app.`;
	const path = integrationsPagePath(page);
	return {
		title,
		description,
		alternates: { canonical: path },
		...socialMetadata({ title, description, path }),
	};
}

export default async function IntegrationsPagedPage({ params }: Props) {
	const page = parseIntegrationsPage((await params).page);
	if (!page) notFound();
	// next.config.ts redirects page 1 first, keeping the query; this is the fallback.
	if (page === 1) permanentRedirect('/integrations');
	const { ordered } = await getIntegrationsListing();
	if (page > integrationsPageCount(ordered.length)) notFound();
	return <IntegrationsListPage page={page} />;
}
