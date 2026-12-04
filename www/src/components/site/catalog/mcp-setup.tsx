import { CodeLine } from '@/components/site/catalog/copy-button';
import { Tabs } from '@/components/site/catalog/tabs';
import { CURSOR_INSTALL_URL, MCP_DOCS_URL, MCP_URL } from '@/lib/site/site';

const CURSOR_CONFIG = `{
  "mcpServers": {
    "corsair": { "url": "${MCP_URL}" }
  }
}`;

// Steps per client, as on corsair.dev (components/integrations/detail/integration-mcp-setup.tsx).
const CLIENTS = [
	{
		name: 'Claude',
		body: (
			<p>
				Open <strong>Customize → Connectors → Add custom connector</strong>,
				paste the address, then select <strong>Connect</strong>.
			</p>
		),
	},
	{
		name: 'ChatGPT',
		body: (
			<p>
				Add a custom MCP server with the address and choose{' '}
				<strong>OAuth</strong>. Personal plans get read tools only.
			</p>
		),
	},
	{
		name: 'Cursor',
		body: (
			<>
				<p>
					<a
						href={CURSOR_INSTALL_URL}
						target="_blank"
						rel="noopener noreferrer"
					>
						Add to Cursor
					</a>
					, or add this to <code>~/.cursor/mcp.json</code>. Cursor opens Corsair
					to sign in the first time it connects.
				</p>
				<pre className="code-block">
					<code>{CURSOR_CONFIG}</code>
				</pre>
			</>
		),
	},
	{
		name: 'Claude Code',
		body: (
			<>
				<p>
					Run this, then run <code>/mcp</code> in Claude Code to sign in.
				</p>
				<CodeLine code={`claude mcp add --transport http corsair ${MCP_URL}`} />
			</>
		),
	},
];

/** Step 2 of every setup: the one MCP address, and where each client takes it. */
export function AddMcpServer() {
	return (
		<>
			<p>Every client uses the same address:</p>
			<CodeLine code={MCP_URL} />
			<Tabs tabs={CLIENTS} label="MCP clients" />
			<p className="fine">
				Codex, Gemini CLI, VS Code, Zed and other clients with OAuth sign-in
				work the same way. Clients without it use a link&apos;s own address and
				an API key. <a href={MCP_DOCS_URL}>Setup for every client</a>
			</p>
		</>
	);
}

export function Steps({
	steps,
}: {
	steps: { title: string; body: React.ReactNode }[];
}) {
	return (
		<ol className="steps-list">
			{steps.map((s, i) => (
				<li key={s.title}>
					<span className="steps-n">{String(i + 1).padStart(2, '0')}</span>
					<div>
						<h3>{s.title}</h3>
						{s.body}
					</div>
				</li>
			))}
		</ol>
	);
}
