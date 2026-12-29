import type { CompareFact } from '@/content/compare/gateway';
import { credits, monthly, plans } from '@/lib/plans';

export type CompareRow = CompareFact & { corsair: string };

// Our side of every table that compares plans.
export const ourFree = `${plans.free.connections} accounts, unlimited calls to your apps and ${credits(plans.free)}`;
export const ourPaid = `Pro ${monthly(plans.pro)}. Team ${monthly(plans.team)} for the workspace.`;

// Which side of the scale a need belongs on.
export type Need = readonly [need: string, side: 'them' | 'us'];
export type Comparison = {
	lead: string;
	// One line each, for the list of comparisons.
	pickThem: string;
	pickUs: string;
	needs: readonly Need[];
	// The same small job for both products, and what to look at.
	test:
		| { prompt: string; compare: string }
		| { steps: readonly (readonly [string, string])[] };
	// Facts checked after the ones in content/compare/gateway.ts.
	checked?: string;
	rows?: readonly CompareRow[];
	sdkRows?: readonly CompareRow[];
};

// Every claim about another product comes from content/compare, where its
// sources and dates are. Composio was read again on 23 December 2026.
export const comparisons: Record<string, Comparison> = {
	composio: {
		lead: 'Both connect AI agents to your apps. With Corsair you can run the whole SDK yourself and keep tokens in your own database. Composio has about as many apps, and security certificates.',
		pickThem: 'You need SOC 2 or ISO 27001 today, or you build in Python.',
		pickUs: 'You want to run it yourself, or approve single calls for free.',
		needs: [
			['Run the whole SDK yourself', 'us'],
			['SOC 2 or ISO 27001 today', 'them'],
			['Approve single calls for free', 'us'],
			['An SDK for Python', 'them'],
			['Unlimited app calls for free', 'us'],
			['An app that Corsair doesn’t have', 'them'],
		],
		test: {
			prompt:
				'Draft a GitHub issue in [test repository] from this customer report: [report]. Show me the title and the text. Wait for my yes before you create it.',
			compare:
				'Compare who can approve it, where the draft shows up, and which GitHub account made the issue.',
		},
		checked: '23 December 2026',
		rows: [
			{
				label: 'Apps',
				corsair: '2,000+',
				them: '2,000+ on its site. Its Connect docs say 1,500+.',
			},
			{ label: 'Accounts per app', corsair: 'Up to 5', them: 'Up to 10' },
			{
				label: 'Free plan',
				corsair: ourFree,
				them: 'Up to 3 members, 10,000 tool calls a month and $2 of credits once',
			},
			{
				label: 'Paid plan',
				corsair: ourPaid,
				them: 'Standard $18 a seat a month, marked “coming soon”. 10,000 calls a seat, then $0.001 a call.',
			},
			{
				label: 'Rules and approvals',
				corsair:
					'Read, Cautious, Strict or Open, on every plan. You can approve single calls.',
				them: 'Firewall: rules in plain English that block calls and hide secrets. On Standard and Enterprise.',
			},
			{
				label: 'Sharing',
				corsair: 'One account, with an end date',
				them: '5 connections on Free, all of them on Standard',
			},
			{
				label: 'Automations',
				corsair: 'Run on a schedule or after an app event',
				them: 'Triggers start agents after an app event',
			},
			{
				label: 'Certificates',
				corsair: 'None',
				them: 'SOC 2 Type II and ISO 27001',
			},
			{
				label: 'Zero data retention',
				corsair: 'A setting to keep no copy of files',
				them: 'On Standard and Enterprise',
			},
			{
				label: 'In your own cloud',
				corsair: 'The SDK, yes. The hosted gateway, no.',
				them: 'On Enterprise',
			},
		],
		sdkRows: [
			{
				label: 'License',
				corsair: 'Apache 2.0, with every app package',
				them: 'MIT',
			},
			{
				label: 'Languages',
				corsair: 'TypeScript. Python, Go and Swift clients for Corsair Cloud.',
				them: 'TypeScript and Python',
			},
			{
				label: 'Install',
				corsair: 'npm install corsair @corsair-dev/github',
				them: 'npm install @composio/core, or pip install composio',
			},
			{
				label: 'MCP',
				corsair:
					'One hosted address, and @corsair-dev/mcp with adapters for agent frameworks',
				them: 'A hosted endpoint for each session',
			},
			{
				label: 'Needs an account',
				corsair: 'No, if you host the sign-in pages yourself',
				them: 'Yes, an API key',
			},
			{
				label: 'Your users’ tokens',
				corsair: 'In your database, or in Corsair Cloud',
				them: 'At Composio, or you pass them in',
			},
			{
				label: 'Self-hosting',
				corsair: 'Yes, free',
				them: 'On Enterprise',
			},
			{
				label: 'Free hosted plan',
				corsair: '50 connections and 100,000 webhook events a month',
				them: '100,000 tool calls a month',
			},
			{
				label: 'More than agents',
				corsair: 'Typed calls, a local copy to query, and webhooks',
				them: 'Tools, triggers and direct calls',
			},
		],
	},
	'zapier-mcp': {
		lead: 'Both give your agent one address for many apps. Zapier has more apps, and from 5 January 2027 each call uses a task. Corsair never counts calls to your apps.',
		pickThem:
			'You need one of its 10,000+ apps, or your team already runs Zaps.',
		pickUs: 'You don’t want your agent’s calls to use up tasks.',
		needs: [
			['Calls that use no tasks', 'us'],
			['One of 10,000+ apps', 'them'],
			['Approval before a delete', 'us'],
			['The Zaps we already run', 'them'],
			['One search across my apps', 'us'],
			['SOC 2 and single sign-on', 'them'],
		],
		test: {
			prompt:
				'Read this Slack thread: [link]. Draft one Linear issue from it and show it to me. Create it only after my yes. If the issue exists already, show me that one.',
			compare:
				'Compare who starts the work, and how many tasks or credits it uses. A Zap can start by itself. An agent’s tool runs when the agent calls it.',
		},
	},
	'pipedream-mcp': {
		lead: 'Both give your agent one address for many apps. Pipedream lists every action as its own tool. Corsair keeps the list short and can ask you before a change.',
		pickThem:
			'You need one of its 3,000+ APIs, or want to read each tool’s code.',
		pickUs: 'You want approvals and a short list of tools.',
		needs: [
			['Approval before a change', 'us'],
			['One of 3,000+ APIs', 'them'],
			['A short list of tools', 'us'],
			['Read the code of each tool', 'them'],
			['Files and memory built in', 'us'],
		],
		test: {
			prompt:
				'Open issue [number] in [test repository] and tell me its labels. Then add the label [label]. Ask me before you change anything.',
			compare:
				'Compare what each one may do in GitHub, and whether your agent can skip the question. Then check the name in the issue’s history.',
		},
	},
	smithery: {
		lead: 'Smithery stopped hosting MCP servers on 31 October 2026 and is now a free directory. Corsair hosts one address for all of your apps.',
		pickThem: 'You want a free directory of MCP servers.',
		pickUs: 'You want one hosted address for all your apps.',
		needs: [
			['One address for every app', 'us'],
			['Browse servers from many vendors', 'them'],
			['Approval before a change', 'us'],
			['Connect to each vendor directly', 'them'],
			['Nothing to host myself', 'us'],
		],
		test: {
			prompt:
				'Show me tomorrow’s meetings. Then show me the newest message in [Slack channel].',
			compare:
				'Next, remove the calendar and ask again in a new chat. Slack must still work, and the calendar must not.',
		},
	},
	monid: {
		lead: 'Monid sells data and tools by the call. Corsair connects your own apps and sells a smaller set of paid APIs. Some teams use both.',
		pickThem: 'You only need paid data. It sells more than 4,500 tools.',
		pickUs: 'You want paid data next to your own apps.',
		needs: [
			['Work in my own Gmail and Slack', 'us'],
			['More than 4,500 paid tools', 'them'],
			['Jobs that run on a schedule', 'us'],
			['Pay for one run, with no plan', 'them'],
			['Files and memory built in', 'us'],
			['An inbox or number for the agent', 'them'],
		],
		test: {
			prompt:
				'Search with Exa for [topic] and return five results. Tell me the price before you run it, and what it cost after.',
			compare:
				'Compare the minimum charge for one call, and the smallest amount you must pay in.',
		},
	},
	treg: {
		lead: 'treg sells 4,400+ data endpoints at the provider’s own price. Corsair connects your own apps, with paid APIs beside them.',
		pickThem: 'You want SEO and ads data at the provider’s own price.',
		pickUs: 'You want the result saved in your own apps.',
		needs: [
			['Work in my own Gmail and Linear', 'us'],
			['SEO and ads data at cost', 'them'],
			['Jobs that run on a schedule', 'us'],
			['Bring my own provider keys', 'them'],
			['Files and memory built in', 'us'],
			['Host it for my own team', 'them'],
		],
		test: {
			prompt:
				'Get the top ten Google results for “standing desk” in the US, on desktop. Tell me the price first. Then post the list to [Slack channel].',
			compare:
				'Compare who pays for the search, with and without your own key. Then check what the Slack message costs.',
		},
	},
	gbrain: {
		lead: 'GBrain gives a team written memory pages and skill packs, from $19 a month. Corsair has a free plan and connects more apps.',
		pickThem: 'You want written memory pages that a whole team shares.',
		pickUs: 'You want more apps and a free plan.',
		needs: [
			['A free plan', 'us'],
			['Written memory pages', 'them'],
			['More than 470 apps', 'us'],
			['Ready-made skill packs', 'them'],
			['Files and a database built in', 'us'],
			['Other rules for each AI', 'them'],
		],
		test: {
			prompt:
				'When did we choose the launch date, and who decided? Show me where you found it.',
			compare:
				'Put a test decision in a document first. Ask from a teammate’s agent, then remove their access and ask again in a new chat.',
		},
	},
	nango: {
		lead: 'Both connect your customers’ accounts to your product. Nango manages sign-in and data sync. Corsair gives you typed calls and keeps tokens in your own database.',
		pickThem:
			'You want sign-in, token refresh and data sync as a managed service.',
		pickUs: 'You want typed calls, and tokens in your own database.',
		needs: [
			['Tokens in my own database', 'us'],
			['Sign-in and sync, managed for me', 'them'],
			['Typed calls in TypeScript', 'us'],
			['A large catalog of ready tools', 'them'],
			['A local copy I can query', 'us'],
		],
		checked: '15 December 2026',
		sdkRows: [
			{
				label: 'Your users’ tokens',
				corsair: 'In your own database. Hub, our hosted option, stores none.',
				them: 'Nango Cloud stores them, unless you host Nango yourself.',
			},
			{
				label: 'Sign-in',
				corsair: 'Your own OAuth apps, or Corsair’s through Hub',
				them: 'Managed sign-in and token refresh',
			},
			{
				label: 'Calls',
				corsair: 'Typed operations, with one package for each app',
				them: 'A large catalog of ready tools',
			},
			{
				label: 'A local copy of the data',
				corsair:
					'A plugin saves the records it reads and changes, if you set up its tables. Check the saved row after a change.',
				them: 'Sync functions keep a copy of the outside data.',
			},
			{
				label: 'Webhooks',
				corsair: 'Yes',
				them: 'Yes',
			},
			{
				label: 'Self-hosting',
				corsair: 'Yes. You need no Corsair account.',
				them: 'Yes, or in your own cloud. You run more infrastructure.',
			},
		],
		test: {
			steps: [
				['Read a test issue', 'Save it in your database, then note its title.'],
				[
					'Change the title in GitHub',
					'Pause the delivery of updates before you do.',
				],
				[
					'Compare the two',
					'The live answer has the new title. Look at what the saved row has.',
				],
				[
					'Start the deliveries again',
					'Check which part corrects the row, and what it does with a duplicate.',
				],
			],
		},
	},
};
