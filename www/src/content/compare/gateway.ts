/**
 * Corsair's MCP gateway next to the products people weigh it against
 * (corsair.dev/compare). Moved from lug.dev/compare: Corsair's hub repo,
 * apps/lug/src/data/compare.ts at 01b9a8d64 (2026-11-23). Only the naming
 * changed (Lug became Corsair) and the app count is stated the way the rest
 * of corsair.dev states it (2,000+). Every claim about another product comes
 * from its own public pages, checked on CHECKED; the links are in each
 * page's `sources`. Each page says plainly where the other product is the
 * better choice. Fact sheets with every source: corsair-brain
 * kits/compare/<slug>.json.
 */

import type { FaqItem } from '@/components/gateway/gateway-ui';

export const CHECKED = '2026-11-20';
export const CHECKED_LABEL = '20 November 2026';

/** How many apps the gateway connects, rounded down as on the rest of corsair.dev. */
export const APP_COUNT = '2,000+';

export type CompareGroup = 'one-url' | 'paid-data' | 'memory';

export type CompareRow = { label: string; corsair: string; them: string };

export type GatewayComparison = {
	slug: string;
	name: string;
	/** Shown as "Corsair vs <vsName>"; defaults to name. */
	vsName?: string;
	url: string;
	group: CompareGroup;
	/** Set when this page's facts were checked after CHECKED. */
	checked?: { date: string; label: string };
	/** The card line on /compare. */
	card: string;
	metaTitle: string;
	metaDescription: string;
	/** Two plain sentences that answer the page's main question; shown first when set. */
	answer?: string;
	/** What the other product is, in a paragraph, and who should pick which. */
	intro: string;
	rows: CompareRow[];
	pickThem: string[];
	pickCorsair: string[];
	/** A section only this page needs, such as what happened to Rube. */
	note?: { heading: string; body: string[] };
	faq: FaqItem[];
	sources: { label: string; url: string }[];
};

/** Corsair's side of every table, so each page states it the same way. */
const CORSAIR = {
	what: 'One MCP URL, such as yourname.lug.dev/work, for the apps you sign in to, with files, memories and to-dos built in.',
	connect:
		"Paste the URL into any MCP client; it signs in with OAuth, or sends the path's key in a header. At most 11 tools however many apps are connected.",
	apps: `${APP_COUNT} apps you sign in to, several accounts per app.`,
	paid: "Corsair People, Phone and Social, Exa, Firecrawl and other pay-per-call APIs on Corsair's accounts, paid from credits ($1.50 per 1,000).",
	free: 'Free: 30 connections, unlimited app actions and 1,000 credits a month.',
	paidPlans:
		'Pro $20 a month: unlimited connections and 20,000 credits a month. Team $99 a month: 100,000 credits for the whole workspace. Enterprise: custom.',
	builtIns:
		'Files, memories your agents share, to-dos and your own Postgres, plus synced knowledge bases you search in one go.',
	skills:
		'Skills kept in your own GitHub repo, which agents load on any path not in Read mode; routines that run on a schedule or when something happens.',
	approvals:
		'A mode per path: Read, Cautious (deletes wait for your approval), Strict (every write waits) or Open (only a few apps, such as YouTube, ask), where a new link starts.',
	open: "Runs on the Corsair SDK, open source under Apache 2.0; the hosted service is Corsair's.",
};

export const COMPARISONS: GatewayComparison[] = [
	{
		slug: 'composio',
		name: 'Composio For You',
		vsName: 'Composio',
		url: 'https://composio.dev/for-you',
		group: 'one-url',
		checked: { date: '2026-12-15', label: '15 December 2026' },
		card: 'About as many apps and a free team plan. No built-in file store and no routines listed; replaced Rube in May 2026.',
		metaTitle: 'Open-source alternative to Composio: Corsair vs Composio',
		metaDescription:
			'Corsair is an open-source alternative to Composio: an Apache 2.0 TypeScript SDK and MCP package for 2,000+ apps. Compared on license, hosting and MCP.',
		answer:
			"Corsair is an open-source alternative to Composio: its TypeScript SDK, app packages and MCP package for 2,000+ apps are licensed under Apache 2.0, and its hosted MCP gateway is an optional service on top. Composio's SDK is open source too (MIT), so the main difference is where it runs: Corsair stores credentials in your own database and can run without any hosted service.",
		intro:
			"Composio For You is Composio's MCP server and CLI for people working in their own accounts, and it's where Rube's users were pointed when Rube shut down on 16 May 2026. Like Corsair it is one URL your agents share. It lists about as many apps and lets a small team start free. Corsair comes with its own files and memories, runs routines, and can hold deletes for your approval on every plan.",
		rows: [
			{
				label: 'What it is',
				corsair: CORSAIR.what,
				them: "Composio's MCP and CLI for personal automation with your own accounts, separate from its developer platform.",
			},
			{
				label: 'How an agent connects',
				corsair: CORSAIR.connect,
				them: 'One shared URL (connect.composio.dev/mcp) with OAuth, or the Composio CLI for coding agents. Seven meta-tools, including a Python workbench and a bash tool.',
			},
			{
				label: 'Your apps',
				corsair: CORSAIR.apps,
				them: '2,000+ apps on its For You and pricing pages (its Connect docs say 1,500+). Up to 10 accounts per app.',
			},
			{
				label: 'Paid tools per call',
				corsair: CORSAIR.paid,
				them: "Instant tools: 93 apps and 3,057 tools on Composio's accounts, priced per tool and paid from credits.",
			},
			{
				label: 'Free plan',
				corsair: CORSAIR.free,
				them: 'Up to 3 members, 10,000 app tool calls a month, $2 of credits once, up to 3 of your own MCP servers.',
			},
			{
				label: 'Paid plans',
				corsair: CORSAIR.paidPlans,
				them: 'Standard $18 per seat a month with $18 of credits per seat, marked coming soon. Enterprise custom. Extra tool calls $0.005 each.',
			},
			{
				label: 'Built-in apps',
				corsair: CORSAIR.builtIns,
				them: 'None listed: no file store or database.',
			},
			{
				label: 'Skills and routines',
				corsair: CORSAIR.skills,
				them: "Team skills (25 shared on Free). Its For You plans list no scheduled routines. Composio's developer-platform Triggers send app events to a webhook URL you run.",
			},
			{
				label: 'Approvals and controls',
				corsair: CORSAIR.approvals,
				them: 'Firewall: plain-English policies that block calls and scrub secrets and personal data, on Standard and Enterprise only.',
			},
			{
				label: 'Open source',
				corsair: CORSAIR.open,
				them: "The SDK is open source (MIT); the hosted service isn't. Enterprise can run in your own cloud.",
			},
		],
		pickThem: [
			'You need an app that only Composio has. Both list 2,000+, so look yours up in each catalog.',
			'A team of up to 3 wants to start free with its own MCP servers next to the catalog.',
			"You want SOC 2 Type II and ISO 27001 on paper today. Corsair's pages describe its encryption but state no certification.",
			"You need Enterprise options Corsair doesn't publish: your own cloud, SCIM, streaming logs to a SIEM.",
		],
		pickCorsair: [
			'You want files, memories and Postgres in the same place as your apps, without another subscription.',
			"Something should run on its own every morning, or when an email arrives. For You's plans list no routines.",
			"Deletes should wait for your yes on every plan. Composio's Firewall needs Standard or Enterprise.",
			"Work and personal should stay apart: each path on your URL has its own apps, so one agent can't reach the other's accounts.",
			'One search should cover all your apps: Corsair syncs them into knowledge bases.',
		],
		note: {
			heading: 'What happened to Rube',
			body: [
				"Rube was Composio's MCP app for everyday users. New signups stopped on 9 April 2026, Rube Chat closed on 20 April, and Rube shut down on 16 May 2026 with payments refunded.",
				'Accounts were not moved to For You automatically, so users reconnect their apps and start fresh. When we read the notice on 20 November 2026, it also said recipes and chat history were deleted.',
				"If you're starting fresh anyway, Corsair is the other one-URL option to try: claim a free URL, connect the same apps, and paste one address into your agent.",
			],
		},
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
		card: '10,000+ apps and Zaps behind it. Tool calls draw on the same tasks as your Zaps: free until 5 January 2027, then 1 task a call (100 calls a month on Free).',
		metaTitle: 'Zapier MCP alternative: Corsair vs Zapier MCP',
		metaDescription:
			'Corsair and Zapier MCP side by side: apps, how calls are billed, built-in apps, skills, routines and approvals, with sources.',
		intro:
			"Zapier MCP puts Zapier's 10,000+ apps behind one MCP server, inside every Zapier plan, and lets a chat turn into a Zap. Successful tool calls use no tasks until 5 January 2027; after that each uses 1 Zapier task, so the Free plan's 100 tasks come to 100 calls a month. App actions are unlimited on Corsair's Free plan, and Corsair comes with its own files and memories.",
		rows: [
			{
				label: 'What it is',
				corsair: CORSAIR.what,
				them: "An MCP server in front of Zapier's apps and actions, part of every Zapier plan.",
			},
			{
				label: 'How an agent connects',
				corsair: CORSAIR.connect,
				them: 'One hosted endpoint per server with OAuth, or a connection token. Agentic mode gives the client 16 meta-tools.',
			},
			{
				label: 'Your apps',
				corsair: CORSAIR.apps,
				them: '10,000+ apps; each app can have several connections, with a default you can change.',
			},
			{
				label: 'How calls are billed',
				corsair:
					'App actions are unlimited on every plan; Free has 30 connections and Pro unlimited. Credits pay only for pay-per-call APIs.',
				them: 'Free until 5 January 2027. After that each successful tool call uses 1 task from the same pool as your Zaps. Failed calls use none.',
			},
			{
				label: 'Free plan',
				corsair: CORSAIR.free,
				them: '100 tasks a month; MCP calls use none until 5 January 2027, then 1 each (100 calls). 1 seat.',
			},
			{
				label: 'Paid plans',
				corsair: CORSAIR.paidPlans,
				them: 'Professional from $19.99 a month, Team from $69 a month, Enterprise on request.',
			},
			{
				label: 'Built-in apps',
				corsair: CORSAIR.builtIns,
				them: 'Zapier Tables and Forms. No synced search across your apps is listed (as of 15 December 2026).',
			},
			{
				label: 'Skills and routines',
				corsair: CORSAIR.skills,
				them: 'Saved Markdown skills, shareable across clients. Chat work can become Zaps with triggers and run history.',
			},
			{
				label: 'Approvals and controls',
				corsair: CORSAIR.approvals,
				them: 'You choose which apps and actions the agent can use; Enterprise adds app and action restrictions, which apply to the whole account. Every action is logged in History.',
			},
			{
				label: 'Open source',
				corsair: CORSAIR.open,
				them: 'No; only the client plugin files are public (MIT).',
			},
		],
		pickThem: [
			'Your team already runs on Zapier: MCP is in the plan you pay for, with the same app connections.',
			"You need one of the 10,000+ apps that Corsair doesn't connect.",
			"The agent's work should become a full automation with triggers, filters, paths and run history.",
			'You need SOC 2 Type II, SAML SSO and SCIM today.',
		],
		pickCorsair: [
			'Your agent makes a lot of calls: app actions are unlimited on Corsair Free, while Zapier Free has 100 tasks a month, 1 per call, from 5 January 2027.',
			'You want files, memories and Postgres built in.',
			'You want to choose, path by path, whether deletes wait for your approval.',
			'You want your apps synced so one search covers all of them.',
		],
		faq: [
			{
				q: 'Is Zapier MCP free?',
				a: "It's included in every Zapier plan, including Free. Successful tool calls use no tasks until 5 January 2027; after that each uses 1 task, so Free's 100 tasks cover 100 calls.",
			},
			{
				q: 'Does Corsair charge per call?',
				a: "No: app actions are unlimited on every plan. Free has 30 connections and Pro unlimited. Credits pay only for pay-per-call APIs such as Exa and Firecrawl that run on Corsair's accounts.",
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
		card: "Free, with 3,000+ APIs. Each app's actions load as separate tools, and no approvals, skills or built-in apps are listed (as of 15 December 2026).",
		metaTitle: 'Corsair vs Pipedream MCP: tools and approvals',
		metaDescription:
			"Corsair and Pipedream's free MCP server side by side: apps, tool count, approvals, skills, routines and built-in apps, with sources.",
		intro:
			"Pipedream MCP is a free MCP URL for 3,000+ APIs, where you sign in and pick the apps to turn on. It is the cheapest way to reach a long list of apps. Corsair keeps the agent's tool list to 11 or fewer however many apps are connected, can hold deletes for approval, and adds skills, routines and its own files and memories.",
		rows: [
			{
				label: 'What it is',
				corsair: CORSAIR.what,
				them: 'A free MCP server for people. Its accounts are separate from pipedream.com accounts.',
			},
			{
				label: 'How an agent connects',
				corsair: CORSAIR.connect,
				them: "One URL (mcp.pipedream.net/v2) with sign-in; each enabled app's actions are listed as tools.",
			},
			{
				label: 'Your apps',
				corsair: CORSAIR.apps,
				them: '3,000+ APIs and 10,000+ tools.',
			},
			{
				label: 'Price',
				corsair: `${CORSAIR.free} ${CORSAIR.paidPlans}`,
				them: "The end-user docs describe a free account and list no limits (as of 15 December 2026). Pipedream's Connect pricing counts MCP tool calls as usage credits.",
			},
			{
				label: 'Built-in apps',
				corsair: CORSAIR.builtIns,
				them: 'None published for end users.',
			},
			{
				label: 'Skills and routines',
				corsair: CORSAIR.skills,
				them: 'None published for the end-user MCP.',
			},
			{
				label: 'Approvals and controls',
				corsair: CORSAIR.approvals,
				them: 'You choose which apps are on. No approval step is published; Conduit, its gateway for companies, adds policies; Conduit is in early access.',
			},
			{
				label: 'Open source',
				corsair: CORSAIR.open,
				them: "Source available: every tool's code is on GitHub under Pipedream's Source Available License.",
			},
		],
		pickThem: [
			'You want a free MCP URL to start with.',
			"You need one of the 3,000+ APIs Corsair doesn't connect.",
			'You want to read the source of every tool you call.',
		],
		pickCorsair: [
			'Your agent should see a short tool list: Corsair shows at most 11 tools however many apps you connect.',
			'Deletes, or every write, should wait for your approval.',
			'You want skills and routines shared by every agent on your URL.',
			'You want files, memories and Postgres built in.',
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
		card: 'Now a free directory run by Arcade. It stopped hosting and proxying MCP servers on 31 October 2026.',
		metaTitle: 'Smithery alternative: a hosted MCP URL for your apps',
		metaDescription:
			'Smithery stopped hosting MCP servers on 31 October 2026 and is now a directory. How Corsair compares: one hosted URL for your apps, with sources.',
		intro:
			"Smithery used to host and proxy MCP servers. Its proxy, accounts, API keys, CLI and SDKs shut down on 31 October 2026, and it is now a free directory run by Arcade that links to each vendor's own server. If you used Smithery to reach several apps from one place, Corsair's MCP gateway is a hosted URL that does that: one address, many apps, one sign-in each.",
		rows: [
			{
				label: 'What it is',
				corsair: CORSAIR.what,
				them: 'A directory of MCP servers, run by Arcade since late 2026, that links to each vendor.',
			},
			{
				label: 'How an agent connects',
				corsair: CORSAIR.connect,
				them: "To each vendor's own server, one URL per server; Gmail and Slack tools go through Arcade.",
			},
			{
				label: 'Your apps',
				corsair: CORSAIR.apps,
				them: "Listed servers include Arcade's own Gmail, Slack, Notion and Linear tools.",
			},
			{
				label: 'Price',
				corsair: `${CORSAIR.free} ${CORSAIR.paidPlans}`,
				them: "Browsing is free. Arcade's tools: Free gives 2,000 tool calls a month; Team is $25 plus $0.01 a call.",
			},
			{
				label: 'Hosting',
				corsair: 'Hosted by Corsair; nothing to run.',
				them: 'None since 31 October 2026; paid plans ended with refunds.',
			},
		],
		pickThem: [
			"You want to browse what MCP servers exist and connect to each vendor's own.",
			"You're already on Arcade for your tools.",
		],
		pickCorsair: [
			'You want one hosted URL for many apps instead of a server per vendor.',
			'You want approvals, skills, routines and built-in files and memories on that URL.',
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
		card: "More than 4,500 paid tools on one balance. It doesn't act in your own apps; it says that isn't its job.",
		metaTitle: 'Corsair vs Monid: your own apps or paid data tools',
		metaDescription:
			'Corsair and Monid side by side: your own apps vs paid data tools per call, pricing, built-in apps, skills and routines, with sources.',
		intro:
			"Monid sells data and tools per call from one prepaid balance: more than 4,500 tools, with the price in every response. It doesn't connect your own Gmail, Slack or CRM; its own comparison says that's not its job. Corsair is the other half: your own apps on one URL, with a smaller set of pay-per-call APIs. Some teams use both.",
		rows: [
			{
				label: 'What it is',
				corsair: CORSAIR.what,
				them: 'Paid tools and data per call for agents, from one balance.',
			},
			{
				label: 'How an agent connects',
				corsair: CORSAIR.connect,
				them: 'MCP (mcp.monid.ai/v1), a SKILL.md, a CLI or the HTTP API; or pay a single run in USDC without a prepaid balance.',
			},
			{
				label: 'Your own apps',
				corsair: CORSAIR.apps,
				them: 'None: acting in your Gmail, Slack or CRM is "not Monid\'s job".',
			},
			{
				label: 'Paid tools per call',
				corsair: CORSAIR.paid,
				them: "More than 4,500 tools; most at no markup, so you pay the provider's rate. Example: Exa search from $0.007.",
			},
			{
				label: 'Price',
				corsair: `${CORSAIR.free} ${CORSAIR.paidPlans}`,
				them: 'A free signup credit, then pay per call. No subscriptions (as of 15 December 2026).',
			},
			{
				label: 'Built-in apps',
				corsair: CORSAIR.builtIns,
				them: 'An email inbox, phone number, machine and file system for the agent, billed as resources.',
			},
			{
				label: 'Skills and routines',
				corsair: CORSAIR.skills,
				them: 'Monid ships as a skill; saved skills and routines are not listed (as of 15 December 2026).',
			},
			{
				label: 'Controls',
				corsair: CORSAIR.approvals,
				them: 'Spending controls: workspace budget windows and per-run caps.',
			},
		],
		pickThem: [
			'Your agent needs paid data at scale: 4,500+ tools, with the price shown before each call.',
			'You want no plan at all, or to pay a run in USDC.',
			'The agent needs its own inbox, phone number or machine.',
		],
		pickCorsair: [
			`Your agent should work in your own Gmail, Slack, GitHub, Linear and the rest: Corsair connects ${APP_COUNT} apps.`,
			'You want files, memories and Postgres of your own next to your apps.',
			'Jobs should run on a schedule or when something happens.',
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
		card: "4,400+ data endpoints at the provider's own rate. Some of your own ad, analytics and social accounts, and no routines.",
		metaTitle: 'Corsair vs treg: your own apps or paid data APIs',
		metaDescription:
			'Corsair and treg side by side: your own apps vs paid data endpoints at cost, pricing, built-in apps, routines and controls, with sources.',
		intro: `treg routes an agent to 4,400+ paid data endpoints across 150+ providers at the provider's own rate, with 0% markup written into its terms. It connects some of your own ad, analytics and social accounts and has no triggers or schedules. Corsair connects ${APP_COUNT} of your own apps and runs routines; for SEO, ad and enrichment data at scale, treg goes deeper.`,
		rows: [
			{
				label: 'What it is',
				corsair: CORSAIR.what,
				them: "One token for 4,400+ paid data endpoints, billed at the provider's rate.",
			},
			{
				label: 'How an agent connects',
				corsair: CORSAIR.connect,
				them: 'MCP (treg.to/mcp) with OAuth or a token, a CLI and skill for coding agents, or an HTTP API.',
			},
			{
				label: 'Your own apps',
				corsair: CORSAIR.apps,
				them: 'Google Analytics, Search Console, Google Ads, Meta Ads, Slack, LinkedIn and others.',
			},
			{
				label: 'Paid tools per call',
				corsair: CORSAIR.paid,
				them: "4,400+ endpoints across 150+ providers at 0% markup; your own provider keys are never metered (X through treg's own X app is billed).",
			},
			{
				label: 'Price',
				corsair: `${CORSAIR.free} ${CORSAIR.paidPlans}`,
				them: '$1 free, then a prepaid balance. No plans or seats.',
			},
			{
				label: 'Built-in apps',
				corsair: CORSAIR.builtIns,
				them: 'A team registry for keys, CLIs and skills; no file store listed (as of 15 December 2026).',
			},
			{
				label: 'Skills and routines',
				corsair: CORSAIR.skills,
				them: 'Skills install into each agent. "No triggers or scheduled workflows."',
			},
			{
				label: 'Controls',
				corsair: CORSAIR.approvals,
				them: 'Spend caps per team, call and member; roles; an audit log of every call.',
			},
			{
				label: 'Open source',
				corsair: CORSAIR.open,
				them: 'Apache 2.0 with added terms: self-host for your own team, not as a service for others.',
			},
		],
		pickThem: [
			'Your agent does SEO, ads, social or enrichment research and needs the data at cost.',
			'You want to bring your own provider keys and never be metered on them.',
			'You want to self-host for your own team.',
		],
		pickCorsair: [
			'Your agent should work in Gmail, GitHub, Linear, Notion and the rest of your own apps.',
			'Jobs should run on a schedule or when something happens.',
			'You want files and memories built in.',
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
		card: 'A shared written memory and skill packs, from $19 a month. Corsair has a free plan and more apps.',
		metaTitle: 'Corsair vs GBrain: apps, team memory and pricing',
		metaDescription:
			'Corsair and GBrain side by side: apps, team memory, skills, permissions and pricing, with sources.',
		intro:
			'GBrain gives a team one MCP address for its apps plus a shared memory: markdown pages about people, companies and meetings that every AI reads and writes, and ready-made skill packs. It has no free plan; Tools starts at $19 a month. Corsair starts free, connects more apps, and comes with files, to-dos and Postgres.',
		rows: [
			{
				label: 'What it is',
				corsair: CORSAIR.what,
				them: 'Apps, a shared memory and skills for a team, in every AI the team uses.',
			},
			{
				label: 'How an agent connects',
				corsair: CORSAIR.connect,
				them: 'One MCP address (gbrain.io/mcp), or the gbrainio CLI for coding agents.',
			},
			{
				label: 'Your apps',
				corsair: CORSAIR.apps,
				them: 'About 470 connectors listed (as of 15 December 2026); any MCP server can be added by address.',
			},
			{
				label: 'Free plan',
				corsair: CORSAIR.free,
				them: 'None; a 7-day trial of Tools.',
			},
			{
				label: 'Paid plans',
				corsair: CORSAIR.paidPlans,
				them: 'Tools $19 a month per person, Personal $49, Team $199 a month per workspace, Enterprise custom.',
			},
			{
				label: 'Built-in apps',
				corsair: CORSAIR.builtIns,
				them: "A shared memory as markdown pages with semantic search; GBrain's own AI chat on Team.",
			},
			{
				label: 'Skills and routines',
				corsair: CORSAIR.skills,
				them: 'A directory of ready-made skills and packs with one-click setup; schedules in its cloud on Team.',
			},
			{
				label: 'Approvals and controls',
				corsair: CORSAIR.approvals,
				them: 'Permission levels per app and per AI (Gmail: Off, Read, Draft, Manage, Read & Write), plus a daily limit on every tool.',
			},
			{
				label: 'Open source',
				corsair: CORSAIR.open,
				them: "The memory and skills are open source (MIT); the hosted connectors aren't described as open source.",
			},
		],
		pickThem: [
			'Your team wants a written memory every AI reads and writes, about people, companies and decisions.',
			'You want ready-made business skill packs you can turn on in one click.',
			'You want finer controls per app, such as Gmail on Draft for one AI and Read for another.',
			'A whole team on one flat $199 a month suits you.',
		],
		pickCorsair: [
			"You want to start free: Corsair's Free plan is $0, GBrain's cheapest plan is $19 a month after a trial.",
			'Pro at $20 a month against GBrain Personal at $49.',
			`You need more apps: Corsair connects ${APP_COUNT}, GBrain lists about 470.`,
			'You want files, memories and Postgres built in.',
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

/** Facts checked on this date for the open-source table on /compare/composio. */
export const COMPOSIO_OSS_CHECKED_LABEL = '12 December 2026';

/** The open-source and SDK facts side by side, for /compare/composio. */
export const COMPOSIO_OSS_ROWS: CompareRow[] = [
	{
		label: 'SDK license',
		corsair: 'Apache 2.0, for the SDK, every app package and the MCP package.',
		them: 'MIT, for the SDK repository.',
	},
	{
		label: 'Language and package',
		corsair:
			'TypeScript. The corsair package on npm, plus one @corsair-dev package for each app.',
		them: 'TypeScript (@composio/core on npm) and Python (composio on PyPI).',
	},
	{
		label: 'Install',
		corsair: 'npm install corsair @corsair-dev/github',
		them: 'npm install @composio/core, plus a provider package for your agent framework.',
	},
	{
		label: 'What the quickstart needs',
		corsair:
			'A Hub project key. Credentials are encrypted in your own database, and manual mode needs no key.',
		them: 'A Composio API key from its dashboard.',
	},
	{
		label: 'Self-hosting',
		corsair:
			'Yes. Manual mode needs no hosted service; you host the connect, OAuth callback and approval pages.',
		them: 'Listed on the Enterprise plan only, as bring your own cloud, private VPC or self-hosted.',
	},
	{
		label: 'Managed OAuth',
		corsair:
			'Yes, through Hub: Corsair-managed OAuth apps, or your own. Tokens are delivered to your database.',
		them: 'Yes. Authentication is built in.',
	},
	{
		label: 'MCP',
		corsair:
			'A hosted MCP gateway with one URL for your apps, and @corsair-dev/mcp adapters for agent frameworks.',
		them: 'A hosted MCP endpoint for each session, and a separate MCP server for personal use.',
	},
];
