import 'server-only';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cache } from 'react';
import type {
	IntegrationCapabilityGroup,
	IntegrationRiskLevel,
} from '@/lib/integration-page.types';
import { countToolsByRisk } from '@/lib/integration-seo';
import { categoryLabel, categoryOf } from '@/lib/plugin-categories';
import { POPULAR_INTEGRATION_IDS } from '@/lib/popular-integrations';
import { catalogFileIntegrations } from '@/server/catalog-file-integrations';
import {
	getCatalogIntegrationById,
	getCatalogIntegrationsList,
} from '@/server/catalog-integration-cache';
import { apps, date } from '../catalog.json';
import paths from '../operations.json';
import { clean } from '../plain-text';
import { unavailable } from '../task';
import deltaJson from './delta.json';
import { operationText, resourceLabel } from './labels';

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
const delta: Record<
	string,
	Plugin & { risks: string; descriptions: string[] }
> = deltaJson;
const popular = new Map<string, number>(
	POPULAR_INTEGRATION_IDS.map((id, i) => [id, i]),
);
const names: Record<string, string> = {
	oauth_2: 'OAuth',
	api_key: 'API key',
	bot_token: 'Bot token',
};
export const number = (n: number) => n.toLocaleString('en-US');

function entry(p: Plugin) {
	const category = categoryLabel(p.category ?? categoryOf(p.id)) ?? 'Other';
	return {
		id: p.id,
		name: p.displayName,
		count: p.counts.api,
		category,
		auth: p.authTypes.map((t) => names[t] ?? t).join(' or '),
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
	const listed = await getCatalogIntegrationsList();
	const fromDB = listed.length > 0;
	const local = fromDB ? [] : await fileCatalog();
	const byId = new Map<string, Plugin>(
		[...local, ...Object.values(delta)].map((p) => [p.id, p]),
	);
	const source = fromDB ? listed : apps.flatMap(({ id }) => byId.get(id) ?? []);
	const rows = source
		.filter((p) => !unavailable.has(p.id))
		.map(entry)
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
		const { label, line } = operationText(shortPath, clean(description ?? ''));
		g.actions.push({ id: shortPath, label, description: line, riskLevel });
		groups.set(resource, g);
	}
	return [...groups.values()].sort(
		(a, b) => b.actions.length - a.actions.length,
	);
}

function preview(id: string) {
	if (!apps.some((app) => app.id === id)) return null;
	const patch = delta[id];
	if (patch)
		return {
			...patch,
			operations: group(
				(paths as Record<string, string>)[id]
					.split(' ')
					.map((shortPath, i) => ({
						shortPath,
						riskLevel:
							patch.risks[i] === 'd'
								? 'destructive'
								: patch.risks[i] === 'r'
									? 'read'
									: 'write',
						description: patch.descriptions[i],
					})),
			),
		};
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
		const api = catalog.search
			.filter((o) => o.pluginId === id && o.kind === 'api')
			.map(({ shortPath, haystack }) => ({
				shortPath,
				riskLevel: haystack.split(' ').at(-1) as IntegrationRiskLevel,
			}));
		return { ...entry, operations: group(api) };
	}
	const p = JSON.parse(
		readFileSync(/* turbopackIgnore: true */ file, 'utf8'),
	) as Plugin & { api: Api[] };
	return { ...p, operations: group(p.api) };
}

export const integration = cache(async (id: string) => {
	if (!/^[a-z0-9]+$/.test(id)) return null;
	const db = await getCatalogIntegrationById(id);
	const p = db ?? preview(id);
	if (!p) return null;
	const groups = p.operations;
	const ops = groups.flatMap((g) => g.actions);
	const risk = countToolsByRisk(groups);
	return {
		...entry(p),
		count: ops.length,
		groups,
		ops,
		risk,
		counts: p.counts,
		description: clean(p.description),
		stamp: db ? null : date,
		sdkOnly: unavailable.has(id),
	};
});
export type App = NonNullable<Awaited<ReturnType<typeof integration>>>;
