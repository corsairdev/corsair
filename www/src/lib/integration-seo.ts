import type {
	IntegrationCapabilityGroup,
	IntegrationFaqItem,
} from '@/lib/integration-page.types';
import type { IntegrationAuthType } from '@/lib/integrations-catalog.types';
import { asksInOpen, STARTS_OPEN } from '@/lib/link-modes';
import { MCP_URL } from '@/lib/site-links';

const SITE_URL = 'https://corsair.dev';

// The root layout appends " | Corsair" (10 characters), and Google shows about
// 60, so the page's own part of the title stays at 50 or fewer.
const MAX_TITLE_LENGTH = 50;
const MAX_DESCRIPTION_LENGTH = 160;

export type RiskCounts = { read: number; write: number; destructive: number };

// A few catalog names already end in "MCP" (Tavily MCP, Devin MCP), so they
// don't get it twice.
export function withMcp(displayName: string) {
	return /\bmcp$/i.test(displayName.trim())
		? displayName
		: `${displayName} MCP`;
}

// People search for "fitbit" and the catalog name leads with "Google Health".
const TITLE_OVERRIDES: Record<string, string> = {
	fitbit: 'Fitbit MCP Server (Google Health) for AI Agents',
};

export function integrationMetaTitle(displayName: string, id?: string) {
	const override = id ? TITLE_OVERRIDES[id] : undefined;
	if (override) return override;
	const candidates = [
		`${withMcp(displayName)} Server for Claude, ChatGPT & Cursor`,
		`${withMcp(displayName)} Server for AI Agents`,
	];
	return (
		candidates.find((title) => title.length <= MAX_TITLE_LENGTH) ??
		`${withMcp(displayName)} Server`
	);
}

/**
 * `signIn` comes from the connect method (lib/connect-method.ts): a search
 * result that promises handled sign-in for an app that asks for a key sends
 * people to a page they then leave.
 */
export function integrationMetaDescription(
	displayName: string,
	toolCount: number,
	signIn: 'handled' | 'no_account' | 'no_key' | 'yours' = 'yours',
) {
	const how =
		signIn === 'handled'
			? 'sign-in handled'
			: signIn === 'no_account'
				? `no ${displayName} account needed`
				: signIn === 'no_key'
					? 'free with no key'
					: 'keys encrypted';
	const tools = `${toolCount} ${displayName} ${toolCount === 1 ? 'operation' : 'operations'}`;
	const candidates = [
		`Connect ${displayName} to Claude, ChatGPT, Cursor and other AI agents with Corsair's MCP server: ${tools}, ${how}, and approval rules you set.`,
		// The one fact people search for on these pages, so it outlives the rest.
		...(signIn === 'no_key'
			? [
					`Connect ${displayName} to Claude, ChatGPT and Cursor with Corsair's MCP server: ${tools}, ${how}, and approval rules you set.`,
					`Connect ${displayName} to Claude, ChatGPT and Cursor with Corsair's MCP server: ${tools}, ${how}.`,
				]
			: []),
		`Connect ${displayName} to Claude, ChatGPT and Cursor with Corsair's MCP server: ${tools} and approval rules you set.`,
	];
	return (
		candidates.find((text) => text.length <= MAX_DESCRIPTION_LENGTH) ??
		`Connect ${displayName} to Claude, ChatGPT and Cursor with Corsair's MCP server.`
	);
}

export function countToolsByRisk(
	operations: IntegrationCapabilityGroup[],
): RiskCounts {
	const counts: RiskCounts = { read: 0, write: 0, destructive: 0 };
	for (const group of operations) {
		for (const action of group.actions) {
			// The runtime treats an action with no risk level as a write.
			counts[action.riskLevel ?? 'write'] += 1;
		}
	}
	return counts;
}

function plural(count: number, one: string, many: string) {
	return `${count} ${count === 1 ? one : many}`;
}

// authTypes lists the app's default auth type first.
export function integrationAuthSummary(
	displayName: string,
	authTypes: IntegrationAuthType[],
) {
	const primary = authTypes[0] ?? 'api_key';
	const how =
		primary === 'oauth_2'
			? authTypes.includes('api_key')
				? `Sign in to ${displayName} or add an API key once in Corsair.`
				: `Sign in to ${displayName} once in Corsair.`
			: primary === 'bot_token'
				? `Add your ${displayName} bot token once in Corsair.`
				: authTypes.includes('oauth_2')
					? `Add your ${displayName} API key or sign in with OAuth once in Corsair.`
					: `Add your ${displayName} API key once in Corsair.`;

	return `${how} Corsair stores the credential encrypted and makes the ${displayName} API calls for your agent, so it never goes into a prompt or a config file.`;
}

// Mirrors the link modes in docs/cloud/mcp.mdx: Open runs everything; Cautious
// lets writes through and asks before destructive actions; Strict asks before
// every write and refuses destructive actions; Read refuses writes.
export function integrationApprovalSummary(
	appId: string,
	displayName: string,
	risk: RiskCounts,
) {
	const asks = asksInOpen(appId);
	if (asks === 'changes') {
		return `Every change in ${displayName} waits for your approval in Open, Cautious and Strict mode. Read mode allows reads only.`;
	}
	if (risk.destructive > 0) {
		const waits = `${plural(risk.destructive, 'destructive operation waits', 'destructive operations wait')} for your approval`;
		const start = asks
			? `${displayName}'s ${waits}, even in Open mode, where a new account's first link starts. Its other operations run right away there.`
			: `${STARTS_OPEN} Set the link to Cautious and ${displayName}'s ${waits}, while its reads and writes run right away.`;
		return `${start} Strict mode asks before every write and refuses destructive operations, and Read mode allows reads only.`;
	}
	if (risk.write === 0) {
		return `Every ${displayName} operation only reads data, so it runs right away in every mode.`;
	}
	return `None of ${displayName}'s operations are destructive, so they all run right away in Open mode, where a new account's first link starts, and in Cautious mode. Strict mode asks before each of its ${plural(risk.write, 'write', 'writes')}, and Read mode allows reads only.`;
}

export function integrationMcpFaqs(
	appId: string,
	displayName: string,
	risk: RiskCounts,
): IntegrationFaqItem[] {
	const asks = asksInOpen(appId);
	const cautious = `asks only before the ${plural(risk.destructive, `destructive ${displayName} operation`, `destructive ${displayName} operations`)}`;
	const destructive =
		risk.destructive > 0
			? asks
				? `Cautious mode ${cautious}. Open, where a new account's first link starts, asks before them too.`
				: `Cautious mode ${cautious}. ${STARTS_OPEN}`
			: risk.write > 0
				? `None of the ${displayName} operations are destructive, so they all run without asking in Open mode, where a new account's first link starts, and in Cautious mode.`
				: `Every ${displayName} operation only reads data, so there are no changes to approve today.`;

	const total = risk.read + risk.write + risk.destructive;

	return [
		{
			id: 'mcp-exists',
			question: `Is there a ${withMcp(displayName)} server I can use with Claude or Cursor?`,
			answer: `Yes. Corsair runs a hosted ${withMcp(displayName)} server with ${plural(total, `${displayName} operation`, `${displayName} operations`)}: ${plural(risk.read, 'read', 'reads')}, ${plural(risk.write, 'write', 'writes')} and ${plural(risk.destructive, 'destructive operation', 'destructive operations')}. Connect ${displayName} once in Corsair, add \`${MCP_URL}\` to Claude, Cursor, ChatGPT, Codex or any client that supports remote MCP servers, and ask in plain words.`,
		},
		{
			id: 'mcp-clients',
			question: `How do I connect ${displayName} to Claude, ChatGPT or Cursor?`,
			answer: `Connect ${displayName} once in Corsair, then add \`${MCP_URL}\` to your client and sign in to Corsair. In Claude, open Plugins or Customize > Connectors, choose Add > Add custom connector and paste the address. In ChatGPT, install Corsair from the plugin directory, or add a custom MCP server on the web (OpenAI lists custom servers for Business, Enterprise and Edu). Cursor / Grok Build, VS Code, Claude Code, Codex and any other client that supports remote MCP servers with OAuth sign-in take the same address.`,
		},
		{
			id: 'mcp-approval',
			question: `Can I make the agent ask before it changes anything in ${displayName}?`,
			answer:
				asks === 'changes'
					? `It always asks. Every change in ${displayName} waits for your approval in Open, Cautious and Strict mode. Read mode refuses changes.`
					: `Yes. Put ${displayName} on a link in Strict mode and every write waits for your approval, while destructive actions are refused. ${destructive} You can change a link's mode at hub.corsair.dev/me.`,
		},
		{
			id: 'mcp-duet',
			question: `Can I use ${displayName} in Claude Duet?`,
			answer: `Yes. Claude Duet uses the connectors on your Claude account. Add \`${MCP_URL}\` once as a custom connector under Plugins or Customize > Connectors in Claude, sign in to Corsair and connect ${displayName}. It is then there when you ask Duet in a chat. On Team plans, an owner adds the connector first.`,
		},
		{
			id: 'mcp-accounts',
			question: `Can I connect more than one ${displayName} account?`,
			answer: `Yes. You can connect up to five ${displayName} accounts, for example a work one and a personal one.`,
		},
	];
}

function plainText(value: string) {
	return value.replace(/`/g, '');
}

export function buildIntegrationJsonLd(integration: {
	id: string;
	displayName: string;
	faqs: IntegrationFaqItem[];
}) {
	const url = `${SITE_URL}/integrations/${integration.id}`;
	// Each schema.org node has its own fields per @type; unknown keeps the
	// graph a plain JSON array without one type per node kind.
	const graph: Record<string, unknown>[] = [
		{
			'@type': 'BreadcrumbList',
			itemListElement: [
				{
					'@type': 'ListItem',
					position: 1,
					name: 'Integrations',
					item: `${SITE_URL}/integrations`,
				},
				{
					'@type': 'ListItem',
					position: 2,
					name: `${withMcp(integration.displayName)} server`,
					item: url,
				},
			],
		},
	];

	if (integration.faqs.length > 0) {
		graph.push({
			'@type': 'FAQPage',
			mainEntity: integration.faqs.map((faq) => ({
				'@type': 'Question',
				name: plainText(faq.question),
				acceptedAnswer: { '@type': 'Answer', text: plainText(faq.answer) },
			})),
		});
	}

	return { '@context': 'https://schema.org', '@graph': graph };
}

export function escapeJsonLd(json: string) {
	return json
		.replace(/&/g, '\\u0026')
		.replace(/</g, '\\u003c')
		.replace(/>/g, '\\u003e');
}

// Questions the page already answers in a section of its own (setup, tools,
// works with), and ones we cannot stand behind; the rest stay, on the page and
// in its FAQPage data alike.
const FAQS_ANSWERED_ELSEWHERE = [
	/^How do I set up the .+ integration\?$/,
	/^How do I connect .+ to Claude, ChatGPT or Cursor\?$/,
	/^Can I use .+ with other apps in the same workflow\?$/,
	/^What can an agent do with .+ through Corsair\?$/,
	/^What if the .+ API changes\?$/,
	/ in Claude Duet\?$/,
];

/** The app page's questions, without the ones another section answers. */
export function pageFaqs<T extends { question: string }>(faqs: T[]): T[] {
	return faqs.filter(
		(faq) =>
			!FAQS_ANSWERED_ELSEWHERE.some((pattern) => pattern.test(faq.question)),
	);
}
