export const DOCS_URL = 'https://docs.corsair.dev';
export const GITHUB_URL = 'https://github.com/corsairdev/corsair';
export const GITHUB_ISSUES_URL = `${GITHUB_URL}/issues`;
export const GITHUB_LICENSE_URL = `${GITHUB_URL}/blob/main/LICENSE`;
export const APP_URL = 'https://hub.corsair.dev';
/** The one hosted MCP address every client adds (docs/cloud/mcp.mdx). */
export const MCP_URL = 'https://mcp.corsair.dev/mcp';
export const MCP_DOCS_URL = `${DOCS_URL}/cloud/mcp`;
/** Corsair's MCP connector listing on Glama. */
export const GLAMA_URL = 'https://glama.ai/mcp/connectors/dev.corsair/mcp';

/** An app's SDK docs (docs/plugins/<id>/overview.mdx): every operation, auth and webhooks. */
export function pluginDocsUrl(pluginId: string): string {
	return `${DOCS_URL}/plugins/${pluginId}/overview`;
}

/** The agent onboarding file (www/public/skill.md). */
export const SKILL_URL = 'https://corsair.dev/skill.md';
/**
 * Cursor's web install link: it opens Cursor's install prompt, and shows the
 * config to paste when Cursor isn't installed (cursor.com/docs/mcp/install-links).
 */
export const CURSOR_INSTALL_URL = `https://cursor.com/install-mcp?${new URLSearchParams(
	{ name: 'corsair', config: btoa(JSON.stringify({ url: MCP_URL })) },
).toString()}`;

export function normalizePluginIds(pluginIds: readonly string[]): string {
	return [
		...new Set(pluginIds.map((id) => id.trim().toLowerCase()).filter(Boolean)),
	].join(',');
}

/**
 * Hub login for developers on the SDK (plugin-aware copy on the login card).
 * It lands on /dashboard: no `title`, since that is the agent handoff, which
 * mints a new project on every visit.
 */
export function hubWwwPluginsLoginUrl(pluginIds: readonly string[]): string {
	const params = new URLSearchParams({
		mode: 'www',
		plugins: normalizePluginIds(pluginIds),
	});
	return `${APP_URL}/login?${params.toString()}`;
}

export function hubWwwPluginLoginUrl(pluginId: string): string {
	return hubWwwPluginsLoginUrl([pluginId]);
}

/**
 * Hub login for MCP users: /me?add=<app> opens the app's connect panel on their
 * link, or onboarding with the app picked if they have none. Goes through
 * /login because a signed-out visit to /me loses its query; Hub sends a
 * signed-in visitor straight on.
 */
export function hubMcpConnectUrl(pluginId: string): string {
	const plugins = normalizePluginIds([pluginId]);
	// mode=lug: Hub counts them as MCP gateway users, so later visits land on /me too.
	const params = new URLSearchParams({
		mode: 'lug',
		plugins,
		redirect: `/me?${new URLSearchParams({ add: plugins })}`,
	});
	return `${APP_URL}/login?${params.toString()}`;
}

/** The same for several apps: setup opens with all of them picked. */
export function hubMcpConnectAppsUrl(pluginIds: readonly string[]): string {
	const plugins = normalizePluginIds(pluginIds);
	const params = new URLSearchParams({
		mode: 'lug',
		plugins,
		redirect: `/me?${new URLSearchParams({ plugins })}`,
	});
	return `${APP_URL}/login?${params.toString()}`;
}

/** The agents an integration page opens straight away (hub apps/app/src/app/start/[client]). */
export type StartAgent = 'claude' | 'chatgpt';

/**
 * Opens Claude's add-connector form, filled in with MCP_URL, or Corsair's
 * ChatGPT listing. Hub remembers the app first, so the agent's Corsair sign-in
 * shows it and Allow adds it.
 */
export function hubAgentStartUrl(agent: StartAgent, pluginId: string): string {
	const params = new URLSearchParams({ app: normalizePluginIds([pluginId]) });
	return `${APP_URL}/start/${agent}?${params.toString()}`;
}

/** For any other agent: it adds the shared address, and its sign-in makes the Corsair account. */
export function agentConnectPrompt(displayName: string): string {
	return [
		`Add Corsair as an MCP server so you can use my ${displayName}. The server URL is ${MCP_URL} (HTTP, it signs in with OAuth).`,
		`In Claude Code run: claude mcp add --transport http corsair ${MCP_URL}`,
		`In Codex run: codex mcp add corsair --url ${MCP_URL}`,
		'Anywhere else, add it as a remote MCP server in your settings.',
		`Then start the sign-in, give me the link to open, and once I'm in, connect ${displayName} and show me it works.`,
	].join('\n');
}
/** Lug: personal MCP addresses, yourname.lug.dev (hub apps/lug). */
export const LUG_URL = 'https://lug.dev';

// Mirrors hub apps/lug/src/lib/handle.ts (format and reserved names). Hub is
// the authority: it re-checks the handle, its blocklist and availability.
const LUG_HANDLE_RE = /^[a-z0-9](?:[a-z0-9-]{0,30}[a-z0-9])?$/;
const LUG_RESERVED = new Set([
	'www',
	'api',
	'app',
	'mcp',
	'hub',
	'admin',
	'auth',
	'oauth',
	'login',
	'signup',
	'docs',
	'mail',
	'smtp',
	'status',
	'help',
	'support',
	'blog',
	'dashboard',
	'console',
	'corsair',
	'static',
	'cdn',
	'assets',
	'root',
	'security',
	'abuse',
	'postmaster',
	'billing',
	'_box',
]);

export function lugHandleProblem(handle: string): 'format' | 'reserved' | null {
	if (!LUG_HANDLE_RE.test(handle)) return 'format';
	// xn-- renders as unicode, so one handle could pass for another.
	if (handle.slice(2, 4) === '--') return 'format';
	if (LUG_RESERVED.has(handle)) return 'reserved';
	return null;
}

/**
 * Claiming a handle typed on corsair.dev: Hub sign-in in Lug mode, which
 * names the handle on the login card, then /me, whose claim box opens with it
 * filled in and checks that it is free (hub apps/app components/me/address.tsx).
 */
export function hubLugClaimUrl(handle: string): string {
	const h = handle.trim().toLowerCase();
	const params = new URLSearchParams({
		mode: 'lug',
		handle: h,
		redirect: `/me?${new URLSearchParams({ handle: h })}`,
	});
	return `${APP_URL}/login?${params.toString()}`;
}

/**
 * Hub sign-in for the MCP gateway, for a new account or an old one. `mode=lug`
 * is Hub's internal flag for it: it lands them on /me (setup for a new account,
 * their links and apps for an old one), not on the developer dashboard.
 */
export function hubMeSignInUrl(): string {
	const params = new URLSearchParams({ mode: 'lug', redirect: '/me' });
	return `${APP_URL}/login?${params.toString()}`;
}

/**
 * Where "Claim your URL" and "Get started" go: straight to Hub, which gives a
 * new account its URL and asks for its apps. corsair.dev/start redirects here.
 */
export const CLAIM_HREF = hubMeSignInUrl();

/** A paid plan on the pricing page; `-year` is its yearly price. */
export type PaidPlan = 'pro' | 'team' | 'pro-year' | 'team-year';

/**
 * The pricing page's buttons: Hub's sign-in, for a new account or an old one,
 * which then opens the plan's checkout (hub apps/app/src/lib/plan-pick.ts reads
 * the same values) and goes on to setup.
 */
export function hubPlanUrl(plan: PaidPlan): string {
	const params = new URLSearchParams({
		mode: 'lug',
		redirect: `/me?${new URLSearchParams({ plan })}`,
	});
	return `${APP_URL}/login?${params.toString()}`;
}

/** Sign in and open /me with a skill ready to set up, for a new account or an old one. */
export function hubMeSkillUrl(skill: string): string {
	const params = new URLSearchParams({
		mode: 'lug',
		redirect: `/me?${new URLSearchParams({ skill })}`,
	});
	return `${APP_URL}/login?${params.toString()}`;
}

/**
 * The agent signup steps (auth.md). corsair.dev/auth.md redirects to Hub's
 * copy; an agent that reads it can sign its person up and give them the claim link.
 */
export const AGENT_SIGNUP_URL = 'https://corsair.dev/auth.md';

/**
 * The developer console on Hub. /console always opens the dashboard, even for
 * someone who also has an MCP URL (Hub sends those to /me otherwise).
 */
export const CONSOLE_URL = `${APP_URL}/console`;

/** Billing for an MCP URL's plan, on Hub. */
export const HUB_ME_BILLING_URL = `${APP_URL}/me/billing`;

/** Corsair's MCP server in the ChatGPT, Cursor, Claude Code and Hermes listings. */
export const CHATGPT_LISTING_URL =
	'https://chatgpt.com/plugins/plugin_asdk_app_6ae189f951708191920e9f41269c8cde';
export const CURSOR_DIRECTORY_URL = 'https://cursor.directory/plugins/corsair';

export const TWITTER_URL = 'https://x.com/corsairdotdev';
export const DISCORD_URL = 'https://discord.com/invite/uNgCP3mSzU';
export const ENTERPRISE_CONTACT_URL = '';
export const ENTERPRISE_CAL_URL = 'https://cal.com/dev-jain-ar3ec6/30min';
