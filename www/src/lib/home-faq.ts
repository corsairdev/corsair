import { number } from '@/components/site/kit/numbers';
import { credits, monthly, plans } from './plans';

const { free, pro, team } = plans;

/** What people search for about MCP gateways. The homepage shows these too. */
export const GATEWAY_FAQ = [
	{
		id: 'what-is-a-gateway',
		question: 'What is an MCP gateway?',
		answer:
			'A single endpoint between AI agents and the MCP servers or apps they use. The agent connects to the gateway, and the gateway handles sign-in, decides which tools the agent may use and routes each call to the right app. Corsair is a hosted MCP gateway: one URL for every app and agent, with nothing to run.',
	},
	{
		id: 'gateway-vs-server',
		question:
			'What is the difference between an MCP gateway and an MCP server?',
		answer:
			'An MCP server exposes the tools of one app or system. An MCP gateway sits in front of many of them and adds one address, one place to sign in, access rules and routing.',
	},
	{
		id: 'gateway-vs-proxy',
		question: 'What is the difference between an MCP gateway and an MCP proxy?',
		answer:
			'An MCP proxy forwards traffic to one server, usually to change its transport or add auth. A gateway fronts many servers or apps at once and decides, per agent, which tools it sees and what it may do with them.',
	},
	{
		id: 'gateway-vs-api-gateway',
		question: 'Is an MCP gateway the same as an API gateway?',
		answer:
			'No. An API gateway fronts REST APIs for apps and services. An MCP gateway speaks the Model Context Protocol to agents and decides which tools each agent sees and what it may do with them.',
	},
	{
		id: 'need-a-gateway',
		question: 'Do I need an MCP gateway?',
		answer:
			"Not for one agent and one server. Once you use several MCP servers, or the same ones in more than one agent, a gateway saves you a config block per app in every client, keeps tokens out of those files and keeps the agent's tool list short.",
	},
	{
		id: 'best-gateway',
		question: 'What is the best MCP gateway?',
		answer:
			"It depends on who runs it. Corsair is hosted: apps come already wired up and every agent gets the same URL. Docker's and Microsoft's open-source gateways run on your own machines with your own MCP servers and credentials. Kong, TrueFoundry and Traefik suit platform teams putting many internal MCP servers behind single sign-on and company-wide policy.",
	},
] as const;

/** The questions of the homepage as markdown (/index.md). */
export const FAQ_ITEMS = [
	...GATEWAY_FAQ,
	{
		id: 'what-is-it',
		question: 'What is an MCP URL?',
		answer:
			'One address, such as yourname.lug.dev, that you add to Claude, ChatGPT, Cursor, Codex or any MCP client. Behind it are the apps you connected to Corsair. The agent sees a short list of tools and looks up an app’s operations only when it needs them, so 1,700+ apps don’t fill its context window.',
		link: { href: '/#how-it-works', label: 'How it works' },
	},
	{
		id: 'clients',
		question: 'Which agents does it work with?',
		answer:
			'Any client that takes a remote MCP URL: Claude, ChatGPT, Cursor, Claude Code, Codex, VS Code, Windsurf, Zed, OpenCode, Hermes, OpenClaw and more. ChatGPT, Cursor, Claude Code, Hermes and OpenClaw can also install Corsair from their own plugin directories.',
		link: { href: '/connect', label: 'Setup for every client' },
	},
	{
		id: 'api-keys',
		question: 'Does my agent ever see my API keys?',
		answer:
			'No. Corsair resolves credentials at call time. Your agent sees operation names and results only.',
	},
	{
		id: 'hosted-security',
		question: 'Is it safe to connect my Gmail and Slack?',
		answer:
			"Corsair runs on the open-source SDK and uses envelope encryption: every account's API keys, tokens and synced data are encrypted with their own key, and the keys that unlock them are held in AWS KMS and rotate automatically. If our database leaked, your keys and data would stay unreadable. One customer can't reach another's data, and every action your agent takes is checked against your path's mode.",
		link: { href: '/security', label: 'Learn more about security' },
	},
	{
		id: 'cost',
		question: 'What does it cost?',
		answer: `It's free for ${free.connections} connections, unlimited app actions and ${credits(free)}. Pro is ${monthly(pro)} for unlimited connections and ${number(pro.credits)} credits, plus integration sharing and governance. Team is ${monthly(team)} for ${number(team.credits)} credits. YC companies can get Team free for up to 24 months, and startups that raised under $5M and are under 2 years old for 6.`,
		link: { href: '/#pricing', label: 'See the plans' },
	},
	{
		id: 'missing-integration',
		question: "What if I need an app you don't have?",
		answer:
			"Tell us and we'll add it. Every integration is open-source TypeScript, so you can also open a PR or scaffold a new plugin with one command.",
	},
	{
		id: 'developers',
		question: 'Can I build this into my own product?',
		answer:
			'Yes. The Corsair SDK is open source under Apache 2.0. It runs inside your app, your users connect their own accounts, and their tokens stay encrypted in your own database. Or call the same plugins over HTTP from Corsair Cloud.',
		link: { href: '/developers', label: 'Corsair for developers' },
	},
] as const;
