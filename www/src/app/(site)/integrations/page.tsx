import type { Metadata } from 'next';

import { IntegrationsGrid } from '@/components/integrations/integrations-grid';
import { categoryOf, pluginCategories } from '@/lib/plugin-categories';
import { catalogFileIntegrations } from '@/server/catalog-file-integrations';
import { getCatalogIntegrationsList } from '@/server/catalog-integration-cache';

export const metadata: Metadata = {
	title: 'Integrations',
	description:
		'Browse 1,000+ typed Corsair integrations for AI agents — OAuth, webhooks, MCP, and local DB sync for Gmail, Slack, GitHub, Notion, and more.',
	alternates: {
		canonical: '/integrations',
	},
	openGraph: {
		title: 'Corsair Integrations — Plug every app into your agents',
		description:
			'Browse 1,000+ typed Corsair integrations for AI agents — OAuth, webhooks, MCP, and local DB sync.',
		url: 'https://corsair.dev/integrations',
	},
};

export default async function IntegrationsPage() {
	const fromDb = await getCatalogIntegrationsList();
	// Without a database (previews, local runs) the list comes from the checked-in catalog.
	const listed = fromDb.length ? fromDb : await catalogFileIntegrations();
	const integrations = listed.map((integration) => ({
		...integration,
		category: categoryOf(integration.id),
	}));
	const present = new Set(integrations.map((i) => i.category));
	const categories = pluginCategories().categories.filter((c) =>
		present.has(c.id),
	);

	return (
		<main>
			<h1 className="sr-only">
				Corsair integrations and MCP servers for AI agents
			</h1>
			<IntegrationsGrid integrations={integrations} categories={categories} />
		</main>
	);
}
