import type { IntegrationCapabilityGroup } from '@/lib/integration-page.types';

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
		`Connect ${displayName} to Claude, ChatGPT, Cursor and other AI agents with Corsair's MCP server: ${tools}, ${how}, and approval before risky actions.`,
		// The one fact people search for on these pages, so it outlives the rest.
		...(signIn === 'no_key'
			? [
					`Connect ${displayName} to Claude, ChatGPT and Cursor with Corsair's MCP server: ${tools}, ${how}, and approval before risky actions.`,
					`Connect ${displayName} to Claude, ChatGPT and Cursor with Corsair's MCP server: ${tools}, ${how}.`,
				]
			: []),
		`Connect ${displayName} to Claude, ChatGPT and Cursor with Corsair's MCP server: ${tools} and approval before risky actions.`,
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

export function escapeJsonLd(json: string) {
	return json
		.replace(/&/g, '\\u0026')
		.replace(/</g, '\\u003c')
		.replace(/>/g, '\\u003e');
}
