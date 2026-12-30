import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import Link from 'next/link';

import { IntegrationButtonLogo } from '@/components/integrations/detail/integration-button-logo';
import { IntegrationCopyPrompt } from '@/components/integrations/detail/integration-copy-prompt';
import { IntegrationLogo } from '@/components/integrations/integration-logo';
import {
	CrumbSeparator,
	ReadingCrumbs,
} from '@/components/site/reading/reading-frame';
import { TrackedLink } from '@/components/site/tracked-link';
import type { ConnectMethod } from '@/lib/connect-method';
import { connectBadge } from '@/lib/connect-method';
import { integrationNote } from '@/lib/integration-notes';
import type { IntegrationDetailData } from '@/lib/integration-page.types';
import { withMcp } from '@/lib/integration-seo';
import { categoryLabel, categoryOf } from '@/lib/plugin-categories';
import type { StartAgent } from '@/lib/site-links';
import {
	agentConnectPrompt,
	hubAgentStartUrl,
	hubMcpConnectUrl,
	hubWwwPluginLoginUrl,
} from '@/lib/site-links';
import { vendorDocsLink, vendorLink } from '@/lib/vendor-links';

/**
 * The title block: what the app is, what Corsair reaches in it, and the one
 * action on the page (connect it), so nobody scrolls past the setup to find it.
 */
export function IntegrationDetailHero({
	integration,
	connectMethod,
}: {
	integration: Pick<
		IntegrationDetailData,
		'id' | 'displayName' | 'blurb' | 'counts'
	>;
	/** How a new person connects it today; null when Hub couldn't say. */
	connectMethod: ConnectMethod | null;
}) {
	const { id, displayName, counts } = integration;
	const badge = connectBadge(connectMethod, displayName);
	const note = integrationNote(id);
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
						{counts.webhooks} {counts.webhooks === 1 ? 'trigger' : 'triggers'}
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

			{/* What connecting takes, before the button: the page used to promise one click in its FAQ while the
			    connect page asked for a key or a developer app, and that is where most new people left. */}
			{badge ? (
				<p className="reading-note mt-4" data-connect-method={connectMethod}>
					<strong>{badge}</strong>
				</p>
			) : null}
			{note ? <p className="reading-note mt-2">{note}</p> : null}

			<IntegrationHeroActions
				id={id}
				displayName={displayName}
				connectMethod={connectMethod}
			/>
		</>
	);
}

const AGENTS: { id: StartAgent; label: string }[] = [
	{ id: 'claude', label: 'Open in Claude' },
	{ id: 'chatgpt', label: 'Open in ChatGPT' },
];

/**
 * The one action on the page, the agent shortcuts under it, and the line for
 * people building on the SDK. A shortcut adds Corsair in the agent first; its
 * sign-in makes the account and adds the app (12-29: people who signed up here
 * left at each setup step between them and their agent).
 */
export function IntegrationHeroActions({
	id,
	displayName,
	connectMethod = null,
}: {
	id: string;
	displayName: string;
	connectMethod?: ConnectMethod | null;
}) {
	const cta = {
		surface: 'integration_hero',
		plugin: id,
		connect_method: connectMethod ?? 'unknown',
	} as const;
	return (
		<>
			<div className="reading-actions">
				<TrackedLink
					cta={cta}
					href={hubMcpConnectUrl(id)}
					target="_blank"
					rel="noopener noreferrer"
					className="reading-button"
					data-variant="primary"
				>
					<IntegrationButtonLogo id={id} />
					<span>
						<span>Connect</span> <span translate="no">{displayName}</span>
					</span>
				</TrackedLink>
			</div>
			<div className="reading-actions" style={{ marginTop: 12 }}>
				{AGENTS.map((agent) => (
					<TrackedLink
						key={agent.id}
						cta={{ ...cta, agent: agent.id }}
						href={hubAgentStartUrl(agent.id, id)}
						target="_blank"
						rel="noopener noreferrer"
						className="reading-button"
						data-variant="outline"
					>
						{agent.label}
					</TrackedLink>
				))}
				<IntegrationCopyPrompt
					prompt={agentConnectPrompt(displayName)}
					cta={{ ...cta, agent: 'prompt' }}
				/>
			</div>
			<p className="reading-note mt-4">
				Building your own app on the Corsair SDK?{' '}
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
