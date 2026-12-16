import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import Link from 'next/link';

import { IntegrationLogo } from '@/components/integrations/integration-logo';
import {
	CrumbSeparator,
	ReadingCrumbs,
} from '@/components/site/reading/reading-frame';
import type { IntegrationDetailData } from '@/lib/integration-page.types';
import { withMcp } from '@/lib/integration-seo';
import { categoryLabel, categoryOf } from '@/lib/plugin-categories';
import { hubMcpConnectUrl, hubWwwPluginLoginUrl } from '@/lib/site-links';
import { vendorDocsLink, vendorLink } from '@/lib/vendor-links';

/**
 * The title block: what the app is, what Corsair reaches in it, and the one
 * action on the page (connect it), so nobody scrolls past the setup to find it.
 */
export function IntegrationDetailHero({
	integration,
}: {
	integration: Pick<
		IntegrationDetailData,
		'id' | 'displayName' | 'blurb' | 'counts'
	>;
}) {
	const { id, displayName, counts } = integration;
	const link = vendorLink(id);
	const docs = vendorDocsLink(id);
	const category = categoryOf(id);
	const label = category === 'other' ? null : categoryLabel(category);
	return (
		<>
			<ReadingCrumbs>
				<Link href="/integrations">Integrations</Link>
				{label ? (
					<>
						<CrumbSeparator />
						<Link href={`/integrations?category=${category}`}>{label}</Link>
					</>
				) : null}
				<CrumbSeparator />
				<span translate="no">{displayName}</span>
			</ReadingCrumbs>

			<div className="flex items-center gap-4">
				<IntegrationLogo
					id={id}
					displayName={displayName}
					size={48}
					className="shrink-0 rounded-md"
				/>
				<h1 className="reading-title">
					<span translate="no">{displayName}</span>
					{/* A space of its own: Chrome Translate drops one at the edge of the text it translates. */}{' '}
					{displayName === withMcp(displayName) ? 'server' : 'MCP server'}
				</h1>
			</div>

			<p className="reading-lede">{integration.blurb}</p>

			<p className="reading-facts">
				<span>
					{counts.api} {counts.api === 1 ? 'operation' : 'operations'}
				</span>
				{counts.webhooks > 0 ? (
					<span>
						{counts.webhooks} {counts.webhooks === 1 ? 'webhook' : 'webhooks'}
					</span>
				) : null}
				{link ? (
					<a
						href={link.url}
						target="_blank"
						rel={link.rel}
						className="inline-flex items-center gap-1"
					>
						{link.label}
						<ArrowUpRight size={12} aria-hidden />
					</a>
				) : null}
				{docs ? (
					<a
						href={docs.url}
						target="_blank"
						rel={docs.rel}
						className="inline-flex items-center gap-1"
					>
						Docs
						<ArrowUpRight size={12} aria-hidden />
					</a>
				) : null}
			</p>

			<IntegrationHeroActions id={id} displayName={displayName} />
		</>
	);
}

/** The one action on the page, and the line for people building on the SDK. */
export function IntegrationHeroActions({
	id,
	displayName,
}: {
	id: string;
	displayName: string;
}) {
	return (
		<>
			<div className="reading-actions">
				<a
					href={hubMcpConnectUrl(id)}
					target="_blank"
					rel="noopener noreferrer"
					className="reading-button"
					data-variant="primary"
				>
					<span>
						<span>Connect</span> <span translate="no">{displayName}</span>
					</span>
					<ArrowRight size={16} weight="bold" aria-hidden />
				</a>
				<a href="#connect" className="reading-button" data-variant="outline">
					Setup steps
				</a>
			</div>
			<p className="reading-note mt-4">
				Connect <span translate="no">{displayName}</span> once in Corsair, then
				add one MCP address to your agent. Building your own app on the Corsair
				SDK?{' '}
				<a
					href={hubWwwPluginLoginUrl(id)}
					target="_blank"
					rel="noopener noreferrer"
				>
					Get API keys
				</a>
			</p>
		</>
	);
}
