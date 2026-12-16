import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import {
	LAB_IDS,
	loadIntegration,
} from '@/components/site/lab/integration/data';
import { IntegrationPage } from '@/components/site/lab/integration/integration-page';
import {
	integrationMetaDescription,
	integrationMetaTitle,
} from '@/lib/integration-seo';

type Props = { params: Promise<{ id: string }> };

// Lab: only the three demo apps render. The shipped page would cover every app.
export const dynamicParams = false;

export function generateStaticParams() {
	return LAB_IDS.map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { id } = await params;
	const d = await loadIntegration(id);
	if (!d) return { title: 'Integration not found', robots: { index: false } };
	const title = integrationMetaTitle(d.name);
	const description = integrationMetaDescription(d.name, d.counts.api);
	const url = `https://corsair.dev/integrations/${id}`;
	return {
		title,
		description,
		// A lab page: the metadata is what the shipped page would carry, but this
		// copy stays out of search.
		robots: { index: false, follow: false },
		alternates: { canonical: `/integrations/${id}` },
		openGraph: {
			title: `${title} | Corsair`,
			description,
			url,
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

export default async function Page({ params }: Props) {
	const { id } = await params;
	const d = await loadIntegration(id);
	if (!d) notFound();
	return <IntegrationPage d={d} />;
}
