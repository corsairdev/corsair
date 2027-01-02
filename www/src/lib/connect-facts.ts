export type ConnectFact = {
	label: string;
	text: string;
	/** The page that states it. Left out for what Corsair itself does. */
	source?: string;
};

/**
 * What a person needs to know before they connect an app: the plan, the
 * account, the limits, the usual mistake. Shown on that app's page.
 *
 * Each app is written by hand and each fact read on the app's own page, on the
 * date below. No verified facts: no entry, and the page has no section. Do not
 * fill this from a script.
 */
const CHECKED = '26 December 2026';

/** Apps read on a later day than the rest. */
const CHECKED_LATER: Record<string, string> = {
	linear: '28 December 2026',
	gmail: '28 December 2026',
	outlook: '28 December 2026',
	googlesheets: '28 December 2026',
	quickbooks: '28 December 2026',
	squarespace: '28 December 2026',
	googlecalendar: '29 December 2026',
	googledrive: '29 December 2026',
	jira: '29 December 2026',
	stripe: '29 December 2026',
};

/** Goes with every sentence that says Cautious mode asks first: a new link does not. */
const STARTS_OPEN =
	"A new account's first link starts in Open mode, which does not ask, so change the mode first.";

const FACTS: Record<string, ConnectFact[]> = {
	fitbit: [
		{
			label: 'Account',
			text: 'Sign in to the Google Health app on your phone once with your personal Google Account, then connect with the same account. Without this, no data arrives. You cannot link a Google Workspace account.',
			source: 'https://developers.google.com/health/setup',
		},
		{
			label: 'Old Fitbit login',
			text: 'It stopped working in May 2026. If you still have one, move your Fitbit to a Google Account first. You cannot undo the move.',
			source: 'https://support.google.com/googlehealth/answer/14237024',
		},
		{
			label: 'What one click reads',
			text: 'Activity, sleep and health metrics, such as steps, workouts, heart rate and weight. It does not read your profile, settings or paired devices.',
			source: 'https://docs.corsair.dev/plugins/fitbit/overview',
		},
		{
			label: 'Try it',
			text: 'The Health Wrapped skill shows your year in sleep, recovery and movement from Google Health, WHOOP or Oura.',
			source: 'https://corsair.dev/skills/health-wrapped',
		},
	],
	whoop: [
		{
			label: 'What it reads',
			text: 'Recovery, heart rate variability, resting heart rate, day strain, sleep stages, workouts and body measurements. Your agent cannot add or change data in WHOOP.',
			source: 'https://developer.whoop.com/api',
		},
		{
			label: 'What is missing',
			text: 'Continuous heart rate. WHOOP gives apps the average for a day or a workout, not every reading.',
			source: 'https://developer.whoop.com/docs/developing/support',
		},
		{
			label: 'With other apps',
			text: 'Oura, Garmin, Google Health and your calendar work at the same address, so you can ask about all of them in one chat.',
		},
		{
			label: 'Try it',
			text: 'The Health Wrapped skill shows your year in sleep, recovery and movement from WHOOP, Oura or Google Health.',
			source: 'https://corsair.dev/skills/health-wrapped',
		},
	],
	kalshi: [
		{
			label: 'Without a key',
			text: 'Markets, prices, order books, trades and price history need no Kalshi account. Choose "Use without a key" when you connect.',
			source: 'https://docs.kalshi.com/getting_started/quick_start_market_data',
		},
		{
			label: 'Key',
			text: 'For your balance, positions and orders, create an API key in your Kalshi profile. Paste the key ID and the whole private key. Kalshi shows the private key only once.',
			source: 'https://docs.kalshi.com/getting_started/api_keys',
		},
		{
			label: 'Real money',
			text: `Orders go to the live exchange and use real money. In Cautious mode, Corsair asks you before each order. Strict mode refuses orders. ${STARTS_OPEN}`,
		},
		{
			label: "Kalshi's own server",
			text: 'Kalshi has an MCP server too. You sign in with your Kalshi account, with no key. It reads markets and your portfolio and sets price alerts. It cannot place or cancel orders.',
			source: 'https://docs.kalshi.com/getting_started/mcp',
		},
	],
	microsoftplanner: [
		{
			label: 'Account',
			text: 'You need a work or school account. Microsoft does not open Planner tasks to apps on a personal Microsoft account.',
			source:
				'https://learn.microsoft.com/en-us/graph/api/planner-post-tasks?view=graph-rest-1.0',
		},
		{
			label: 'Plans',
			text: 'Basic plans only. Microsoft does not give apps access to premium plans and their tasks.',
			source:
				'https://learn.microsoft.com/en-us/graph/api/resources/planner-overview?view=graph-rest-1.0',
		},
		{
			label: "Microsoft's own server",
			text: 'Microsoft has a Planner MCP server too. It works in GitHub Copilot CLI, and your company must turn on Work IQ first.',
			source:
				'https://techcommunity.microsoft.com/blog/plannerblog/enable-agentic-work-management-with-microsoft-planner-mcp-server/4529339',
		},
	],
	wave: [
		{
			label: 'Plan',
			text: 'Wave lets you connect only a business with an active Wave Pro or Wave Advisor plan. If the plan ends, Wave refuses the connection.',
			source:
				'https://developer.waveapps.com/hc/en-us/articles/360019493652-OAuth-Guide',
		},
		{
			label: 'Approval',
			text: `In Cautious mode, Corsair asks you before your agent changes, sends or deletes an invoice. ${STARTS_OPEN}`,
		},
	],
	alpaca: [
		{
			label: 'Cost',
			text: 'Paper trading is free. Anyone in the world can open a paper account with an email address.',
			source: 'https://docs.alpaca.markets/us/docs/paper-trading',
		},
		{
			label: 'Keys',
			text: 'Paper and live accounts have separate keys, and one does not work for the other. Copy the secret key when you create it: Alpaca shows it only once.',
			source:
				'https://alpaca.markets/learn/api-key-security-best-practices-for-alpaca-builders',
		},
		{
			label: 'Market data',
			text: 'The free data plan has live stock prices from one exchange only, IEX.',
			source: 'https://docs.alpaca.markets/us/docs/about-market-data-api',
		},
		{
			label: 'Real money',
			text: `Orders on a live account use real money. In Cautious mode, Corsair asks you before each order. ${STARTS_OPEN}`,
		},
		{
			label: "Alpaca's own server",
			text: 'Alpaca has connectors in Claude, for paper trading and for watching a live account. It also has an MCP server that runs on your computer.',
			source:
				'https://alpaca.markets/blog/alpaca-launches-claude-connectors-for-trading-api/',
		},
	],
	revolutbusiness: [
		{
			label: 'Plan',
			text: 'You need an active Revolut Business account on the Grow plan or above.',
			source:
				'https://help.revolut.com/business/help/integrating-with-external-apps/revolut-business-api/question-using-revolut-business-api/',
		},
		{
			label: 'Key',
			text: 'Create it in the Revolut API Console, under API keys. You need the Manage API permission; your account administrator can give it to you.',
			source:
				'https://developer.revolut.com/docs/guides/api-console/create-key',
		},
		{
			label: 'Usual mistake',
			text: 'Sandbox and production have separate keys. Check the account switcher at the top right of the console before you create one.',
			source:
				'https://developer.revolut.com/docs/guides/api-console/create-key',
		},
		{
			label: 'Real money',
			text: `In Cautious mode, Corsair asks you before each payment, transfer or currency exchange. ${STARTS_OPEN}`,
		},
	],
	tripo: [
		{
			label: 'Cost',
			text: 'Tripo charges for each model, and the price depends on the version and the texture. Failed and cancelled tasks are not charged.',
			source: 'https://developers.tripo3d.ai/en/pricing',
		},
		{
			label: 'Key',
			text: 'Create it in the Tripo Console, under API Keys. Copy it then: Tripo shows it only once.',
			source: 'https://developers.tripo3d.ai/en/docs/authentication',
		},
		{
			label: 'Files',
			text: 'Tripo deletes finished files after 7 days. Ask your agent for the download link the same day.',
			source: 'https://developers.tripo3d.ai/en/blog/asset-retention-policy',
		},
		{
			label: 'Approval',
			text: `Each model costs money. In Cautious mode, Corsair asks you before your agent makes one. ${STARTS_OPEN}`,
		},
		{
			label: "Tripo's own tools",
			text: 'Tripo has plugins for Kimi, Codex and other tools, and an MCP server that runs on your computer.',
			source: 'https://developers.tripo3d.ai/en/mcp',
		},
	],
	coinranking: [
		{
			label: 'Cost',
			text: 'The free plan has 20,000 credits a month, one API key and one year of price history. No credit card.',
			source: 'https://coinranking.com/api',
		},
		{
			label: 'Key',
			text: 'Copy it from the overview page of your Coinranking dashboard.',
			source: 'https://coinranking.com/api/documentation',
		},
		{
			label: 'Usual error',
			text: 'Error 429 means you passed the rate limit of your plan. Wait, then ask again.',
			source: 'https://coinranking.com/api',
		},
		{
			label: "Coinranking's own server",
			text: 'Coinranking has an MCP server with 15 read-only tools. You sign in to it with a free account and no key.',
			source: 'https://coinranking.com/blog/crypto-mcp-server/',
		},
	],
	linear: [
		{
			label: "Linear's own server",
			text: 'Linear runs one at https://mcp.linear.app/mcp. If you need only Linear, use it. Corsair adds Linear to one link with your other apps.',
			source: 'https://linear.app/docs/mcp',
		},
		{
			label: 'Workspace',
			text: 'You pick one workspace when you sign in. For a second one, connect Linear again. Corsair takes up to five Linear accounts.',
		},
		{
			label: 'Approval',
			text: `In Cautious mode, Corsair asks you before your agent deletes an issue. Creating, changing and archiving issues run at once. ${STARTS_OPEN}`,
		},
	],
	gmail: [
		{
			label: 'Gmail in Claude',
			text: "Claude has its own Gmail connector, which runs on Google's server. If you need only Gmail in Claude, use it.",
			source: 'https://claude.com/marketplace/plugins/gmail',
		},
		{
			label: 'Other AI apps',
			text: "To use Google's Gmail server, you first make a Google Cloud project and an OAuth client. With Corsair, you sign in to Google once for all your AI apps.",
			source:
				'https://developers.google.com/workspace/gmail/api/guides/configure-mcp-server',
		},
		{
			label: 'Attachments',
			text: 'Your agent can open files from an email and attach files to the emails it writes.',
		},
		{
			label: 'Sending',
			text: `Cautious mode asks only before deletes, so an email goes out at once. Choose Strict mode to approve each email first. ${STARTS_OPEN}`,
		},
	],
	outlook: [
		{
			label: 'Outlook in Claude',
			text: 'Claude has a Microsoft 365 connector on every plan. If you need only Microsoft apps in Claude, use it.',
			source:
				'https://support.claude.com/en/articles/15183774-connect-to-microsoft-365',
		},
		{
			label: 'Personal account',
			text: 'Accounts from outlook.com, hotmail.com and live.com work. To see when other people are free, you need a work or school account.',
			source:
				'https://learn.microsoft.com/en-us/graph/api/calendar-getschedule',
		},
		{
			label: 'Work account',
			text: "Your company's Microsoft admin may have to approve Corsair once before you can connect.",
			source:
				'https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-user-consent',
		},
		{
			label: 'Attachments',
			text: "Your agent can send files. It can't open files attached to an email.",
		},
		{
			label: 'Sending',
			text: `Cautious mode asks only before deletes. Sending an email and cancelling a meeting run at once. Choose Strict mode to approve them first. ${STARTS_OPEN}`,
		},
	],
	googlesheets: [
		{
			label: 'Sheets in Claude',
			text: 'Claude has a Google Sheets connector for spreadsheets you link to. To find one by name or make a new one, it also needs the Google Drive connector.',
			source: 'https://claude.com/marketplace/plugins/google-sheets',
		},
		{
			label: 'Which spreadsheets',
			text: 'Every one that your Google account can open. Your agent finds it by name, so you paste no link. For a file in a shared drive, or one you only have a link to, paste the link.',
		},
		{
			label: 'Approval',
			text: `In Cautious mode, Corsair asks you before your agent clears cells or deletes rows, tabs or spreadsheets. Changing a cell runs at once. ${STARTS_OPEN}`,
		},
	],
	quickbooks: [
		{
			label: "Intuit's connectors",
			text: 'Intuit has a connector for Claude and a plugin for ChatGPT. They also answer payroll and loan questions. If you need only QuickBooks there, use them.',
			source:
				'https://www.intuit.com/blog/news-social/quickbooks-expands-into-claude-and-chatgpt-with-new-sales-invoicing-payroll-and-lending-features/',
		},
		{
			label: 'Old Claude connector',
			text: 'The one that Claude now lists as "[Retiring] Intuit QuickBooks" stops working in January 2027. The new one is called Intuit QuickBooks.',
			source: 'https://claude.com/marketplace/plugins/quickbooks',
		},
		{
			label: 'Which QuickBooks',
			text: 'QuickBooks Online. You pick one company when you sign in. For a second one, connect QuickBooks again. Corsair takes up to five.',
			source: 'https://docs.corsair.dev/plugins/quickbooks/overview',
		},
		{
			label: 'Approval',
			text: `In Cautious mode, Corsair asks you before your agent sends, voids or deletes an invoice. Creating or changing one runs at once. ${STARTS_OPEN}`,
		},
	],
	squarespace: [
		{
			label: "Squarespace's own server",
			text: 'Squarespace runs one at https://mcp.squarespace.com/mcp. You sign in and need no API key. Its store tools cover contacts, orders and products, and work only in Claude and ChatGPT. If that is all you need, use it.',
			source: 'https://developers.squarespace.com/mcp/tools/commerce',
		},
		{
			label: 'What Corsair adds',
			text: 'Your agent can also change discounts and product images. It works in other AI clients too, such as Cursor and Codex, next to your other apps.',
		},
		{
			label: 'Plan and key',
			text: 'Squarespace gives API access to orders, stock and transactions on the Core, Plus, Advanced and Commerce Advanced plans. When you make the key, pick only the permissions you need.',
			source:
				'https://support.squarespace.com/hc/en-us/articles/236297987-Squarespace-API-keys',
		},
		{
			label: 'Approval',
			text: `In Cautious mode, Corsair asks you before your agent creates or fulfills an order, or deletes a product. Changing products, stock and discounts runs at once. ${STARTS_OPEN}`,
		},
	],
	googlecalendar: [
		{
			label: 'Calendar in Claude',
			text: 'Claude has its own Google Calendar connector. If you need only your calendar in Claude, use it.',
			source: 'https://claude.com/marketplace/plugins/google-calendar',
		},
		{
			label: 'Other AI apps',
			text: "To use Google's Calendar server, you first make a Google Cloud project and an OAuth client. With Corsair, you sign in to Google once for all your AI apps.",
			source:
				'https://developers.google.com/workspace/calendar/api/guides/configure-mcp-server',
		},
		{
			label: 'Which calendar',
			text: "Your main one, unless you name another by its ID, which is often an email address. Your agent can't list your calendars.",
		},
		{
			label: 'With web pages',
			text: 'In the same chat your agent can read web pages, with no extra sign-in. Ask who you meet tomorrow and what each company does. Reading pages uses Corsair credits, and the Free plan has 1,000 a month.',
		},
		{
			label: 'Approval',
			text: `In Cautious mode, Corsair asks you before your agent deletes an event. Creating and changing events run at once. ${STARTS_OPEN}`,
		},
	],
	googledrive: [
		{
			label: 'Drive in Claude',
			text: 'Claude has its own Google Drive connector. If you need only Drive in Claude, use it.',
			source: 'https://claude.com/marketplace/plugins/google-drive',
		},
		{
			label: 'Other AI apps',
			text: "To use Google's Drive server, you first make a Google Cloud project and an OAuth client. With Corsair, you sign in to Google once for all your AI apps.",
			source:
				'https://developers.google.com/workspace/drive/api/guides/configure-mcp-server',
		},
		{
			label: 'Upload size',
			text: 'Up to 25 MB for each file. An Excel, Word or PowerPoint file can become a Google Sheet, Doc or Slides file on the way in.',
		},
		{
			label: 'Approval',
			text: `In Cautious mode, Corsair asks you before your agent deletes a file, a folder or a shared drive for good. Sharing a file and moving it to the trash run at once. ${STARTS_OPEN}`,
		},
	],
	jira: [
		{
			label: "Atlassian's own server",
			text: 'Atlassian runs one at https://mcp.atlassian.com/v2/mcp for Jira, Confluence, Bitbucket and its other apps. If you need only those, use it. Corsair adds Jira to one link with the rest of your apps.',
			source:
				'https://support.atlassian.com/atlassian-rovo-mcp-server/docs/getting-started-with-the-atlassian-remote-mcp-server/',
		},
		{
			label: 'Old address',
			text: "If your client still has Atlassian's address with /v1/ in it, change it to /v2/. On 1 March 2027 the old one switches to the new tools, and some clients must clear their saved sign-in.",
			source:
				'https://support.atlassian.com/atlassian-ai-gateway/docs/how-to-upgrade-from-atlassian-mcp-v1-to-atlassian-mcp-v2/',
		},
		{
			label: 'What is missing',
			text: "Through Corsair your agent can't log time, fill in custom fields or download attachments. Atlassian's server logs time and downloads attachments.",
			source:
				'https://support.atlassian.com/atlassian-ai-gateway/docs/supported-tools/',
		},
		{
			label: 'Approval',
			text: `In Cautious mode, Corsair asks you before your agent deletes an issue or a comment. Creating and changing issues run at once. ${STARTS_OPEN}`,
		},
	],
	stripe: [
		{
			label: "Stripe's own server",
			text: 'Stripe runs one at https://mcp.stripe.com, and you sign in with your Stripe account. If you need only Stripe, use it. Corsair adds Stripe to one link with your other apps.',
			source: 'https://docs.stripe.com/mcp',
		},
		{
			label: 'From 11 January 2027',
			text: "Stripe's own server takes only its sign-in or an agent API key. Other keys, with full or limited access, stop working there. Corsair calls Stripe's API, not that server.",
			source: 'https://docs.stripe.com/mcp',
		},
		{
			label: 'Which key',
			text: 'In Corsair you paste an API key. In Stripe, make a key with only the permissions your agent needs, and Stripe refuses the rest. It starts with rk_, and Stripe used to call it a restricted key.',
			source: 'https://docs.stripe.com/keys/restricted-api-keys',
		},
		{
			label: 'Approval',
			text: `In Cautious mode, Corsair asks you before your agent refunds a payment, cancels a subscription, sends an invoice or makes a payout. Creating a customer, a charge or a subscription runs at once. ${STARTS_OPEN}`,
		},
	],
};

export function connectFacts(id: string): ConnectFact[] {
	return FACTS[id] ?? [];
}

export function connectFactsChecked(id: string): string {
	return CHECKED_LATER[id] ?? CHECKED;
}

/**
 * The day (UTC) an app page's own words last changed on corsair.dev. Google uses
 * a sitemap date only while the dates prove true: set it by hand in the pull
 * request that changes the page, never from a build. Leave out a page nobody
 * changed, and a change of the same sentence on every page.
 */
const TEXT_CHANGED: Record<string, string> = {
	apollo: '2026-12-22',
	linkedin: '2026-12-22',
	dribbble: '2026-12-23',
	garmin: '2026-12-23',
	github: '2026-12-23',
	pexels: '2026-12-23',
	slack: '2026-12-23',
	artic: '2026-12-25',
	censusbureau: '2026-12-25',
	cratesio: '2026-12-25',
	defillama: '2026-12-25',
	hackernews: '2026-12-25',
	hexpm: '2026-12-25',
	internetarchive: '2026-12-25',
	lichess: '2026-12-25',
	listenbrainz: '2026-12-25',
	mastodon: '2026-12-25',
	musicbrainz: '2026-12-25',
	npm: '2026-12-25',
	nuget: '2026-12-25',
	openfda: '2026-12-25',
	openfoodfacts: '2026-12-25',
	packagist: '2026-12-25',
	rubygems: '2026-12-25',
	wikidata: '2026-12-25',
	wikipedia: '2026-12-25',
	zotero: '2026-12-25',
	coinranking: '2026-12-26',
	microsoftplanner: '2026-12-26',
	revolutbusiness: '2026-12-26',
	splitwise: '2026-12-26',
	tripo: '2026-12-26',
	twitterapiio: '2026-12-26',
	wave: '2026-12-26',
	alpaca: '2026-12-28',
	fitbit: '2026-12-28',
	fooddatacentral: '2026-12-28',
	gmail: '2026-12-28',
	googlesheets: '2026-12-28',
	kalshi: '2026-12-28',
	linear: '2026-12-28',
	nasa: '2026-12-28',
	openalex: '2026-12-28',
	outlook: '2026-12-28',
	quickbooks: '2026-12-28',
	secedgar: '2026-12-28',
	weatherapi: '2026-12-28',
	whoop: '2026-12-28',
	googlecalendar: '2026-12-29',
	googledrive: '2026-12-29',
	jira: '2026-12-29',
	promptlayer: '2026-12-29',
	squarespace: '2026-12-29',
	stripe: '2026-12-29',
	arxiv: '2026-12-30',
	chembl: '2026-12-30',
	clinicaltrials: '2026-12-30',
	crossref: '2026-12-30',
	ensembl: '2026-12-30',
	europepmc: '2026-12-30',
	eurostat: '2026-12-30',
	gbif: '2026-12-30',
	jsdelivr: '2026-12-30',
	nagerdate: '2026-12-30',
	openverse: '2026-12-30',
	pixabay: '2026-12-30',
	pokeapi: '2026-12-30',
	pubmed: '2026-12-30',
	pypi: '2026-12-30',
	rcsbpdb: '2026-12-30',
	ror: '2026-12-30',
	uniprot: '2026-12-30',
	usgsearthquakes: '2026-12-30',
	worldbank: '2026-12-30',
};

/** For the sitemap. */
export function connectFactsLastModified(id: string): Date | undefined {
	const day = TEXT_CHANGED[id];
	return day ? new Date(day) : undefined;
}
