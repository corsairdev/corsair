import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ClientPage } from '@/components/integrations/client/client-page';
import {
	clientPageParams,
	clientPageTitle,
	getClientPage,
	isIndexableClientPage,
} from '@/lib/client-pages';

type PageProps = {
	params: Promise<{ slug: string; client: string }>;
};

// Only the pairs in data/client-pages exist; any other client path is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
	return clientPageParams();
}

export async function generateMetadata({
	params,
}: PageProps): Promise<Metadata> {
	const { slug, client } = await params;
	const page = await getClientPage(slug, client);
	if (!page) return { title: 'Integration not found' };

	const title = clientPageTitle(page.pair, page.app.name, page.client.name);
	const description = page.pair.desc;
	const canonical = `/integrations/${slug}/${client}`;

	return {
		title,
		description,
		alternates: { canonical },
		...(isIndexableClientPage(slug, client)
			? {}
			: { robots: { index: false, follow: true } }),
		openGraph: {
			title: `${title} | Corsair`,
			description,
			url: `https://corsair.dev${canonical}`,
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

export default async function ClientPageRoute({ params }: PageProps) {
	const { slug, client } = await params;
	const page = await getClientPage(slug, client);
	if (!page) notFound();

	return <ClientPage {...page} />;
}
