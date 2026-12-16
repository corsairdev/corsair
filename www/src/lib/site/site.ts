export const HUB_URL = (
	process.env.NEXT_PUBLIC_HUB_URL ?? 'https://hub.corsair.dev'
).replace(/\/+$/, '');

// Links for the redesigned pages; @/lib/site-links holds the legacy pages' copy.
export const DOCS_URL = 'https://docs.corsair.dev';
export const GITHUB_URL = 'https://github.com/corsairdev/corsair';
/** The one hosted MCP address every client adds (docs/cloud/mcp.mdx). */
export const MCP_URL = 'https://mcp.corsair.dev/mcp';
export const MCP_DOCS_URL = `${DOCS_URL}/cloud/mcp`;
/** Cursor's web install link: opens Cursor's install prompt, or shows the config to paste. */
export const CURSOR_INSTALL_URL = `https://cursor.com/install-mcp?${new URLSearchParams(
	{
		name: 'corsair',
		config: btoa(JSON.stringify({ url: MCP_URL })),
	},
).toString()}`;

function normalizePluginIds(pluginIds: readonly string[]): string {
	return Array.from(
		new Set(pluginIds.map((id) => id.trim().toLowerCase()).filter(Boolean)),
	).join(',');
}

/** Hub login for developers on the SDK; lands on /dashboard. */
export function hubSdkLoginUrl(pluginIds: readonly string[]): string {
	return `${HUB_URL}/login?${new URLSearchParams({ mode: 'www', plugins: normalizePluginIds(pluginIds) })}`;
}

/** Hub login for MCP users: /me?add=<app> opens that app's connect panel on their link. */
export function hubMcpConnectUrl(pluginId: string): string {
	const plugins = normalizePluginIds([pluginId]);
	return `${HUB_URL}/login?${new URLSearchParams({ mode: 'www', plugins, redirect: `/me?${new URLSearchParams({ add: plugins })}` })}`;
}

export function integrationDocsUrl(id: string): string {
	return `${DOCS_URL}/plugins/${id}/overview`;
}
