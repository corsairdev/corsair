import type { ReactNode } from 'react';
import clients from '@/data/client-pages/clients.json';
import { clientPagesFor } from '@/lib/client-pages';
import { CHATGPT_LISTING_URL, MCP_URL } from '@/lib/site-links';
import { AgentMark } from '../kit/agent-mark';
import { Copy } from '../kit/controls';
import { ConnectTabs } from './connect-tabs';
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
	agent,
	name,
	href,
}: {
	agent: string;
	name: string;
	href: string;
}) {
	return (
		<a className="ap-add" href={href}>
			<AgentMark id={agent} />
			Add to {name}
		</a>
	);
}

const agents: { id: string; name: string; body: ReactNode }[] = [
	{
		id: 'claude',
		name: 'Claude',
		body: (
			<>
				<Add agent="claude" name="Claude" href={link('claude')} />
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
				<Add agent="chatgpt" name="ChatGPT" href={CHATGPT_LISTING_URL} />
				<p>Choose Connect and sign in to Corsair.</p>
			</>
		),
	},
	{
		id: 'cursor',
		name: 'Cursor',
		body: (
			<>
				<Add agent="cursor" name="Cursor" href={link('cursor')} />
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
	return (
		<aside className="ap" id="setup" aria-label="Set up an agent">
			<h2 id="connect">Choose your agent</h2>
			<ConnectTabs
				names={agents.map((agent) => agent.name)}
				ids={agents.map((agent) => agent.id)}
				panels={agents.map((agent) => {
					const page = pages.find((p) => p.client === agent.id);
					return (
						<div key={agent.id} className="ap-panel">
							{agent.body}
							<nav aria-label={agent.name + ' guides'}>
								{page && (
									<a href={page.href}>
										{name} in {agent.name}, step by step
									</a>
								)}
								<a href="/agents#connect">All agents</a>
							</nav>
						</div>
					);
				})}
			/>
		</aside>
	);
}
