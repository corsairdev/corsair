import type { Metadata } from 'next';
import type { FaqItem } from '@/components/gateway/gateway-ui';
import {
	Body,
	Card,
	CardGrid,
	CodeWindow,
	EndCta,
	Faq,
	GatewayLayout,
	H3,
	JsonLd,
	PageHero,
	pageJsonLd,
	Rows,
	Section,
	textLink,
} from '@/components/gateway/gateway-ui';
import { CLAIM_HREF, MCP_DOCS_URL } from '@/lib/site-links';
import { socialMetadata } from '@/lib/social-metadata';

const PATH = '/mcp-gateway';
const TITLE = 'MCP gateway: one URL for Claude, ChatGPT and Cursor';
const DESCRIPTION =
	'Corsair is a hosted MCP gateway. Connect 1,000+ apps once, give Claude, ChatGPT, Cursor and Codex one URL, and approve risky actions before they run.';

export const metadata: Metadata = {
	title: TITLE,
	description: DESCRIPTION,
	alternates: { canonical: PATH },
	...socialMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }),
};

const BEFORE = `{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": { "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_…" }
    },
    "slack": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-slack"],
      "env": { "SLACK_BOT_TOKEN": "xoxb-…", "SLACK_TEAM_ID": "T…" }
    },
    "linear": { "url": "https://mcp.linear.app/mcp" },
    "notion": { "url": "https://mcp.notion.com/mcp" }
  }
}`;

const AFTER = `{
  "mcpServers": {
    "corsair": {
      "url": "https://yourname.lug.dev/work"
    }
  }
}`;

const MODES = [
	{
		title: 'Read',
		body: 'Reads only. Writes are refused.',
	},
	{
		title: 'Cautious (default)',
		body: 'Writes go through. Destructive actions, such as a delete, wait for your approval.',
	},
	{
		title: 'Strict',
		body: 'Every write waits for your approval. Destructive actions are refused.',
	},
	{
		title: 'Open',
		body: 'Everything runs without asking.',
	},
] as const;

const RESULTS = [
	{ value: '87% vs 78%', label: 'right answers, Corsair vs plain MCP servers' },
	{ value: '43% fewer', label: 'tokens used' },
	{ value: '3.0 vs 7.1', label: 'tool calls per question, on average' },
] as const;

const SETUP: { client: string; steps: string[]; code?: string }[] = [
	{
		client: 'Claude',
		steps: [
			'Open Customize, then Connectors.',
			'Select Add, then Add custom connector.',
			'Paste your URL, select Continue, confirm the name and select Add. Claude sends you to Corsair to sign in.',
		],
	},
	{
		client: 'ChatGPT',
		steps: [
			'Open Plugins and select +, then Add custom MCP server.',
			'Paste your URL and choose OAuth.',
			'In a new chat, type @ and pick the plugin. Whether you can add a custom MCP server depends on your ChatGPT workspace settings.',
		],
	},
	{
		client: 'Cursor',
		steps: [
			'Add the URL to ~/.cursor/mcp.json, as in the example above.',
			'Enable the server in Cursor. The first connection opens Corsair in your browser to sign in.',
		],
	},
	{
		client: 'Codex',
		steps: ['Run both commands. The second one opens the sign-in.'],
		code: `codex mcp add corsair --url https://yourname.lug.dev/work
codex mcp login corsair`,
	},
	{
		client: 'Claude Code',
		steps: ['Add the server, then run /mcp inside Claude Code and sign in.'],
		code: 'claude mcp add --transport http corsair https://yourname.lug.dev/work',
	},
];

const FAQ: FaqItem[] = [
	{
		q: 'What is an MCP gateway?',
		a: 'An MCP gateway is one endpoint between AI agents and the MCP servers or apps they use. The agent connects to the gateway. The gateway handles sign-in, decides which tools the agent may use and sends each call to the right app.',
	},
	{
		q: 'Do I need an MCP gateway, or is one MCP server enough?',
		a: 'One MCP server is enough for one agent and one app. Once you use several apps, or the same apps in more than one agent, a gateway saves you a config block per app in every client and keeps tokens out of those files.',
	},
	{
		q: 'What is the difference between an MCP gateway and an API gateway?',
		a: 'An API gateway fronts REST APIs for apps and services. An MCP gateway speaks the Model Context Protocol to agents, and decides which tools each agent sees and what it may do with them.',
	},
	{
		q: 'Can I use one URL in Claude, ChatGPT, Cursor and Codex?',
		a: 'Yes. Corsair gives you one URL. Add it to Claude, ChatGPT, Cursor, Codex or any other client that takes a remote MCP URL, and each one signs in to Corsair.',
	},
	{
		q: 'How does Corsair stop risky actions?',
		a: 'Each URL path has a mode: Read, Cautious, Strict or Open. In Cautious, the default, writes go through and destructive actions such as a delete wait for your approval. In Strict, every write waits. In Read, writes are refused.',
	},
	{
		q: 'Does a gateway save tokens?',
		a: 'In our test it did. We asked 116 real work questions through Corsair and through plain MCP servers. Corsair used 43% fewer tokens, gave the right answer 87% of the time against 78%, and made 3.0 tool calls on average against 7.1. We did not measure speed.',
	},
	{
		q: 'Is Corsair self-hosted or hosted?',
		a: 'Corsair hosts the gateway, so you run nothing. It runs on the Corsair SDK, which is open source under Apache 2.0, if you need to run the same thing in your own infrastructure.',
	},
	{
		q: 'How many apps does Corsair support?',
		a: 'More than 1,000. Gmail, Slack, GitHub, Linear and Notion are among them. You connect each one once, and every agent on your URL can use it.',
	},
];

export default function McpGatewayPage() {
	return (
		<GatewayLayout>
			<JsonLd
				data={pageJsonLd({
					path: PATH,
					title: TITLE,
					description: DESCRIPTION,
					crumbs: [{ name: 'MCP gateway', path: PATH }],
					faq: FAQ,
				})}
			/>

			<PageHero
				eyebrow="MCP gateway"
				title="An MCP gateway you don't have to run"
				lede="An MCP gateway is one endpoint between your AI agents and the apps they use. Corsair hosts one for you. Connect 1,000+ apps once, then add one URL to Claude, ChatGPT, Cursor and Codex."
				ctas={[
					{ label: 'Claim your URL', href: CLAIM_HREF },
					{ label: 'Setup per client', href: '#setup' },
				]}
			/>

			<Section id="what-is" title="What is an MCP gateway?">
				<Body>
					An MCP gateway sits between AI agents and the MCP servers or apps they
					use. The agent connects to the gateway. The gateway handles sign-in,
					decides which tools the agent may use and sends each call to the right
					app.
				</Body>
				<Body className="mt-4">
					An MCP server exposes the tools of one app. A gateway sits in front of
					many of them and adds one address, one place to sign in and access
					rules. An API gateway is a different thing: it fronts REST APIs for
					apps, not tools for agents.
				</Body>
			</Section>

			<Section
				id="config"
				title="Four MCP servers, or one URL"
				lede="Without a gateway, every client keeps its own copy of the first file, tokens included. With Corsair, every client gets the second one."
				width="wide"
			>
				<div className="grid gap-4 md:grid-cols-2">
					<CodeWindow
						title="~/.cursor/mcp.json, one server per app"
						code={BEFORE}
					/>
					<CodeWindow title="~/.cursor/mcp.json, with Corsair" code={AFTER} />
				</div>
			</Section>

			<Section id="modes" title="Modes and approvals">
				<Body>
					Corsair gives each URL path a mode. A path such as /work and a path
					such as /personal can have different modes. Say your agent is asked to
					delete a calendar event on a Cautious path. The delete waits for your
					approval, and reading or creating events goes through.
				</Body>
				<div className="mt-6">
					<Rows rows={MODES} />
				</div>
			</Section>

			<Section id="results" title="Does a gateway help the agent?" width="wide">
				<CardGrid columns={3}>
					{RESULTS.map((r) => (
						<Card key={r.value}>
							<H3>{r.value}</H3>
							<Body>{r.label}</Body>
						</Card>
					))}
				</CardGrid>
				<Body className="mt-6">
					How we measured: 116 real work questions, each asked through Corsair
					and through plain MCP servers (bench, 2026-12-10). We did not measure
					speed.
				</Body>
			</Section>

			<Section
				id="setup"
				title="Add your URL to Claude, ChatGPT, Cursor and Codex"
				lede="Your URL looks like https://yourname.lug.dev/work. There is no API key to paste. Each client sends you to Corsair to sign in."
				width="wide"
			>
				<CardGrid columns={3}>
					{SETUP.map((s) => (
						<Card key={s.client}>
							<H3>{s.client}</H3>
							<ol className="flex list-decimal flex-col gap-2 pl-5">
								{s.steps.map((step) => (
									<li
										key={step}
										className="text-[15px] leading-[1.6] text-muted-foreground"
									>
										{step}
									</li>
								))}
							</ol>
							{s.code ? <CodeWindow title="Terminal" code={s.code} /> : null}
						</Card>
					))}
				</CardGrid>
				<Body className="mt-6">
					Using VS Code, Windsurf, Zed or another client?{' '}
					<a href="/connect" className={textLink}>
						Setup for every client
					</a>
					, with the exact config for each.
				</Body>
			</Section>

			<Section id="questions" title="Questions">
				<Faq items={FAQ} />
			</Section>

			<EndCta
				title="One URL for every app and every agent."
				ctas={[
					{ label: 'Claim your URL', href: CLAIM_HREF },
					{ label: 'Read the docs', href: MCP_DOCS_URL, external: true },
				]}
			/>
		</GatewayLayout>
	);
}
