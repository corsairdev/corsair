import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cache } from 'react';

import type { IntegrationFaqItem } from '@/lib/integration-page.types';
import type { RiskCounts } from '@/lib/integration-seo';
import {
	integrationAuthSummary,
	integrationMcpFaqs,
	pageFaqs,
	withMcp,
} from '@/lib/integration-seo';
import type { IntegrationAuthType } from '@/lib/integrations-catalog.types';
import { pluginCategories } from '@/lib/plugin-categories';
import { POPULAR_INTEGRATION_IDS } from '@/lib/popular-integrations';
import { MCP_URL } from '@/lib/site-links';
import type { AskDraft } from './asks';
import { generatedAsks, HAND_ASKS } from './asks';
import { eventLabel, operationText, resourceLabel } from './labels';

export type Risk = 'read' | 'write' | 'destructive';

export type Op = {
	path: string;
	label: string;
	line: string;
	risk: Risk;
	resource: string;
};

export type Group = {
	resource: string;
	label: string;
	ops: Op[];
	risk: RiskCounts;
	examples: Op[];
};

export type Ask = {
	ask: string;
	calls: { path: string; label: string; risk: Risk }[];
};

export type IgData = {
	id: string;
	name: string;
	mcpName: string;
	description: string;
	category: { id: string; label: string } | null;
	authTypes: IntegrationAuthType[];
	authLabel: string;
	counts: { api: number; webhooks: number; db: number };
	docsUrl: string | null;
	npm: string | null;
	groups: Group[];
	risk: RiskCounts;
	events: { path: string; label: string; line: string }[];
	tables: { name: string; label: string; fields: string[] }[];
	asks: Ask[];
	waits: Op[];
	lede: string;
	faqs: IntegrationFaqItem[];
	related: { id: string; name: string; count: number; href: string }[];
};

type PluginFile = {
	id: string;
	displayName: string;
	description?: string;
	npmPackageName?: string;
	authTypes: IntegrationAuthType[];
	defaultAuthType?: IntegrationAuthType;
	counts: { api: number; webhooks: number; db: number };
	docsUrl?: string;
	category?: string;
	api?: { shortPath: string; description?: string; riskLevel?: Risk }[];
	webhooks?: { shortPath: string; description?: string }[];
	db?: { entityName: string; filters?: { field: string }[] }[];
};

/** Apps with a page in this lab; every other app links to its live page. */
export const LAB_IDS = ['slack', 'stripe', 'github'] as const;

// Admin and API scaffolding go after the everyday resources.
const LATE = new Set([
	'admin',
	'composite',
	'jobs',
	'metadata',
	'testhelpers',
	'uiapi',
]);
// Slack's URL-verification handshake arrives as an event; nobody acts on it.
const HIDDEN_EVENTS = new Set(['challenge']);

const AUTH_LABEL: Partial<Record<IntegrationAuthType, string>> = {
	api_key: 'API key',
	oauth_2: 'OAuth',
	bot_token: 'Bot token',
};

function authName(t: string) {
	return (
		AUTH_LABEL[t as IntegrationAuthType] ??
		t.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase())
	);
}

function readPlugin(id: string): PluginFile | null {
	if (!/^[a-z0-9]+$/.test(id)) return null;
	try {
		// Only the lab's three apps render (dynamicParams is off), so the read
		// never names any other file. A shipped page should read from the
		// catalog database, as /integrations/[slug] does: a path built from a
		// variable makes the build pack every plugin file into the function.
		return JSON.parse(
			readFileSync(
				join(process.cwd(), '..', 'explorer', 'data', 'plugins', `${id}.json`),
				'utf8',
			),
		) as PluginFile;
	} catch {
		return null;
	}
}

const PICK = [
	'list',
	'post',
	'create',
	'send',
	'search',
	'update',
	'upload',
	'get',
	'merge',
	'delete',
];

/** Three or four operations that show the range of a group, asks first. */
function examples(ops: Op[], featured: Set<string>): Op[] {
	const out: Op[] = ops.filter((o) => featured.has(o.path)).slice(0, 2);
	const verbOf = (o: Op) => (o.path.split('.').at(-1) ?? '').toLowerCase();
	const free = (o: Op) =>
		!out.includes(o) &&
		!(o.risk === 'destructive' && out.some((x) => x.risk === 'destructive'));
	for (const v of PICK) {
		if (out.length >= 4) break;
		// The plain verb first ("customers.create"), then its variants.
		const hit =
			ops.find((o) => free(o) && verbOf(o) === v) ??
			ops.find((o) => free(o) && verbOf(o).startsWith(v));
		if (hit) out.push(hit);
	}
	for (const o of ops) {
		if (out.length >= Math.min(4, ops.length)) break;
		if (!out.includes(o)) out.push(o);
	}
	return out.slice(0, 4);
}

function riskOf(ops: Op[]): RiskCounts {
	const r: RiskCounts = { read: 0, write: 0, destructive: 0 };
	for (const o of ops) r[o.risk] += 1;
	return r;
}

/** "Delete a message" -> "deleting a message". */
function gerund(label: string) {
	const [verb = '', ...rest] = label.split(' ');
	const v = verb.toLowerCase();
	const ing = /[^e]e$/.test(v) ? `${v.slice(0, -1)}ing` : `${v}ing`;
	return [ing, ...rest].join(' ');
}

function list(words: string[]) {
	if (words.length < 2) return words.join('');
	return `${words.slice(0, -1).join(', ')} and ${words.at(-1)}`;
}

/** One read per request: metadata and the page share it. */
export const loadIntegration = cache(load);

function load(id: string): IgData | null {
	const p = readPlugin(id);
	if (!p) return null;
	const name = p.displayName;

	const ops: Op[] = (p.api ?? []).map((o) => {
		const t = operationText(o.shortPath, o.description);
		return {
			path: o.shortPath,
			label: t.label,
			line: t.line,
			// The runtime treats an operation with no risk level as a write.
			risk: o.riskLevel ?? 'write',
			resource: o.shortPath.split('.')[0],
		};
	});
	const byPath = new Map(ops.map((o) => [o.path, o]));

	// Group by resource, sized first so generated asks pick big resources.
	const byResource = new Map<string, Op[]>();
	for (const o of ops) {
		const g = byResource.get(o.resource) ?? [];
		g.push(o);
		byResource.set(o.resource, g);
	}
	const bySize = [...byResource.keys()]
		.filter((r) => !LATE.has(r.toLowerCase()))
		.sort(
			(a, b) =>
				(byResource.get(b)?.length ?? 0) - (byResource.get(a)?.length ?? 0),
		);

	const drafts: AskDraft[] =
		HAND_ASKS[id] ??
		generatedAsks(
			name,
			ops.map((o) => ({ path: o.path, risk: o.risk })),
			bySize,
		);
	const asks: Ask[] = drafts
		.map((d) => ({
			ask: d.ask,
			calls: d.calls
				.map((c) => byPath.get(c))
				.filter((o): o is Op => Boolean(o))
				.map((o) => ({ path: o.path, label: o.label, risk: o.risk })),
		}))
		.filter((a) => a.calls.length > 0);
	const featured = asks.flatMap((a) => a.calls.map((c) => c.path));
	const featuredSet = new Set(featured);
	// Groups the asks use come first, unless they are tiny (Stripe's balance).
	const rank = (r: string) => {
		if ((byResource.get(r)?.length ?? 0) < 3) return Number.POSITIVE_INFINITY;
		const i = featured.findIndex((f) => f.split('.')[0] === r);
		return i < 0 ? Number.POSITIVE_INFINITY : i;
	};

	const groups: Group[] = [...byResource.entries()]
		.map(([resource, list]) => {
			const sorted = [...list].sort(
				(a, b) =>
					Number(featuredSet.has(b.path)) - Number(featuredSet.has(a.path)) ||
					a.label.localeCompare(b.label),
			);
			return {
				resource,
				label: resourceLabel(resource),
				ops: sorted,
				risk: riskOf(list),
				examples: examples(sorted, featuredSet),
			};
		})
		.sort(
			(a, b) =>
				Number(LATE.has(a.resource.toLowerCase())) -
					Number(LATE.has(b.resource.toLowerCase())) ||
				rank(a.resource) - rank(b.resource) ||
				b.ops.length - a.ops.length ||
				a.label.localeCompare(b.label),
		);

	const risk = riskOf(ops);
	const waits = ops.filter((o) => o.risk === 'destructive');
	const firstWait =
		asks.flatMap((a) => a.calls).find((c) => c.risk === 'destructive') ??
		waits[0];

	const events = (p.webhooks ?? [])
		.filter((w) => !HIDDEN_EVENTS.has(w.shortPath.split('.')[0]))
		.map((w) => ({
			path: w.shortPath,
			label: eventLabel(w.shortPath),
			line: operationText(w.shortPath, w.description).line,
		}));
	const tables = (p.db ?? []).map((t) => ({
		name: t.entityName,
		label: resourceLabel(t.entityName),
		fields: (t.filters ?? [])
			.map((f) => f.field)
			.filter((f) => f !== 'entity_id'),
	}));

	const big = groups
		.filter((g) => !LATE.has(g.resource.toLowerCase()) && g.ops.length >= 4)
		.slice(0, 4)
		.map((g) => g.label.toLowerCase());
	const authLabel = [...new Set(p.authTypes.map(authName))].join(' or ');
	const lede = [
		`The ${withMcp(name)} from Corsair gives your agent every one of ${name}’s ${ops.length.toLocaleString('en-US')} operations${big.length ? `, across ${list(big)},` : ''} in Claude, ChatGPT, Cursor or Codex.`,
		firstWait
			? `Reads and writes run at once; anything it can’t undo, like ${gerund(firstWait.label)}, waits for your OK.`
			: 'Reads and writes run at once.',
		`Corsair holds the ${name} key, so your agent never sees it.`,
	].join(' ');

	const categories = pluginCategories();
	const catId = p.category ?? categories.plugins[id];
	const category = catId
		? (categories.categories.find((c) => c.id === catId) ?? null)
		: null;

	return {
		id,
		name,
		mcpName: withMcp(name),
		description: p.description ?? '',
		category,
		authTypes: p.authTypes,
		authLabel,
		counts: {
			api: ops.length,
			webhooks: events.length,
			db: tables.length,
		},
		docsUrl: p.docsUrl ?? null,
		npm: p.npmPackageName ?? null,
		groups,
		risk,
		events,
		tables,
		asks,
		waits,
		lede,
		faqs: buildFaqs({ name, risk, groups, waits, events, tables, ops, p }),
		related: catId ? related(id, catId, categories.plugins) : [],
	};
}

type CatalogLite = { id: string; displayName: string; count: number }[];
let catalogLite: CatalogLite | null = null;

/**
 * Names and operation counts of every app, read once per server. Read
 * synchronously on purpose: in development React records an awaited read's
 * value for its debug tools, which put the 40 MB catalog into the page.
 */
function catalogApps(): CatalogLite {
	if (!catalogLite) {
		try {
			const { plugins } = JSON.parse(
				readFileSync(
					join(process.cwd(), '..', 'explorer', 'data', 'catalog.json'),
					'utf8',
				),
			) as {
				plugins?: {
					id: string;
					displayName: string;
					counts: { api: number };
					deprecated?: true;
				}[];
			};
			catalogLite = (plugins ?? [])
				.filter((p) => !p.deprecated)
				.map((p) => ({
					id: p.id,
					displayName: p.displayName,
					count: p.counts.api,
				}));
		} catch {
			catalogLite = [];
		}
	}
	return catalogLite;
}

function related(
	id: string,
	catId: string,
	plugins: Record<string, string>,
): IgData['related'] {
	const popular = new Map<string, number>(
		POPULAR_INTEGRATION_IDS.map((x, i) => [x, i]),
	);
	return catalogApps()
		.filter((e) => e.id !== id && plugins[e.id] === catId)
		.sort(
			(a, b) =>
				(popular.get(a.id) ?? 999) - (popular.get(b.id) ?? 999) ||
				b.count - a.count,
		)
		.slice(0, 8)
		.map((e) => ({
			id: e.id,
			name: e.displayName,
			count: e.count,
			href: (LAB_IDS as readonly string[]).includes(e.id)
				? `/lab/integration/${e.id}`
				: `/integrations/${e.id}`,
		}));
}

function buildFaqs({
	name,
	risk,
	groups,
	waits,
	events,
	tables,
	ops,
	p,
}: {
	name: string;
	risk: RiskCounts;
	groups: Group[];
	waits: Op[];
	events: IgData['events'];
	tables: IgData['tables'];
	ops: Op[];
	p: PluginFile;
}): IntegrationFaqItem[] {
	const n = (x: number) => x.toLocaleString('en-US');
	const base = pageFaqs(integrationMcpFaqs(name, risk));
	const top = groups.slice(0, 4).map((g) => g.label.toLowerCase());
	const waitEx = waits.slice(0, 3).map((w) => w.label.toLowerCase());
	const writeEx = ops.find((o) => o.risk === 'write');
	const out: IntegrationFaqItem[] = [
		base.find((f) => f.id === 'mcp-exists'),
		{
			id: 'what-can',
			question: `What can my agent do in ${name} with Corsair?`,
			answer: `Everything the ${name} API offers: ${n(ops.length)} operations in ${n(groups.length)} groups, among them ${list(top)}. ${n(risk.read)} only read, ${n(risk.write)} change something and ${n(risk.destructive)} can’t be undone.`,
		},
		{
			id: 'which-wait',
			question: `Which ${name} actions wait for my approval?`,
			answer:
				waits.length > 0
					? `In the default Cautious mode, the ${n(waits.length)} operations that can’t be undone wait for your OK, such as ${list(waitEx)}. Reads and writes${writeEx ? `, like ${writeEx.label.toLowerCase()},` : ''} run right away.`
					: `None of ${name}’s operations are destructive, so in the default Cautious mode they all run right away. Strict mode asks before each write.`,
		},
		base.find((f) => f.id === 'mcp-approval'),
		{
			id: 'key',
			question: `Does my agent see my ${name} key?`,
			answer: `No. ${integrationAuthSummary(name, p.authTypes)}`,
		},
		{
			id: 'clients',
			question: `Which AI clients work with the ${withMcp(name)}?`,
			answer: `Claude, ChatGPT, Cursor, Codex and Claude Code, and any other client that supports remote MCP servers with OAuth sign-in. They all use the same address, \`${MCP_URL}\`, and the same ${name} connection.`,
		},
		events.length > 0
			? {
					id: 'events',
					question: `Can my agent react to ${name} events?`,
					answer: `Corsair receives ${n(events.length)} kinds of ${name} events, such as ${list(events.slice(0, 3).map((e) => e.label.toLowerCase()))}. A workflow in Corsair can start when one arrives.`,
				}
			: undefined,
		tables.length > 0
			? {
					id: 'tables',
					question: `Can my agent search ${name} data without calling ${name} each time?`,
					answer: `Yes, for ${list(tables.map((t) => t.label.toLowerCase()))}. Corsair keeps them in ${n(tables.length)} searchable tables the agent can filter by field, and reads anything else live from ${name}.`,
				}
			: undefined,
		base.find((f) => f.id === 'mcp-accounts'),
		p.npmPackageName
			? {
					id: 'open-source',
					question: `Is the ${name} integration open source?`,
					answer: `Yes. It is the npm package \`${p.npmPackageName}\`, part of the Corsair SDK under the Apache 2.0 licence. Run it in your own code with the SDK, or use the hosted MCP server and let Corsair run it.`,
				}
			: undefined,
	].filter((f): f is IntegrationFaqItem => Boolean(f));
	return out;
}
