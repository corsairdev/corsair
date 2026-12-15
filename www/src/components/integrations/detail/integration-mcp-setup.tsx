import Link from 'next/link';
import type { ReactNode } from 'react';

import { ClientSetupTabs } from '@/components/integrations/detail/client-setup-tabs';
import { CopyableCodeSnippet } from '@/components/landing/copyable-code-snippet';
import { clientPagesFor } from '@/lib/client-pages';
import type { IntegrationDetailData } from '@/lib/integration-page.types';
import {
	countToolsByRisk,
	integrationApprovalSummary,
	integrationAuthSummary,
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
				, connect it and sign in. A custom MCP server with the address works
				too, but personal plans get its read tools only.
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
					className="mt-1 mb-3 flex w-fit items-center rounded-md bg-foreground px-3 py-1.5 text-[13px] font-medium text-background no-underline transition-colors hover:bg-foreground/85"
				>
					Add to Cursor / Grok Build
				</a>
				<span>Or add this to</span>{' '}
				<code translate="no">~/.cursor/mcp.json</code>. It opens Corsair to sign
				in the first time it connects.
				<pre
					translate="no"
					className="mt-2 overflow-x-auto rounded-sm border border-border bg-muted/50 px-3 py-2 font-[family-name:var(--font-code)] text-[12px] leading-relaxed text-foreground"
				>
					<code translate="no">{CURSOR_CONFIG}</code>
				</pre>
			</>
		),
	},
	{
		name: 'Claude Code',
		body: (
			<>
				<span>Run this, then run</span> <code translate="no">/mcp</code>{' '}
				<span>in Claude Code to sign in.</span>
				<CopyableCodeSnippet
					code={`claude mcp add --transport http corsair ${MCP_URL}`}
					className="mt-2"
				/>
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
				<CopyableCodeSnippet
					code={`codex mcp add corsair --url ${MCP_URL}`}
					className="mt-2"
				/>
			</>
		),
	},
];

function Step({
	number,
	title,
	children,
}: {
	number: number;
	title: string;
	children: ReactNode;
}) {
	return (
		<li className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-3">
			<span className="mt-0.5 flex size-7 items-center justify-center rounded-full border border-border bg-card font-[family-name:var(--font-code)] text-xs text-muted-foreground">
				{number}
			</span>
			<div className="min-w-0">
				<h3 className="text-base font-medium text-foreground">{title}</h3>
				<div className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">
					{children}
				</div>
			</div>
		</li>
	);
}

export function IntegrationMcpSetup({
	integration,
}: {
	integration: Pick<
		IntegrationDetailData,
		'id' | 'displayName' | 'authTypes' | 'operations'
	>;
}) {
	const { id, displayName } = integration;
	const risk = countToolsByRisk(integration.operations);
	const guides = clientPagesFor(id);

	return (
		<section id="connect" className="scroll-mt-24 pt-8 pb-4 md:pt-10 md:pb-5">
			<div className="mx-auto max-w-[960px] px-4 sm:px-6 md:px-10">
				<h2 className="font-[family-name:var(--font-sign)] text-[clamp(1.5rem,3vw,2rem)] tracking-[0.02em] text-foreground">
					<span>Connect</span> <span translate="no">{displayName}</span>{' '}
					<span>to Claude, ChatGPT, Cursor or Codex</span>
				</h2>

				<ol className="mt-6 space-y-7">
					<Step number={1} title={`Connect ${displayName} in Corsair`}>
						<p>
							{integrationAuthSummary(displayName, integration.authTypes)}{' '}
							<a
								href={hubMcpConnectUrl(id)}
								target="_blank"
								rel="noopener noreferrer"
								className="font-medium text-primary no-underline hover:underline"
							>
								<span>Connect</span> <span translate="no">{displayName}</span>
							</a>
						</p>
						<p className="mt-2 text-sm">
							If your link lets the agent add apps, you can skip this: it gives
							you a sign-in link the first time it needs {displayName}. On a
							ChatGPT personal plan, connect {displayName} here first.
						</p>
					</Step>

					<Step number={2} title="Add Corsair's MCP server to your agent">
						<p>Every client uses the same address:</p>
						<CopyableCodeSnippet code={MCP_URL} className="mt-2 max-w-md" />
						<ClientSetupTabs clients={CLIENTS} />
						{guides.length ? (
							<p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
								<span>
									Full guide for <span translate="no">{displayName}</span> in
								</span>
								{guides.map((g) => (
									<Link
										key={g.client}
										href={g.href}
										className="font-medium text-primary no-underline hover:underline"
									>
										{g.name}
									</Link>
								))}
							</p>
						) : null}
						<p className="mt-3 text-sm">
							Antigravity, Gemini CLI, VS Code, Zed and other clients with OAuth
							sign-in work the same way. Clients without it, such as GitHub
							Copilot&apos;s coding agent, use a link&apos;s own address and an
							API key.{' '}
							<a
								href={MCP_DOCS_URL}
								className="font-medium text-primary no-underline hover:underline"
							>
								Setup for every client
							</a>
						</p>
					</Step>

					<Step number={3} title="Sign in and choose what needs your approval">
						<p>
							Your client opens Corsair to sign in. Pick a link: the apps your
							agent can use and a mode that decides what it may do without
							asking. {integrationApprovalSummary(displayName, risk)}
						</p>
					</Step>
				</ol>
			</div>
		</section>
	);
}
