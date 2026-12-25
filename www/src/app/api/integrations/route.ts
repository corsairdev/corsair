import { getIntegrationsListing } from '@/server/integrations-listing';

// The full list for the /integrations search and category filter. The pages
// render only their own apps, so the browser fetches this the first time
// someone searches or picks a category. Rebuilt on the catalog's 60 s window.
export const dynamic = 'force-static';
export const revalidate = 60;

export async function GET() {
	const { ordered } = await getIntegrationsListing();
	return Response.json(ordered);
}
