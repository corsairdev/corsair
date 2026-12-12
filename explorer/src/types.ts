/**
 * Types for the explorer catalog.
 *
 * These mirror the doc-introspection types from `corsair/core/inspect` but are
 * defined locally so the explorer server has no runtime dependency on
 * `corsair`. The catalog builder script (scripts/build-explorer-catalog.ts)
 * produces a {@link PluginCatalogIndex} at `data/catalog.json` and one
 * {@link PluginEntry} per plugin under `data/plugins/`. The server reads the
 * index at startup and lazy-loads plugin files on demand.
 */

export type DocSchemaFieldRow = {
	key: string;
	optional: boolean;
	type: string;
	description?: string;
};

export type DocSchemaShape =
	| { kind: 'object'; fields: DocSchemaFieldRow[] }
	| { kind: 'inline'; type: string };

export type EndpointRiskLevel = 'read' | 'write' | 'destructive';

/** Mirrors `EndpointJob` in `corsair/core`: how to follow the job an operation starts. */
export type DocsEndpointJob = {
	idPath: string;
	status: {
		op: string;
		idArg: string;
		statusPath: string;
		done: readonly string[];
		failed: readonly string[];
	};
	cancel?: { op: string; idArg: string };
};

export type DocsApiEndpoint = {
	path: string;
	/** Dot path after `plugin.api.` (e.g. `messages.post`). */
	shortPath: string;
	description?: string;
	riskLevel?: EndpointRiskLevel;
	irreversible?: boolean;
	/** Present only on operations that start a long job. */
	job?: DocsEndpointJob;
	input: DocSchemaShape;
	output: DocSchemaShape;
};

export type DocsWebhook = {
	path: string;
	/** Dot path after `plugin.webhooks.` (e.g. `messages.created`). */
	shortPath: string;
	description?: string;
	payload: DocSchemaShape;
	responseType?: string;
	usageExample: string;
};

export type DocsDbFilterField = {
	field: string;
	type: 'string' | 'number' | 'boolean' | 'date';
	operators: readonly string[];
};

export type DocsDbEntity = {
	path: string;
	entityName: string;
	filters: DocsDbFilterField[];
};

export type PluginAuthType = 'oauth_2' | 'api_key' | 'bot_token';

export type PluginCounts = {
	api: number;
	webhooks: number;
	db: number;
};

/**
 * Auth field metadata for a single auth type supported by a plugin.
 * Merges BASE_AUTH_FIELDS with any plugin-specific authConfig extensions.
 */
export type PluginAuthFields = {
	authType: PluginAuthType;
	/** Fields stored at the integration (shared/provider) level. */
	integrationFields: string[];
	/** Fields stored at the account (per-tenant) level. */
	accountFields: string[];
};

export type PluginSummary = {
	id: string;
	displayName: string;
	description?: string;
	npmPackageName: string;
	authTypes: PluginAuthType[];
	defaultAuthType?: PluginAuthType;
	counts: PluginCounts;
	/** The vendor's developer docs (plugin-docs.yaml `docsUrl`, else scripts/plugin-docs-urls.ts). */
	docsUrl?: string;
	/**
	 * Set when plugin-docs.yaml says `deprecated: true`. The package stays
	 * published and existing connections keep working, but lists and search
	 * should offer `replacedBy` instead.
	 */
	deprecated?: true;
	/** The plugin id to use instead of a deprecated one. */
	replacedBy?: string;
	/** One of {@link PluginCatalogIndex.categories}, from scripts/plugin-categories.json ("other" when it has none). */
	category?: string;
};

/** A catalog category, in the order lists show them. */
export type PluginCategory = { id: string; label: string };

export type PluginEntry = PluginSummary & {
	/** Auth field metadata — one entry per supported auth type. */
	auth: PluginAuthFields[];
	api: DocsApiEndpoint[];
	webhooks: DocsWebhook[];
	db: DocsDbEntity[];
	/** What the plugin runs through one generic action (anyapi's SKUs, fal's models), when it keeps a catalog. */
	catalog?: PluginOwnCatalog;
};

/**
 * A plugin's own catalog: the things one of its actions runs by id. Copied
 * from `packages/<id>/catalog.json` (scripts/plugin-catalogs.mjs).
 */
export type PluginOwnCatalog = {
	/** The action that runs an entry, e.g. `apis.run`; an entry may name another. */
	via: string;
	/** How an agent calls one, in a sentence. */
	hint: string;
	/** When the entries were last listed from the provider. */
	refreshedAt?: string;
	entries: {
		/** The arguments that pick the entry, e.g. `{ sku: 'instagram.reel_transcript' }`. */
		args: Record<string, string>;
		description: string;
		via?: string;
	}[];
};

/** Lightweight row used by {@link PluginCatalogIndex.search}. */
export type CatalogSearchEntry = {
	pluginId: string;
	kind: 'api' | 'webhook';
	shortPath: string;
	/** Lowercase, space-joined searchable fields for substring matching. */
	haystack: string;
};

/** Small index file — one row per plugin plus a flat search index. */
export type PluginCatalogIndex = {
	/** ISO timestamp for when the catalog was built. */
	generatedAt: string;
	/** `corsair` package version at build time. */
	corsairVersion: string;
	/** Schema version for consumers that want to guard against breaking changes. */
	catalogVersion: 2;
	/** Every category a plugin can have, in display order (scripts/plugin-categories.json). */
	categories?: PluginCategory[];
	plugins: PluginSummary[];
	search: CatalogSearchEntry[];
};

/**
 * Legacy monolithic catalog (v1). Prefer {@link PluginCatalogIndex} plus
 * per-plugin JSON files under `data/plugins/`.
 */
export type PluginCatalog = {
	/** ISO timestamp for when the catalog was built. */
	generatedAt: string;
	/** `corsair` package version at build time. */
	corsairVersion: string;
	/** Schema version for consumers that want to guard against breaking changes. */
	catalogVersion: 1;
	plugins: PluginEntry[];
};
