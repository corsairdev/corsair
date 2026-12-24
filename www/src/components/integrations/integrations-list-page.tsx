import { notFound } from 'next/navigation';

import { IntegrationsGrid } from '@/components/integrations/integrations-grid';
import {
	integrationsPageCount,
	integrationsPageItems,
} from '@/lib/integrations-listing';
import { getIntegrationsListing } from '@/server/integrations-listing';

/**
 * One page of the /integrations listing. Only this page's apps go into the
 * HTML and the client props; the other pages are linked below the grid.
 */
export async function IntegrationsListPage({ page }: { page: number }) {
	const { ordered, categories, categoryCounts } =
		await getIntegrationsListing();
	const pageCount = integrationsPageCount(ordered.length);
	if (page > pageCount) notFound();

	return (
		<main>
			<h1 className="sr-only">
				{page === 1
					? 'Corsair integrations and MCP servers for AI agents'
					: `Corsair integrations and MCP servers for AI agents, page ${page}`}
			</h1>
			<IntegrationsGrid
				items={integrationsPageItems(ordered, page)}
				page={page}
				pageCount={pageCount}
				total={ordered.length}
				categories={categories}
				categoryCounts={categoryCounts}
			/>
		</main>
	);
}
