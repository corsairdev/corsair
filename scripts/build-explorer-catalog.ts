/**
 * Builds `explorer/data/catalog.json` plus one JSON file per plugin under
 * `explorer/data/plugins/` by scanning every `@corsair-dev/*` plugin package
 * under `packages/*`, importing its factory, running `introspectPluginForDocs`,
 * and serialising the result.
 *
 * The `explorer/` app itself lives outside the monorepo's workspace (it has
 * its own `pnpm-workspace.yaml` and lockfile) — this script is the only link
 * between the two: it reads plugin source from the monorepo and writes static
 * JSON artifacts into `explorer/data/`.
 *
 * Run manually whenever plugins change:
 *   pnpm build:explorer-catalog
 *
 * Discovery logic mirrors `scripts/generate-plugin-docs.ts` but we intentionally
 * keep a small, self-contained copy here so the two scripts can evolve
 * independently. Display copy (`displayName`, `description`) is read from
 * `packages/<plugin>/plugin-docs.yaml` when present, with package.json fallbacks.
 */

import { spawnSync } from 'node:child_process';
import {
	existsSync,
	mkdirSync,
	mkdtempSync,
	readdirSync,
	readFileSync,
	rmSync,
	unlinkSync,
	writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parse as parseYaml } from 'yaml';
import { buildSearchIndex } from '../explorer/src/catalog.ts';
import type {
	DocsApiEndpoint,
	DocsWebhook,
	PluginAuthFields,
	PluginAuthType,
	PluginCatalogIndex,
	PluginCategory,
	PluginEntry,
	PluginOwnCatalog,
} from '../explorer/src/types.ts';
import { BASE_AUTH_FIELDS } from '../packages/corsair/core/auth/types.ts';
import type {
	DocsApiEndpoint as CoreApiEndpoint,
	DocsWebhook as CoreWebhook,
} from '../packages/corsair/core/inspect/index.ts';
import { introspectPluginForDocs } from '../packages/corsair/core/inspect/index.ts';
import type { CorsairPlugin } from '../packages/corsair/core/plugins/index.ts';
import { catalogCategory, declaredDefaultAuthType } from './plugin-category.ts';
import type { PluginConnect } from './plugin-connect.ts';
import {
	connectProblems,
	matchesOperation,
	offeredAuthTypes,
	offersSignIn,
	readRecommendedAuth,
} from './plugin-connect.ts';
import { resolvePluginDocsUrl } from './plugin-docs-urls.ts';
import { listBothWays, signInOperations } from './sign-in-way.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));

/** Workspace folders under `packages/` that are not Corsair integration plugins. */
const PLUGIN_DISCOVERY_SKIP_DIRS = new Set([
	'corsair',
	'cli',
	'mcp',
	'ui',
	'studio',
]);

const KNOWN_AUTH_TYPES: readonly PluginAuthType[] = [
	'oauth_2',
	'api_key',
	'bot_token',
];

const PLUGIN_DOCS_FILE = 'plugin-docs.yaml';

type PluginCategoriesFile = {
	categories: PluginCategory[];
	plugins: Record<string, string>;
};

/** scripts/plugin-categories.json: the category list and each plugin's category. */
function readPluginCategories(): PluginCategoriesFile {
	const file = readJson<PluginCategoriesFile>(
		join(repoRoot(), 'scripts', 'plugin-categories.json'),
	);
	if (!file || !Array.isArray(file.categories) || !file.plugins) {
		throw new Error('scripts/plugin-categories.json is missing or malformed');
	}
	const known = new Set(file.categories.map((c) => c.id));
	for (const [pluginId, category] of Object.entries(file.plugins)) {
		if (!known.has(category)) {
			throw new Error(
				`scripts/plugin-categories.json: ${pluginId} has unknown category "${category}"`,
			);
		}
	}
	return file;
}

/** A plugin with no entry in the map shows under "other" until someone files it. */
const FALLBACK_CATEGORY = 'other';

type PluginDocsFile = {
	credentialFree?: boolean;
	displayName?: string;
	description?: string;
	/** Brand website hostname for plugin icons (see scripts/plugin-icon-domains.ts). */
	domain?: string;
	/** The vendor's developer docs (see scripts/plugin-docs-urls.ts). */
	docsUrl?: string;
	/** The plugin is kept for existing connections; offer `replacedBy` instead. */
	deprecated?: boolean;
	replacedBy?: string;
	/** Where the catalog lists it; wins over scripts/plugin-categories.json. */
	category?: string;
	/** The way in the docs recommend: one of the plugin's auth types, or `managed`. */
	recommendedAuth?: string;
	/** What the connect form asks for and how a key is tried (scripts/plugin-connect.ts). */
	connect?: PluginConnect;
};

type PackageJson = { name?: string; description?: string; version?: string };

function repoRoot(): string {
	return resolve(join(__dirname, '..'));
}

function readJson<T>(path: string): T | null {
	if (!existsSync(path)) return null;
	try {
		return JSON.parse(readFileSync(path, 'utf8')) as T;
	} catch {
		return null;
	}
}

function discoverPluginPackageDirs(root: string): string[] {
	const packagesDir = join(root, 'packages');
	if (!existsSync(packagesDir)) return [];

	const names = readdirSync(packagesDir, { withFileTypes: true })
		.filter((d) => d.isDirectory())
		.map((d) => d.name)
		.filter((name) => !PLUGIN_DISCOVERY_SKIP_DIRS.has(name));

	const out: string[] = [];
	for (const name of names) {
		const pkgPath = join(packagesDir, name, 'package.json');
		const idxPath = join(packagesDir, name, 'index.ts');
		if (!existsSync(pkgPath) || !existsSync(idxPath)) continue;
		const pkg = readJson<PackageJson>(pkgPath);
		if (!pkg?.name?.startsWith('@corsair-dev/')) continue;
		if (
			pkg.name === '@corsair-dev/cli' ||
			pkg.name === '@corsair-dev/mcp' ||
			pkg.name === '@corsair-dev/ui' ||
			pkg.name === '@corsair-dev/studio'
		) {
			continue;
		}
		out.push(name);
	}
	return out.sort((a, b) =>
		a.localeCompare(b, undefined, { sensitivity: 'base' }),
	);
}

function titleCaseSegment(s: string): string {
	if (s.length === 0) return s;
	return s.charAt(0).toUpperCase() + s.slice(1);
}

function humanizePluginId(pluginId: string): string {
	return pluginId
		.replace(/([a-z])([A-Z])/g, '$1 $2')
		.replace(/([0-9])([A-Za-z])/g, '$1 $2')
		.replace(/([A-Za-z])([0-9])/g, '$1 $2')
		.replace(/[_-]+/g, ' ')
		.split(/\s+/)
		.filter(Boolean)
		.map((w) => titleCaseSegment(w.toLowerCase()))
		.join(' ');
}

function titleFromPackageDescription(desc: string | undefined): string | null {
	if (!desc) return null;
	const trimmed = desc.trim();
	const lower = trimmed.toLowerCase();
	const idx = lower.indexOf(' plugin');
	let raw = idx !== -1 ? trimmed.slice(0, idx).trim() : trimmed;
	if (/^[a-z][a-z0-9]*$/.test(raw)) {
		raw = titleCaseSegment(raw);
	}
	return raw;
}

/** Throws on YAML that is not a mapping, or does not parse: read as empty, it would drop what the file says about connecting the app. */
function readPluginDocsConfig(packageDir: string): PluginDocsFile {
	const p = join(packageDir, PLUGIN_DOCS_FILE);
	if (!existsSync(p)) return {};
	const doc = parseYaml(readFileSync(p, 'utf8')) as unknown;
	// An empty file, or one with only comments.
	if (doc === null) return {};
	if (typeof doc !== 'object' || Array.isArray(doc))
		throw new Error('it must be a mapping');
	return doc as PluginDocsFile;
}

function inferAuthTypesFromSource(source: string): PluginAuthType[] {
	let best: PluginAuthType[] = [];
	for (const offered of offeredAuthTypes(source)) {
		const types = offered.filter((s): s is PluginAuthType =>
			(KNOWN_AUTH_TYPES as readonly string[]).includes(s),
		);
		if (types.length > best.length) {
			best = types;
		}
	}
	return best;
}

function shortPathFromFullPath(fullPath: string, prefix: string): string {
	return fullPath.startsWith(prefix) ? fullPath.slice(prefix.length) : fullPath;
}

function toApiEndpoint(ep: CoreApiEndpoint, pluginId: string): DocsApiEndpoint {
	return {
		path: ep.path,
		shortPath: shortPathFromFullPath(ep.path, `${pluginId}.api.`),
		...(ep.description !== undefined ? { description: ep.description } : {}),
		...(ep.riskLevel !== undefined ? { riskLevel: ep.riskLevel } : {}),
		...(ep.irreversible !== undefined ? { irreversible: ep.irreversible } : {}),
		// Read by Hub's routine author, so a routine can follow a plugin's job.
		...(ep.job !== undefined ? { job: ep.job } : {}),
		input: ep.input,
		output: ep.output,
	};
}

function toWebhook(wh: CoreWebhook, pluginId: string): DocsWebhook {
	return {
		path: wh.path,
		shortPath: shortPathFromFullPath(wh.path, `${pluginId}.webhooks.`),
		...(wh.description !== undefined ? { description: wh.description } : {}),
		payload: wh.payload,
		...(wh.responseType !== undefined ? { responseType: wh.responseType } : {}),
		usageExample: wh.usageExample,
	};
}

/**
 * Scaffold plugins ship a single nested `example` / `example.example` webhook
 * — the `generate-plugin-docs.ts` script hides it, and so do we.
 */
function hidesPlaceholderWebhooks(
	webhooks: readonly CoreWebhook[],
	pluginId: string,
): boolean {
	if (webhooks.length !== 1) return false;
	const needle = `${pluginId}.webhooks.`;
	const p = webhooks[0]!.path;
	if (!p.startsWith(needle)) return false;
	const short = p.slice(needle.length);
	return short === 'example' || short === 'example.example';
}

async function buildPluginEntry(
	packagesDir: string,
	dirName: string,
	registry: PluginCategoriesFile,
): Promise<PluginEntry | { error: string }> {
	const packageDir = join(packagesDir, dirName);
	const entryPath = join(packageDir, 'index.ts');
	const pkg = readJson<PackageJson>(join(packageDir, 'package.json')) ?? {};
	const npmPackageName = pkg.name ?? `@corsair-dev/${dirName}`;

	let mod: Record<string, unknown>;
	try {
		mod = (await import(pathToFileURL(entryPath).href)) as Record<
			string,
			unknown
		>;
	} catch (e) {
		return { error: `Failed to import ${entryPath}: ${(e as Error).message}` };
	}

	// Convention: factory export name matches the package dir name.
	const factory = mod[dirName];
	if (typeof factory !== 'function') {
		return { error: `No export "${dirName}" in ${entryPath}` };
	}

	let plugin: CorsairPlugin;
	try {
		plugin = (factory as () => CorsairPlugin)();
	} catch (e) {
		return {
			error: `Calling ${dirName}() threw: ${(e as Error).message}`,
		};
	}

	const pluginId = plugin.id;
	const introspection = introspectPluginForDocs([plugin], pluginId);
	if (!introspection.ok) {
		return { error: introspection.error };
	}

	const { data } = introspection;
	const entrySource = readFileSync(entryPath, 'utf8');
	const authTypes = inferAuthTypesFromSource(entrySource);
	// A literal authType has no PickAuth union to inspect. Only use the
	// factory's selected method when there is no declared list to preserve.
	if (authTypes.length === 0) {
		const selected = plugin.options?.authType;
		const method = KNOWN_AUTH_TYPES.find((type) => type === selected);
		if (method) authTypes.push(method);
	}
	const declaredDefault = declaredDefaultAuthType(entrySource);
	const defaultAuthType = KNOWN_AUTH_TYPES.find(
		(method) => method === declaredDefault,
	);
	let docsConfig: PluginDocsFile;
	try {
		docsConfig = readPluginDocsConfig(packageDir);
	} catch (e) {
		return {
			error: `${PLUGIN_DOCS_FILE} can't be read: ${(e as Error).message.split('\n')[0]}`,
		};
	}

	const displayName =
		docsConfig.displayName?.trim() ??
		titleFromPackageDescription(pkg.description) ??
		humanizePluginId(pluginId);
	const description =
		docsConfig.description?.trim() ?? pkg.description?.trim() ?? undefined;
	const docsUrl = resolvePluginDocsUrl(
		pluginId,
		typeof docsConfig.docsUrl === 'string' ? docsConfig.docsUrl : undefined,
	);

	let category: string | undefined;
	try {
		category = catalogCategory(
			docsConfig,
			{
				source: entrySource,
				selected: plugin.options?.authType,
				config: plugin.authConfig,
			},
			registry,
			pluginId,
		);
	} catch (error) {
		return {
			error:
				'plugin-docs.yaml: ' +
				(error instanceof Error ? error.message : String(error)),
		};
	}
	const deprecated = docsConfig.deprecated === true;
	const replacedBy =
		deprecated && typeof docsConfig.replacedBy === 'string'
			? docsConfig.replacedBy.trim() || undefined
			: undefined;

	const webhooks = hidesPlaceholderWebhooks(data.webhooks, pluginId)
		? []
		: data.webhooks.map((w) => toWebhook(w, pluginId));
	const keyApi = data.api.map((e) => toApiEndpoint(e, pluginId));
	const db = data.db.map((d) => ({ ...d }));
	let bothWays: ReturnType<typeof listBothWays<DocsApiEndpoint>>;
	try {
		const operations = await signInOperations(
			plugin,
			factory as (options: Record<string, unknown>) => CorsairPlugin,
		);
		bothWays = listBothWays(
			keyApi,
			operations?.map((e) => toApiEndpoint(e, pluginId)),
			docsConfig.connect,
		);
	} catch (e) {
		return { error: `With a sign-in: ${(e as Error).message}` };
	}

	const { api, connect } = bothWays;

	const pluginAuthConfig =
		(
			plugin as {
				authConfig?: Record<
					string,
					{ integration?: readonly string[]; account?: readonly string[] }
				>;
			}
		).authConfig ?? {};

	const auth: PluginAuthFields[] = authTypes.map((authType) => {
		const base = BASE_AUTH_FIELDS[authType];
		const extra = pluginAuthConfig[authType] ?? {};
		return {
			authType,
			integrationFields: [...base.integration, ...(extra.integration ?? [])],
			accountFields: [...base.account, ...(extra.account ?? [])],
		};
	});

	// A block that names a field or an operation the plugin doesn't have fails the build, not the person connecting.
	const problems = connectProblems(connect, {
		auth,
		api,
		signIn: offersSignIn(entrySource, authTypes),
	});
	const recommended = readRecommendedAuth(
		docsConfig.recommendedAuth,
		entrySource,
		authTypes,
	);
	const recommendedAuth = recommended.auth;
	if (recommended.problem) problems.push(recommended.problem);
	if (problems.length > 0)
		return { error: `plugin-docs.yaml: ${problems.join('; ')}` };

	const catalog = readPluginCatalog(pluginId, api);

	return {
		id: pluginId,
		displayName,
		...(description ? { description } : {}),
		npmPackageName,
		authTypes,
		...(defaultAuthType ? { defaultAuthType } : {}),
		...(recommendedAuth ? { recommendedAuth } : {}),
		counts: { api: api.length, webhooks: webhooks.length, db: db.length },
		...(docsUrl ? { docsUrl } : {}),
		...(deprecated ? { deprecated: true as const } : {}),
		...(replacedBy ? { replacedBy } : {}),
		...(category ? { category } : {}),
		auth,
		...(connect ? { connect } : {}),
		api,
		webhooks,
		db,
		...(catalog ? { catalog } : {}),
	};
}

/**
 * The snapshot `scripts/refresh-plugin-catalogs.mjs` keeps in
 * `plugin-catalogs/<id>.json`, read as is: this build makes no requests.
 * Entries whose action the plugin no longer has are dropped, since an agent
 * would be told to call something that isn't there.
 */
function readPluginCatalog(
	pluginId: string,
	api: DocsApiEndpoint[],
): PluginOwnCatalog | undefined {
	const snapshot = readJson<PluginOwnCatalog>(
		join(repoRoot(), 'plugin-catalogs', `${pluginId}.json`),
	);
	if (!snapshot?.via || !Array.isArray(snapshot.entries)) return undefined;
	const actions = new Set(api.map((e) => e.shortPath));
	const entries = snapshot.entries.filter((e) =>
		actions.has(e.via ?? snapshot.via),
	);
	if (entries.length === 0) return undefined;
	return {
		via: snapshot.via,
		hint: snapshot.hint,
		...(snapshot.refreshedAt ? { refreshedAt: snapshot.refreshedAt } : {}),
		entries,
	};
}

function toSummary(entry: PluginEntry) {
	const {
		id,
		displayName,
		description,
		npmPackageName,
		authTypes,
		defaultAuthType,
		recommendedAuth,
		counts,
		docsUrl,
		deprecated,
		replacedBy,
		category,
	} = entry;
	return {
		id,
		displayName,
		description,
		npmPackageName,
		authTypes,
		defaultAuthType,
		...(recommendedAuth ? { recommendedAuth } : {}),
		counts,
		...(docsUrl ? { docsUrl } : {}),
		...(deprecated ? { deprecated } : {}),
		...(replacedBy ? { replacedBy } : {}),
		...(category ? { category } : {}),
	};
}

type Chunk = {
	plugins: PluginEntry[];
	failures: { dir: string; error: string }[];
};

/**
 * An imported plugin stays in memory until its process ends, and all of them
 * together need more than 12 GB. So each child process builds this many.
 */
const CHUNK_SIZE = 100;
const CHUNK_FLAG = '--chunk';

/** Child process: builds the given plugins and writes them to `outFile`. */
async function buildChunk(outFile: string, dirs: string[]): Promise<void> {
	const packagesDir = join(repoRoot(), 'packages');
	const registry = readPluginCategories();
	const chunk: Chunk = { plugins: [], failures: [] };
	for (const dirName of dirs) {
		process.stdout.write(`  - ${dirName} ... `);
		const result = await buildPluginEntry(packagesDir, dirName, registry);
		if ('error' in result) {
			chunk.failures.push({ dir: dirName, error: result.error });
			console.log(`FAILED (${result.error})`);
			continue;
		}
		chunk.plugins.push(result);
		console.log(
			`ok (${result.counts.api} api, ${result.counts.webhooks} wh, ${result.counts.db} db)`,
		);
	}
	writeFileSync(outFile, JSON.stringify(chunk), 'utf8');
}

function buildInChunks(dirs: string[]): Chunk {
	const all: Chunk = { plugins: [], failures: [] };
	const workDir = mkdtempSync(join(tmpdir(), 'explorer-catalog-'));
	try {
		for (let start = 0; start < dirs.length; start += CHUNK_SIZE) {
			const outFile = join(workDir, `${start}.json`);
			const child = spawnSync(
				process.execPath,
				[
					...process.execArgv,
					fileURLToPath(import.meta.url),
					CHUNK_FLAG,
					outFile,
					...dirs.slice(start, start + CHUNK_SIZE),
				],
				{ stdio: 'inherit' },
			);
			if (child.error) throw child.error;
			if (child.status !== 0) {
				throw new Error(
					`building plugins ${start + 1} to ${Math.min(start + CHUNK_SIZE, dirs.length)} ended with ${child.signal ?? `exit code ${child.status}`}`,
				);
			}
			const chunk = JSON.parse(readFileSync(outFile, 'utf8')) as Chunk;
			all.plugins.push(...chunk.plugins);
			all.failures.push(...chunk.failures);
		}
	} finally {
		rmSync(workDir, { recursive: true, force: true });
	}
	return all;
}

async function main(): Promise<void> {
	const root = repoRoot();
	const packagesDir = join(root, 'packages');
	const dirs = discoverPluginPackageDirs(root);
	if (dirs.length === 0) {
		console.error('[explorer:catalog] No plugin packages found.');
		process.exit(1);
	}

	console.log(`[explorer:catalog] Found ${dirs.length} plugin packages.`);

	const { plugins, failures } = buildInChunks(dirs);
	// Before anything is written: the files on disk are a whole catalog, and this one would lack these plugins.
	if (failures.length > 0) {
		console.error(`[explorer:catalog] ${failures.length} plugin(s) failed:`);
		for (const f of failures) console.error(`  - ${f.dir}: ${f.error}`);
		process.exit(1);
	}

	plugins.sort((a, b) => a.id.localeCompare(b.id));

	// Each chunk validates the resolved category while it still has the auth settings.
	const pluginCategories = readPluginCategories();
	const uncategorized: string[] = [];
	for (const plugin of plugins) {
		if (!plugin.category) {
			uncategorized.push(plugin.id);
			plugin.category = FALLBACK_CATEGORY;
		}
	}
	if (uncategorized.length > 0) {
		console.warn(
			`[explorer:catalog] ${uncategorized.length} plugin(s) have no category in scripts/plugin-categories.json and show under "other": ${uncategorized.join(', ')}`,
		);
	}

	const corsairPkg =
		readJson<PackageJson>(join(packagesDir, 'corsair', 'package.json')) ?? {};

	const outDir = join(root, 'explorer', 'data');
	const pluginsDir = join(outDir, 'plugins');
	mkdirSync(pluginsDir, { recursive: true });

	const activePluginIds = new Set(plugins.map((p) => p.id));
	for (const fileName of readdirSync(pluginsDir)) {
		if (!fileName.endsWith('.json')) continue;
		const pluginId = fileName.slice(0, -'.json'.length);
		if (!activePluginIds.has(pluginId)) {
			unlinkSync(join(pluginsDir, fileName));
		}
	}

	for (const plugin of plugins) {
		const pluginPath = join(pluginsDir, `${plugin.id}.json`);
		writeFileSync(pluginPath, `${JSON.stringify(plugin, null, 2)}\n`, 'utf8');
	}

	const catalog: PluginCatalogIndex = {
		generatedAt: new Date().toISOString(),
		corsairVersion: corsairPkg.version ?? '0.0.0',
		catalogVersion: 2,
		categories: pluginCategories.categories,
		plugins: plugins.map(toSummary),
		search: buildSearchIndex(plugins),
	};

	const catalogPath = join(outDir, 'catalog.json');
	writeFileSync(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`, 'utf8');

	// Each plugin's resolved category (plugin-docs.yaml over the map), small enough
	// for corsair.dev to read without parsing the whole catalog.
	writeFileSync(
		join(outDir, 'categories.json'),
		`${JSON.stringify(
			{
				categories: pluginCategories.categories,
				plugins: Object.fromEntries(
					plugins.map((p) => [p.id, p.category ?? FALLBACK_CATEGORY]),
				),
			},
			null,
			2,
		)}\n`,
		'utf8',
	);

	// The operations only a sign-in runs, for the apps whose key runs only the others: corsair.dev marks them.
	writeFileSync(
		join(outDir, 'sign-in-tools.json'),
		`${JSON.stringify(
			Object.fromEntries(
				plugins.flatMap(({ id, api, connect }) =>
					connect?.sign_in_runs
						? [
								[
									id,
									api
										.map((op) => op.shortPath)
										.filter((op) =>
											connect.sign_in_runs?.some((entry) =>
												matchesOperation(entry, op),
											),
										),
								],
							]
						: [],
				),
			),
			null,
			2,
		)}\n`,
		'utf8',
	);

	const legacyCatalogPath = join(outDir, 'plugins.json');
	if (existsSync(legacyCatalogPath)) {
		rmSync(legacyCatalogPath);
	}

	console.log(
		`\n[explorer:catalog] Wrote ${catalogPath} and ${plugins.length} files under ${pluginsDir}/`,
	);
}

const [flag, outFile, ...chunkDirs] = process.argv.slice(2);
const run =
	flag === CHUNK_FLAG && outFile ? buildChunk(outFile, chunkDirs) : main();

run.catch((err) => {
	console.error('[explorer:catalog] fatal:', err);
	process.exit(1);
});
