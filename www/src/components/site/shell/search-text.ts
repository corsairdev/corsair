import { monthly, plans } from '@/lib/plans';

const { free, pro, team } = plans;

// The words Google already ranks these pages for, carried over from the old
// site. A page here keeps them in its title and description whatever its
// headline says.
export const searchText: Record<string, [string, string]> = {
	'/': [
		'Corsair: The MCP Gateway for Faster, Smarter Agents',
		'One MCP URL for Claude, ChatGPT and Cursor. Connect 2,000+ apps, search across your accounts and choose which actions need approval.',
	],
	'/agents': [
		'AI agents on one MCP URL: who did what, and setup guides',
		'Claude, ChatGPT, Cursor and your other AI agents share one MCP URL. See which agent made each call, end a sign-in and find the setup guide for each one.',
	],
	'/connect': [
		'Connect your MCP URL to Claude, ChatGPT, Cursor and 25+ agents',
		'Setup for every MCP client: install Corsair from ChatGPT, Cursor, Hermes or OpenClaw, or paste your MCP URL into Claude Code, VS Code, Codex and more.',
	],
	'/mcp-gateway': [
		'MCP gateway: one URL for Claude, ChatGPT and Cursor',
		'An MCP gateway gives your AI agents one URL for all your apps. Corsair is a hosted MCP gateway: connect 2,000+ apps once and choose what needs your approval.',
	],
	'/pricing': [
		`Pricing: free MCP URL, Pro $${pro.price}, Team ${monthly(team)}`,
		`Corsair's MCP gateway is free for ${free.connections} connections and unlimited app actions. Pro is ${monthly(pro)}, Team is $${team.price}. YC companies and early startups can get Team free.`,
	],
	'/skills': [
		'Skills: jobs your agent can run with your apps',
		'Ready-made skills for Claude, ChatGPT, Cursor and other agents: a morning brief, meeting follow-ups, a revenue digest and more. Connect apps, paste one prompt.',
	],
	'/compare': [
		'How Corsair compares: Composio, Zapier MCP, Pipedream and more',
		'Corsair next to Composio, Zapier MCP, Pipedream, Smithery, Monid, treg, GBrain and Nango, with sources and when each is the better pick.',
	],
	'/blog': [
		'Blog: AI agent integrations, MCP and OAuth',
		'Guides and tested comparisons on connecting AI agents to apps: MCP servers, multi-tenant OAuth, permissions and approvals, and the Corsair open-source SDK.',
	],
	'/security': [
		'Security: how we protect your keys and app data',
		'How Corsair keeps API keys, tokens and app data safe: envelope encryption per account, keys in AWS KMS, no cross-tenant access, sandboxed scripts, approvals.',
	],
	'/partners': [
		'Partners: put your app in front of every agent',
		'Partner with Corsair: list your app as an integration, give people one-click sign-in, offer your API without a customer key, or build Corsair into your product.',
	],
	'/startups': [
		'Startup program: the Team plan free for early startups',
		'Early startups and open-source companies can use the Corsair Team plan free for 6 months. See who can get it and how to ask for a code.',
	],
	'/yc': [
		'YC deal: the Team plan free for YC companies',
		'YC companies can use the Corsair Team plan free for 24 months. Copy your code from Bookface, enter it in Billing and send us one email.',
	],
	'/brand': [
		'Brand: logo, colors and type',
		'The Corsair logo, colors and type, with the rules for using them. Download the lockup, the Block mark, the wordmark and badges in SVG and PNG.',
	],
	'/integrations': [
		'2,000+ MCP integrations for Claude and ChatGPT',
		'Browse 2,000+ Corsair integrations for AI agents: Gmail, Slack, GitHub, Notion and more, as MCP servers for Claude, ChatGPT and Cursor or from the SDK.',
	],
	'/developers': [
		'Corsair for developers: TypeScript SDK and Hub',
		'Add any integration to your product in minutes. Open-source TypeScript SDK for OAuth, webhooks and approvals, self-hosted or hosted on Corsair Hub.',
	],
	'/use-cases': [
		'AI Agent Use Cases for Slack, Gmail and GitHub',
		'Prompts for Claude, ChatGPT and Cursor once your apps are connected in Corsair: Slack reminders, morning briefings, GitHub to Linear and sales call prep.',
	],
	'/built-with': [
		'Built with Corsair: apps and agents people made',
		'Apps, agents and tools built on Corsair by developers outside the team: Gmail and Calendar assistants, workspaces and team automation, each with its code.',
	],
};
