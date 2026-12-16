import Link from 'next/link';

import { IntegrationLogo } from '@/components/integrations/integration-logo';
import { IntegrationStats } from '@/components/integrations/integration-stats';
import type { IntegrationDetailData } from '@/lib/integration-page.types';
import { withMcp } from '@/lib/integration-seo';
import { categoryLabel, categoryOf } from '@/lib/plugin-categories';
import { vendorDocsLink, vendorLink } from '@/lib/vendor-links';

const crumbClass =
	'no-underline text-foreground/40 transition-colors hover:text-foreground';

const vendorLinkClass =
	'inline-flex items-center gap-1 underline decoration-foreground/20 underline-offset-4 transition-colors hover:text-foreground';

export function IntegrationDetailHero({
	integration,
}: {
	integration: Pick<
		IntegrationDetailData,
		'id' | 'displayName' | 'blurb' | 'counts'
	>;
}) {
	const link = vendorLink(integration.id);
	const docs = vendorDocsLink(integration.id);
	const category = categoryOf(integration.id);
	const label = category === 'other' ? null : categoryLabel(category);
	return (
		<section className="pb-10 pt-8 md:pb-12 md:pt-10">
			<div className="mx-auto max-w-[960px] px-4 sm:px-6 md:px-10">
				<nav
					aria-label="Breadcrumb"
					className="mb-8 flex flex-wrap items-center gap-1.5 font-[family-name:var(--font-code)] text-[11px] text-foreground/40"
				>
					<Link href="/integrations" className={crumbClass}>
						← All integrations
					</Link>
					{label ? (
						<>
							<span aria-hidden>/</span>
							<Link
								href={`/integrations?category=${category}`}
								className={crumbClass}
							>
								{label}
							</Link>
						</>
					) : null}
				</nav>

				<div className="flex items-start gap-4 md:gap-5">
					<IntegrationLogo
						id={integration.id}
						displayName={integration.displayName}
						size={56}
						className="rounded-md"
					/>
					<div className="min-w-0 flex-1">
						<h1 className="text-[clamp(2rem,4vw,2.75rem)] font-light leading-[1.08] tracking-[-0.03em] text-foreground">
							<span
								className="font-[family-name:var(--font-sign)]"
								translate="no"
							>
								{integration.displayName}
							</span>
							{/* A space of its own: Chrome Translate drops one at the edge of the text it translates. */}{' '}
							{integration.displayName === withMcp(integration.displayName)
								? 'server'
								: 'MCP server'}
						</h1>
						<div className="mt-2">
							<IntegrationStats counts={integration.counts} />
						</div>
						<p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
							{integration.blurb}
						</p>
						{link || docs ? (
							<div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-[family-name:var(--font-code)] text-[12px] text-muted-foreground">
								{link ? (
									<a
										href={link.url}
										target="_blank"
										rel={link.rel}
										className={vendorLinkClass}
									>
										{link.label} ↗
									</a>
								) : null}
								{docs ? (
									<a
										href={docs.url}
										target="_blank"
										rel={docs.rel}
										className={vendorLinkClass}
									>
										Docs ↗
									</a>
								) : null}
							</div>
						) : null}
					</div>
				</div>
			</div>
		</section>
	);
}
