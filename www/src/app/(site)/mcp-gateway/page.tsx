import { counts } from '@/components/site/catalog/counts';
import { Illustration } from '@/components/site/drawing/prints/illustration';
import { Code } from '@/components/site/kit/code';
import { freeSummary } from '@/components/site/pricing/plans';
import { HowTo } from '@/components/site/products/page-parts';
import { Chapter, Edition, meta } from '@/components/site/shell/edition';
import { Folio } from '@/components/site/shell/folio';
import { FAQ } from '@/components/site/shell/frame';
import { CLAIM_HREF, GLAMA_URL, MCP_URL } from '@/lib/site-links';
import type { ClientGuide } from './client-tabs';
import { ClientTabs } from './client-tabs';
import { OneCall } from './one-call';
import './gateway.css';

const title = 'One MCP gateway for every agent.';
const lead = `An MCP gateway is one address between your AI agents and your apps. Connect each of ${counts.apps} apps to Corsair once, paste the URL into any agent and set the rules in one place.`;
export const metadata = meta('/mcp-gateway', title, lead);

const url = <Code file="Server URL" code={MCP_URL} plain />;
const clients: ClientGuide[] = [
	{
		id: 'claude',
		name: 'Claude',
		steps: [
			'Open Plugins or Customize → Connectors. Select + Add.',
			'Choose Add custom connector and paste the URL.',
			'Select Continue, then Add. Sign in to Corsair when prompted.',
		],
		code: url,
		note: 'Claude’s free plan allows one custom connector. On a Team or Enterprise plan, an owner adds it first.',
	},
	{
		id: 'chatgpt',
		name: 'ChatGPT',
		steps: [
			'Install Corsair from the ChatGPT plugin directory. This is the simplest way.',
			'To add the URL yourself, open Plugins, select + and choose Add custom MCP server.',
			'Paste the URL, select OAuth, acknowledge the prompt and create the plugin.',
		],
		code: url,
		note: 'Custom servers work on the web. OpenAI lists them for Business, Enterprise and Edu. You may need your workspace admin’s permission.',
	},
	{
		id: 'cursor',
		name: 'Cursor / Grok Build',
		steps: [
			'Add this to ~/.cursor/mcp.json. Keep the servers you already have.',
			'Enable the server and sign in to Corsair when your browser opens.',
		],
		code: (
			<Code
				file="~/.cursor/mcp.json"
				code={JSON.stringify(
					{ mcpServers: { corsair: { url: MCP_URL } } },
					null,
					2,
				)}
				plain
			/>
		),
	},
	{
		id: 'codex',
		name: 'Codex',
		steps: [
			'Run this command. Your browser opens so you can sign in.',
			'If it doesn’t open, run codex mcp login corsair.',
		],
		code: (
			<Code file="Terminal" code={`codex mcp add corsair --url ${MCP_URL}`} />
		),
	},
	{
		id: 'claude-code',
		name: 'Claude Code',
		steps: ['Run both commands. The second one signs you in.'],
		code: (
			<Code
				file="Terminal"
				code={`claude mcp add --transport http corsair ${MCP_URL}\nclaude mcp login corsair`}
			/>
		),
	},
];

export default function Page() {
	return (
		<Edition
			title={title}
			lead={lead}
			trail={[['MCP gateway', '/mcp-gateway']]}
			extra={{ dateModified: '2026-12-24' }}
			art={<Illustration subject="switchboard" />}
			actions={
				<>
					<a className="as-start" href={CLAIM_HREF}>
						Start free
					</a>
					<a className="as-copy" href="#setup">
						Set up an agent
					</a>
				</>
			}
		>
			<Folio
				id="access"
				stop="Example"
				title="One request, start to end."
				lead="You ask your agent to cancel Thursday’s pricing review in Google Calendar. Pick a rule and follow the call."
				link={['How approvals work', '/approvals']}
			>
				<OneCall />
			</Folio>
			<Chapter
				band
				id="setup"
				stop="Set up"
				title="Add the same URL to each agent."
				intro={
					<>
						<p>
							Paste one URL and sign in. Each agent then has the same apps,
							accounts and rules.
						</p>
						<a className="as-link" href="/agents#connect">
							Setup for every agent
						</a>
					</>
				}
			>
				<ClientTabs clients={clients} />
			</Chapter>
			<HowTo
				id="first-task"
				stop="Test it"
				band={false}
				how={{
					title: 'Check that it works.',
					result:
						'The list should match the accounts you connected. If an app is missing, reconnect Corsair in your agent.',
					prompt:
						'Which apps and accounts can you reach through Corsair? List them without changing anything.',
					steps: [
						[
							'Compare the list',
							'Open Apps in Corsair and check that your agent names the same accounts.',
						],
						[
							'Look something up',
							'Ask “Summarize my newest unread email. Don’t reply.” Compare the answer with your inbox.',
						],
						[
							'Repeat it in a second agent',
							'Add the same URL there and sign in. It should give you the same list.',
						],
						[
							'Try a change you can undo',
							'Set your link to Strict and ask for a Gmail draft to yourself. Approve it once and look in Drafts.',
						],
					],
				}}
			/>
			<Folio
				band
				id="vs-server"
				stop="When it helps"
				title="When does a gateway help?"
				lead="Do you use one app in one agent? Use that app’s own MCP server. A gateway helps when you add more."
				link={['Compare Corsair with other tools', '/compare']}
			>
				<div className="ae-comparison">
					<table aria-label="One server per app, next to one gateway">
						<thead>
							<tr>
								<th scope="col">What you do</th>
								<th scope="col">One server per app</th>
								<th scope="col">Corsair gateway</th>
							</tr>
						</thead>
						<tbody>
							{[
								[
									'Set up',
									'Add each server to each agent.',
									'Paste one URL into each agent. Corsair hosts and updates the server.',
								],
								[
									'Sign in',
									'Sign in to each server from each agent.',
									'Connect each app once in Corsair.',
								],
								[
									'Load tools',
									'Each server adds its own list. GitHub’s loaded 46 tools by default on 16 December 2026.',
									'Your agent gets a short, fixed set of tools and looks up the rest.',
								],
								[
									'Keep app keys',
									'Local servers often keep app tokens in configuration files.',
									'App tokens stay encrypted in Corsair, away from your agent’s files.',
								],
								[
									'Set rules',
									'Each server has its own rules.',
									'Change a rule once for every agent on that link.',
								],
							].map(([label, server, gateway]) => (
								<tr key={label}>
									<th scope="row">{label}</th>
									<td>{server}</td>
									<td>{gateway}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<nav className="ae-jumps mt-6" aria-label="Gateway resources">
					<a href="https://corsair.dev/blog/best-mcp-gateways">
						Best MCP gateways compared
					</a>
					<a href={GLAMA_URL} target="_blank" rel="noopener noreferrer">
						Corsair on Glama
					</a>
				</nav>
			</Folio>
			<FAQ
				groups={{
					Setup: [
						[
							'What is an MCP gateway?',
							'A gateway is a server between your AI agents and the apps they use. MCP stands for Model Context Protocol. A gateway handles sign-in and enforces access rules too.',
						],
						[
							'How many tools load into context?',
							'A small built-in set. It stays the same size when you add GitHub, Linear or hundreds of other apps, because your agent looks up app actions as it needs them. Connecting a Corsair repo adds a few more tools.',
						],
						[
							'Too many MCP tools are filling up my agent’s context window. How do I fix it?',
							'Use one gateway URL in place of one server per app. Corsair gives your agent a short set of tools. The agent looks up an app’s actions when a task needs them.',
						],
						[
							'What is an MCP aggregator, router or proxy?',
							'A server that shows several MCP servers as one. A gateway does that and also handles sign-in and rules. People use the names loosely.',
						],
						[
							'A new app does not show up in my client. What do I do?',
							'Reconnect Corsair in your agent and ask again. Claude, Claude Code and ChatGPT can keep a copy of the old list. In Claude Code, run /mcp and reconnect corsair.',
						],
						[
							'Is Corsair hosted, or can I run it myself?',
							'Corsair hosts the gateway. To run integrations inside your own app with your own database, use the open-source Corsair SDK under Apache 2.0.',
						],
						[
							'How do I use the same MCP servers in Claude Desktop, Cursor and Codex without copying the config?',
							'Add the same Corsair URL to each agent and sign in. Your accounts and rules stay in Corsair. Neither mcp.json nor claude_desktop_config.json needs an app token.',
						],
						['What does it cost to start?', freeSummary],
					],
					Access: [
						[
							'Can I control what the agent is allowed to do?',
							'Yes. Each link has a rule: Read, Cautious, Strict or Open. You can also set a rule for one account. Corsair checks it before each call, whatever the agent asks.',
						],
						[
							'How can I require human approval before an AI agent deletes or changes data in my apps?',
							'Set your link to Strict: every change waits for your yes and deletes are refused. On Cautious, only deletes wait. You see exactly what will run, and one yes covers one call. New links start on Open, which almost never asks.',
						],
						[
							'How do I keep my AI agent’s access to work apps separate from my personal apps?',
							'Connect up to five accounts per app and give each its own rule. You could keep your personal inbox on Read and your work inbox on Strict.',
						],
						[
							'How do I share one MCP setup with my whole team?',
							'Share your accounts, not your URL. Open Team in Corsair, then Share apps. Choose the accounts and a person or team. Pick Read only or Read and act, and an end date if you want one. Your teammate adds it to their link. Their agent can use the account without seeing its token, and you can stop the share at any time.',
						],
						[
							'Can agents see my passwords or tokens?',
							'No. Corsair encrypts credentials at rest with a separate key per account. It adds the credential when it calls the app. OAuth access tokens issued to agents expire after one hour.',
						],
						[
							'Is it safe to connect Gmail and Slack?',
							'Your agent never sees an app token, and Corsair checks your rule before each call. Set the link to Read before you connect something sensitive. Then nothing can be sent or deleted.',
						],
					],
					Choosing: [
						[
							'Do I need an MCP gateway?',
							'Not if you use one app in one agent. That agent can talk to the app’s own MCP server. A gateway helps when you use several apps or several agents: you connect each app once, and every agent with the URL can reach it.',
						],
						[
							'What is a good hosted MCP gateway so I can use one URL for all my apps in Claude, ChatGPT and Cursor?',
							`Corsair is a hosted MCP gateway. Connect your apps once and paste the URL into Claude, ChatGPT, Cursor / Grok Build or Codex. There is nothing to run or update yourself. ${freeSummary}`,
						],
						[
							'Is there a unified MCP server that connects all my apps?',
							`Yes. Corsair is one MCP server at one URL for ${counts.apps} apps, such as Gmail, Slack, GitHub, Notion, Linear and Google Calendar.`,
						],
						[
							'How do I connect Claude to many apps with one MCP URL?',
							'Connect your apps in Corsair, then add the URL to Claude as a custom connector and sign in. Every app you connected is there in the chat.',
						],
						[
							'How can I give Claude and ChatGPT access to my Gmail, Slack and Notion with one setup?',
							'Connect Gmail, Slack and Notion once in Corsair. In Claude, open Plugins or Customize → Connectors and add the URL as a custom connector. In ChatGPT, install Corsair from the plugin directory. Both then reach all three apps.',
						],
						[
							'Which clients support a remote MCP URL?',
							'Claude, ChatGPT, Cursor / Grok Build, Codex, Claude Code and many more. Each one signs in to Corsair. OpenAI lists custom MCP servers for Business, Enterprise and Edu, on the web. In ChatGPT, the plugin directory is the simplest way.',
						],
						[
							'Does Corsair work in Claude Duet?',
							'Yes. Claude Duet uses the connectors on your Claude account. Add the URL to Claude as a custom connector, and Duet can reach the apps you connected. On Team plans, an owner adds the connector first.',
						],
						[
							'What is the best app to manage all my MCP servers in one place?',
							'If you use several apps or agents, a gateway does this: Corsair keeps your accounts, sign-ins and rules in one place, and each agent needs only the URL. If you use one app in one agent, add that app’s own MCP server and skip the gateway.',
						],
					],
				}}
			/>
			<div className="as-width ae-endnote">
				Updated <time dateTime="2026-12-24">24 December 2026</time>
			</div>
		</Edition>
	);
}
