import clientsJson from '@/data/client-pages/clients.json';
import { CLIENT_PAGE_APPS, CLIENT_PAGE_DATA } from '@/data/client-pages/index';
import type { IntegrationRiskLevel } from '@/lib/integration-page.types';

// One page per app and AI client: /integrations/<app>/<client>. The text is
// written and fact-checked outside this repo, then exported to data/client-pages.

type Link = { label: string; href: string };
type Faq = { q: string; a: string };

export type ClientPageCompare = {
	h2: string;
	cols: string[];
	checked: string;
	rows: { k: string; cells: string[] }[];
	src: { label: string; url: string }[];
};

export type ClientPagePair = {
	title: string;
	desc: string;
	hero: string;
	approvalNote: string;
	prompts: { q: string; p: string; uses: string[] }[];
	choose: {
		inclient?: string[];
		picks?: { t: string; us?: boolean }[];
		none?: string;
	};
	compare?: ClientPageCompare;
	faq: Faq[];
};

export type ClientPageApp = {
	id: string;
	name: string;
	signin: { label: string; text: string; warn?: string };
	compare: ClientPageCompare | null;
	noneChecked: string | null;
	approval: Partial<
		Record<'write' | 'destructive', { op: string; label: string }>
	>;
	stats: { total: number } & Record<IntegrationRiskLevel, number>;
	tools: Record<
		string,
		{ label: string; desc: string; risk: IntegrationRiskLevel }
	>;
	pairs: Record<string, ClientPagePair>;
};

export type ClientPageClient = {
	name: string;
	setupH2: string;
	sub: string;
	cta: Link;
	steps: { h: string; p: string; cmd?: string; link?: Link }[];
	note?: string | null;
	guidelinks: Link[];
	checkedShort: string;
	footerChecked: string;
	approvalSub: string;
	approvalHow: string;
	faq: Faq[];
};

export const CLIENT_IDS = [
	'claude',
	'claude-code',
	'chatgpt',
	'cursor',
	'codex',
] as const;

const CLIENTS = clientsJson as Record<string, ClientPageClient>;

export const clientName = (clientId: string) => CLIENTS[clientId]?.name ?? '';

export function clientPageParams() {
	return CLIENT_PAGE_APPS.flatMap((app) =>
		app.clients.map((client) => ({ slug: app.id, client })),
	);
}

/**
 * The pairs Google may index (app/client). Every other page loads for
 * visitors but is noindex and left out of the sitemap. These are the pairs
 * with search demand; add pairs here to open the next group.
 */
export const INDEXABLE_CLIENT_PAGES: ReadonlySet<string> = new Set([
	'googledrive/claude-code',
	'googledrive/claude',
	'xero/claude',
	'ticktick/claude',
	'bitbucket/claude',
	'onedrive/claude',
	'discord/claude',
	'googlesheets/claude',
	'oura/claude',
	'stripe/claude',
	'kalshi/claude',
	'sevdesk/claude',
	'figma/claude',
	'apollo/claude',
	'tailscale/chatgpt',
	'tailscale/claude',
	'gmail/claude',
	'dataforseo/claude',
	'kibana/claude',
	'linear/claude',
	'linear/cursor',
	// Opened on US search volume ("claude github connector", "claude slack integration"), not on our own demand.
	'github/claude',
	'slack/claude',
	'outlook/claude',
	'notion/claude',
	'hubspot/claude',
	'jira/claude',
	'googlecalendar/claude',
]);

export const isIndexableClientPage = (slug: string, client: string) =>
	INDEXABLE_CLIENT_PAGES.has(`${slug}/${client}`);

export const indexableClientPageParams = () =>
	clientPageParams().filter(({ slug, client }) =>
		isIndexableClientPage(slug, client),
	);

/** The clients that have a page for this app, in CLIENT_IDS order. */
export function clientPagesFor(appId: string) {
	const app = CLIENT_PAGE_APPS.find((x) => x.id === appId);
	if (!app) return [];
	return CLIENT_IDS.filter((c) => app.clients.includes(c)).map((c) => ({
		client: c,
		name: CLIENTS[c].name,
		href: `/integrations/${appId}/${c}`,
	}));
}

/** Up to `limit` other apps with a page for this client. */
export function otherAppsFor(appId: string, clientId: string, limit = 4) {
	return CLIENT_PAGE_APPS.filter(
		(x) => x.id !== appId && x.clients.includes(clientId),
	).slice(0, limit);
}

export async function getClientPage(slug: string, clientId: string) {
	const load = CLIENT_PAGE_DATA[slug];
	const client = CLIENTS[clientId];
	if (!load || !client) return null;
	const app = await load();
	const pair = app.pairs[clientId];
	if (!pair) return null;
	return { app, client, clientId, pair };
}

export const MAX_TITLE_LENGTH = 50;

/** Fits the site's 50-character title (the layout adds " | Corsair"). */
export function clientPageTitle(
	pair: ClientPagePair,
	appName: string,
	clientName: string,
) {
	return (
		[
			pair.title,
			pair.title.split(':')[0],
			`${appName} MCP for ${clientName}`,
			`${appName} MCP for ${clientName.split(' / ')[0]}`,
		].find((t) => t.length <= MAX_TITLE_LENGTH) ?? `${appName} MCP`
	);
}

/** Client text is shared by every app; it names the app as {App}. */
export const fillApp = (text: string, appName: string, clientName: string) =>
	text.replaceAll('{App}', appName).replaceAll('{Client}', clientName);
