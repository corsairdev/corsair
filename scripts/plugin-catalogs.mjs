// Some plugins run hundreds of things through one generic action: anyapi's
// endpoints by SKU, Apify's Actors, fal's and Replicate's models. Their
// endpoint metadata only says "run one by id", so nothing reading the catalog
// can tell that anyapi transcribes Instagram reels.
//
// Such a plugin has two files in plugin-catalogs/, named by its plugin id:
//   <id>.mjs   how to list its entries (a CatalogSource)
//   <id>.json  the entries as last listed, committed
// They sit outside packages/ because they don't ship in the plugin: a refresh
// changes no package, so it releases none and needs no plugin PR.
// scripts/refresh-plugin-catalogs.mjs rewrites the snapshots; the explorer
// build copies one into explorer/data/plugins/<id>.json as `catalog`, which
// Hub reads. The explorer build itself makes no requests and needs no key.
//
// A source that needs a key it doesn't have, or fails, keeps its last
// snapshot. Make, n8n and the like are not sources: they run each person's
// own workflows, which no listing made here can see.
import { randomUUID } from 'node:crypto';
import {
	existsSync,
	readdirSync,
	readFileSync,
	renameSync,
	rmSync,
	writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

/**
 * @typedef {{ args: Record<string, string>, description: string, via?: string }} CatalogEntry
 * @typedef {{
 *   via: string,
 *   hint: string,
 *   needs?: string,
 *   read: (tools: { get: typeof getJson, env: Record<string, string | undefined>, sleep: (ms: number) => Promise<void> }) => Promise<CatalogEntry[]>,
 * }} CatalogSource
 */

export const CATALOGS_DIR = 'plugin-catalogs';
// Enough for a search to match on; an entry's full text is a call away.
const DESCRIPTION_CHARS = 240;

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** A JSON GET with a time limit. A 429 waits as told (or 2, 4, 8 s) and tries again. */
export async function getJson(url, headers = {}) {
	for (let attempt = 0; ; attempt++) {
		const res = await fetch(url, {
			headers,
			signal: AbortSignal.timeout(20_000),
		});
		if (res.status === 429 && attempt < 4) {
			const after = Number(res.headers.get('retry-after'));
			await sleep(
				Number.isFinite(after) && after > 0
					? Math.min(after, 30) * 1000
					: 2000 * 2 ** attempt,
			);
			continue;
		}
		if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);
		return res.json();
	}
}

/** The plugin ids with a catalog source in plugin-catalogs/. */
export function catalogPlugins(root) {
	const dir = join(root, CATALOGS_DIR);
	if (!existsSync(dir)) return [];
	return readdirSync(dir)
		.filter((f) => f.endsWith('.mjs'))
		.map((f) => f.slice(0, -'.mjs'.length))
		.sort();
}

/** The snapshot kept for a plugin, or null. */
export function readSnapshot(root, id) {
	const path = join(root, CATALOGS_DIR, `${id}.json`);
	return existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : null;
}

/** Entries as the snapshot keeps them: each with args and a description, cut, in a stable order. */
export function cleanEntries(entries) {
	const byKey = new Map();
	for (const e of entries) {
		if (!e?.args || typeof e.args !== 'object') continue;
		const args = Object.fromEntries(
			Object.keys(e.args)
				.sort()
				.map((k) => [k, e.args[k]]),
		);
		const key = JSON.stringify([e.via ?? '', args]);
		const description = String(e.description ?? '').slice(0, DESCRIPTION_CHARS);
		const previous = byKey.get(key);
		if (
			previous &&
			(previous.description.length > description.length ||
				(previous.description.length === description.length &&
					previous.description <= description))
		)
			continue;
		byKey.set(key, { ...(e.via ? { via: e.via } : {}), args, description });
	}
	return [...byKey.keys()].sort().map((key) => byKey.get(key));
}

/**
 * Lists each plugin's catalog and rewrites its snapshot. Returns what happened
 * per plugin: 'written', 'unchanged', 'skipped' (no key) or 'failed'. Never
 * throws for one source; the others still run.
 */
export async function refreshCatalogs({
	root,
	only,
	env = process.env,
	get = getJson,
	now = () => new Date().toISOString(),
	log = console,
	load = async (path) => (await import(pathToFileURL(path).href)).default,
}) {
	const results = {};
	const available = catalogPlugins(root);
	if (only && (!only.length || only.some((id) => !available.includes(id)))) {
		throw new Error(`--only expects one or more of: ${available.join(', ')}`);
	}
	const ids = only ? [...new Set(only)] : available;
	await Promise.all(
		ids.map(async (id) => {
			const dir = join(root, CATALOGS_DIR);
			try {
				/** @type {CatalogSource} */
				const source = await load(join(dir, `${id}.mjs`));
				if (source.needs && !env[source.needs]) {
					log.log(
						`${id}: skipped, ${source.needs} is not set; its snapshot stays.`,
					);
					results[id] = 'skipped';
					return;
				}
				const entries = cleanEntries(await source.read({ get, env, sleep }));
				if (entries.length === 0) throw new Error('no entries');
				const before = readSnapshot(root, id);
				const snapshot = { via: source.via, hint: source.hint, entries };
				const { refreshedAt: _, ...previous } = before ?? {};
				if (JSON.stringify(previous) === JSON.stringify(snapshot)) {
					log.log(`${id}: ${entries.length} entries, unchanged.`);
					results[id] = 'unchanged';
					return;
				}
				const dest = join(dir, `${id}.json`);
				const tmp = `${dest}.${randomUUID()}.tmp`;
				try {
					writeFileSync(
						tmp,
						`${JSON.stringify({ ...snapshot, refreshedAt: now() }, null, 2)}\n`,
					);
					renameSync(tmp, dest);
				} finally {
					rmSync(tmp, { force: true });
				}
				log.log(`${id}: wrote ${entries.length} entries.`);
				results[id] = 'written';
			} catch (err) {
				log.warn(`${id}: not refreshed, its snapshot stays: ${err.message}`);
				results[id] = 'failed';
			}
		}),
	);
	return results;
}
