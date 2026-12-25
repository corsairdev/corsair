import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Numbers for /research/integrations, counted from explorer/data/catalog.json
 * (the catalog bot rewrites it on every plugin release). Risk levels come from
 * the search index: its api entries end with the operation's riskLevel, and
 * that matches the per-plugin files exactly (checked 2026-12-16: 118,863
 * operations, 0 differences), so the site never reads the 500 MB of plugin
 * schemas.
 */

type CatalogPlugin = {
	id: string;
	displayName: string;
	authTypes: string[];
	counts: { api: number; webhooks: number; db: number };
	category?: string;
};

export type Catalog = {
	generatedAt: string;
	corsairVersion: string;
	categories: { id: string; label: string }[];
	plugins: CatalogPlugin[];
	search: { pluginId: string; kind: string; haystack: string }[];
};

export type RiskLevel = 'read' | 'write' | 'destructive';
const RISKS: readonly RiskLevel[] = ['read', 'write', 'destructive'];

export type CategoryStats = {
	id: string;
	label: string;
	apps: number;
	operations: number;
	destructive: number;
};

export type CatalogStats = {
	generatedAt: string;
	corsairVersion: string;
	apps: number;
	operations: number;
	risk: Record<RiskLevel, number>;
	unlabeled: number;
	appsWithDestructive: number;
	medianOperations: number;
	webhookEvents: number;
	appsWithWebhooks: number;
	auth: { apiKeyOnly: number; oauthOnly: number; both: number };
	categories: CategoryStats[];
	largest: { id: string; name: string; operations: number }[];
};

export function computeCatalogStats(catalog: Catalog): CatalogStats {
	const risk: Record<RiskLevel, number> = { read: 0, write: 0, destructive: 0 };
	const destructiveByApp = new Map<string, number>();
	let unlabeled = 0;
	for (const entry of catalog.search) {
		if (entry.kind !== 'api') continue;
		const last = entry.haystack.slice(entry.haystack.lastIndexOf(' ') + 1);
		const level = RISKS.find((r) => r === last);
		if (!level) {
			unlabeled++;
			continue;
		}
		risk[level]++;
		if (level === 'destructive') {
			destructiveByApp.set(
				entry.pluginId,
				(destructiveByApp.get(entry.pluginId) ?? 0) + 1,
			);
		}
	}

	const plugins = catalog.plugins;
	const ops = plugins.map((p) => p.counts.api).sort((a, b) => a - b);
	const mid = Math.floor(ops.length / 2);
	const medianOperations =
		ops.length === 0
			? 0
			: ops.length % 2
				? ops[mid]
				: (ops[mid - 1] + ops[mid]) / 2;

	const auth = { apiKeyOnly: 0, oauthOnly: 0, both: 0 };
	for (const p of plugins) {
		const key = p.authTypes.includes('api_key');
		const oauth = p.authTypes.includes('oauth_2');
		if (key && oauth) auth.both++;
		else if (oauth) auth.oauthOnly++;
		else if (key) auth.apiKeyOnly++;
	}

	const labels = new Map(catalog.categories.map((c) => [c.id, c.label]));
	const byCategory = new Map<string, CategoryStats>();
	for (const p of plugins) {
		const id = p.category ?? 'other';
		const row = byCategory.get(id) ?? {
			id,
			label: labels.get(id) ?? 'Other',
			apps: 0,
			operations: 0,
			destructive: 0,
		};
		row.apps++;
		row.operations += p.counts.api;
		row.destructive += destructiveByApp.get(p.id) ?? 0;
		byCategory.set(id, row);
	}

	return {
		generatedAt: catalog.generatedAt,
		corsairVersion: catalog.corsairVersion,
		apps: plugins.length,
		operations: ops.reduce((a, b) => a + b, 0),
		risk,
		unlabeled,
		appsWithDestructive: destructiveByApp.size,
		medianOperations,
		webhookEvents: plugins.reduce((a, p) => a + p.counts.webhooks, 0),
		appsWithWebhooks: plugins.filter((p) => p.counts.webhooks > 0).length,
		auth,
		categories: [...byCategory.values()].sort(
			(a, b) => b.apps - a.apps || a.label.localeCompare(b.label),
		),
		largest: [...plugins]
			.sort((a, b) => b.counts.api - a.counts.api)
			.slice(0, 10)
			.map((p) => ({
				id: p.id,
				name: p.displayName,
				operations: p.counts.api,
			})),
	};
}

let cached: CatalogStats | null = null;

/** Read at build time; the path is spelled out whole so the build packs only this file. */
export function catalogStats(): CatalogStats {
	if (!cached) {
		const catalog = JSON.parse(
			readFileSync(
				join(process.cwd(), '..', 'explorer', 'data', 'catalog.json'),
				'utf8',
			),
		) as Catalog;
		cached = computeCatalogStats(catalog);
	}
	return cached;
}
