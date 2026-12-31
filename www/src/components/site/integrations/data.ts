import 'server-only';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cache } from 'react';
import { visibleTriggerGroups } from '@/lib/integration-capabilities';
import type {
	IntegrationCapabilityGroup,
	IntegrationRiskLevel,
} from '@/lib/integration-page.types';
import { countToolsByRisk } from '@/lib/integration-seo';
import { categoryLabel, categoryOf } from '@/lib/plugin-categories';
import { POPULAR_INTEGRATION_IDS } from '@/lib/popular-integrations';
import { isRedirectedIntegration } from '@/lib/redirected-integrations';
import { catalogFileIntegrations } from '@/server/catalog-file-integrations';
import {
	getCatalogIntegrationById,
	getCatalogIntegrationsList,
} from '@/server/catalog-integration-cache';
import { getConnectMethods } from '@/server/connect-methods';
import appCatalogData from '../catalog/catalog.json';
import { clean } from '../kit/plain-text';
import { operationText, resourceLabel } from './labels';

const { apps, date } = appCatalogData;

type Plugin = {
	id: string;
	displayName: string;
	description: string;
	category?: string;
	counts: { api: number; db: number; webhooks: number };
	authTypes: string[];
};
type Api = {
	shortPath: string;
	description?: string;
	riskLevel?: IntegrationRiskLevel;
};
type Webhook = { shortPath: string; description?: string };
const popular = new Map<string, number>(
	POPULAR_INTEGRATION_IDS.map((id, i) => [id, i]),
);
const names: Record<string, string> = {
	oauth_2: 'OAuth',
	api_key: 'API key',
	bot_token: 'Bot token',
};

// Apps that run on Corsair's own account: Hub's live list, the same one the
// sign-in sentence reads, so the title and that sentence can't disagree.
async function onOurAccount(): Promise<ReadonlySet<string>> {
	return (await getConnectMethods())?.corsairAccount ?? new Set();
}

function entry(p: Plugin, ours: ReadonlySet<string>) {
	const category = categoryLabel(p.category ?? categoryOf(p.id)) ?? 'Other';
	return {
		id: p.id,
		name: p.displayName,
		count: p.counts.api,
		webhooks: p.counts.webhooks,
		summary: clean(p.description ?? '').split(/(?<=\.)\s/)[0],
		managed: ours.has(p.id),
		category,
		authTypes: p.authTypes,
		auth:
			p.authTypes.map((t) => names[t] ?? t).join(' or ') ||
			'No credentials listed',
	};
}
// An async read in React development mode serializes the entire 40 MB
// catalog into flight diagnostics, including search text. Read it once here.
let localPlugins: Plugin[] | undefined;
async function fileCatalog(): Promise<Plugin[]> {
	if (process.env.NODE_ENV !== 'development') return catalogFileIntegrations();
	if (!localPlugins) {
		const file = join(process.cwd(), '..', 'explorer', 'data', 'catalog.json');
		localPlugins = JSON.parse(readFileSync(file, 'utf8')).plugins as Plugin[];
	}
	return localPlugins;
}
export const directory = cache(async () => {
	const [listed, ours] = await Promise.all([
		getCatalogIntegrationsList(),
		onOurAccount(),
	]);
	const fromDB = listed.length > 0;
	const local = fromDB ? [] : await fileCatalog();
	const byId = new Map<string, Plugin>(local.map((p) => [p.id, p]));
	const source = fromDB ? listed : apps.flatMap(({ id }) => byId.get(id) ?? []);
	const rows = source
		.filter((p) => !isRedirectedIntegration(p.id))
		.map((p) => entry(p, ours))
		.sort(
			(a, b) =>
				(popular.get(a.id) ?? 999) - (popular.get(b.id) ?? 999) ||
				a.name.localeCompare(b.name),
		);
	return { rows, stamp: fromDB ? null : date };
});

function group(api: Api[]) {
	const groups = new Map<string, IntegrationCapabilityGroup>();
	for (const { shortPath, description, riskLevel } of api) {
		const resource = shortPath.split('.')[0];
		const g = groups.get(resource) ?? {
			resource,
			resourceLabel: resourceLabel(resource),
			actions: [],
		};
		const { label, line, text } = operationText(
			shortPath,
			clean(description ?? ''),
		);
		g.actions.push({
			id: shortPath,
			label,
			description: line,
			text,
			riskLevel,
		});
		groups.set(resource, g);
	}
	return [...groups.values()].sort(
		(a, b) => b.actions.length - a.actions.length,
	);
}

// Events keep the verb as their name: "issues.opened" is "Opened" in Issues.
function eventGroups(webhooks: Webhook[]) {
	const groups = new Map<string, IntegrationCapabilityGroup>();
	for (const { shortPath, description } of webhooks) {
		const [resource, ...rest] = shortPath.split('.');
		const g = groups.get(resource) ?? {
			resource,
			resourceLabel: resourceLabel(resource),
			actions: [],
		};
		g.actions.push({
			id: shortPath,
			label: resourceLabel(rest.join(' ') || resource),
			description: clean(description ?? ''),
		});
		groups.set(resource, g);
	}
	return [...groups.values()];
}

function preview(id: string) {
	if (!apps.some((app) => app.id === id)) return null;
	// Only local previews use the per-app explorer files. Avoid tracing the
	// entire half-gigabyte plugins directory into the deployed route.
	const file = join(
		process.cwd(),
		'..',
		'explorer',
		'data',
		'plugins',
		id + '.json',
	);
	// A packaged preview may only include catalog.json. Its search rows
	// retain action paths and risk metadata even without plugin files.
	if (!existsSync(/* turbopackIgnore: true */ file)) {
		const catalog = JSON.parse(
			readFileSync(
				join(process.cwd(), '..', 'explorer', 'data', 'catalog.json'),
				'utf8',
			),
		) as {
			plugins: Plugin[];
			search: {
				pluginId: string;
				kind: string;
				shortPath: string;
				haystack: string;
			}[];
		};
		const entry = catalog.plugins.find((p) => p.id === id);
		if (!entry) return null;
		const found = catalog.search.filter((o) => o.pluginId === id);
		const api = found
			.filter((o) => o.kind === 'api')
			.map(({ shortPath, haystack }) => ({
				shortPath,
				riskLevel: haystack.split(' ').at(-1) as IntegrationRiskLevel,
			}));
		return {
			...entry,
			operations: group(api),
			triggers: eventGroups(found.filter((o) => o.kind === 'webhook')),
		};
	}
	const p = JSON.parse(
		readFileSync(/* turbopackIgnore: true */ file, 'utf8'),
	) as Plugin & { api: Api[]; webhooks?: Webhook[] };
	return {
		...p,
		operations: group(p.api),
		triggers: eventGroups(p.webhooks ?? []),
	};
}

export const integration = cache(async (id: string) => {
	if (!/^[a-z0-9]+$/.test(id)) return null;
	const [db, ours] = await Promise.all([
		getCatalogIntegrationById(id),
		onOurAccount(),
	]);
	const p = db ?? preview(id);
	if (!p) return null;
	const groups = p.operations;
	const ops = groups.flatMap((g) => g.actions);
	const risk = countToolsByRisk(groups);
	return {
		...entry(p, ours),
		count: ops.length,
		groups,
		triggers: visibleTriggerGroups(p.triggers),
		ops,
		risk,
		counts: p.counts,
		description: clean(p.description),
		stamp: db ? null : date,
	};
});
export type App = NonNullable<Awaited<ReturnType<typeof integration>>>;
