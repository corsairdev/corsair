import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import Link from 'next/link';

import { IntegrationFaqSection } from '@/components/integrations/detail/integration-faq-section';
import {
	CrumbSeparator,
	ReadingCrumbs,
	ReadingFrame,
	ReadingSection,
} from '@/components/site/reading/reading-frame';
import { TrackedLink } from '@/components/site/tracked-link';
import { buildIntegrationJsonLd, escapeJsonLd } from '@/lib/integration-seo';
import type { shutDownApp } from '@/lib/shut-down-apps';
import { hubMcpConnectUrl } from '@/lib/site-links';

/** The page of an app whose vendor closed: what happened and what to use. */
export function ShutDownAppPage({
	id,
	app,
}: {
	id: string;
	app: NonNullable<ReturnType<typeof shutDownApp>>;
}) {
	const { name, replacement } = app;
	const jsonLd = buildIntegrationJsonLd({
		id,
		displayName: name,
		faqs: app.faqs,
	});
	return (
		<main>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: escapeJsonLd(JSON.stringify(jsonLd)),
				}}
			/>
			<ReadingFrame
				toc={[
					{ id: 'instead', label: 'Other options' },
					{ id: 'faq', label: 'FAQ' },
				]}
				head={
					<>
						<ReadingCrumbs>
							<Link href="/integrations">Integrations</Link>
							<CrumbSeparator />
							<span translate="no">{name}</span>
						</ReadingCrumbs>
						<h1 className="reading-title">
							<span translate="no">{name}</span>{' '}
							<span>shut down: what to use instead</span>
						</h1>
						<p className="reading-lede">{app.lede}</p>
						<p className="reading-note mt-4">{replacement.note}</p>
						<div className="reading-actions">
							<TrackedLink
								cta={{ surface: 'integration_hero', plugin: replacement.id }}
								href={hubMcpConnectUrl(replacement.id)}
								target="_blank"
								rel="noopener noreferrer"
								className="reading-button"
								data-variant="primary"
							>
								<span>
									<span>Connect</span>{' '}
									<span translate="no">{replacement.name}</span>
								</span>
								<ArrowRight size={16} weight="bold" aria-hidden />
							</TrackedLink>
							<Link
								href={app.compareHref}
								className="reading-button"
								data-variant="outline"
							>
								Compare the alternatives
							</Link>
						</div>
					</>
				}
			>
				<ReadingSection id="instead" title="Other options">
					<ul className="reading-rows">
						{app.options.map((option) => (
							<li key={option.href} className="py-4">
								<Link href={option.href} className="reading-link">
									{option.name}
								</Link>
								<p className="reading-copy mt-1">{option.text}</p>
							</li>
						))}
					</ul>
				</ReadingSection>
				<IntegrationFaqSection displayName={name} faqs={app.faqs} />
			</ReadingFrame>
		</main>
	);
}
