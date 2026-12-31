import clientSteps from '@/data/client-pages/clients.json';
import type { GatewayClient } from '@/lib/gateway-content';
import {
	APP_URL,
	CHATGPT_LISTING_URL,
	CURSOR_INSTALL_URL,
	MCP_URL,
} from '@/lib/site-links';
import { AgentMark } from '../kit/agent-mark';
import { Code } from '../kit/code';
import { Prompt, Steps } from '../kit/kit';
import { clean } from '../kit/plain-text';
import { GuideGroups } from './groups';
import { Rows } from './rows';
import './guides.css';

const address = <Code file="Server URL" code={MCP_URL} plain />;

// The kind of agent, its short name, and the agents.
const clientGroups = [
	[
		'Chat and desktop apps',
		'Chat apps',
		[
			'claude',
			'chatgpt',
			'grok',
			'goose',
			'hermes',
			'librechat',
			'lmstudio',
			'raycast',
			'cherry',
			'openclaw',
		],
	],
	[
		'Terminals and command lines',
		'Terminals',
		[
			'claude-code',
			'codex',
			'grok-build',
			'opencode',
			'devin-cli',
			'copilot-cli',
			'warp',
			'amp',
		],
	],
	[
		'Editors and coding agents',
		'Editors',
		[
			'cursor',
			'vscode',
			'windsurf',
			'antigravity',
			'kiro',
			'copilot-agent',
			'zed',
			'cline',
			'roo',
			'amazonq',
			'continue',
			'jetbrains',
		],
	],
	['Developer frameworks', 'Frameworks', ['mastra', 'ai-sdk', 'openai-agents']],
] as const;
function Instructions({ client }: { client: GatewayClient }) {
	const { guide, id, name, auth } = client;
	const key = auth === 'key' || auth === 'both';
	const install =
		id === 'cursor'
			? CURSOR_INSTALL_URL
			: id === 'claude'
				? clientSteps.claude.steps[0].link?.href
				: id === 'chatgpt'
					? CHATGPT_LISTING_URL
					: guide.install?.href.replaceAll(
							encodeURIComponent('https://yourname.lug.dev'),
							encodeURIComponent(MCP_URL),
						);
	const connect = 'Sign in to Corsair, then select Allow.';
	const terminal =
		id === 'claude-code' || id === 'codex' ? clientSteps[id].steps : null;
	const alternate = guide.or?.replaceAll('https://yourname.lug.dev', MCP_URL);
	// A client that signs in uses the shared address. The others have their own.
	const link = auth === 'sign-in' ? MCP_URL : '<your link URL>';
	const template = guide.snippet?.code.replaceAll(
		'https://yourname.lug.dev',
		link,
	);
	const hub = (
		<a href={APP_URL + '/me'} className="as-link">
			Open Corsair Hub
		</a>
	);
	const config = guide.snippet && template && (
		<Code
			file={guide.snippet.label.replace(/^Or /, '')}
			code={template}
			plain
		/>
	);
	const manual = (
		<>
			{key && (
				<p>
					Open your link in Corsair Hub. Replace the URL and key placeholders
					locally with that link’s address and API key. Keep the key out of
					chat.
				</p>
			)}
			{key && hub}
			{auth === 'secret-url' ? (
				<>
					<p>
						Copy the secret URL from your link in Corsair Hub. Keep it private.
					</p>
					{hub}
				</>
			) : (
				config
			)}
			{guide.steps.map((step) => (
				<div key={step.text}>
					<p>{clean(step.text)}</p>
					{step.copy?.map((v) => (
						<Code
							key={v.label}
							file={v.label}
							code={v.value.replaceAll('https://yourname.lug.dev', link)}
							plain
						/>
					))}
					{step.or && (
						<>
							<p>
								For browser sign-in, use the shared URL and {clean(step.or)}
							</p>
							{key && address}
						</>
					)}
				</div>
			))}
			{alternate && (
				<>
					<p>
						To sign in without a key, use the shared server URL below and{' '}
						{clean(alternate).replaceAll('`', '')}
					</p>
					{address}
				</>
			)}
		</>
	);
	return (
		<div className="gd-body">
			{install ? (
				<>
					<a className="as-start" href={install}>
						{guide.install?.label}
					</a>
					<Steps
						steps={[
							{
								title:
									id === 'claude'
										? 'In Claude, select Continue, then Confirm and add. Select Connect on the Corsair connector.'
										: id === 'chatgpt'
											? 'Install the Corsair plugin and select Connect.'
											: 'Confirm the installation in ' +
												name +
												'. Open Corsair in the list of MCP servers.',
							},
							{ title: connect },
						]}
					/>
					<details>
						<summary>Set up manually</summary>
						{id === 'chatgpt' && (
							<a
								className="as-link"
								href="https://help.openai.com/en/articles/12584461"
							>
								Check OpenAI’s plan and workspace requirements
							</a>
						)}
						<p>
							{id === 'claude'
								? 'In Claude, open Plugins or Customize → Connectors. Add a custom connector named Corsair. Paste this address in Server URL, then select Continue.'
								: id === 'chatgpt'
									? 'On ChatGPT web, open Plugins → + → Add custom MCP server. Name it Corsair, paste this URL, choose OAuth, acknowledge the prompt and create the plugin.'
									: id === 'cursor'
										? 'Merge this configuration into ~/.cursor/mcp.json. Keep your existing servers.'
										: 'Add a remote HTTP server named Corsair in ' +
											name +
											' and use this server URL. Choose OAuth if asked.'}
						</p>
						{id === 'cursor' && clientSteps.cursor.steps[0].cmd ? (
							<Code
								file="~/.cursor/mcp.json"
								code={clientSteps.cursor.steps[0].cmd}
								plain
							/>
						) : (
							address
						)}
					</details>
				</>
			) : terminal ? (
				<Steps
					steps={[
						{
							title: 'Run this in your terminal to add Corsair.',
							body: <Code file="Terminal" code={terminal[0].cmd ?? ''} />,
						},
						{
							title:
								id === 'codex'
									? 'If your browser doesn’t open, run this command.'
									: 'Run this command to open sign-in in your browser.',
							body: <Code file="Terminal" code={terminal[1].cmd ?? ''} />,
						},
						{ title: connect + ' Restart ' + name + '.' },
					]}
				/>
			) : (
				manual
			)}
			{key && id !== 'cursor' && (install || terminal) && (
				<details>
					<summary>Use an API key instead</summary>
					<p>
						Open your link in Hub. Use its address and key in place of the
						placeholders. Never paste the key in chat.
					</p>
					{hub}
					{config}
				</details>
			)}
			{guide.note && <p className="gd-note">{clean(guide.note)}</p>}
			<Prompt
				title="Test the connection"
				text="Which apps and accounts can I use through Corsair? List them without changing anything."
				note={'Send this in ' + name + ' and check the account names.'}
			/>
			<details>
				<summary>Missing an app or seeing the wrong account?</summary>
				<p>
					Check <a href={'/apps'}>which accounts belong to your link</a>. If an
					app is missing, <a href={'/integrations'}>find its setup guide</a> and
					connect it first. If the list is still out of date, reconnect Corsair
					in your agent.
				</p>
				<p>
					{key && !install && !terminal
						? 'Check that the key and URL came from the same link.'
						: 'If you signed in with another Corsair account, disconnect Corsair in your agent and sign in again.'}{' '}
					Ask for the app list again before making a change.
				</p>
			</details>
		</div>
	);
}
export function Guides({ clients }: { clients: GatewayClient[] }) {
	const known = clientGroups.flatMap(([, , ids]): string[] => [...ids]);
	const groups = [
		...clientGroups.map(([name, short, ids]) => ({
			name,
			short,
			group: clients.filter(({ id }) => ids.some((one) => one === id)),
		})),
		{
			name: 'Other agents',
			short: 'Other',
			group: clients.filter(({ id }) => !known.includes(id)),
		},
	].filter(({ group }) => group.length > 0);
	return (
		<GuideGroups
			groups={groups.map(({ name, short, group }) => ({
				name,
				short,
				ids: group.map(({ id }) => id),
				guides: (
					<Rows key={name} count={group.length} name="agents">
						{group.map((client) => (
							<details
								className="gd-entry"
								name="agent-setup"
								key={client.id}
								id={client.id}
							>
								<summary>
									<AgentMark id={client.id} />
									{client.name}
								</summary>
								<Instructions client={client} />
							</details>
						))}
					</Rows>
				),
			}))}
		/>
	);
}
