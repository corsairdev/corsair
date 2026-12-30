import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { ossIntegrationSeoText } from '@/lib/page-seo';
import { socialMetadata } from '@/lib/social-metadata';
import { nullIfNotFound } from '@/server/api/null-if-not-found';
import {
	getIntegrationCapabilitiesForPage,
	getIntegrationSummaryForPage,
} from '@/server/integration-cache';

import {
	IntegrationCapabilitiesSection,
	IntegrationCapabilitiesSkeleton,
	IntegrationHeaderSection,
	IntegrationHeaderSkeleton,
} from './integration-detail-sections';

type PageProps = {
	params: Promise<{ slug: string }>;
};

export async function generateMetadata({
	params,
}: PageProps): Promise<Metadata> {
	const { slug } = await params;

	try {
		const integration = await getIntegrationSummaryForPage(slug);
		const { title, description } = ossIntegrationSeoText(integration.name);
		const path = `/oss/${slug}`;
		return {
			title,
			description,
			alternates: { canonical: path },
			// A contributor's status page. Someone searching for the app should
			// land on /integrations/<app>, not here.
			robots: { index: false, follow: true },
			...socialMetadata({
				title: `${integration.name} | Corsair OSS`,
				description,
				path,
			}),
		};
	} catch {
		return { title: 'Integration not found' };
	}
}

export default async function OssIntegrationPage({ params }: PageProps) {
	const { slug } = await params;
	// The section awaits this same cached promise; the catch only keeps an
	// unknown slug, which 404s below first, from an unhandled rejection.
	void getIntegrationCapabilitiesForPage(slug).catch(() => {});
	// Checked before streaming starts: once the shell is sent the status is
	// 200, so an unknown slug would be a soft 404.
	if (!(await nullIfNotFound(getIntegrationSummaryForPage(slug)))) {
		notFound();
	}

	return (
		<main className="pb-16">
			<Suspense fallback={<IntegrationHeaderSkeleton />}>
				<IntegrationHeaderSection
					slug={slug}
					capabilitiesSlot={
						<Suspense fallback={<IntegrationCapabilitiesSkeleton />}>
							<IntegrationCapabilitiesSection slug={slug} />
						</Suspense>
					}
				/>
			</Suspense>
		</main>
	);
}
