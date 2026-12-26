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
export const CONNECT_FACTS_CHECKED = '25 December 2026';

/** Goes with every sentence that says Cautious mode asks first: a new link does not. */
const STARTS_OPEN =
	"A new account's first link starts in Open mode, which does not ask, so change the mode first.";

const FACTS: Record<string, ConnectFact[]> = {
	fitbit: [
		{
			label: 'Account',
			text: 'You need a personal Google Account. The old Fitbit login stopped working in May 2026, and a Google Workspace account cannot be linked.',
			source: 'https://support.google.com/googlehealth/answer/14237024',
		},
		{
			label: 'Do this first',
			text: 'Open the Google Health app and sign in with that Google Account once. If your Fitbit is still on the old login, the app asks you to move it. You cannot undo the move.',
			source: 'https://developers.google.com/health/migration',
		},
		{
			label: 'What it reads',
			text: 'Activity, health metrics and sleep. One-click sign-in is read-only: your agent cannot log water, food or workouts.',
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
			text: 'Alpaca has an MCP server too. It runs on your computer and needs Python.',
			source: 'https://docs.alpaca.markets/docs/alpaca-mcp-server',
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
};

export function connectFacts(id: string): ConnectFact[] {
	return FACTS[id] ?? [];
}
