/**
 * Writes plugin reference MDX under `docs/plugins/<pluginId>/` using
 * `introspectPluginForDocs` from `packages/corsair`. Uses `tsx` to resolve TS imports.
 *
 * Optional `packages/<plugin>/plugin-docs.yaml` supplies display copy and overview
 * examples. The generator owns Hub-shaped wiring (install, createCorsair, connect,
 * withTenant, cards); yaml owns auth preference plus API / DB / webhook examples.
 * Yaml overrides are validated against introspected plugin metadata (paths, arg
 * keys/types, DB filters, webhook paths); mismatches fail the run.
 *
 * CLI: `pnpm generate:docs -- --plugin=<id>` · `pnpm generate:docs -- --all` · `pnpm generate:docs:all`
 * (`--all` scans `packages/*` for `@corsair-dev/*` plugins with `index.ts`, excludes corsair/cli/mcp/ui.)
 */
import {
	existsSync,
	mkdirSync,
	readdirSync,
	readFileSync,
	renameSync,
	rmdirSync,
	unlinkSync,
	writeFileSync,
} from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { isMap, parseDocument } from 'yaml';
import type {
	DocSchemaShape,
	DocsApiEndpoint,
	DocsWebhook,
	PluginDocsIntrospection,
} from '../packages/corsair/core/inspect/index.ts';
import type { CorsairPlugin } from '../packages/corsair/core/plugins/index.ts';
import type {
	ApiDocSection,
	ApiPageLimits,
	DocsJson,
	DocsNavEntry,
	ReferenceSubpages,
} from './api-docs-split.ts';
import {
	API_PAGE_LIMITS,
	capTypeBlock,
	fitsOnePage,
	pageAnchors,
	planApiPages,
	SPLIT_PAGE_LIMITS,
	shortSummary,
	syncPluginReferenceTab,
} from './api-docs-split.ts';
import {
	fieldSchemaCheck,
	topLevelUnionMembers,
	valueMatchesDocType,
	zodObjectFields,
} from './doc-type-match.ts';
import type { PluginCategory } from './docs-nav-order.ts';
import {
	groupPluginsTabByCategory,
	navInsertIndex,
	placePluginInCategory,
} from './docs-nav-order.ts';
import {
	formatApiEndpointCallArgs,
	formatExampleArgs,
	formatExampleKey,
	normalizeApiExampleEntry,
	quoted,
	standInArgs,
} from './example-args.ts';
import { escapeMdxText } from './mdx-escape.ts';
import { catalogCategory, declaredDefaultAuthType } from './plugin-category.ts';
import { needsKey } from './plugin-connect.ts';
import { deprecationWarningMdx } from './plugin-deprecation-docs.ts';
import { readShutDownOn } from './shut-down-date.mjs';
import { signInOperations } from './sign-in-way.ts';

/** Optional per-plugin overrides for the doc generator (next to package.json). */
const PLUGIN_DOCS_FILE = 'plugin-docs.yaml';

/**
 * Overview example API call override.
 * - string: `channels.list` (shortPath under `plugin.api`)
 * - object: `{ path, args?, title? }` for a realistic snippet body
 */
type PluginDocsExampleCall =
	| string
	| {
			path: string;
			/** Plain object rendered as the call argument (defaults to `{}`). */
			args?: Record<string, unknown>;
			/** Optional heading for the example (e.g. "List channels"). */
			title?: string;
	  };

type PluginDocsFile = {
	/** Explicit opt-in for public plugins with no credentials or tenant setup. */
	credentialFree?: boolean;
	connect?: {
		fields?: Record<
			string,
			{ required?: boolean; optional?: boolean; needed_for?: string }
		>;
		instead_of_key?: string[];
		without_key?: 'ready' | 'choice';
		needs_key?: string[];
	};
	displayName?: string;
	/** Category id (scripts/plugin-categories.json); wins over that file's map. */
	category?: string;
	/** Overrides Mintlify frontmatter `description` when set. */
	description?: string;
	/**
	 * Brand website hostname used for plugin icons (e.g. `scale.com`).
	 * Accepts bare hostnames or full URLs; `www.` is stripped.
	 */
	domain?: string;
	/**
	 * The vendor's developer docs, an https URL. Shown as a "Docs" link on the
	 * plugin's corsair.dev page (see scripts/plugin-docs-urls.ts).
	 */
	docsUrl?: string;
	/** Markdown inserted after the intro paragraph on the overview page. */
	overviewNote?: string;
	/**
	 * The plugin is kept for existing connections only. The overview page opens
	 * with a warning that links `replacedBy`; put the migration table in
	 * `overviewNote` (.github/PLUGIN_PR_RULES.md, R10).
	 */
	deprecated?: boolean;
	/** The day the vendor's service shut down (YYYY-MM-DD), on a deprecated plugin. */
	shutDownOn?: string;
	/** The plugin id to use instead of a deprecated one. */
	replacedBy?: string;
	/**
	 * Auth type to label Recommended and use in the setup `createCorsair` snippet.
	 * Falls back to `managed` when offered, else the plugin's `defaultAuthType`.
	 */
	recommendedAuth?: string;
	/** Plugin-specific Markdown for OAuth setup. Omit either entry to keep the standard instructions. */
	authInstructions?: Partial<Record<'managed' | 'oauth_2', string>>;
	/**
	 * Construct-time factory options (+ optional note) shown in setup / auth tabs.
	 * Also passed when invoking the factory for introspection (plugins that cannot
	 * be constructed with `()`).
	 */
	factory?: {
		/** Markdown shown once above multiple auth tabs or in the only tab. */
		note?: string;
		/** Options object passed to `plugin({ ... })` in docs snippets. */
		options?: Record<string, unknown>;
	};
	/**
	 * Preferred read/write API examples on the overview page.
	 * Paths are shortPaths after `plugin.api.` (e.g. `channels.list`).
	 * Falls back to risk-level / name heuristics when omitted or unmatched.
	 */
	examples?: {
		read?: PluginDocsExampleCall;
		write?: PluginDocsExampleCall;
	};
	/**
	 * Headline webhook for the overview. `path` is the short path under
	 * `plugin.webhooks.` (e.g. `messages.message`).
	 */
	exampleWebhook?: {
		path: string;
		/** Short prose above the hook snippet. */
		note?: string;
		/**
		 * Body of `after: async (ctx, result) => { … }`.
		 * When omitted, a one-line comment placeholder is used.
		 */
		after?: string;
	};
	/**
	 * Headline DB search for the overview. `entity` must match a synced entity name.
	 */
	dbExample?: {
		entity: string;
		note?: string;
		/** Passed as `search({ data })`. */
		data?: Record<string, unknown>;
		limit?: number;
	};
	/**
	 * Per-endpoint notes on the API reference page, keyed by shortPath
	 * (`brands.get`). Markdown, shown under the operation's input table: use it
	 * for rules the schema can't express as a field description, like "at
	 * least one of `id` or `name` is required" from a `.refine()`.
	 */
	apiNotes?: Record<string, string>;
	/**
	 * Per-endpoint call snippets on the API reference page.
	 * Keys are shortPaths (e.g. `contacts.list`). Values are arg objects (shorthand)
	 * or `{ args?, call? }` where `call` is the raw TS inside `(...)`.
	 */
	apiExamples?: Record<
		string,
		Record<string, unknown> | { args?: Record<string, unknown>; call?: string }
	>;
};

const __dirname = dirname(fileURLToPath(import.meta.url));

function docsRoot(repoRoot: string): string {
	return join(repoRoot, 'docs/plugins');
}

/** Workspace folders that are not Corsair integration plugins. */
const PLUGIN_DISCOVERY_SKIP_DIRS = new Set(['corsair', 'cli', 'mcp', 'ui']);

/**
 * Fallback construct-time options when a plugin cannot be called with `()` and
 * has no `factory.options` in plugin-docs.yaml yet.
 */
const DOCS_FACTORY_OPTIONS: Record<string, Record<string, unknown>> = {
	workday: {
		tenant: 'acme',
		host: 'wd2-impl-services1.workday.com',
	},
};

function parseArgs(argv: string[]): {
	pluginHint?: string;
	entry?: string;
	exportName?: string;
	title?: string;
	skipMain: boolean;
	all: boolean;
} {
	let pluginHint: string | undefined;
	let entry: string | undefined;
	let exportName: string | undefined;
	let title: string | undefined;
	let skipMain = false;
	let all = false;

	for (const a of argv) {
		if (a === '--') continue;
		if (a === '--all') {
			all = true;
			continue;
		}
		if (a === '--skip-main') {
			skipMain = true;
			continue;
		}
		if (a.startsWith('--plugin=')) {
			pluginHint = a.slice('--plugin='.length);
			continue;
		}
		if (a.startsWith('--entry=')) {
			entry = a.slice('--entry='.length);
			continue;
		}
		if (a.startsWith('--export=')) {
			exportName = a.slice('--export='.length);
			continue;
		}
		if (a.startsWith('--title=')) {
			title = a.slice('--title='.length);
			continue;
		}
		if (!a.startsWith('-') && a.length > 0) {
			pluginHint ??= a;
		}
	}
	return { pluginHint, entry, exportName, title, skipMain, all };
}

/**
 * `packages/<name>/` dirs that look like `@corsair-dev/*` plugins (entry `index.ts`).
 * Excludes core tooling packages (cli, mcp, ui, corsair).
 */
function discoverPluginPackageDirs(root: string): string[] {
	const packagesDir = join(root, 'packages');
	if (!existsSync(packagesDir)) {
		return [];
	}
	const names = readdirSync(packagesDir, { withFileTypes: true })
		.filter((d) => d.isDirectory())
		.map((d) => d.name)
		.filter((name) => !PLUGIN_DISCOVERY_SKIP_DIRS.has(name));

	const out: string[] = [];
	for (const name of names) {
		const pkgPath = join(packagesDir, name, 'package.json');
		const idxPath = join(packagesDir, name, 'index.ts');
		if (!existsSync(pkgPath) || !existsSync(idxPath)) {
			continue;
		}
		try {
			const pkg = JSON.parse(readFileSync(pkgPath, 'utf8')) as {
				name?: string;
			};
			const n = pkg.name;
			if (!n?.startsWith('@corsair-dev/')) {
				continue;
			}
			if (
				n === '@corsair-dev/cli' ||
				n === '@corsair-dev/mcp' ||
				n === '@corsair-dev/ui'
			) {
				continue;
			}
			out.push(name);
		} catch {
			continue;
		}
	}
	return out.sort((a, b) =>
		a.localeCompare(b, undefined, { sensitivity: 'base' }),
	);
}

function repoRoot(): string {
	return resolve(join(__dirname, '..'));
}

function defaultEntry(repo: string, pluginHint: string): string {
	return join(repo, 'packages', pluginHint, 'index.ts');
}

function inferExportName(
	entryPath: string,
	exportOverride: string | undefined,
): string {
	if (exportOverride) return exportOverride;
	return basename(dirname(entryPath));
}

function titleFromPackageDir(packageDir: string): string | undefined {
	const pkgPath = join(packageDir, 'package.json');
	if (!existsSync(pkgPath)) return undefined;
	try {
		const pkg = JSON.parse(readFileSync(pkgPath, 'utf8')) as {
			description?: string;
		};
		const d = pkg.description?.trim();
		if (!d) return undefined;
		const lower = d.toLowerCase();
		const idx = lower.indexOf(' plugin');
		let raw = idx !== -1 ? d.slice(0, idx).trim() : d;
		// "outlook plugin" → title was literally "outlook"
		if (/^[a-z][a-z0-9]*$/.test(raw)) {
			raw = raw.charAt(0).toUpperCase() + raw.slice(1);
		}
		return raw;
	} catch {
		return undefined;
	}
}

function loadPluginDocsConfig(
	packageDir: string,
): { ok: true; config: PluginDocsFile } | { ok: false; error: string } {
	const file = join(packageDir, PLUGIN_DOCS_FILE);
	let source: string;
	try {
		source = readFileSync(file, 'utf8');
	} catch (error) {
		if (error instanceof Error && 'code' in error && error.code === 'ENOENT')
			return { ok: true, config: {} };
		return { ok: false, error: 'Cannot read ' + file };
	}
	// Keep YAML values out of errors. Parser messages can include credential examples.
	try {
		const doc = parseDocument(source);
		const problem = doc.errors[0];
		if (problem) {
			const line = problem.linePos?.[0]?.line;
			return {
				ok: false,
				error:
					'Invalid ' +
					file +
					(line ? ' at line ' + line : '') +
					' (' +
					problem.code +
					')',
			};
		}
		if (doc.contents === null) return { ok: true, config: {} };
		if (!isMap(doc.contents))
			return { ok: false, error: 'Expected a YAML mapping in ' + file };
		return { ok: true, config: doc.toJS() as PluginDocsFile };
	} catch {
		return { ok: false, error: 'Invalid YAML in ' + file };
	}
}

// A sidebar or replacement label may reference a different package. Its
// own generation reports a bad file without aborting the rest of --all.
function readPluginDocsConfig(packageDir: string): PluginDocsFile {
	const result = loadPluginDocsConfig(packageDir);
	return result.ok ? result.config : {};
}

/** When package.json / yaml do not set a title, split camelCase-ish ids for display. */
function humanizePluginId(pluginId: string): string {
	const spaced = pluginId
		.replace(/([a-z])([A-Z])/g, '$1 $2')
		.replace(/([0-9])([A-Za-z])/g, '$1 $2')
		.replace(/([A-Za-z])([0-9])/g, '$1 $2')
		.replace(/[_-]+/g, ' ');
	return spaced
		.split(/\s+/)
		.filter(Boolean)
		.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
		.join(' ');
}

const KNOWN_AUTH_TYPES = [
	'managed',
	'oauth_2',
	'api_key',
	'bot_token',
] as const;

/** Title and npm name of the plugin a deprecated one points to. */
function replacementInfo(
	packageDir: string,
	replacedBy: unknown,
): { id: string; title: string; npmPackageName: string } | undefined {
	if (typeof replacedBy !== 'string' || !replacedBy.trim()) return undefined;
	const id = replacedBy.trim();
	const dir = join(dirname(packageDir), id);
	if (!existsSync(join(dir, 'package.json'))) return undefined;
	return {
		id,
		title:
			readPluginDocsConfig(dir).displayName?.trim() ??
			titleFromPackageDir(dir) ??
			humanizePluginId(id),
		npmPackageName: readPackageMeta(dir).npmName,
	};
}

function readPackageMeta(packageDir: string): {
	npmName: string;
	description?: string;
} {
	const pkgPath = join(packageDir, 'package.json');
	if (!existsSync(pkgPath)) {
		return { npmName: `@corsair-dev/${basename(packageDir)}` };
	}
	try {
		const pkg = JSON.parse(readFileSync(pkgPath, 'utf8')) as {
			name?: string;
			description?: string;
		};
		return {
			npmName: pkg.name ?? `@corsair-dev/${basename(packageDir)}`,
			description: pkg.description?.trim(),
		};
	} catch {
		return { npmName: `@corsair-dev/${basename(packageDir)}` };
	}
}

// Match the catalog's longest declared PickAuth union, ignoring examples in comments.
function longestAuthUnion(unions: string[][]): string[] {
	let best: string[] = [];
	for (const offered of unions) {
		const types = offered.filter((s) =>
			(KNOWN_AUTH_TYPES as readonly string[]).includes(s),
		);
		if (types.length > best.length) best = types;
	}
	return best;
}

function inferDefaultAuthTypeFromSource(source: string): string | undefined {
	const declared = declaredDefaultAuthType(source);
	return KNOWN_AUTH_TYPES.find((method) => method === declared);
}

function authTypeHumanLabel(authType: string): string {
	switch (authType) {
		case 'managed':
			return 'Managed OAuth';
		case 'oauth_2':
			return 'OAuth 2.0';
		case 'api_key':
			return 'API Key';
		case 'bot_token':
			return 'Bot Token';
		default:
			return authType;
	}
}

function authConceptPath(authType: string): string {
	switch (authType) {
		case 'managed':
			return '/concepts/auth#managed';
		case 'oauth_2':
			return '/concepts/oauth';
		default:
			return '/concepts/api-key';
	}
}

function authTypeCredentialInstructions(
	authType: string,
	title: string,
	base: string,
	connect: PluginDocsFile['connect'],
): string {
	switch (authType) {
		case 'managed':
			return `No setup required. Corsair hosts the OAuth app for **${title}** — your tenants connect through Hub when they sign in.`;
		case 'oauth_2':
			return `Open [hub.corsair.dev](https://hub.corsair.dev/dashboard), navigate to your project, and enter the **client ID** and **client secret** from your ${title} OAuth app.`;
		case 'api_key':
		case 'bot_token': {
			// Use the same account fields as the connection form. Avoid putting
			// credentials in shell history or exposing them in process arguments.
			const extra = Object.entries(connect?.fields ?? {})
				.filter(
					([field, config]) => field !== authType && config?.required === true,
				)
				.map(([field]) => field);
			const fields = (keys: string[]) =>
				[...new Set(keys)].map((key) => '`' + key + '`').join(', ');
			const alternatives =
				authType === 'api_key' ? connect?.instead_of_key : undefined;
			const primary = connect?.fields?.[authType];
			if (connect?.without_key) {
				const link = 'See [API key auth](/concepts/api-key).';
				if (!primary?.needed_for)
					return `Public reads run without a key, and no call uses one. ${link}`;
				// Packagist changes need a username beside the token, though its reads need neither.
				const beside = Object.entries(connect.fields ?? {})
					.filter(([, config]) => config?.required || config?.needed_for)
					.map(([field]) => field);
				const stored = [fields([authType, ...beside])]
					.concat(alternatives?.length ? fields(alternatives) : [])
					.join(' or ');
				return `Public reads run without a key. For ${escapeMdxText(primary.needed_for)}, store ${stored} for the selected tenant and account. With Hub, enter the values on the connect page. Keep secrets out of shell arguments. ${link}`;
			}
			const usePrimary = !primary?.optional && !primary?.needed_for;
			const credentials = alternatives?.length
				? [
						usePrimary
							? fields([
									authType,
									...extra.filter((field) => !alternatives.includes(field)),
								])
							: '',
						fields([...alternatives, ...extra]),
					]
						.filter(Boolean)
						.join(' or ')
				: fields(usePrimary ? [authType, ...extra] : extra);
			if (!credentials)
				return `See [API key auth](/concepts/api-key) for connection options. Keep secrets out of shell arguments.`;
			return `Before the first authenticated call, store the ${title} credentials for the selected tenant and account. Supply ${credentials}. With Hub, enter the values together on the connect page. Keep secrets out of shell arguments. See [API key auth](/concepts/api-key).`;
		}
		default:
			return `See [Get Credentials](${base}/get-credentials) for provider-specific setup steps.`;
	}
}

/** Mintlify/YAML frontmatter: plain `description: foo: bar` breaks on the second `:`. Use a double-quoted scalar. */
function yamlDoubleQuotedScalar(s: string): string {
	const oneLine = s.replace(/\r\n|\r|\n/g, ' ');
	return (
		'"' +
		oneLine.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\t/g, ' ') +
		'"'
	);
}

/** Search results cut a description near 160 characters. */
const META_DESCRIPTION_MAX = 160;

/**
 * The fuller description when it fits a search result, otherwise the shorter
 * one. A long plugin name or id can push the fuller text past the limit.
 */
function fitDescription(full: string, short: string): string {
	return full.length <= META_DESCRIPTION_MAX ? full : short;
}

/**
 * Frontmatter title lines for a plugin page. Every plugin has the same set of
 * pages, so a bare "API" or "Overview" gives hundreds of pages the same
 * browser and search title. The title names the plugin; `sidebarTitle` keeps
 * the short label in the navigation.
 */
function pageTitleFrontmatter(title: string, sidebarTitle: string): string {
	return `title: ${yamlDoubleQuotedScalar(title)}\nsidebarTitle: ${yamlDoubleQuotedScalar(sidebarTitle)}`;
}

/**
 * Reference pages Google lists as "crawled, currently not indexed": per-resource
 * API pages, database pages and webhook pages. They get a robots noindex meta
 * tag: search engines skip them, while docs search, the assistant and llms.txt
 * keep them (Mintlify's `noindex: true` would drop them from all three).
 * Pages that had Search Console clicks in the 90 days to 2026-12-12 stay indexed.
 */
export const INDEXED_REFERENCE_PAGES = new Set([
	'xquik/webhooks',
	'contextsevenmcp/database',
	'github/database',
	'imgbb/database',
]);

export function noindexFrontmatter(
	pluginId: string,
	kind: 'api-resource' | 'database' | 'webhooks' | 'webhooks-group',
): string {
	if (INDEXED_REFERENCE_PAGES.has(`${pluginId}/${kind}`)) return '';
	return '\nrobots: "noindex"';
}

function sortAuthTypesForTabs(
	types: string[],
	preferred: string | undefined,
): string[] {
	const rest = [...types];
	const ordered: string[] = [];
	if (preferred && rest.includes(preferred)) {
		ordered.push(preferred);
	}
	if (rest.includes('managed') && !ordered.includes('managed')) {
		ordered.push('managed');
	}
	const remaining = rest
		.filter((t) => !ordered.includes(t))
		.sort((a, b) => a.localeCompare(b));
	return [...ordered, ...remaining];
}

/**
 * Scaffold plugins ship a single nested `example` / `example.example` webhook. Skip emitting
 * a Webhooks doc page and overview/nav hooks for that placeholder-only case.
 */
function isPlaceholderExampleWebhookOnly(
	webhooks: readonly DocsWebhook[],
	pluginId: string,
): boolean {
	if (webhooks.length !== 1) return false;
	const fullPath = webhooks[0]!.path;
	const needle = `${pluginId}.webhooks.`;
	if (!fullPath.startsWith(needle)) return false;
	const short = fullPath.slice(needle.length);
	return short === 'example' || short === 'example.example';
}

function pluginDocData(
	data: PluginDocsIntrospection,
	pluginId: string,
): PluginDocsIntrospection {
	if (!isPlaceholderExampleWebhookOnly(data.webhooks, pluginId)) {
		return data;
	}
	return { ...data, webhooks: [] };
}

function normalizeExampleCall(
	raw: PluginDocsExampleCall | undefined,
):
	| { path: string; args?: Record<string, unknown>; title?: string }
	| undefined {
	if (raw === undefined) return undefined;
	if (typeof raw === 'string') {
		const path = raw.trim();
		return path ? { path } : undefined;
	}
	if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
	const path = typeof raw.path === 'string' ? raw.path.trim() : '';
	if (!path) return undefined;
	const args =
		raw.args && typeof raw.args === 'object' && !Array.isArray(raw.args)
			? raw.args
			: undefined;
	const title =
		typeof raw.title === 'string' && raw.title.trim()
			? raw.title.trim()
			: undefined;
	return { path, args, title };
}

function findEndpointByShortPath(
	api: DocsApiEndpoint[],
	shortPath: string,
): DocsApiEndpoint | undefined {
	const needle = shortPath.toLowerCase();
	return (
		api.find((e) => e.shortPath === shortPath) ??
		api.find((e) => e.shortPath.toLowerCase() === needle)
	);
}

function findWebhookByShortPath(
	webhooks: readonly DocsWebhook[],
	pluginId: string,
	shortPath: string,
): DocsWebhook | undefined {
	const full = `${pluginId}.webhooks.${shortPath}`;
	const needle = shortPath.toLowerCase();
	return (
		webhooks.find((w) => w.path === full) ??
		webhooks.find((w) => w.path.toLowerCase() === full.toLowerCase()) ??
		webhooks.find((w) => {
			const short = w.path.startsWith(`${pluginId}.webhooks.`)
				? w.path.slice(`${pluginId}.webhooks.`.length)
				: w.path;
			return short.toLowerCase() === needle;
		})
	);
}

function valueMatchesDbFilterType(
	value: unknown,
	type: 'string' | 'number' | 'boolean' | 'date',
): boolean {
	switch (type) {
		case 'boolean':
			return typeof value === 'boolean';
		case 'string':
			return typeof value === 'string';
		case 'number':
			return typeof value === 'number';
		case 'date':
			return (
				typeof value === 'string' ||
				typeof value === 'number' ||
				value instanceof Date
			);
		default:
			return false;
	}
}

function validateExampleArgsAgainstInput(
	args: Record<string, unknown>,
	input: DocSchemaShape,
	label: string,
	// unknown: the plugin's zod input schema, read structurally; undefined when it has none.
	zodInput?: unknown,
): string[] {
	const errors: string[] = [];
	if (input.kind === 'inline') {
		if (Object.keys(args).length > 0 && input.type === 'unknown') {
			errors.push(
				`${label}: input schema is unknown; cannot validate args ${JSON.stringify(args)}`,
			);
		}
		// Non-object / opaque inputs: only allow empty args.
		if (Object.keys(args).length > 0 && !input.type.includes('{')) {
			errors.push(
				`${label}: input is \`${input.type}\` (not an object); omit args or use {}`,
			);
		}
		return errors;
	}

	const fieldMap = new Map(input.fields.map((f) => [f.key, f]));
	const zodFields = zodObjectFields(zodInput);
	for (const [key, value] of Object.entries(args)) {
		const field = fieldMap.get(key);
		if (!field) {
			const known =
				input.fields
					.map((f) => f.key)
					.sort()
					.join(', ') || '(none)';
			errors.push(`${label}: unknown arg "${key}" — valid keys: ${known}`);
			continue;
		}
		// The plugin's own schema decides when there is one: the rendered type
		// loses whether an enum member was the string '1' or the number 1.
		const fieldSchema = zodFields?.[key];
		if (fieldSchema) {
			const issue = fieldSchemaCheck(fieldSchema, value);
			if (issue) {
				errors.push(
					`${label}: arg "${key}" has value ${JSON.stringify(value)}, which its schema rejects (${issue}); expected type \`${field.type}\``,
				);
			}
			continue;
		}
		if (!valueMatchesDocType(value, field.type)) {
			errors.push(
				`${label}: arg "${key}" has value ${JSON.stringify(value)} (${typeof value}), expected type \`${field.type}\``,
			);
		}
	}
	return errors;
}

// unknown: the plugin's endpointSchemas, keyed by short path, read structurally.
type EndpointSchemas =
	| Record<string, { input?: unknown } | undefined>
	| undefined;

/**
 * Hard-fail checks for `plugin-docs.yaml` overrides against introspected plugin metadata.
 * Heuristic examples (when yaml omits a field) are not validated.
 */
function validatePluginDocsConfig(
	docsConfig: PluginDocsFile,
	data: PluginDocsIntrospection,
	pluginId: string,
	authTypes: string[],
	endpointSchemas?: EndpointSchemas,
): string[] {
	const errors: string[] = [];
	const prefix = `plugin-docs.yaml`;
	const zodInputFor = (shortPath: string) =>
		endpointSchemas?.[shortPath]?.input;

	// YAML can hold any type here. Refuse it now, before any page is deleted.
	const instructions: unknown = docsConfig.authInstructions ?? undefined;
	if (instructions !== undefined) {
		if (
			!instructions ||
			typeof instructions !== 'object' ||
			Array.isArray(instructions)
		) {
			errors.push(
				`${prefix}: authInstructions must map managed or oauth_2 to markdown text`,
			);
		} else {
			for (const [authType, text] of Object.entries(instructions)) {
				if (authType !== 'managed' && authType !== 'oauth_2')
					errors.push(
						`${prefix}: authInstructions."${authType}" is not managed or oauth_2`,
					);
				else if (text !== null && typeof text !== 'string')
					errors.push(
						`${prefix}: authInstructions.${authType} must be markdown text`,
					);
			}
		}
	}
	const factoryNote: unknown = docsConfig.factory?.note ?? undefined;
	if (factoryNote !== undefined && typeof factoryNote !== 'string')
		errors.push(`${prefix}: factory.note must be markdown text`);

	const recommended = docsConfig.recommendedAuth?.trim();
	if (recommended && authTypes.length > 0 && !authTypes.includes(recommended)) {
		errors.push(
			`${prefix}: recommendedAuth "${recommended}" is not in this plugin's auth types (${authTypes.join(', ') || 'none'})`,
		);
	}

	const validateApiExample = (
		raw: PluginDocsExampleCall | undefined,
		kind: 'examples.read' | 'examples.write',
	) => {
		const call = normalizeExampleCall(raw);
		if (!call) return;
		const ep = findEndpointByShortPath(data.api, call.path);
		if (!ep) {
			errors.push(
				`${prefix}: ${kind} path "${call.path}" not found on ${pluginId}.api`,
			);
			return;
		}
		if (call.args && Object.keys(call.args).length > 0) {
			errors.push(
				...validateExampleArgsAgainstInput(
					call.args,
					ep.input,
					`${prefix}: ${kind} (${call.path})`,
					zodInputFor(ep.shortPath),
				),
			);
		}
	};

	validateApiExample(docsConfig.examples?.read, 'examples.read');
	validateApiExample(docsConfig.examples?.write, 'examples.write');

	if (docsConfig.apiNotes) {
		for (const [shortPath, note] of Object.entries(docsConfig.apiNotes)) {
			if (!findEndpointByShortPath(data.api, shortPath)) {
				errors.push(
					`${prefix}: apiNotes."${shortPath}" not found on ${pluginId}.api`,
				);
			}
			if (typeof note !== 'string' || note.trim() === '') {
				errors.push(`${prefix}: apiNotes."${shortPath}" must be markdown text`);
			}
		}
	}

	if (docsConfig.apiExamples) {
		for (const [shortPath, raw] of Object.entries(docsConfig.apiExamples)) {
			const ep = findEndpointByShortPath(data.api, shortPath);
			if (!ep) {
				errors.push(
					`${prefix}: apiExamples."${shortPath}" not found on ${pluginId}.api`,
				);
				continue;
			}
			const { args, call } = normalizeApiExampleEntry(raw);
			if (call) continue;
			if (args && Object.keys(args).length > 0) {
				errors.push(
					...validateExampleArgsAgainstInput(
						args,
						ep.input,
						`${prefix}: apiExamples.${shortPath}`,
						zodInputFor(ep.shortPath),
					),
				);
			}
		}
	}

	const dbEx = docsConfig.dbExample;
	if (dbEx) {
		const entityName = dbEx.entity?.trim();
		if (!entityName) {
			errors.push(
				`${prefix}: dbExample.entity is required when dbExample is set`,
			);
		} else {
			const entity = data.db.find((e) => e.entityName === entityName);
			if (!entity) {
				const known =
					data.db
						.map((e) => e.entityName)
						.sort()
						.join(', ') || '(none)';
				errors.push(
					`${prefix}: dbExample.entity "${entityName}" not found — synced entities: ${known}`,
				);
			} else if (dbEx.data && Object.keys(dbEx.data).length > 0) {
				const filterMap = new Map(entity.filters.map((f) => [f.field, f]));
				for (const [key, value] of Object.entries(dbEx.data)) {
					const filter = filterMap.get(key);
					if (!filter) {
						const known =
							entity.filters
								.map((f) => f.field)
								.sort()
								.join(', ') || '(none)';
						errors.push(
							`${prefix}: dbExample.data."${key}" is not a searchable filter on ${entityName} — valid fields: ${known}`,
						);
						continue;
					}
					if (!valueMatchesDbFilterType(value, filter.type)) {
						errors.push(
							`${prefix}: dbExample.data."${key}" has value ${JSON.stringify(value)} (${typeof value}), expected ${filter.type}`,
						);
					}
				}
			}
		}
	}

	const whEx = docsConfig.exampleWebhook;
	if (whEx) {
		const path = whEx.path?.trim();
		if (!path) {
			errors.push(
				`${prefix}: exampleWebhook.path is required when exampleWebhook is set`,
			);
		} else if (data.webhooks.length === 0) {
			errors.push(
				`${prefix}: exampleWebhook.path "${path}" set but this plugin has no webhooks`,
			);
		} else if (!findWebhookByShortPath(data.webhooks, pluginId, path)) {
			const known = data.webhooks
				.map((w) =>
					w.path.startsWith(`${pluginId}.webhooks.`)
						? w.path.slice(`${pluginId}.webhooks.`.length)
						: w.path,
				)
				.sort()
				.join(', ');
			errors.push(
				`${prefix}: exampleWebhook.path "${path}" not found — webhook paths: ${known}`,
			);
		}
	}

	const domain = docsConfig.domain?.trim();
	if (domain) {
		try {
			const hostname = new URL(
				domain.includes('://') ? domain : `https://${domain}`,
			).hostname;
			if (!hostname || hostname.includes(' ')) {
				errors.push(`${prefix}: domain "${domain}" is not a valid hostname`);
			}
		} catch {
			errors.push(`${prefix}: domain "${domain}" is not a valid hostname`);
		}
	}

	const docsUrl = docsConfig.docsUrl;
	if (docsUrl !== undefined) {
		let ok = false;
		try {
			ok =
				typeof docsUrl === 'string' &&
				new URL(docsUrl.trim()).protocol === 'https:';
		} catch {
			ok = false;
		}
		if (!ok) {
			errors.push(`${prefix}: docsUrl "${docsUrl}" is not an https URL`);
		}
	}

	return errors;
}

function pickExampleEndpoints(
	api: DocsApiEndpoint[],
	examples: PluginDocsFile['examples'] | undefined,
): {
	read?: DocsApiEndpoint;
	write?: DocsApiEndpoint;
	readArgs?: Record<string, unknown>;
	writeArgs?: Record<string, unknown>;
	readTitle?: string;
	writeTitle?: string;
} {
	const readOverride = normalizeExampleCall(examples?.read);
	const writeOverride = normalizeExampleCall(examples?.write);

	let read: DocsApiEndpoint | undefined;
	let write: DocsApiEndpoint | undefined;

	if (readOverride) {
		read = findEndpointByShortPath(api, readOverride.path);
	}
	if (writeOverride) {
		write = findEndpointByShortPath(api, writeOverride.path);
	}

	read ??=
		api.find((e) => e.riskLevel === 'read') ??
		api.find((e) => /^(list|get|search)/i.test(e.shortPath));
	write ??=
		api.find((e) => e.riskLevel === 'write' || e.riskLevel === 'destructive') ??
		api.find((e) => /^(create|post|update|delete|send)/i.test(e.shortPath));

	return {
		read,
		write,
		readArgs: read && readOverride?.args ? readOverride.args : undefined,
		writeArgs: write && writeOverride?.args ? writeOverride.args : undefined,
		readTitle: readOverride?.title,
		writeTitle: writeOverride?.title,
	};
}

function resolveRecommendedAuth(
	authTypes: string[],
	defaultAuthType: string | undefined,
	recommendedFromYaml: string | undefined,
): string | undefined {
	if (recommendedFromYaml && authTypes.includes(recommendedFromYaml)) {
		return recommendedFromYaml;
	}
	if (authTypes.includes('managed')) return 'managed';
	if (defaultAuthType && authTypes.includes(defaultAuthType)) {
		return defaultAuthType;
	}
	return authTypes[0];
}

function findApiExample(
	apiExamples: PluginDocsFile['apiExamples'],
	shortPath: string,
) {
	if (!apiExamples) return;
	if (Object.hasOwn(apiExamples, shortPath)) return apiExamples[shortPath];
	const target = shortPath.toLowerCase();
	const key = Object.keys(apiExamples).find((k) => k.toLowerCase() === target);
	return key === undefined ? undefined : apiExamples[key];
}

function formatTenantApiCall(
	pluginId: string,
	shortPath: string,
	args: Record<string, unknown> | undefined,
	apiExamples: PluginDocsFile['apiExamples'],
	credentialFree = false,
): string {
	const entry = findApiExample(apiExamples, shortPath);
	const callArgs = formatApiEndpointCallArgs(entry, args);
	if (credentialFree)
		return `await corsair.${pluginId}.api.${shortPath}(${callArgs});`;
	// Raw API examples may read through corsair before updating a record.
	// Bind that identifier locally without rewriting strings inside the expression.
	if (
		!args &&
		normalizeApiExampleEntry(entry).call &&
		/\bcorsair\b/.test(callArgs)
	) {
		return `const tenant = corsair.withTenant('acme');
{
    const corsair = tenant;
    await corsair.${pluginId}.api.${shortPath}(${callArgs});
}`;
	}
	return `const tenant = corsair.withTenant('acme');\nawait tenant.${pluginId}.api.${shortPath}(${callArgs});`;
}

function pluginFactorySnippet(
	exportKey: string,
	authType: string | undefined,
	defaultAuthType: string | undefined,
	indent = '',
	factoryOptions?: Record<string, unknown>,
): string {
	const opts: Record<string, unknown> = { ...(factoryOptions ?? {}) };
	if (authType && authType !== defaultAuthType) {
		opts.authType = authType;
	}
	if (Object.keys(opts).length === 0) {
		return `${indent}${exportKey}()`;
	}
	const entries = Object.entries(opts);
	const pad = `${indent}\t`;
	const lines = entries.map(([k, v]) => {
		if (typeof v === 'string') {
			return `${pad}${formatExampleKey(k)}: ${quoted(v)},`;
		}
		if (typeof v === 'number' || typeof v === 'boolean') {
			return `${pad}${k}: ${String(v)},`;
		}
		if (v === null) return `${pad}${k}: null,`;
		return `${pad}${k}: ${JSON.stringify(v)},`;
	});
	return `${indent}${exportKey}({\n${lines.join('\n')}\n${indent}})`;
}

function authTabLabel(
	authType: string,
	recommendedAuth: string | undefined,
): string {
	const base = authTypeHumanLabel(authType);
	if (recommendedAuth && authType === recommendedAuth) {
		return `${base} (Recommended)`;
	}
	return base;
}

/** Nest `messages.message` into a webhookHooks object tree with an after handler. */
function formatWebhookHookSnippet(
	exportKey: string,
	shortPath: string,
	afterBody: string,
): string {
	const segments = shortPath.split('.').filter(Boolean);
	if (segments.length === 0) {
		return `${exportKey}({\n    webhookHooks: {},\n})`;
	}
	const lines: string[] = [`${exportKey}({`, `    webhookHooks: {`];
	for (let i = 0; i < segments.length; i++) {
		lines.push(`${'    '.repeat(i + 2)}${segments[i]}: {`);
	}
	lines.push(
		`${'    '.repeat(segments.length + 2)}after: async (ctx, result) => {`,
	);
	for (const line of afterBody.trim().split('\n')) {
		lines.push(
			line.length === 0 ? '' : `${'    '.repeat(segments.length + 3)}${line}`,
		);
	}
	lines.push(`${'    '.repeat(segments.length + 2)}}`);
	for (let i = segments.length - 1; i >= 0; i--) {
		lines.push(`${'    '.repeat(i + 2)}},`);
	}
	lines.push(`    },`, `})`);
	return lines.join('\n');
}

function credentialFreeProblem(
	pluginId: string,
	docsConfig: PluginDocsFile,
	data: PluginDocsIntrospection,
	authTypes: readonly string[],
	defaultAuthType: string | undefined,
	hasGetCredentials: boolean,
): string | undefined {
	if (docsConfig.credentialFree !== true) return;
	if (
		authTypes.length ||
		defaultAuthType ||
		docsConfig.recommendedAuth ||
		docsConfig.connect ||
		hasGetCredentials ||
		data.db.length ||
		data.webhooks.length
	) {
		return `Conflicting credential-free setup for ${pluginId}. Check auth, storage and webhook configuration.`;
	}
}

export function buildMainMdx(opts: {
	pluginId: string;
	title: string;
	exportKey: string;
	npmPackageName: string;
	frontmatterDescription: string;
	data: PluginDocsIntrospection;
	authTypes: string[];
	defaultAuthType: string | undefined;
	docsConfig: PluginDocsFile;
	hasGetCredentials: boolean;
	/** `<Warning>` block for a deprecated plugin, or ''. */
	deprecationWarning: string;
	/** How many operations a sign-in has in place of `data.api`, when it does. */
	signInCount?: number;
}): string {
	const {
		pluginId,
		title,
		exportKey,
		npmPackageName,
		frontmatterDescription,
		data,
		authTypes,
		defaultAuthType,
		docsConfig,
		hasGetCredentials,
		deprecationWarning,
		signInCount,
	} = opts;

	const base = `/plugins/${pluginId}`;
	const recommendedAuth = resolveRecommendedAuth(
		authTypes,
		defaultAuthType,
		docsConfig.recommendedAuth?.trim(),
	);
	const authOrdered = sortAuthTypesForTabs(authTypes, recommendedAuth);
	const credentialFree = docsConfig.credentialFree === true;
	const problem = credentialFreeProblem(
		pluginId,
		docsConfig,
		data,
		authTypes,
		defaultAuthType,
		hasGetCredentials,
	);
	if (problem) throw new Error(problem);
	const {
		read: exRead,
		write: exWrite,
		readArgs,
		writeArgs,
		readTitle,
		writeTitle,
	} = pickExampleEndpoints(data.api, docsConfig.examples);

	const intro = `Use **${title}** through Corsair: one client, typed API calls${
		data.db.length > 0 ? ', local DB sync' : ''
	}${data.webhooks.length > 0 ? ', and incoming webhooks' : ''}.`;

	const overviewNote = docsConfig.overviewNote?.trim();

	const bullets: string[] = [];
	if (data.api.length > 0) {
		const free = data.api.filter(
			(ep) => !needsKey(docsConfig.connect, ep.shortPath),
		).length;
		bullets.push(
			`${data.api.length} typed API operations${signInCount ? ' with an API key' : ''}${
				free === 0
					? ''
					: free === data.api.length
						? ', all of them without a key'
						: `, ${free} of them without a key`
			}`,
		);
	}
	if (signInCount) {
		bullets.push(
			`${signInCount} [other operations](${base}/sign-in) with a sign-in, which reaches ${title}'s MCP server`,
		);
	}
	if (data.db.length > 0) {
		const names = data.db.map((e) => `\`${e.entityName}\``).slice(0, 6);
		const more =
			data.db.length > names.length
				? `, and ${data.db.length - names.length} more`
				: '';
		bullets.push(
			`${data.db.length} synced entit${data.db.length === 1 ? 'y' : 'ies'} (${names.join(', ')}${more}) for fast \`.search()\` / \`.list()\``,
		);
	}
	if (data.webhooks.length > 0) {
		bullets.push(`${data.webhooks.length} incoming webhook event types`);
	}
	if (bullets.length === 0) {
		bullets.push('Typed integration through the Corsair client');
	}

	const factoryOptions = docsConfig.factory?.options;
	const factoryNote = escapeMdxText(docsConfig.factory?.note?.trim());
	const sharedNote =
		factoryNote && authOrdered.length > 1 ? `${factoryNote}\n\n` : '';

	const setupPluginCall = pluginFactorySnippet(
		exportKey,
		// The examples below are the key's operations, which a sign-in may not have.
		signInCount ? 'api_key' : recommendedAuth,
		defaultAuthType,
		'\t\t',
		factoryOptions,
	);

	const credentialsLink = hasGetCredentials
		? `\n\nProvider walkthrough: [Get Credentials](${base}/get-credentials).`
		: '';

	const authTabs =
		authOrdered.length === 0
			? hasGetCredentials
				? `Follow [Get Credentials](${base}/get-credentials) if you need help obtaining keys from the provider.`
				: `Auth methods depend on how you configure \`${exportKey}({ ... })\` — check the plugin source \`*PluginOptions\` type.`
			: `<Tabs>
${authOrdered
	.map((t) => {
		const label = authTabLabel(t, recommendedAuth);
		const custom =
			t === 'managed' || t === 'oauth_2'
				? docsConfig.authInstructions?.[t]?.trim()
				: undefined;
		// A leading > is a Markdown quote. Hold it back from the escaping, which still covers every other >.
		const note = custom
			? escapeMdxText(
					custom.replace(/^(?:> ?)+/gm, (quote) =>
						quote.replaceAll('>', '\uE000'),
					),
				).replaceAll('\uE000', '>')
			: authTypeCredentialInstructions(t, title, base, docsConfig.connect);
		const callSnippet = pluginFactorySnippet(
			exportKey,
			t,
			defaultAuthType,
			'',
			factoryOptions,
		);
		const extraNote =
			factoryNote && authOrdered.length === 1 ? `\n\n${factoryNote}` : '';
		return `<Tab title="${escapeAttr(label)}">

${note}${credentialsLink}${extraNote}

\`\`\`ts
${callSnippet}
\`\`\`

More: [${authTypeHumanLabel(t)}](${authConceptPath(t)})

</Tab>`;
	})
	.join('\n')}
</Tabs>`;

	const connectNote = `Mint a connect link and send the tenant to it. Hub hosts the page and delivers the result to your app — see [Connect / OAuth](/management/connect).`;

	const exampleRead = exRead
		? `\`\`\`ts
${formatTenantApiCall(pluginId, exRead.shortPath, readArgs, docsConfig.apiExamples, credentialFree)}
\`\`\`
`
		: '_No read-style endpoint inferred; pick any operation from the [API](' +
			base +
			'/api) reference._\n';

	const exampleWrite = exWrite
		? `**${writeTitle ?? '`' + exWrite.shortPath + '`'}**

\`\`\`ts
${formatTenantApiCall(pluginId, exWrite.shortPath, writeArgs, docsConfig.apiExamples, credentialFree)}
\`\`\`


`
		: '';

	const readHeading =
		readTitle ?? (exRead ? `\`${exRead.shortPath}\`` : 'Read');

	// DB section
	let dbSection = '';
	if (data.db.length > 0) {
		const dbEx = docsConfig.dbExample;
		const entity =
			dbEx?.entity &&
			data.db.find((e) => e.entityName === dbEx.entity)?.entityName;
		if (entity) {
			const searchArgs: Record<string, unknown> = {};
			if (dbEx?.data && Object.keys(dbEx.data).length > 0) {
				searchArgs.data = dbEx.data;
			} else {
				searchArgs.data = {};
			}
			if (dbEx?.limit !== undefined) {
				searchArgs.limit = dbEx.limit;
			} else {
				searchArgs.limit = 50;
			}
			const note =
				dbEx?.note?.trim() ||
				`Query synced \`${entity}\` rows without hitting the live API.`;
			dbSection = `## Query synced data

${note}

\`\`\`ts
const tenant = corsair.withTenant('acme');
const rows = await tenant.${pluginId}.db.${entity}.search(${formatExampleArgs(searchArgs)});
\`\`\`

Synced entities: ${data.db.map((e) => `\`${e.entityName}\``).join(', ')}. See [Database](${base}/database) for filters and operators.

`;
		} else {
			dbSection = `## Query synced data

Synced entities support \`tenant.${pluginId}.db.<entity>.search()\` and \`.list()\`: ${data.db.map((e) => `\`${e.entityName}\``).join(', ')}.

See [Database](${base}/database) for filters and operators.

`;
		}
	}

	// Webhooks section
	let webhooksSection = '';
	if (data.webhooks.length > 0) {
		const whEx = docsConfig.exampleWebhook;
		const matched = whEx?.path
			? findWebhookByShortPath(data.webhooks, pluginId, whEx.path.trim())
			: undefined;
		if (matched && whEx) {
			const shortPath = matched.path.startsWith(`${pluginId}.webhooks.`)
				? matched.path.slice(`${pluginId}.webhooks.`.length)
				: whEx.path.trim();
			const afterBody = whEx.after?.trim() || `// handle ${shortPath}`;
			const note =
				whEx.note?.trim() ||
				`This plugin registers **${data.webhooks.length}** webhook event type${data.webhooks.length === 1 ? '' : 's'}. Example: \`${shortPath}\`.`;
			webhooksSection = `## Webhooks

${note}

\`\`\`ts
${formatWebhookHookSnippet(exportKey, shortPath, afterBody)}
\`\`\`

Mount your framework handler once (see [Frameworks](/frameworks/next)), then point the provider at that URL. Full event list: [Webhooks](${base}/webhooks). Concepts: [Webhooks](/concepts/webhooks), [Hooks](/concepts/hooks).

`;
		} else {
			webhooksSection = `## Webhooks

This plugin registers **${data.webhooks.length}** webhook event type${data.webhooks.length === 1 ? '' : 's'}. Configure the provider to POST to your Corsair HTTP handler, then use \`webhookHooks\` on the plugin factory.

See [Webhooks](${base}/webhooks) for every event path and payload shape, and [Webhooks concept](/concepts/webhooks) for routing.

`;
		}
	}

	const cards: string[] = [
		`  <Card title="API reference" href="${base}/api">
    Every \`${pluginId}.api.*\` operation with input and output types.
  </Card>`,
	];
	if (signInCount) {
		cards.push(`  <Card title="With a sign-in" href="${base}/sign-in">
    The operations ${title} has when it is connected with a sign-in.
  </Card>`);
	}
	if (data.db.length > 0) {
		cards.push(`  <Card title="Database" href="${base}/database">
    Synced entities, search filters, and operators.
  </Card>`);
	}
	if (data.webhooks.length > 0) {
		cards.push(`  <Card title="Webhooks" href="${base}/webhooks">
    Event paths, payloads, and \`webhookHooks\` examples.
  </Card>`);
	}
	if (!credentialFree)
		cards.push(`  <Card title="Connect / OAuth" href="/management/connect">
    createLink, Hub delivery, and tenant connect flows.
  </Card>`);
	cards.push(`  <Card title="Use with agents" href="/mcp-adapters/mcp-adapters">
    Expose this plugin's operations as MCP tools.
  </Card>`);
	if (hasGetCredentials) {
		cards.push(`  <Card title="Get credentials" href="${base}/get-credentials">
    Provider-console walkthrough for keys and OAuth apps.
  </Card>`);
	}

	const setup = credentialFree
		? `\`\`\`bash
pnpm add corsair ${npmPackageName}
\`\`\`

\`\`\`ts
import { createCorsair } from 'corsair';
import { ${exportKey} } from '${npmPackageName}';

export const corsair = createCorsair({
	plugins: [
${setupPluginCall},
	],
});
\`\`\``
		: `<Steps>

<Step title="Install">
<CodeGroup>
\`\`\`bash npm
npm install corsair ${npmPackageName} better-sqlite3
npm install --save-dev @types/better-sqlite3
\`\`\`
\`\`\`bash yarn
yarn add corsair ${npmPackageName} better-sqlite3
yarn add --dev @types/better-sqlite3
\`\`\`
\`\`\`bash pnpm
pnpm install corsair ${npmPackageName} better-sqlite3
pnpm install --save-dev @types/better-sqlite3
\`\`\`
\`\`\`bash bun
bun add corsair ${npmPackageName} better-sqlite3
bun add --dev @types/better-sqlite3
\`\`\`
</CodeGroup>

</Step>

<Step title="Add the plugin">
\`\`\`ts corsair.ts
import Database from 'better-sqlite3';
import { createCorsair } from 'corsair';
import { ${exportKey} } from '${npmPackageName}';

export const corsair = createCorsair({
	plugins: [
${setupPluginCall},
	],
	database: new Database('corsair.db'),
	kek: process.env.CORSAIR_KEK!,
	multiTenancy: true,
	hub: {
		projectApiKey: process.env.CORSAIR_API_KEY!,
		signingSecret: process.env.CORSAIR_SIGNING_SECRET!,
	},
});
\`\`\`

With \`multiTenancy: true\`, scope calls with \`corsair.withTenant(id)\`. See [Quick start](/quick-start) for KEK + Hub keys, and [Multi-tenancy](/concepts/multi-tenancy) for account isolation.

</Step>

<Step title="Choose authentication">
${sharedNote}${authTabs}

</Step>

<Step title="Connect a tenant">
${connectNote}

\`\`\`ts
const { connectUrl } = await corsair.manage.connect.createLink({
	plugin: '${pluginId}',
	tenantId: 'acme',
});
// redirect the user's browser to connectUrl
\`\`\`

</Step>

</Steps>`;
	return `---
${pageTitleFrontmatter(`${title} plugin`, 'Overview')}
description: ${yamlDoubleQuotedScalar(frontmatterDescription)}
---

${deprecationWarning ? `${deprecationWarning}\n` : ''}${intro}
${overviewNote ? `\n${escapeMdxText(overviewNote)}\n` : ''}
**What you get:**

${bullets.map((b) => `- ${b}`).join('\n')}

## Setup

${setup}

## Example API calls

**${readHeading}**

${exampleRead}

${exampleWrite}See the full list on the [API](${base}/api) page.

${dbSection}${webhooksSection}## What's next

<CardGroup cols={2}>
${cards.join('\n')}
</CardGroup>
`;
}

function escapeCell(s: string | undefined): string {
	if (!s) return '';
	return s
		.replace(/\\/g, '\\\\')
		.replace(/\|/g, '\\|')
		.replace(/\r?\n/g, '<br />');
}

/** Inline Zod→TS strings use `{ ... }` for objects; used to simplify table cells. */
function isObjectLikeType(type: string): boolean {
	return type.includes('{');
}

/**
 * Table "Type" column: primitives stay literal; object shapes become `object` /
 * `object[]`, member by member, so `{ … } | null` reads `object | null`.
 */
function tableTypeDisplay(type: string): string {
	const t = type.trim();
	if (!isObjectLikeType(t)) return type;
	const members = topLevelUnionMembers(t);
	if (members.length > 1) {
		return [...new Set(members.map(tableTypeDisplay))].join(' | ');
	}
	if (/\[\]\s*$/.test(t)) return 'object[]';
	return 'object';
}

function escapeAttr(s: string): string {
	return s.replace(/"/g, '&quot;');
}

function prettifyTypeBlock(type: string): string {
	const unit = '  ';
	let out = '';
	let depth = 0;
	let i = 0;
	const n = type.length;
	// Open brackets, innermost last. `broke` = the opener started a new line, so
	// its closer goes on its own line too. `<…>` (Record<K, V>) and `(…)` around a
	// scalar union (`(a | b)[]`) stay on one line; `(` before an object breaks.
	const open: { ch: string; broke: boolean }[] = [];

	const appendIndent = () => {
		out += unit.repeat(depth);
	};
	const skipSpace = () => {
		while (i < n && /\s/.test(type[i]!)) i += 1;
	};
	const nextNonSpace = (from: number): string | undefined => {
		let j = from;
		while (j < n && /\s/.test(type[j]!)) j += 1;
		return type[j];
	};

	while (i < n) {
		const ch = type[i]!;

		// Array suffix `[]` (e.g. `{ a: string }[]`) — keep on one line, not `}[\n]`
		if (ch === '[' && type[i + 1] === ']') {
			out += '[]';
			i += 2;
			skipSpace();
			continue;
		}

		if (ch === '<' || (ch === '(' && nextNonSpace(i + 1) !== '{')) {
			out += ch;
			open.push({ ch, broke: false });
			i += 1;
			skipSpace();
			continue;
		}

		if (ch === '{' || ch === '[' || ch === '(') {
			out += ch;
			open.push({ ch, broke: true });
			depth += 1;
			out += '\n';
			appendIndent();
			i += 1;
			skipSpace();
			continue;
		}

		if (ch === '>' || ch === '}' || ch === ']' || ch === ')') {
			const opener = open.pop();
			if (opener && !opener.broke) {
				out = out.replace(/[ \t]+$/g, '');
				out += ch;
				i += 1;
				skipSpace();
				continue;
			}
			depth = Math.max(0, depth - 1);
			out = out.replace(/[ \t]+$/g, '');
			if (!out.endsWith('\n')) out += '\n';
			appendIndent();
			out += ch;
			i += 1;
			skipSpace();
			continue;
		}

		if (ch === ',') {
			out += ',';
			if (open.at(-1)?.broke === false) {
				out += ' ';
			} else {
				out += '\n';
				appendIndent();
			}
			i += 1;
			skipSpace();
			continue;
		}

		if (ch === '|') {
			out = out.replace(/[ \t]+$/g, '');
			out += ' | ';
			i += 1;
			skipSpace();
			continue;
		}

		if (/\s/.test(ch)) {
			if (!out.endsWith(' ') && !out.endsWith('\n')) out += ' ';
			i += 1;
			continue;
		}

		out += ch;
		i += 1;
	}

	return out.trim();
}

/**
 * The full type, collapsed. Fenced as `text`, not `ts`: Mintlify highlights a
 * `ts` block with one colored span per token, which made these blocks ~78% of
 * a big API page's HTML (github/api/issues: 9.6 MB of content, 3.0 MB as
 * text). Googlebot reads only the first 2 MB of a page's HTML.
 */
function renderTypeAccordionItem(label: string, fullType: string): string {
	return `<Accordion title="${escapeAttr(`${label} full type`)}">

\`\`\`text
${capTypeBlock(prettifyTypeBlock(fullType))}
\`\`\`
</Accordion>`;
}

function titleCaseSegment(s: string): string {
	if (s.length === 0) return s;
	return s.charAt(0).toUpperCase() + s.slice(1);
}

function resourceTitle(resource: string): string {
	return resource
		.replace(/([a-z])([A-Z])/g, '$1 $2')
		.split(/[\s._]+/)
		.filter(Boolean)
		.map(titleCaseSegment)
		.join(' ');
}

function formatSchemaShape(
	shape: DocSchemaShape,
	kind: 'Input' | 'Output' | 'Payload',
	note?: string,
): string {
	const noteBlock = note ? `${escapeMdxText(note.trim())}\n\n` : '';
	if (shape.kind === 'inline') {
		if (!isObjectLikeType(shape.type)) {
			return `**${kind}:** \`${escapeCell(shape.type)}\`\n\n${noteBlock}`;
		}
		const display = tableTypeDisplay(shape.type);
		return `**${kind}:** \`${escapeCell(display)}\`

${noteBlock}<AccordionGroup>
${renderTypeAccordionItem(kind, shape.type)}
</AccordionGroup>

`;
	}
	if (shape.fields.length === 0) {
		return `**${kind}:** _empty object_\n\n${noteBlock}`;
	}
	const detailBlocks: string[] = [];
	const rows = shape.fields
		.map((f) => {
			if (isObjectLikeType(f.type)) {
				detailBlocks.push(renderTypeAccordionItem(f.key, f.type));
			}
			const cellType = tableTypeDisplay(f.type);
			return `| \`${escapeCell(f.key)}\` | \`${escapeCell(cellType)}\` | ${f.optional ? 'No' : 'Yes'} | ${escapeCell(escapeMdxText(f.description)) || '—'} |`;
		})
		.join('\n');
	const detailsSection =
		detailBlocks.length > 0
			? `<AccordionGroup>
${detailBlocks.join('\n\n')}
</AccordionGroup>

`
			: '';
	return `**${kind}**

| Name | Type | Required | Description |
|------|------|----------|-------------|
${rows}

${noteBlock}${detailsSection}
`;
}

function groupKey(shortPath: string): string {
	const i = shortPath.indexOf('.');
	return i === -1 ? shortPath : shortPath.slice(0, i);
}

function methodKey(shortPath: string): string {
	const i = shortPath.indexOf('.');
	return i === -1 ? shortPath : shortPath.slice(i + 1);
}

/** The examples from plugin-docs.yaml, and stand-in arguments for every other operation. */
function withStandIns(
	apiExamples: PluginDocsFile['apiExamples'],
	api: DocsApiEndpoint[],
	endpointSchemas: EndpointSchemas,
): PluginDocsFile['apiExamples'] {
	const examples = { ...apiExamples };
	for (const ep of api) {
		if (ep.input.kind !== 'object') continue;
		if (findApiExample(apiExamples, ep.shortPath) !== undefined) continue;
		examples[ep.shortPath] = {
			args: standInArgs(
				ep.input.fields,
				endpointSchemas?.[ep.shortPath]?.input,
			),
		};
	}
	return examples;
}

/** One operation's reference: heading, call, input and output. */
function renderApiEndpoint(
	pluginId: string,
	ep: DocsApiEndpoint,
	apiExamples: PluginDocsFile['apiExamples'],
	apiNotes: PluginDocsFile['apiNotes'],
	headingLevel: '##' | '###',
	connect: PluginDocsFile['connect'],
): string {
	const method = methodKey(ep.shortPath);
	const risk =
		ep.riskLevel !== undefined
			? `\n\n**Risk:** \`${ep.riskLevel}\`${ep.irreversible ? ' · **Irreversible**' : ''}${
					connect?.without_key
						? ` · **Key:** ${needsKey(connect, ep.shortPath) ? 'needed' : 'not needed'}`
						: ''
				}`
			: '';
	const desc = ep.description ? `\n\n${escapeMdxText(ep.description)}` : '';
	const [, ...pathParts] = ep.path.split('.');
	const callExpr = `corsair.${pluginId}.${pathParts.join('.')}`;
	const callArgs = formatApiEndpointCallArgs(
		findApiExample(apiExamples, ep.shortPath),
	);
	return [
		`${headingLevel} ${method}`,
		'',
		`\`${ep.shortPath}\`${desc}${risk}`,
		'',
		'```ts',
		`await ${callExpr}(${callArgs});`,
		'```',
		'',
		formatSchemaShape(ep.input, 'Input', apiNotes?.[ep.shortPath]),
		formatSchemaShape(ep.output, 'Output'),
		'---',
		'',
	].join('\n');
}

const API_INTRO_INFO = `<Info>
**New to Corsair?** See [API access](/concepts/api), [authentication](/concepts/auth), and [error handling](/concepts/error-handling).
</Info>`;

/**
 * `api.mdx` or `webhooks.mdx`, plus `api/<slug>.mdx` or `webhooks/<slug>.mdx`
 * pages when one page would be too big.
 */
type SplitDocsOutput = {
	index: string;
	pages: { slug: string; mdx: string }[];
};

/** Where a reference lives, and what its pages say above the operations. */
type ReferenceKind = {
	page: 'api' | 'sign-in';
	heading: string;
	sidebar: string;
	info: string;
	group: (name: string) => string;
};

const API_REFERENCE: ReferenceKind = {
	page: 'api',
	heading: 'API reference',
	sidebar: 'API',
	info: API_INTRO_INFO,
	group: resourceTitle,
};

/** On every generated sign-in page, and how the generator knows one as its own. */
const SIGN_IN_PAGE_SAYS =
	'which reaches its MCP server. Connected with an API key';

/** The operations a sign-in has in place of the ones in `api.mdx`. */
export const signInReference = (
	pluginId: string,
	title: string,
): ReferenceKind => ({
	page: 'sign-in',
	heading: 'operations with a sign-in',
	sidebar: 'With a sign-in',
	info: `<Info>
These operations work when ${escapeMdxText(title)} is connected with a **sign-in**, ${SIGN_IN_PAGE_SAYS}, it has the operations in the [API reference](/plugins/${pluginId}/api) instead.
</Info>`,
	group: (name) => (name === 'mcp' ? 'Tools' : resourceTitle(name)),
});

export function buildApiMdx(
	pluginId: string,
	title: string,
	data: PluginDocsIntrospection,
	apiExamples: PluginDocsFile['apiExamples'],
	apiNotes?: PluginDocsFile['apiNotes'],
	limits: ApiPageLimits = API_PAGE_LIMITS,
	splitLimits: ApiPageLimits = SPLIT_PAGE_LIMITS,
	connect?: PluginDocsFile['connect'],
	kind: ReferenceKind = API_REFERENCE,
): SplitDocsOutput {
	const byGroup = new Map<string, typeof data.api>();
	for (const ep of data.api) {
		const g = groupKey(ep.shortPath);
		if (!byGroup.has(g)) byGroup.set(g, []);
		byGroup.get(g)!.push(ep);
	}
	const groupNames = [...byGroup.keys()].sort((a, b) => a.localeCompare(b));
	for (const g of groupNames) {
		byGroup.get(g)!.sort((a, b) => a.shortPath.localeCompare(b.shortPath));
	}

	const apiDescriptionShort = `API reference for ${title}: every \`${pluginId}.api.*\` operation with input and output types.`;
	const apiDescription =
		kind.page === 'sign-in'
			? `Every operation ${title} has in Corsair when it is connected with a sign-in, with input and output types.`
			: fitDescription(
					`API reference for the ${title} plugin in Corsair: every \`${pluginId}.api.*\` operation with its input and output types, taken from the plugin's Zod schemas.`,
					apiDescriptionShort,
				);

	const sections: string[] = [];
	for (const g of groupNames) {
		sections.push(`## ${kind.group(g)}`);
		sections.push('');
		for (const ep of byGroup.get(g)!) {
			sections.push(
				renderApiEndpoint(pluginId, ep, apiExamples, apiNotes, '###', connect),
			);
		}
	}
	const onePage = `---
${pageTitleFrontmatter(`${title} ${kind.heading}`, kind.sidebar)}
description: ${yamlDoubleQuotedScalar(apiDescription)}
---

${kind.info}

${sections.join('\n')}
`;
	if (fitsOnePage(onePage, limits)) {
		return { index: onePage, pages: [] };
	}

	// Too big for one page: an index that lists every operation, and a page per
	// resource. Operations sit under `##` there, since the page is the resource.
	const endpointByKey = new Map<string, DocsApiEndpoint>();
	// The limits count operations only; leave room for each page's
	// frontmatter and intro so the whole page stays under them.
	const pageLimits: ApiPageLimits = {
		maxLines: splitLimits.maxLines - 100,
		maxHtmlBytes: splitLimits.maxHtmlBytes - 20_000,
	};
	const plan = planApiPages(
		groupNames.flatMap((g) =>
			byGroup.get(g)!.map((ep) => {
				endpointByKey.set(`${g}\u0000${methodKey(ep.shortPath)}`, ep);
				return {
					group: g,
					method: methodKey(ep.shortPath),
					text: renderApiEndpoint(
						pluginId,
						ep,
						apiExamples,
						apiNotes,
						'##',
						connect,
					),
				};
			}),
		),
		pageLimits,
	);
	const base = `/plugins/${pluginId}/${kind.page}`;

	const pages = plan.map((page) => {
		const resource = kind.group(page.group);
		const partNote =
			page.parts > 1 ? `, part ${page.part} of ${page.parts}` : '';
		const sidebar =
			page.parts > 1 ? `${resource} (${page.part}/${page.parts})` : resource;
		const count = page.sections.length;
		const shortPathOf = (s: ApiDocSection) =>
			endpointByKey.get(`${s.group}\u0000${s.method}`)!.shortPath;
		const range =
			page.parts > 1
				? `This part has \`${shortPathOf(page.sections[0]!)}\` to \`${shortPathOf(page.sections.at(-1)!)}\`. `
				: '';
		const description = fitDescription(
			`${title} API reference for ${resource}${partNote}: ${count} \`${pluginId}.api.*\` operation${count === 1 ? '' : 's'} with input and output types.`,
			`${title} API: ${resource}${partNote}.`,
		);
		return {
			slug: page.slug,
			mdx: `---
${pageTitleFrontmatter(`${title} API: ${resource}${partNote}`, sidebar)}
description: ${yamlDoubleQuotedScalar(description)}${noindexFrontmatter(pluginId, 'api-resource')}
---

<Info>
${range}Part of the [${escapeMdxText(title)} API reference](${base}), which lists every operation. **New to Corsair?** See [API access](/concepts/api), [authentication](/concepts/auth), and [error handling](/concepts/error-handling).
</Info>
${kind.page === 'sign-in' ? `\n${kind.info}\n` : ''}
${page.sections.map((s) => s.text).join('\n')}
`,
		};
	});

	// Every operation with a link to its section, and where it lives.
	type IndexRow = { ep: DocsApiEndpoint; href: string };
	const rowsByGroup = new Map<string, IndexRow[]>();
	for (const page of plan) {
		const anchors = pageAnchors(page.sections.map((s) => s.method));
		const rows = rowsByGroup.get(page.group) ?? [];
		page.sections.forEach((s, i) => {
			rows.push({
				ep: endpointByKey.get(`${s.group}\u0000${s.method}`)!,
				href: `${base}/${page.slug}#${anchors[i]}`,
			});
		});
		rowsByGroup.set(page.group, rows);
	}
	const resourceLinks = (g: string): string => {
		const groupPages = plan.filter((p) => p.group === g);
		return groupPages.length === 1
			? `[${escapeMdxText(kind.group(g))}](${base}/${groupPages[0]!.slug})`
			: groupPages.map((p) => `[part ${p.part}](${base}/${p.slug})`).join(', ');
	};

	// The index has to fit the same limits. The fullest layout that fits wins:
	// a table of every operation with its risk and summary, then every
	// operation as a bare link, then one row per resource.
	const layouts: { intro: string; body: () => string[] }[] = [
		{
			intro: 'The tables below list every operation and link to its reference.',
			body: () =>
				groupNames.flatMap((g) => [
					`## ${kind.group(g)}`,
					'',
					`Reference: ${resourceLinks(g)}`,
					'',
					'| Operation | Risk | Summary |',
					'|-----------|------|---------|',
					...rowsByGroup.get(g)!.map(({ ep, href }) => {
						const risk =
							ep.riskLevel !== undefined
								? `\`${ep.riskLevel}\`${ep.irreversible ? ' · irreversible' : ''}`
								: '—';
						const summary =
							escapeCell(escapeMdxText(shortSummary(ep.description))) || '—';
						return `| [\`${escapeCell(ep.shortPath)}\`](${href}) | ${risk} | ${summary} |`;
					}),
					'',
				]),
		},
		{
			intro:
				'Each resource below lists its operations, linked to their reference.',
			body: () =>
				groupNames.flatMap((g) => [
					`## ${kind.group(g)}`,
					'',
					`Reference: ${resourceLinks(g)}`,
					'',
					rowsByGroup
						.get(g)!
						.map(({ ep, href }) => `[\`${methodKey(ep.shortPath)}\`](${href})`)
						.join(' · '),
					'',
				]),
		},
		{
			intro: 'The table below links each resource’s reference page.',
			body: () => [
				'| Resource | Operations | Reference |',
				'|----------|-----------:|-----------|',
				...groupNames.map(
					(g) =>
						`| ${escapeCell(escapeMdxText(kind.group(g)))} | ${rowsByGroup.get(g)!.length} | ${resourceLinks(g)} |`,
				),
				'',
			],
		},
	];
	const opCount = data.api.length;
	const indexPage = (layout: (typeof layouts)[number]) => `---
${pageTitleFrontmatter(`${title} ${kind.heading}`, kind.sidebar)}
description: ${yamlDoubleQuotedScalar(apiDescription)}
---

${kind.info}

${title} has ${opCount.toLocaleString('en-US')} operations, too many for one page, so each resource has its own page. ${layout.intro}

${layout.body().join('\n')}`;
	const index =
		layouts.map(indexPage).find((page) => fitsOnePage(page, limits)) ??
		indexPage(layouts.at(-1)!);

	return { index, pages };
}

function buildDbMdx(
	pluginId: string,
	title: string,
	data: PluginDocsIntrospection,
): string {
	// A plugin without schema entities only makes live API calls: say so
	// instead of pointing readers at `.db.<entity>.search()` paths that do not
	// exist.
	if (data.db.length === 0) {
		const description = fitDescription(
			`The ${title} plugin in Corsair returns live API data and stores no local entities, so there is nothing to search locally.`,
			`${title} returns live API data and stores no local entities.`,
		);
		return `---
${pageTitleFrontmatter(`${title} database`, 'Database')}
description: ${yamlDoubleQuotedScalar(description)}${noindexFrontmatter(pluginId, 'database')}
---

No local \`.search()\` operations are available for ${title}. To read its data, call the [API operations](/plugins/${pluginId}/api), which return what ${title} has at that moment.

<Info>
**New to Corsair?** See [database operations](/concepts/database), [data synchronization](/concepts/integrations), and [multi-tenancy](/concepts/multi-tenancy).
</Info>
`;
	}

	const blocks: string[] = [];
	for (const ent of data.db) {
		const filterRows = ent.filters
			.map(
				(f) =>
					`| \`${escapeCell(f.field)}\` | \`${f.type}\` | ${escapeCell(f.operators.join(', '))} |`,
			)
			.join('\n');
		blocks.push(`## ${resourceTitle(ent.entityName)}`);
		blocks.push('');
		blocks.push(`Path: \`${ent.path}\``);
		blocks.push('');
		blocks.push(
			'```ts',
			`const rows = await corsair.${pluginId}.db.${ent.entityName}.search({`,
			`    data: { /* filters below */ },`,
			`    limit: 100,`,
			`    offset: 0,`,
			`});`,
			'```',
			'',
		);
		blocks.push('### Searchable filters');
		blocks.push('');
		blocks.push(
			'| Field | Type | Operators |',
			'|-------|------|-----------|',
			filterRows,
			'',
		);
		blocks.push(
			'_Every `.search()` also accepts `limit` and `offset` for pagination. `.list()` is available on the same path without the `.search` suffix in code — see [database operations](/concepts/database)._',
			'',
			'---',
			'',
		);
	}

	const dbDescription = fitDescription(
		`${title} local sync in Corsair: the entities stored in your database, the \`.search()\` filters each one accepts, and the filter operators.`,
		`${title} local sync: searchable entities, \`.search()\` filters, and operators.`,
	);
	return `---
${pageTitleFrontmatter(`${title} database`, 'Database')}
description: ${yamlDoubleQuotedScalar(dbDescription)}${noindexFrontmatter(pluginId, 'database')}
---

The ${title} plugin syncs data locally. Use \`corsair.${pluginId}.db.<entity>.search({ data, limit?, offset? })\` with the filters listed per entity.

<Info>
**New to Corsair?** See [database operations](/concepts/database), [data synchronization](/concepts/integrations), and [multi-tenancy](/concepts/multi-tenancy).
</Info>

${blocks.join('\n')}
`;
}

export function buildWebhooksMdx(
	pluginId: string,
	title: string,
	data: PluginDocsIntrospection,
	limits: ApiPageLimits = API_PAGE_LIMITS,
	splitLimits: ApiPageLimits = SPLIT_PAGE_LIMITS,
): SplitDocsOutput {
	// Jira and Jira Service Management recognize overlapping issue events.
	const route =
		pluginId === 'jira' || pluginId === 'jiraservicemanagement'
			? `, { plugin: '${pluginId}' }`
			: '';
	const handlerPath = route ? 'api/webhook/' + pluginId : 'api/webhook';
	const routingNote = route
		? `Use a dedicated endpoint for ${title}. Set its subscription URL to \`/${handlerPath}\` on your server. Jira and Jira Service Management can send the same issue events, so give each its own URL and select the plugin from the route.

Keep an existing shared endpoint on \`processWebhook(corsair, headers, body, query)\` so Corsair can dispatch deliveries to all configured plugins.\n\n`
		: '';
	const accountRoute =
		pluginId === 'jiraservicemanagement'
			? `
### Multiple service desk accounts

The tenant-only handler above assumes one account per tenant. With multiple accounts, configure a separate route and unique signing secret for each subscription. Enable \`multiTenancy\` and \`multiAccount\`. Replace the block from \`const query\` through \`const result\` in the handler above. Give each route its own pair of server environment variables by changing the \`JSM_\` prefix for each subscription. Set \`JSM_ACCOUNT_ID\` to the Corsair account row ID. Never accept an account or tenant override from the request.

\`\`\`ts
const tenantId = process.env.JSM_TENANT_ID?.trim();
const accountId = process.env.JSM_ACCOUNT_ID?.trim();
if (!tenantId || !accountId) {
    return Response.json({ success: false }, { status: 503 });
}
const body = await request.text();
const result = await processWebhook(corsair, headers, body, { tenantId }, {
    plugin: 'jiraservicemanagement', accountId, accountRequired: true,
});
\`\`\`

Keep the response handling above. If the account is disconnected, the handler refuses delivery instead of choosing another account.
`
			: '';
	const entries = data.webhooks
		.map((wh) => {
			const shortPath = wh.path.replace(`${pluginId}.webhooks.`, '');
			const segments = shortPath.split('.').filter(Boolean);
			return { wh, shortPath, segments };
		})
		.sort((a, b) => a.shortPath.localeCompare(b.shortPath));
	type WebhookEntry = (typeof entries)[number];

	const byGroup = new Map<string, typeof entries>();
	for (const entry of entries) {
		const group = entry.segments[0] ?? entry.shortPath;
		if (!byGroup.has(group)) byGroup.set(group, []);
		byGroup.get(group)!.push(entry);
	}
	const groupNames = [...byGroup.keys()].sort((a, b) => a.localeCompare(b));

	const eventLabel = (entry: WebhookEntry): string =>
		entry.segments.length > 1
			? entry.segments.slice(1).map(resourceTitle).join(' · ')
			: resourceTitle(entry.shortPath);

	/** One event's reference: heading, path, payload, response and hook example. */
	const renderEvent = (entry: WebhookEntry, headingLevel: '##' | '###') => {
		const lines: string[] = [];
		lines.push(`${headingLevel} ${eventLabel(entry)}`);
		lines.push('');
		lines.push(`\`${entry.shortPath}\``);
		lines.push('');
		// Escaped like API descriptions: `{channel_id}` or `<hook>` in raw text
		// is an MDX expression or tag (woocommerce's page failed to build).
		if (entry.wh.description) {
			lines.push(escapeMdxText(entry.wh.description), '');
		}
		lines.push(formatSchemaShape(entry.wh.payload, 'Payload'));
		if (entry.wh.responseType) {
			const rt = entry.wh.responseType;
			if (isObjectLikeType(rt)) {
				lines.push('<AccordionGroup>');
				lines.push(renderTypeAccordionItem('Response data', rt));
				lines.push('</AccordionGroup>');
				lines.push('');
			} else {
				lines.push(`**Response \`data\`:** \`${escapeCell(rt)}\`\n\n`);
			}
		}
		lines.push('**`webhookHooks` example**');
		lines.push('');
		lines.push('```ts');
		lines.push(entry.wh.usageExample);
		lines.push('```');
		lines.push('');
		lines.push('---');
		lines.push('');
		return lines.join('\n');
	};

	type WebhookTreeNode = {
		children: Map<string, WebhookTreeNode>;
		shortPath?: string;
	};

	const treeRoot: WebhookTreeNode = { children: new Map() };
	for (const entry of entries) {
		let node = treeRoot;
		for (const segment of entry.segments) {
			if (!node.children.has(segment)) {
				node.children.set(segment, { children: new Map() });
			}
			node = node.children.get(segment)!;
		}
		node.shortPath = entry.shortPath;
	}

	/** The event tree; with `hrefOf`, each event links to its reference. */
	const webhookMap = (hrefOf?: (shortPath: string) => string): string => {
		const lines: string[] = [];
		const renderTree = (node: WebhookTreeNode, depth: number): void => {
			const keys = [...node.children.keys()].sort((a, b) => a.localeCompare(b));
			for (const key of keys) {
				const child = node.children.get(key)!;
				const indent = '  '.repeat(depth);
				if (child.shortPath) {
					const name = hrefOf
						? `[\`${key}\`](${hrefOf(child.shortPath)})`
						: `\`${key}\``;
					lines.push(`${indent}- ${name} (\`${child.shortPath}\`)`);
				} else {
					lines.push(`${indent}- \`${key}\``);
				}
				renderTree(child, depth + 1);
			}
		};
		renderTree(treeRoot, 0);
		return lines.join('\n');
	};

	const whDescription = fitDescription(
		`${title} incoming webhooks in Corsair: the event paths to subscribe to, the payload each event carries, and the response data.`,
		`${title} incoming webhooks: event paths, payloads, and response data.`,
	);
	const page = (map: string, events: string) => `---
${pageTitleFrontmatter(`${title} webhooks`, 'Webhooks')}
description: ${yamlDoubleQuotedScalar(whDescription)}${noindexFrontmatter(pluginId, 'webhooks')}
---

The ${title} plugin handles incoming webhooks. Point your provider’s subscription URL at your Corsair HTTP handler (see [Overview](/plugins/${pluginId}/overview) for setup context and the exact URL shape).

<Info>
**New to Corsair?** See [webhooks](/concepts/webhooks) and [hooks](/concepts/hooks).
</Info>

## Webhook map

${map}

## HTTP handler setup

${routingNote}\`\`\`ts app/${handlerPath}/route.ts
import { processWebhook } from "corsair";
import { corsair } from "@/server/corsair";

export async function POST(request: Request) {
    const headers = Object.fromEntries(request.headers);
    // With multiTenancy, give each tenant its own URL (/${handlerPath}?tenantId=acme):
    // the query says whose account, secret and hooks handle the delivery.
    const query = Object.fromEntries(new URL(request.url).searchParams);
    // The raw text, not request.json(): signatures are checked over the exact bytes sent.
    const body = await request.text();
    const result = await processWebhook(corsair, headers, body, query${route});
    if (!result.plugin) {
        return Response.json({ success: false }, { status: 404 });
    }
    // Preserve explicit refusals such as 401. A refusal without a status defaults to 400.
    const status =
        result.response?.success === false ? (result.response.statusCode ?? 400) : 200;${
					pluginId === 'iterable'
						? `
    // Iterable retries 503 but does not retry 500.
    const deliveryStatus = status === 500 ? 503 : status;`
						: ''
				}
    return Response.json(result.response ?? { success: true }, {
        ${pluginId === 'iterable' ? 'status: deliveryStatus,' : 'status,'}
        headers: result.responseHeaders,
    });
}
\`\`\`
${accountRoute}
## Events

${events}
`;

	const blocks: string[] = [];
	for (const group of groupNames) {
		blocks.push(`## ${resourceTitle(group)}`);
		blocks.push('');
		for (const entry of byGroup.get(group)!) {
			blocks.push(renderEvent(entry, '###'));
		}
	}
	const onePage = page(webhookMap(), blocks.join('\n'));
	if (fitsOnePage(onePage, limits)) {
		return { index: onePage, pages: [] };
	}

	// Too big for one page (the same payload types repeat for every event): the
	// map and handler setup stay here, and each group of events gets a page,
	// with its events under `##`.
	const pageLimits: ApiPageLimits = {
		maxLines: splitLimits.maxLines - 100,
		maxHtmlBytes: splitLimits.maxHtmlBytes - 20_000,
	};
	const entryByKey = new Map<string, WebhookEntry>();
	const plan = planApiPages(
		groupNames.flatMap((g) =>
			byGroup.get(g)!.map((entry) => {
				entryByKey.set(`${g}\u0000${entry.shortPath}`, entry);
				return {
					group: g,
					method: entry.shortPath,
					text: renderEvent(entry, '##'),
				};
			}),
		),
		pageLimits,
	);
	const base = `/plugins/${pluginId}/webhooks`;

	const hrefByPath = new Map<string, string>();
	const pages = plan.map((p) => {
		const group = resourceTitle(p.group);
		const pageEntries = p.sections.map(
			(s) => entryByKey.get(`${s.group}\u0000${s.method}`)!,
		);
		const anchors = pageAnchors(pageEntries.map(eventLabel));
		pageEntries.forEach((entry, i) => {
			hrefByPath.set(entry.shortPath, `${base}/${p.slug}#${anchors[i]}`);
		});
		const partNote = p.parts > 1 ? `, part ${p.part} of ${p.parts}` : '';
		const sidebar = p.parts > 1 ? `${group} (${p.part}/${p.parts})` : group;
		const range =
			p.parts > 1
				? `This part has \`${pageEntries[0]!.shortPath}\` to \`${pageEntries.at(-1)!.shortPath}\`. `
				: '';
		const count = pageEntries.length;
		const description = fitDescription(
			`${title} webhooks for ${group}${partNote}: ${count} event${count === 1 ? '' : 's'} with payload and response types.`,
			`${title} webhooks: ${group}${partNote}.`,
		);
		return {
			slug: p.slug,
			mdx: `---
${pageTitleFrontmatter(`${title} webhooks: ${group}${partNote}`, sidebar)}
description: ${yamlDoubleQuotedScalar(description)}${noindexFrontmatter(pluginId, 'webhooks-group')}
---

<Info>
${range}Part of the [${escapeMdxText(title)} webhooks reference](${base}), which has the map of every event and the HTTP handler setup. **New to Corsair?** See [webhooks](/concepts/webhooks) and [hooks](/concepts/hooks).
</Info>

${p.sections.map((s) => s.text).join('\n')}
`,
		};
	});

	const groupLinks = (g: string): string => {
		const groupPages = plan.filter((p) => p.group === g);
		return groupPages.length === 1
			? `[${escapeMdxText(resourceTitle(g))}](${base}/${groupPages[0]!.slug})`
			: groupPages.map((p) => `[part ${p.part}](${base}/${p.slug})`).join(', ');
	};
	const eventCount = entries.length;
	const index = page(
		webhookMap((shortPath) => hrefByPath.get(shortPath)!),
		[
			`${title} has ${eventCount.toLocaleString('en-US')} webhook events, too many for one page, so they are on the pages below, by group. The map above links every event to its reference.`,
			'',
			'| Group | Events | Reference |',
			'|-------|-------:|-----------|',
			...groupNames.map(
				(g) =>
					`| ${escapeCell(escapeMdxText(resourceTitle(g)))} | ${byGroup.get(g)!.length} | ${groupLinks(g)} |`,
			),
		].join('\n'),
	);
	return { index, pages };
}

/**
 * Writes `<dir>/<slug>.mdx` for a split API or webhooks reference and removes
 * pages a previous run left there (a resource renamed or merged back, or the
 * whole reference fitting on one page again).
 */
function writeSubpages(
	dir: string,
	pages: { slug: string; mdx: string }[],
): void {
	const keep = new Set(pages.map((p) => `${p.slug}.mdx`));
	if (existsSync(dir)) {
		for (const f of readdirSync(dir)) {
			if (f.endsWith('.mdx') && !keep.has(f)) unlinkSync(join(dir, f));
		}
		if (pages.length === 0 && readdirSync(dir).length === 0) {
			rmdirSync(dir);
		}
	}
	if (pages.length === 0) return;
	mkdirSync(dir, { recursive: true });
	for (const p of pages) {
		writeFileSync(join(dir, `${p.slug}.mdx`), p.mdx, 'utf8');
	}
}

function pluginMdxExists(pluginDir: string, basename: string): boolean {
	return existsSync(join(pluginDir, `${basename}.mdx`));
}

/**
 * Ordered list of MDX basenames for docs.json / Mintlify sidebar (matches on-disk names,
 * including legacy `main` / `api-endpoints` until regenerated).
 */
function orderedPluginPageBasenames(pluginDir: string): string[] {
	const out: string[] = [];
	const push = (b: string) => {
		if (pluginMdxExists(pluginDir, b) && !out.includes(b)) out.push(b);
	};

	if (pluginMdxExists(pluginDir, 'overview')) push('overview');
	else if (pluginMdxExists(pluginDir, 'main')) push('main');

	push('get-credentials');

	if (pluginMdxExists(pluginDir, 'api')) push('api');
	else if (pluginMdxExists(pluginDir, 'api-endpoints')) push('api-endpoints');

	push('sign-in');
	push('database');
	push('webhooks');

	const known = new Set([
		'overview',
		'main',
		'get-credentials',
		'api',
		'api-endpoints',
		'sign-in',
		'database',
		'webhooks',
	]);
	const rest = readdirSync(pluginDir)
		.filter((f) => f.endsWith('.mdx'))
		.map((f) => f.replace(/\.mdx$/i, ''))
		.filter((b) => !known.has(b) && !out.includes(b))
		.sort((a, b) => a.localeCompare(b));
	out.push(...rest);
	return out;
}

/** scripts/plugin-categories.json: the category list and each plugin's category. */
function readPluginCategories(repoRoot: string): {
	categories: PluginCategory[];
	plugins: Record<string, string>;
} {
	const p = join(repoRoot, 'scripts/plugin-categories.json');
	if (!existsSync(p)) return { categories: [], plugins: {} };
	return JSON.parse(readFileSync(p, 'utf8'));
}

/** Each package's plugin-docs.yaml `category:`, keyed by package folder. */
function readYamlCategories(
	repoRoot: string,
	registry: ReturnType<typeof readPluginCategories>,
): Record<string, string> {
	const out: Record<string, string> = {};
	const packagesDir = join(repoRoot, 'packages');
	for (const dir of readdirSync(packagesDir)) {
		// Same parser as the plugin being generated; an unknown id lands in Other.
		const category = catalogCategory(
			readPluginDocsConfig(join(packagesDir, dir)),
			null,
			registry,
			dir,
		);
		if (category) out[dir] = category;
	}
	return out;
}

/**
 * Lists `plugins/<pluginId>/*.mdx` and updates `docs/docs.json` so the Mintlify sidebar
 * includes every page in Overview → Get credentials (if present) → API → Database → Webhooks → …
 * order, nested under the plugin display name, in its category's section of the Plugins tab
 * (plugin-docs.yaml `category:`, else scripts/plugin-categories.json). A new plugin goes in at
 * its alphabetical place by display name; other plugins' entries are left where they are.
 *
 * The pages of a split API or webhooks reference (`subpages`, the `api/<slug>` and
 * `webhooks/<slug>` pages in order) go in a hidden tab of their own
 * (`syncPluginReferenceTab`), not under the plugin's entry.
 */
export function syncPluginDocsJson(
	repoRoot: string,
	pluginId: string,
	displayGroupTitle: string,
	subpages: ReferenceSubpages = { api: [], webhooks: [] },
	yamlCategory?: string,
): void {
	const pluginDir = join(repoRoot, 'docs/plugins', pluginId);
	if (!existsSync(pluginDir)) {
		return;
	}

	const ordered = orderedPluginPageBasenames(pluginDir);
	if (ordered.length === 0) {
		return;
	}

	const pagePaths = ordered.map((b) => `plugins/${pluginId}/${b}`);

	const docsJsonPath = join(repoRoot, 'docs/docs.json');
	if (!existsSync(docsJsonPath)) {
		console.warn(
			`docs.json not found at ${docsJsonPath}; skipping navigation update.`,
		);
		return;
	}

	// Different plugins share this file. Reserve the update before reading it,
	// then publish the complete replacement with a single rename.
	const lockPath = docsJsonPath + '.lock';
	try {
		writeFileSync(lockPath, '', { flag: 'wx' });
	} catch (error) {
		if (error instanceof Error && 'code' in error && error.code === 'EEXIST') {
			throw new Error(
				`Another generator may be updating docs.json. Retry when it finishes. If no generator is running, remove ${lockPath} first.`,
			);
		}
		throw error;
	}
	let published = false;
	try {
		const raw = readFileSync(docsJsonPath, 'utf8');
		const doc = JSON.parse(raw) as DocsJson;

		const pluginsTab = doc.navigation.tabs.find((t) => t.tab === 'Plugins');
		if (!pluginsTab) {
			console.warn(
				'Could not find navigation.tabs → Plugins; skipping docs.json.',
			);
			return;
		}

		const originalNavJson = JSON.stringify(doc.navigation);
		const registry = readPluginCategories(repoRoot);
		const { categories } = registry;
		// plugin-docs.yaml `category:` wins over the map, as in the catalog.
		const yamlCategories = pluginsTab.groups
			? readYamlCategories(repoRoot, registry)
			: {};
		const categoryOf = (id: string) =>
			id === pluginId && yamlCategory?.trim()
				? yamlCategory.trim()
				: (yamlCategories[id] ?? catalogCategory({}, null, registry, id));
		// docs.json from before the Plugins tab was split by category.
		groupPluginsTabByCategory(pluginsTab, categories, categoryOf);
		const newEntry: DocsNavEntry =
			pagePaths.length === 1
				? pagePaths[0]!
				: { group: displayGroupTitle, pages: pagePaths };
		// Touches only this plugin's entry. Re-sorting a whole list moved other
		// plugins' groups (2Captcha, Raisely) on every run, so a docs PR for one
		// plugin showed hundreds of unrelated docs.json lines.
		placePluginInCategory(
			pluginsTab,
			pluginId,
			newEntry,
			categoryOf(pluginId),
			categories,
		);

		syncPluginReferenceTab(
			doc,
			pluginId,
			displayGroupTitle,
			subpages,
			navInsertIndex,
		);

		if (JSON.stringify(doc.navigation) === originalNavJson) {
			return;
		}

		writeFileSync(lockPath, `${JSON.stringify(doc, null, 2)}\n`, 'utf8');
		renameSync(lockPath, docsJsonPath);
		published = true;
	} finally {
		if (!published) unlinkSync(lockPath);
	}
}

type GeneratePluginDocsOpts = {
	exportName?: string;
	titleArg?: string;
	skipMain: boolean;
};

export async function generatePluginDocsForEntry(
	root: string,
	entryPath: string,
	opts: GeneratePluginDocsOpts,
): Promise<{ ok: true; pluginId: string } | { ok: false; error: string }> {
	const { exportName, titleArg, skipMain } = opts;

	if (!existsSync(entryPath)) {
		return { ok: false, error: `Plugin entry not found: ${entryPath}` };
	}

	const exportKey = inferExportName(entryPath, exportName);
	let mod: Record<string, unknown>;
	try {
		mod = (await import(pathToFileURL(entryPath).href)) as Record<
			string,
			unknown
		>;
	} catch (e) {
		const msg = e instanceof Error ? e.message : String(e);
		return { ok: false, error: `Failed to import ${entryPath}: ${msg}` };
	}

	const factory = mod[exportKey];
	if (typeof factory !== 'function') {
		const available = Object.keys(mod)
			.filter((k) => typeof mod[k] === 'function')
			.join(', ');
		return {
			ok: false,
			error: `No export "${exportKey}" in ${entryPath}. Available: ${available || '(none)'}`,
		};
	}

	const packageDir = dirname(entryPath);
	const packageDirName = basename(packageDir);
	const loaded = loadPluginDocsConfig(packageDir);
	if (!loaded.ok) return loaded;
	const docsConfig = loaded.config;
	const docsFactoryOptions =
		docsConfig.factory?.options ??
		DOCS_FACTORY_OPTIONS[exportKey] ??
		DOCS_FACTORY_OPTIONS[packageDirName];

	let plugin: CorsairPlugin;
	try {
		plugin = (
			docsFactoryOptions
				? (factory as (opts: Record<string, unknown>) => CorsairPlugin)(
						docsFactoryOptions,
					)
				: (factory as () => CorsairPlugin)()
		) as CorsairPlugin;
	} catch (e) {
		const msg = e instanceof Error ? e.message : String(e);
		return {
			ok: false,
			error: `Failed to construct plugin via ${exportKey}(): ${msg}`,
		};
	}

	if (
		plugin.options?.authType != null &&
		typeof plugin.options.authType !== 'string'
	) {
		return {
			ok: false,
			error: 'Invalid authentication method for ' + plugin.id,
		};
	}
	const pluginId = plugin.id;
	const title =
		titleArg ??
		docsConfig.displayName?.trim() ??
		titleFromPackageDir(packageDir) ??
		humanizePluginId(pluginId);
	const entrySource = readFileSync(entryPath, 'utf8');
	const { offeredAuthTypes, offersSignIn, connectProblems } = await import(
		'./plugin-connect.ts'
	);
	const authTypes = longestAuthUnion(offeredAuthTypes(entrySource));
	const defaultAuthType = inferDefaultAuthTypeFromSource(entrySource);
	// A literal method rules out public access, but does not describe the
	// credentials required for setup. Keep it out of the generated auth tabs.
	const selected = plugin.options?.authType;
	let category: string | undefined;
	try {
		category = catalogCategory(
			docsConfig,
			{ source: entrySource, selected, config: plugin.authConfig },
			readPluginCategories(root),
			pluginId,
		);
	} catch (error) {
		const reason = error instanceof Error ? error.message : String(error);
		return { ok: false, error: `Invalid plugin-docs.yaml: ${reason}` };
	}
	// Category-map opt-ins need the same standalone setup as YAML opt-ins.
	if (category === 'publicdata') docsConfig.credentialFree = true;
	const pkgMeta = readPackageMeta(packageDir);
	const frontmatterDescription =
		docsConfig.description?.trim() ??
		pkgMeta.description ??
		`${title} integration for Corsair.`;

	const { introspectPluginForDocs } = await import(
		'../packages/corsair/core/inspect/index.ts'
	);
	const result = introspectPluginForDocs([plugin], pluginId);
	if (!result.ok) {
		return { ok: false, error: result.error };
	}
	const { data } = result;
	const docData = pluginDocData(data, pluginId);

	const configErrors = validatePluginDocsConfig(
		docsConfig,
		docData,
		pluginId,
		authTypes,
		plugin.endpointSchemas as EndpointSchemas,
	);
	try {
		readShutDownOn(docsConfig);
	} catch (error) {
		configErrors.push(error instanceof Error ? error.message : String(error));
	}
	// Reject the same malformed or unsupported credentials as the catalog,
	// including literal-only factories with no PickAuth type in their source.
	if (docsConfig.connect !== undefined) {
		const { BASE_AUTH_FIELDS } = await import(
			'../packages/corsair/core/auth/types.ts'
		);
		const selectedMethod = plugin.options?.authType ?? defaultAuthType;
		const keyMethods = ['api_key', 'bot_token'] as const;
		const auth = keyMethods
			.filter((method) =>
				authTypes.length
					? authTypes.includes(method)
					: selectedMethod === method,
			)
			.map((method) => ({
				authType: method,
				accountFields: [
					...BASE_AUTH_FIELDS[method].account,
					...(plugin.authConfig?.[method]?.account ?? []),
				],
			}));
		configErrors.push(
			...connectProblems(docsConfig.connect, {
				auth,
				api: docData.api,
				signIn: offersSignIn(
					entrySource,
					selectedMethod ? [selectedMethod] : [],
				),
			}),
		);
	}
	let signIn: Awaited<ReturnType<typeof signInOperations>>;
	const make = factory as (options: Record<string, unknown>) => CorsairPlugin;
	try {
		signIn = await signInOperations(plugin, make, docsFactoryOptions);
	} catch (error) {
		const reason = error instanceof Error ? error.message : String(error);
		return { ok: false, error: `With a sign-in: ${reason}` };
	}
	const outDir = join(docsRoot(root), pluginId);
	const hasGetCredentials = pluginMdxExists(outDir, 'get-credentials');
	// --skip-main still updates API pages, so check setup before any file changes.
	const problem = credentialFreeProblem(
		pluginId,
		docsConfig,
		docData,
		authTypes,
		defaultAuthType ?? plugin.options?.authType ?? undefined,
		hasGetCredentials,
	);
	if (problem) configErrors.push(problem);
	if (configErrors.length > 0) {
		return {
			ok: false,
			error: `Invalid plugin-docs.yaml:\n${configErrors.map((e) => `  - ${e}`).join('\n')}`,
		};
	}

	mkdirSync(outDir, { recursive: true });

	const legacyMain = join(outDir, 'main.mdx');
	const legacyApi = join(outDir, 'api-endpoints.mdx');
	if (existsSync(legacyApi)) {
		unlinkSync(legacyApi);
	}

	if (!skipMain) {
		if (existsSync(legacyMain)) {
			unlinkSync(legacyMain);
		}
		writeFileSync(
			join(outDir, 'overview.mdx'),
			buildMainMdx({
				pluginId,
				title,
				exportKey,
				npmPackageName: pkgMeta.npmName,
				frontmatterDescription,
				data: docData,
				authTypes,
				defaultAuthType,
				docsConfig,
				hasGetCredentials,
				deprecationWarning: deprecationWarningMdx(
					docsConfig,
					replacementInfo(packageDir, docsConfig.replacedBy),
				),
				signInCount: signIn?.length,
			}),
			'utf8',
		);
	}

	const apiDocs = buildApiMdx(
		pluginId,
		title,
		docData,
		withStandIns(
			docsConfig.apiExamples,
			docData.api,
			plugin.endpointSchemas as EndpointSchemas,
		),
		docsConfig.apiNotes,
		undefined,
		undefined,
		docsConfig.connect,
	);
	writeFileSync(join(outDir, 'api.mdx'), apiDocs.index, 'utf8');
	writeSubpages(join(outDir, 'api'), apiDocs.pages);

	const signInPath = join(outDir, 'sign-in.mdx');
	const signInDocs = signIn
		? buildApiMdx(
				pluginId,
				title,
				{ ...docData, api: signIn },
				withStandIns(
					undefined,
					signIn,
					make({ ...docsFactoryOptions, authType: 'managed' })
						.endpointSchemas as EndpointSchemas,
				),
				undefined,
				undefined,
				undefined,
				undefined,
				signInReference(pluginId, title),
			)
		: undefined;
	// A page someone wrote by hand under this name is not ours to delete.
	const ours =
		existsSync(signInPath) &&
		readFileSync(signInPath, 'utf8').includes(SIGN_IN_PAGE_SAYS);
	if (signInDocs) writeFileSync(signInPath, signInDocs.index, 'utf8');
	else if (ours) unlinkSync(signInPath);
	if (signInDocs || ours)
		writeSubpages(join(outDir, 'sign-in'), signInDocs?.pages ?? []);

	writeFileSync(
		join(outDir, 'database.mdx'),
		buildDbMdx(pluginId, title, docData),
		'utf8',
	);

	const webhooksMdxPath = join(outDir, 'webhooks.mdx');
	const webhookDocs =
		docData.webhooks.length > 0
			? buildWebhooksMdx(pluginId, title, docData)
			: undefined;
	if (webhookDocs) {
		writeFileSync(webhooksMdxPath, webhookDocs.index, 'utf8');
	} else if (existsSync(webhooksMdxPath)) {
		unlinkSync(webhooksMdxPath);
	}
	writeSubpages(join(outDir, 'webhooks'), webhookDocs?.pages ?? []);

	syncPluginDocsJson(
		root,
		pluginId,
		title,
		{
			api: apiDocs.pages.map((p) => p.slug),
			signIn: signInDocs?.pages.map((p) => p.slug) ?? [],
			webhooks: webhookDocs?.pages.map((p) => p.slug) ?? [],
		},
		category,
	);

	const logBits = [
		`${outDir}`,
		`${docData.api.length} API · ${docData.db.length} DB · ${docData.webhooks.length} webhooks`,
	];
	if (apiDocs.pages.length > 0) {
		logBits.push(`API split into ${apiDocs.pages.length} pages`);
	}
	if (webhookDocs && webhookDocs.pages.length > 0) {
		logBits.push(`webhooks split into ${webhookDocs.pages.length} pages`);
	}
	if (skipMain) logBits.push('overview.mdx not written (--skip-main)');
	console.log(logBits.join(' — '));

	return { ok: true, pluginId };
}

async function main() {
	const argv = process.argv.slice(2);
	const {
		pluginHint,
		entry: entryArg,
		exportName,
		title: titleArg,
		skipMain,
		all,
	} = parseArgs(argv);

	if (all) {
		if (entryArg || pluginHint || exportName || titleArg) {
			console.error(
				'Do not combine --all with --plugin, --entry, --export, or --title.',
			);
			process.exit(1);
		}
		const root = repoRoot();
		const dirs = discoverPluginPackageDirs(root);
		if (dirs.length === 0) {
			console.error('No plugin packages found under packages/.');
			process.exit(1);
		}
		let failed = 0;
		for (const dirName of dirs) {
			const entryPath = join(root, 'packages', dirName, 'index.ts');
			const r = await generatePluginDocsForEntry(root, entryPath, { skipMain });
			if (!r.ok) {
				console.error(`[${dirName}] ${r.error}`);
				failed++;
			}
		}
		console.log(
			`--all: ${dirs.length - failed}/${dirs.length} plugins ok, ${failed} failed.`,
		);
		process.exit(failed > 0 ? 1 : 0);
	}

	if (!pluginHint && !entryArg) {
		console.error(
			'Usage: pnpm generate:docs -- --plugin=<id>\n       pnpm generate:docs -- --entry=packages/<id>/index.ts [--export=factoryName] [--title="Display Name"] [--skip-main]\n       pnpm generate:docs -- --all [--skip-main]',
		);
		process.exit(1);
	}

	const root = repoRoot();
	const entryPath = entryArg
		? resolve(process.cwd(), entryArg)
		: defaultEntry(root, pluginHint!);

	const r = await generatePluginDocsForEntry(root, entryPath, {
		exportName,
		titleArg,
		skipMain,
	});
	if (!r.ok) {
		console.error(r.error);
		process.exit(1);
	}
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
	main().catch((e) => {
		console.error(e);
		process.exit(1);
	});
}
