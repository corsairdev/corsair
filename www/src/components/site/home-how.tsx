import Link from 'next/link';

import { CORSAIR } from '@/lib/site/mcp-cost';

/**
 * How it works: add one MCP URL to the agent, connect apps in Corsair, ask.
 * The third step leans on MCP server instructions: Corsair's server tells
 * the agent what each tool is for when it connects, so nothing is prompted.
 */

const AGENTS: readonly { name: string; kind: string; icon?: string }[] = [
	{ name: 'OpenClaw', kind: 'Personal agent', icon: '/clients/openclaw.svg' },
	{ name: 'Claude Code', kind: 'Coding agent', icon: '/clients/claude.svg' },
	{ name: 'OpenCode', kind: 'Coding agent' },
	{ name: 'Cursor', kind: 'Coding agent', icon: '/clients/cursor-light.svg' },
	{ name: 'Claude', kind: 'Chat app', icon: '/clients/claude.svg' },
	{ name: 'ChatGPT', kind: 'Chat app', icon: '/clients/chatgpt.svg' },
	{ name: 'Grok', kind: 'Chat app', icon: '/clients/grok.svg' },
];

const APPS: readonly [string, boolean][] = [
	['Gmail', true],
	['Slack', true],
	['Linear', true],
	['GitHub', true],
	['Google Calendar', false],
];

export function HomeHow() {
	return (
		<div className="hiw">
			<ol className="hiw-steps">
				<li>
					<div className="hiw-art hiw-board" aria-hidden="true">
						<span className="hiw-cap">mcp config</span>
						<pre>
							{'{\n  "mcpServers": {\n    "corsair": {\n      "url": "'}
							<b>https://ada.lug.dev/work</b>
							{'"\n    }\n  }\n}'}
						</pre>
					</div>
					<span className="hiw-n">01</span>
					<h3>Add one URL to your agent</h3>
					<p>
						Claim your MCP URL and paste it into any agent that takes MCP. Some
						clients install Corsair from their own directory instead.
					</p>
				</li>
				<li>
					<div className="hiw-art" aria-hidden="true">
						<ul className="hiw-apps">
							{APPS.map(([app, on]) => (
								<li key={app}>
									<span className="hiw-app-sq" />
									{app}
									<em className={on ? 'on' : undefined}>
										{on ? 'Connected' : 'Connect'}
									</em>
								</li>
							))}
						</ul>
					</div>
					<span className="hiw-n">02</span>
					<h3>Connect your apps in Corsair</h3>
					<p>
						Sign in to each app once, in Corsair, not in every agent. Every
						agent on your URL gets all of them.
					</p>
				</li>
				<li>
					<div className="hiw-art hiw-board" aria-hidden="true">
						<span className="hiw-cap">on connect</span>
						<p className="hiw-tools">
							corsair · {CORSAIR.tools} tools · with instructions
						</p>
						<p className="hiw-instr">
							“A question about their data: <b>search</b> with the whole
							question. A change: <b>list_operations</b>, then one{' '}
							<b>run_script</b>.”
						</p>
					</div>
					<span className="hiw-n">03</span>
					<h3>Your agent knows the rest</h3>
					<p>
						Corsair tells the agent what each tool is for when it connects.
						There is nothing to prompt or configure.
					</p>
				</li>
			</ol>
			<div className="hiw-agents">
				<p>Works with any agent that takes MCP</p>
				<ul>
					{AGENTS.map((a) => (
						<li key={a.name}>
							{a.icon ? (
								<img src={a.icon} alt="" width={18} height={18} />
							) : (
								<span className="hiw-noicon" />
							)}
							<b>{a.name}</b>
							<small>{a.kind}</small>
						</li>
					))}
				</ul>
				<Link href="/connect" className="btn outline">
					Setup for each client
				</Link>
			</div>
		</div>
	);
}
