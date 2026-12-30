import type { ReactNode } from 'react';
import clients from '@/data/client-pages/clients.json';
import { clientPagesFor } from '@/lib/client-pages';
import type { StartAgent } from '@/lib/site-links';
import {
	agentConnectPrompt,
	hubAgentStartUrl,
	MCP_URL,
} from '@/lib/site-links';
import { AgentMark } from '../kit/agent-mark';
import { Copy } from '../kit/controls';
import type { CtaProperties } from '../tracked-link';
import { TrackedLink } from '../tracked-link';
import { RememberApp } from './last-app';
import './agent-picker.css';

const openclaw =
	`openclaw mcp set corsair '{"url":"${MCP_URL}","transport":"streamable-http","auth":"oauth"}'` +
	' && openclaw mcp login corsair';
const byHand: [string, string][] = [
	['Any agent, with this address', MCP_URL],
	[
		'Claude Code, in a terminal',
		clients['claude-code'].steps.flatMap((step) => step.cmd ?? []).join(' && '),
	],
	['Codex, in a terminal', clients.codex.steps[0].cmd ?? ''],
	['OpenClaw, in a terminal', openclaw],
];

/**
 * Opens an agent straight at Corsair. Claude and ChatGPT go through Hub, which
 * keeps the app, so the agent's sign-in names it and Allow adds it.
 */
export function OpenAgent({
	agent,
	app,
	surface,
	children,
}: {
	agent: StartAgent | 'cursor';
	app: string;
	surface: CtaProperties['surface'];
	children: ReactNode;
}) {
	return (
		<TrackedLink
			className="ap-add"
			href={
				agent === 'cursor'
					? clients.cursor.steps[0].link?.href
					: hubAgentStartUrl(agent, app)
			}
			cta={{ surface, plugin: app, agent }}
		>
			<AgentMark id={agent} />
			{children}
		</TrackedLink>
	);
}

/** One press per agent on an app's page. The commands wait under one line. */
export function AgentPicker({ id, name }: { id: string; name: string }) {
	const surface = 'integration_hero';
	return (
		<aside className="ap" id="setup" aria-label="Set up an agent">
			<RememberApp id={id} name={name} />
			<h2 id="connect">Choose your agent</h2>
			<div className="ap-go">
				<OpenAgent agent="claude" app={id} surface={surface}>
					Open in Claude
				</OpenAgent>
				<OpenAgent agent="chatgpt" app={id} surface={surface}>
					Open in ChatGPT
				</OpenAgent>
				<OpenAgent agent="cursor" app={id} surface={surface}>
					Open in Cursor
				</OpenAgent>
				<Copy
					label="Copy prompt"
					text={agentConnectPrompt(name)}
					cta={{ surface, plugin: id, agent: 'prompt' }}
				/>
			</div>
			<p>
				Sign in to Corsair when your agent asks, and choose Allow. For Claude
				Code, Codex or any other agent, paste the prompt.
			</p>
			<details>
				<summary>Set it up by hand</summary>
				{byHand.map(([title, text]) => (
					<div key={title}>
						<p>{title}</p>
						<Copy text={text} />
					</div>
				))}
				<nav aria-label="Guides">
					{clientPagesFor(id).map((guide) => (
						<a key={guide.client} href={guide.href}>
							{name} in {guide.name}, step by step
						</a>
					))}
					<a href="/agents#connect">All agents</a>
				</nav>
			</details>
		</aside>
	);
}
