/**
 * What we say about the products people weigh us against, for /compare. Every
 * claim about another product comes from its own public pages, listed in
 * `sources` and checked on the date shown. The Corsair side of the tables is in
 * components/site/compare/comparison-choices.ts.
 */

import { plans } from '@/lib/plans';

const { free } = plans;

export const CHECKED = '2026-11-20';
export const CHECKED_LABEL = '20 November 2026';

/** How many apps the gateway connects, rounded down as on the rest of corsair.dev. */
export const APP_COUNT = '2,000+';

export type FaqItem = { q: string; a: string };

export type CompareGroup = 'one-url' | 'paid-data' | 'memory';

/** What the other product has, by the row it stands in. */
export type CompareFact = { label: string; them: string };

export type GatewayComparison = {
	slug: string;
	name: string;
	/** Shown as "Corsair vs <vsName>"; defaults to name. */
	vsName?: string;
	url: string;
	group: CompareGroup;
	/** Set when this page's facts were checked after CHECKED. */
	checked?: { date: string; label: string };
	metaTitle: string;
	metaDescription: string;
	/** A question people search for, and its answer, over the table of the SDKs. */
	asked?: { question: string; answer: string };
	rows: CompareFact[];
	faq: FaqItem[];
	sources: { label: string; url: string }[];
};

export const COMPARISONS: GatewayComparison[] = [
	{
		slug: 'composio',
		name: 'Composio For You',
		vsName: 'Composio',
		url: 'https://composio.dev/for-you',
		group: 'one-url',
		checked: { date: '2026-12-15', label: '15 December 2026' },
		metaTitle: 'Open-source alternative to Composio: Corsair vs Composio',
		metaDescription:
			'Corsair is an open-source alternative to Composio: an Apache 2.0 TypeScript SDK and MCP package for 2,000+ apps. Compared on license, hosting and MCP.',
		asked: {
			question: 'Is Corsair an open-source alternative to Composio?',
			answer:
				"Yes. Corsair's TypeScript SDK, its app packages and its MCP package are open source under Apache 2.0. Its hosted gateway is optional. Composio's SDK is open source too (MIT), so the main difference is where it runs: Corsair keeps credentials in your own database and can run without any hosted service.",
		},
		rows: [
			{
				label: 'What it is',
				them: "Composio's MCP and CLI for personal automation with your own accounts, separate from its developer platform.",
			},
			{
				label: 'How an agent connects',
				them: 'One shared URL (connect.composio.dev/mcp) with OAuth, or the Composio CLI for coding agents. Seven meta-tools, including a Python workbench and a bash tool.',
			},
			{
				label: 'Your apps',
				them: '2,000+ apps on its For You and pricing pages (its Connect docs say 1,500+). Up to 10 accounts per app.',
			},
			{
				label: 'Paid tools per call',
				them: "Instant tools: 93 apps and 3,057 tools on Composio's accounts, priced per tool and paid from credits.",
			},
			{
				label: 'Free plan',
				them: 'Up to 3 members, 10,000 app tool calls a month, $2 of credits once, up to 3 of your own MCP servers.',
			},
			{
				label: 'Paid plans',
				them: 'Standard $18 per seat a month with $18 of credits per seat, marked coming soon. Enterprise custom. Extra tool calls $0.005 each.',
			},
			{
				label: 'Built-in apps',
				them: 'None listed: no file store or database.',
			},
			{
				label: 'Skills and routines',
				them: "Team skills (25 shared on Free). Its For You plans list no scheduled routines. Composio's developer-platform Triggers send app events to a webhook URL you run.",
			},
			{
				label: 'Approvals and controls',
				them: 'Firewall: plain-English policies that block calls and scrub secrets and personal data, on Standard and Enterprise only.',
			},
			{
				label: 'Open source',
				them: "The SDK is open source (MIT); the hosted service isn't. Enterprise can run in your own cloud.",
			},
		],
		faq: [
			{
				q: 'What is an open-source alternative to Composio?',
				a: "Corsair. It is a TypeScript SDK and MCP gateway for 2,000+ apps, licensed under Apache 2.0. You can run it inside your own app, with credentials in your own database. Composio's SDK is open source too (MIT), so compare where each one runs, not only the license.",
			},
			{
				q: 'Is Composio open source?',
				a: 'Its SDK is. The ComposioHQ/composio repository is MIT licensed (checked 15 December 2026). Its quickstart needs a Composio API key, and its pricing page lists self-hosting only on the Enterprise plan.',
			},
			{
				q: 'Is Corsair a TypeScript SDK for integrations and MCP tools?',
				a: 'Yes. Install the corsair package and one @corsair-dev package for each app, then call every app the same typed way. The @corsair-dev/mcp package gives the same apps to an agent as MCP tools, with adapters for the Vercel AI SDK, the Anthropic SDK, OpenAI and Mastra.',
			},
			{
				q: 'Is Corsair a Rube alternative?',
				a: "Yes. Corsair's MCP gateway does what Rube did, one MCP URL for your apps in Claude, ChatGPT, Cursor and other agents, and adds built-in files and memories, routines and approvals. Rube shut down on 16 May 2026.",
			},
			{
				q: 'Did Rube accounts move to Composio For You?',
				a: "No. Rube's shutdown notice says accounts are not migrated automatically, so users reconnect their apps from scratch, on For You or anywhere else.",
			},
			{
				q: 'Which has more apps?',
				a: 'About the same: both list 2,000+ apps, and both cover Gmail, Slack, GitHub, Google Calendar, Linear and Notion. Look up the others you need in each catalog.',
			},
		],
		sources: [
			{ label: 'Composio For You', url: 'https://composio.dev/for-you' },
			{
				label: 'Composio For You pricing',
				url: 'https://composio.dev/pricing/for-you',
			},
			{
				label: 'Instant tools rates',
				url: 'https://composio.dev/pricing/for-you/instant-tools',
			},
			{
				label: 'Composio Connect docs',
				url: 'https://docs.composio.dev/docs/composio-connect',
			},
			{ label: 'Composio Triggers', url: 'https://composio.dev/triggers' },
			{
				label: 'Composio approvals (developer platform)',
				url: 'https://docs.composio.dev/docs/governance/approvals',
			},
			{ label: 'Rube shutdown notice', url: 'https://www.rube.app/' },
			{
				label: 'Composio on GitHub (README and MIT license)',
				url: 'https://github.com/ComposioHQ/composio',
			},
			{ label: 'Composio pricing', url: 'https://composio.dev/pricing' },
			{
				label: 'Corsair on GitHub (Apache 2.0 license)',
				url: 'https://github.com/corsairdev/corsair',
			},
			{
				label: 'Corsair docs: manual or Hub',
				url: 'https://docs.corsair.dev/hub/manual-vs-hub',
			},
			{ label: 'corsair on npm', url: 'https://www.npmjs.com/package/corsair' },
		],
	},
	{
		slug: 'zapier-mcp',
		name: 'Zapier MCP',
		url: 'https://zapier.com/mcp',
		group: 'one-url',
		checked: { date: '2026-12-15', label: '15 December 2026' },
		metaTitle: 'Zapier MCP alternative: Corsair vs Zapier MCP',
		metaDescription:
			'Corsair and Zapier MCP side by side: apps, how calls are billed, built-in apps, skills, routines and approvals, with sources.',
		rows: [
			{
				label: 'What it is',
				them: "An MCP server in front of Zapier's apps and actions, part of every Zapier plan.",
			},
			{
				label: 'How an agent connects',
				them: 'One hosted endpoint per server with OAuth, or a connection token. Agentic mode gives the client 16 meta-tools.',
			},
			{
				label: 'Your apps',
				them: '10,000+ apps; each app can have several connections, with a default you can change.',
			},
			{
				label: 'How calls are billed',
				them: 'Free until 5 January 2027. After that each successful tool call uses 1 task from the same pool as your Zaps. Failed calls use none.',
			},
			{
				label: 'Free plan',
				them: '100 tasks a month; MCP calls use none until 5 January 2027, then 1 each (100 calls). 1 seat.',
			},
			{
				label: 'Paid plans',
				them: 'Professional from $19.99 a month, Team from $69 a month, Enterprise on request.',
			},
			{
				label: 'Built-in apps',
				them: 'Zapier Tables and Forms. No synced search across your apps is listed (as of 15 December 2026).',
			},
			{
				label: 'Skills and routines',
				them: 'Saved Markdown skills, shareable across clients. Chat work can become Zaps with triggers and run history.',
			},
			{
				label: 'Approvals and controls',
				them: 'You choose which apps and actions the agent can use; Enterprise adds app and action restrictions, which apply to the whole account. Every action is logged in History.',
			},
			{
				label: 'Open source',
				them: 'No; only the client plugin files are public (MIT).',
			},
		],
		faq: [
			{
				q: 'Is Zapier MCP free?',
				a: "It's included in every Zapier plan, including Free. Successful tool calls use no tasks until 5 January 2027; after that each uses 1 task, so Free's 100 tasks cover 100 calls.",
			},
			{
				q: 'Does Corsair charge per call?',
				a: `No: app actions are unlimited on every plan. Free has ${free.connections} connections and Pro unlimited. Credits pay only for pay-per-call APIs such as Exa and Firecrawl that run on Corsair's accounts.`,
			},
		],
		sources: [
			{ label: 'Zapier MCP', url: 'https://zapier.com/mcp' },
			{
				label: 'How Zapier MCP uses tasks',
				url: 'https://docs.zapier.com/mcp/overview/usage',
			},
			{ label: 'Zapier pricing', url: 'https://zapier.com/pricing' },
		],
	},
	{
		slug: 'pipedream-mcp',
		name: 'Pipedream MCP',
		url: 'https://pipedream.com/docs/connect/mcp/users',
		group: 'one-url',
		checked: { date: '2026-12-15', label: '15 December 2026' },
		metaTitle: 'Corsair vs Pipedream MCP: tools and approvals',
		metaDescription:
			"Corsair and Pipedream's free MCP server side by side: apps, tool count, approvals, skills, routines and built-in apps, with sources.",
		rows: [
			{
				label: 'What it is',
				them: 'A free MCP server for people. Its accounts are separate from pipedream.com accounts.',
			},
			{
				label: 'How an agent connects',
				them: "One URL (mcp.pipedream.net/v2) with sign-in; each enabled app's actions are listed as tools.",
			},
			{
				label: 'Your apps',
				them: '3,000+ APIs and 10,000+ tools.',
			},
			{
				label: 'Price',
				them: "The end-user docs describe a free account and list no limits (as of 15 December 2026). Pipedream's Connect pricing counts MCP tool calls as usage credits.",
			},
			{
				label: 'Built-in apps',
				them: 'None published for end users.',
			},
			{
				label: 'Skills and routines',
				them: 'None published for the end-user MCP.',
			},
			{
				label: 'Approvals and controls',
				them: 'You choose which apps are on. No approval step is published; Conduit, its gateway for companies, adds policies; Conduit is in early access.',
			},
			{
				label: 'Open source',
				them: "Source available: every tool's code is on GitHub under Pipedream's Source Available License.",
			},
		],
		faq: [
			{
				q: 'Is Pipedream MCP still free?',
				a: "The end-user docs still describe a free account, as of 15 December 2026. Pipedream's paid plans are for developers building on Connect.",
			},
		],
		sources: [
			{ label: 'Pipedream MCP', url: 'https://mcp.pipedream.com' },
			{
				label: 'Pipedream MCP for users',
				url: 'https://pipedream.com/docs/connect/mcp/users',
			},
			{
				label: 'Pipedream Connect pricing',
				url: 'https://pipedream.com/pricing',
			},
		],
	},
	{
		slug: 'smithery',
		name: 'Smithery',
		url: 'https://smithery.ai',
		group: 'one-url',
		checked: { date: '2026-12-15', label: '15 December 2026' },
		metaTitle: 'Smithery alternative: a hosted MCP URL for your apps',
		metaDescription:
			'Smithery stopped hosting MCP servers on 31 October 2026 and is now a directory. How Corsair compares: one hosted URL for your apps, with sources.',
		rows: [
			{
				label: 'What it is',
				them: 'A directory of MCP servers, run by Arcade since late 2026, that links to each vendor.',
			},
			{
				label: 'How an agent connects',
				them: "To each vendor's own server, one URL per server; Gmail and Slack tools go through Arcade.",
			},
			{
				label: 'Your apps',
				them: "Listed servers include Arcade's own Gmail, Slack, Notion and Linear tools.",
			},
			{
				label: 'Price',
				them: "Browsing is free. Arcade's tools: Free gives 2,000 tool calls a month; Team is $25 plus $0.01 a call.",
			},
			{
				label: 'Hosting',
				them: 'None since 31 October 2026; paid plans ended with refunds.',
			},
		],
		faq: [
			{
				q: 'Does Smithery still host MCP servers?',
				a: "No. Smithery's proxy, accounts, API keys, CLI and SDKs shut down on 31 October 2026, and it no longer hosts or proxies servers.",
			},
		],
		sources: [
			{ label: 'Smithery', url: 'https://smithery.ai' },
			{
				label: 'Smithery on what changed',
				url: 'https://www.smithery.ai/future',
			},
			{ label: 'Arcade pricing', url: 'https://www.arcade.dev/pricing' },
		],
	},
	{
		slug: 'monid',
		name: 'Monid',
		url: 'https://monid.ai',
		group: 'paid-data',
		checked: { date: '2026-12-15', label: '15 December 2026' },
		metaTitle: 'Corsair vs Monid: your own apps or paid data tools',
		metaDescription:
			'Corsair and Monid side by side: your own apps vs paid data tools per call, pricing, built-in apps, skills and routines, with sources.',
		rows: [
			{
				label: 'What it is',
				them: 'Paid tools and data per call for agents, from one balance.',
			},
			{
				label: 'How an agent connects',
				them: 'MCP (mcp.monid.ai/v1), a SKILL.md, a CLI or the HTTP API; or pay a single run in USDC without a prepaid balance.',
			},
			{
				label: 'Your own apps',
				them: 'None: acting in your Gmail, Slack or CRM is "not Monid\'s job".',
			},
			{
				label: 'Paid tools per call',
				them: "More than 4,500 tools; most at no markup, so you pay the provider's rate. Example: Exa search from $0.007.",
			},
			{
				label: 'Price',
				them: 'A free signup credit, then pay per call. No subscriptions (as of 15 December 2026).',
			},
			{
				label: 'Built-in apps',
				them: 'An email inbox, phone number, machine and file system for the agent, billed as resources.',
			},
			{
				label: 'Skills and routines',
				them: 'Monid ships as a skill; saved skills and routines are not listed (as of 15 December 2026).',
			},
			{
				label: 'Controls',
				them: 'Spending controls: workspace budget windows and per-run caps.',
			},
		],
		faq: [
			{
				q: 'Can I use Corsair and Monid together?',
				a: 'Yes. They do different jobs: Corsair reaches your own apps, Monid sells outside data per call. An agent can have both URLs.',
			},
		],
		sources: [
			{ label: 'Monid', url: 'https://monid.ai' },
			{
				label: "Monid's own comparison",
				url: 'https://monid.ai/compare/monid-vs-composio',
			},
			{ label: 'Monid pricing', url: 'https://monid.ai/docs/guide/pricing' },
		],
	},
	{
		slug: 'treg',
		name: 'treg',
		url: 'https://treg.io',
		group: 'paid-data',
		checked: { date: '2026-12-15', label: '15 December 2026' },
		metaTitle: 'Corsair vs treg: your own apps or paid data APIs',
		metaDescription:
			'Corsair and treg side by side: your own apps vs paid data endpoints at cost, pricing, built-in apps, routines and controls, with sources.',
		rows: [
			{
				label: 'What it is',
				them: "One token for 4,400+ paid data endpoints, billed at the provider's rate.",
			},
			{
				label: 'How an agent connects',
				them: 'MCP (treg.to/mcp) with OAuth or a token, a CLI and skill for coding agents, or an HTTP API.',
			},
			{
				label: 'Your own apps',
				them: 'Google Analytics, Search Console, Google Ads, Meta Ads, Slack, LinkedIn and others.',
			},
			{
				label: 'Paid tools per call',
				them: "4,400+ endpoints across 150+ providers at 0% markup; your own provider keys are never metered (X through treg's own X app is billed).",
			},
			{
				label: 'Price',
				them: '$1 free, then a prepaid balance. No plans or seats.',
			},
			{
				label: 'Built-in apps',
				them: 'A team registry for keys, CLIs and skills; no file store listed (as of 15 December 2026).',
			},
			{
				label: 'Skills and routines',
				them: 'Skills install into each agent. "No triggers or scheduled workflows."',
			},
			{
				label: 'Controls',
				them: 'Spend caps per team, call and member; roles; an audit log of every call.',
			},
			{
				label: 'Open source',
				them: 'Apache 2.0 with added terms: self-host for your own team, not as a service for others.',
			},
		],
		faq: [
			{
				q: 'Is treg open source?',
				a: "Its code is on GitHub under Apache 2.0 with added terms: you can self-host it for your own team, but offering it as a service to others needs treg's written permission.",
			},
		],
		sources: [
			{ label: 'treg', url: 'https://treg.io' },
			{ label: 'treg pricing', url: 'https://treg.io/pricing' },
			{
				label: 'treg compares itself to Composio',
				url: 'https://treg.io/compare/treg-vs-composio',
			},
			{
				label: 'treg on GitHub',
				url: 'https://github.com/superdesigndev/treg',
			},
		],
	},
	{
		slug: 'gbrain',
		name: 'GBrain',
		url: 'https://gbrain.io',
		group: 'memory',
		checked: { date: '2026-12-15', label: '15 December 2026' },
		metaTitle: 'Corsair vs GBrain: apps, team memory and pricing',
		metaDescription:
			'Corsair and GBrain side by side: apps, team memory, skills, permissions and pricing, with sources.',
		rows: [
			{
				label: 'What it is',
				them: 'Apps, a shared memory and skills for a team, in every AI the team uses.',
			},
			{
				label: 'How an agent connects',
				them: 'One MCP address (gbrain.io/mcp), or the gbrainio CLI for coding agents.',
			},
			{
				label: 'Your apps',
				them: 'About 470 connectors listed (as of 15 December 2026); any MCP server can be added by address.',
			},
			{
				label: 'Free plan',
				them: 'None; a 7-day trial of Tools.',
			},
			{
				label: 'Paid plans',
				them: 'Tools $19 a month per person, Personal $49, Team $199 a month per workspace, Enterprise custom.',
			},
			{
				label: 'Built-in apps',
				them: "A shared memory as markdown pages with semantic search; GBrain's own AI chat on Team.",
			},
			{
				label: 'Skills and routines',
				them: 'A directory of ready-made skills and packs with one-click setup; schedules in its cloud on Team.',
			},
			{
				label: 'Approvals and controls',
				them: 'Permission levels per app and per AI (Gmail: Off, Read, Draft, Manage, Read & Write), plus a daily limit on every tool.',
			},
			{
				label: 'Open source',
				them: "The memory and skills are open source (MIT); the hosted connectors aren't described as open source.",
			},
		],
		faq: [
			{
				q: 'Does GBrain have a free plan?',
				a: 'No. Its cheapest option is Tools at $19 a month per person, after a 7-day trial.',
			},
		],
		sources: [
			{ label: 'GBrain pricing', url: 'https://gbrain.io/pricing' },
			{ label: 'GBrain Tools', url: 'https://gbrain.io/tools' },
			{ label: 'GBrain connectors', url: 'https://gbrain.io/applications' },
			{
				label: 'GBrain permission levels',
				url: 'https://gbrain.io/tools/features/permission-levels',
			},
			{ label: 'GBrain skills', url: 'https://gbrain.io/skills' },
		],
	},
];

export function comparisonBySlug(slug: string): GatewayComparison | undefined {
	return COMPARISONS.find((c) => c.slug === slug);
}

/** The other product's name in "Corsair vs <name>". */
export function vsName(c: Pick<GatewayComparison, 'name' | 'vsName'>): string {
	return c.vsName ?? c.name;
}

/** Each product's favicon, saved once in public/compare-logos so the page makes no third-party request. */
export function compareLogo(slug: string): string {
	return `/compare-logos/${slug}.png`;
}
