import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { ClientSetupTabs } from '@/components/integrations/detail/client-setup-tabs';
import { CodeLine } from '@/components/site/reading/code-line';
import { ReadingSection } from '@/components/site/reading/reading-frame';
import { TrackedLink } from '@/components/site/tracked-link';
import { clientPagesFor } from '@/lib/client-pages';
import type { ConnectMethod } from '@/lib/connect-method';
import { connectStep } from '@/lib/connect-method';
import { integrationAsks } from '@/lib/integration-asks';
import type { IntegrationDetailData } from '@/lib/integration-page.types';
import {
	countToolsByRisk,
	integrationApprovalSummary,
} from '@/lib/integration-seo';
import {
	CHATGPT_LISTING_URL,
	CURSOR_INSTALL_URL,
	hubMcpConnectUrl,
	MCP_DOCS_URL,
	MCP_URL,
} from '@/lib/site-links';

const CURSOR_CONFIG = `{
  "mcpServers": {
    "corsair": { "url": "${MCP_URL}" }
  }
}`;

const CLIENTS: { name: string; body: ReactNode }[] = [
	{
		name: 'Claude',
		body: (
			<>
				Open <strong>Plugins</strong> or <strong>Customize → Connectors</strong>
				, then select <strong>Add → Add custom connector</strong>. Name it
				Corsair, paste the address, select <strong>Continue</strong>, then{' '}
				<strong>Add</strong>.
			</>
		),
	},
	{
		name: 'ChatGPT',
		body: (
			<>
				Install{' '}
				<a href={CHATGPT_LISTING_URL} target="_blank" rel="noopener noreferrer">
					Corsair from ChatGPT&apos;s plugin directory
				</a>
				, connect it and sign in. A custom MCP server with the address also
				works on the web; OpenAI lists custom MCP servers for Business,
				Enterprise and Edu plans.
			</>
		),
	},
	{
		name: 'Cursor / Grok Build',
		body: (
			<>
				<a
					href={CURSOR_INSTALL_URL}
					target="_blank"
					rel="noopener noreferrer"
					className="reading-button mb-4 no-underline"
					data-variant="outline"
				>
					Add to Cursor / Grok Build
				</a>
				<span className="block">
					<span>Or add this to</span>{' '}
					<code translate="no">~/.cursor/mcp.json</code>. It opens Corsair to
					sign in the first time it connects.
				</span>
				<CodeLine code={CURSOR_CONFIG} />
			</>
		),
	},
	{
		name: 'Claude Code',
		body: (
			<>
				<span>Run this, then run</span> <code translate="no">/mcp</code>{' '}
				<span>in Claude Code to sign in.</span>
				<CodeLine code={`claude mcp add --transport http corsair ${MCP_URL}`} />
			</>
		),
	},
	{
		name: 'Codex',
		body: (
			<>
				<span>Run this, then</span>{' '}
				<code translate="no">codex mcp login corsair</code>{' '}
				<span>to sign in. The Codex app and CLI share this setting.</span>
				<CodeLine code={`codex mcp add corsair --url ${MCP_URL}`} />
			</>
		),
	},
];

function Step({ title, children }: { title: string; children: ReactNode }) {
	return (
		<li className="reading-step">
			<div>
				<h3 className="reading-h3">{title}</h3>
				<div className="reading-copy">{children}</div>
			</div>
		</li>
	);
}

export function IntegrationMcpSetup({
	integration,
	connectMethod,
}: {
	integration: Pick<
		IntegrationDetailData,
		'id' | 'displayName' | 'authTypes' | 'operations'
	>;
	connectMethod: ConnectMethod | null;
}) {
	const { id, displayName } = integration;
	const risk = countToolsByRisk(integration.operations);
	const guides = clientPagesFor(id);
	const asks = integrationAsks(id);

	return (
		<>
			<ReadingSection
				id="connect"
				title={
					<>
						<span>{asks.length ? 'How to connect' : 'Connect'}</span>{' '}
						<span translate="no">{displayName}</span>{' '}
						<span>
							{asks.length
								? 'to Claude or ChatGPT'
								: 'to Claude, ChatGPT, Cursor or Codex'}
						</span>
					</>
				}
			>
				<ol className="reading-steps">
					<Step title={`Connect ${displayName} in Corsair`}>
						<p>{connectStep(connectMethod, displayName)}</p>
						<div className="mt-4">
							<TrackedLink
								cta={{
									surface: 'integration_setup',
									plugin: id,
									connect_method: connectMethod ?? 'unknown',
								}}
								href={hubMcpConnectUrl(id)}
								target="_blank"
								rel="noopener noreferrer"
								className="reading-button"
								data-variant="ink"
							>
								<span>
									<span>Connect</span> <span translate="no">{displayName}</span>
								</span>
								<ArrowRight size={16} weight="bold" aria-hidden />
							</TrackedLink>
						</div>
						<p className="reading-note mt-2">
							If your link lets the agent add apps, you can skip this: it gives
							you a sign-in link the first time it needs {displayName}.
						</p>
					</Step>

					<Step title="Add Corsair's MCP server to your agent">
						<p>Every client uses the same address:</p>
						<CodeLine code={MCP_URL} className="max-w-md" />
						<ClientSetupTabs
							clients={CLIENTS.map((client) => {
								// Each tab ends with its own full guide, not a second row of
								// the same five clients under the tabs.
								const guide = guides.find((g) => g.name === client.name);
								return guide
									? {
											...client,
											body: (
												<>
													{client.body}
													<p className="mt-4">
														<Link href={guide.href} className="reading-link">
															<span>Full {client.name} guide for</span>{' '}
															<span translate="no">{displayName}</span>
														</Link>
													</p>
												</>
											),
										}
									: client;
							})}
						/>
						<p className="reading-note mt-3">
							Antigravity, Gemini CLI, VS Code, Zed and other clients with OAuth
							sign-in work the same way. Clients without it, such as GitHub
							Copilot&apos;s coding agent, use a link&apos;s own address and an
							API key. <a href={MCP_DOCS_URL}>Setup for every client</a>
						</p>
					</Step>

					<Step title="Sign in and choose what needs your approval">
						<p>
							Your client opens Corsair to sign in. Pick a link: the apps your
							agent can use and a mode that decides what it may do without
							asking. {integrationApprovalSummary(displayName, risk)}
						</p>
					</Step>
				</ol>
			</ReadingSection>
			{asks.length ? (
				<ReadingSection
					id="what-you-can-ask"
					title={
						<>
							<span>What you can ask</span>{' '}
							<span translate="no">{displayName}</span>
						</>
					}
				>
					<ul className="reading-copy list-disc pl-5">
						{asks.map((ask) => (
							<li key={ask}>&ldquo;{ask}&rdquo;</li>
						))}
					</ul>
				</ReadingSection>
			) : null}
		</>
	);
}
