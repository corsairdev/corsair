import type { ReactNode } from 'react';
import clients from '@/data/client-pages/clients.json';
import { clientPagesFor } from '@/lib/client-pages';
import { CHATGPT_LISTING_URL, MCP_URL } from '@/lib/site-links';
import { AgentMark } from '../kit/agent-mark';
import { Copy } from '../kit/controls';
import { TrackedLink } from '../tracked-link';
import { ConnectTabs } from './connect-tabs';
import { RememberApp } from './last-app';
import './agent-picker.css';

const link = (id: 'claude' | 'cursor') => clients[id].steps[0].link?.href ?? '';
const command = (id: 'claude-code' | 'codex', step: 0 | 1) =>
	clients[id].steps[step].cmd ?? '';
const openclaw =
	`openclaw mcp set corsair '{"url":"${MCP_URL}","transport":"streamable-http","auth":"oauth"}'` +
	' && openclaw mcp login corsair';

// The one thing to press here, in ink so it does not compete with the rust
// button that connects the app.
function Add({
	app,
	agent,
	name,
	href,
}: {
	app: string;
	agent: string;
	name: string;
	href: string;
}) {
	return (
		<TrackedLink
			className="ap-add"
			href={href}
			cta={{ surface: 'integration_setup', plugin: app, client: agent }}
		>
			<AgentMark id={agent} />
			Add to {name}
		</TrackedLink>
	);
}

const agentsFor = (
	app: string,
): { id: string; name: string; body: ReactNode }[] => [
	{
		id: 'claude',
		name: 'Claude',
		body: (
			<>
				<Add app={app} agent="claude" name="Claude" href={link('claude')} />
				<p>Choose Continue, then Confirm and add.</p>
				<details>
					<summary>Use Claude Code instead</summary>
					<Copy text={command('claude-code', 0)} />
					<Copy text={command('claude-code', 1)} />
				</details>
				<details>
					<summary>Add it by hand</summary>
					<p>
						In Customize, open Connectors and add a custom connector named
						Corsair with this URL.
					</p>
					<Copy text={MCP_URL} />
				</details>
			</>
		),
	},
	{
		id: 'chatgpt',
		name: 'ChatGPT',
		body: (
			<>
				<Add
					app={app}
					agent="chatgpt"
					name="ChatGPT"
					href={CHATGPT_LISTING_URL}
				/>
				<p>Choose Connect and sign in to Corsair.</p>
			</>
		),
	},
	{
		id: 'cursor',
		name: 'Cursor',
		body: (
			<>
				<Add app={app} agent="cursor" name="Cursor" href={link('cursor')} />
				<p>Confirm the server, then sign in to Corsair in your browser.</p>
				<details>
					<summary>Add it by hand</summary>
					<p>Put this in ~/.cursor/mcp.json and keep your other servers.</p>
					<Copy text={clients.cursor.steps[0].cmd ?? MCP_URL} />
				</details>
			</>
		),
	},
	{
		id: 'codex',
		name: 'Codex',
		body: (
			<>
				<p>Run this in a terminal. Your browser opens to sign in.</p>
				<Copy text={command('codex', 0)} />
				<p>If it doesn’t open, run this.</p>
				<Copy text={command('codex', 1)} />
			</>
		),
	},
	{
		id: 'openclaw',
		name: 'OpenClaw',
		body: (
			<>
				<p>Run this in a terminal, then open the sign-in link it prints.</p>
				<Copy text={openclaw} />
			</>
		),
	},
];

// Pick an agent on an app's page, and get the one thing to do in it.
export function AgentPicker({ id, name }: { id: string; name: string }) {
	const pages = clientPagesFor(id);
	const agents = agentsFor(id);
	return (
		<aside className="ap" id="setup" aria-label="Set up an agent">
			<RememberApp id={id} name={name} />
			<h2 id="connect">Choose your agent</h2>
			<ConnectTabs
				names={agents.map((agent) => agent.name)}
				ids={agents.map((agent) => agent.id)}
				panels={agents.map((agent) => {
					// Claude Code is set up in Claude's tab, so its guide is there too.
					const guides = pages.filter(
						(p) =>
							p.client === agent.id ||
							(agent.id === 'claude' && p.client === 'claude-code'),
					);
					return (
						<div key={agent.id} className="ap-panel">
							{agent.body}
							<nav aria-label={agent.name + ' guides'}>
								{guides.map((guide) => (
									<a key={guide.client} href={guide.href}>
										{name} in{' '}
										{guide.client === agent.id ? agent.name : guide.name}, step
										by step
									</a>
								))}
								<a href="/agents#connect">All agents</a>
							</nav>
						</div>
					);
				})}
			/>
		</aside>
	);
}
