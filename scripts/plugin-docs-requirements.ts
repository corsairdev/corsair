import fs from 'node:fs';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';
import { readShutDownOn } from './shut-down-date.mjs';

// Every plugin needs packages/<plugin>/plugin-docs.yaml with a real display
// name and description. Without it the docs generator invents a name from the
// folder ("Bunnycdn", "Pdfco") and the catalog, corsair.dev and Hub show that.
// Nothing used to require the file, and 83 plugins merged without one.

export const PLUGIN_DOCS_FILE = 'plugin-docs.yaml';

/** Packages under packages/ that are not integrations. */
const NON_PLUGIN_PACKAGES = new Set([
	'corsair',
	'cli',
	'mcp',
	'studio',
	'ui',
	'app',
]);

/** The plugin folder names under `packagesDir`, the set validate:plugins checks. */
export function listPluginDirs(
	packagesDir: string,
	requested: string[] = [],
): string[] {
	const plugins = fs
		.readdirSync(packagesDir, { withFileTypes: true })
		.filter(
			(dirent) =>
				dirent.isDirectory() &&
				!NON_PLUGIN_PACKAGES.has(dirent.name) &&
				// frpc-<platform>-<arch> are prebuilt binary shims, not integrations.
				!dirent.name.startsWith('frpc-'),
		)
		.map((dirent) => dirent.name);
	if (!requested.length) return plugins;
	for (const name of requested) {
		if (!plugins.includes(name)) throw new Error(`Unknown plugin: ${name}`);
	}
	return [...new Set(requested)];
}

/** Every problem with one plugin's plugin-docs.yaml, including a missing file and a missing category. */
export function pluginDocsProblemsIn(pluginPath: string): string[] {
	const file = path.join(pluginPath, PLUGIN_DOCS_FILE);
	if (!fs.existsSync(file)) {
		return [`Missing ${PLUGIN_DOCS_FILE}`];
	}
	const text = fs.readFileSync(file, 'utf8');
	const problems = pluginDocsYamlProblems(text).map(
		(problem) => `${PLUGIN_DOCS_FILE} ${problem}`,
	);
	let yamlCategory: unknown;
	try {
		yamlCategory = (parseYaml(text) as Record<string, unknown> | null)
			?.category;
	} catch {
		return problems;
	}
	return problems.concat(
		pluginCategoryProblems(path.basename(pluginPath), yamlCategory),
	);
}

type CategoriesFile = {
	categories: Array<{ id: string; label: string }>;
	plugins: Record<string, string>;
};
let categoriesFile: CategoriesFile | null = null;

/** scripts/plugin-categories.json: the category list and each existing plugin's category. */
export function pluginCategories(): CategoriesFile {
	categoriesFile ??= JSON.parse(
		fs.readFileSync(
			path.join(import.meta.dirname, 'plugin-categories.json'),
			'utf8',
		),
	) as CategoriesFile;
	return categoriesFile;
}

/**
 * A plugin needs a category for the catalog's filters (corsair.dev/integrations, Hub): `category:` in its
 * plugin-docs.yaml, or its line in scripts/plugin-categories.json. A yaml value must be one of the listed ids.
 */
export function pluginCategoryProblems(
	pluginId: string,
	yamlCategory: unknown,
	file: CategoriesFile = pluginCategories(),
): string[] {
	const ids = file.categories.map((c) => c.id);
	if (yamlCategory !== undefined && yamlCategory !== null) {
		return typeof yamlCategory === 'string' && ids.includes(yamlCategory)
			? []
			: [
					`${PLUGIN_DOCS_FILE} category "${String(yamlCategory)}" is not one of: ${ids.join(', ')}`,
				];
	}
	if (file.plugins[pluginId]) return [];
	return [
		`needs a category: add \`category: <id>\` to ${PLUGIN_DOCS_FILE}, one of: ${ids.join(', ')} (labels in scripts/plugin-categories.json)`,
	];
}

// Upper-case markers only, so a real description can still say "todo list".
const PLACEHOLDER = /\b(TODO|TBD|FIXME)\b|[Ll]orem ipsum/;
const MIN_DESCRIPTION_LENGTH = 30;

/** What is wrong with a plugin-docs.yaml, or [] when it is good enough to publish. */
export function pluginDocsYamlProblems(text: string): string[] {
	// The file is author-written YAML of any shape until checked below.
	let doc: unknown;
	try {
		doc = parseYaml(text);
	} catch (err) {
		return [`is not valid YAML (${(err as Error).message.split('\n')[0]})`];
	}
	if (!doc || typeof doc !== 'object' || Array.isArray(doc)) {
		return ['must be a YAML mapping'];
	}
	// Only displayName, description and shutDownOn are read here; each is
	// checked before use, and the rest of the file belongs to the docs generator.
	const { displayName, description } = doc as Record<string, unknown>;
	const problems: string[] = [];

	if (typeof displayName !== 'string' || displayName.trim() === '') {
		problems.push('needs a displayName (the provider name as they write it)');
	} else if (PLACEHOLDER.test(displayName)) {
		problems.push('displayName is still a placeholder');
	}

	if (typeof description !== 'string' || description.trim() === '') {
		problems.push(
			'needs a description (one sentence on what the plugin covers)',
		);
	} else if (PLACEHOLDER.test(description)) {
		problems.push('description is still a placeholder');
	} else if (description.trim().length < MIN_DESCRIPTION_LENGTH) {
		problems.push(
			`description is too short to say what the plugin covers (under ${MIN_DESCRIPTION_LENGTH} characters)`,
		);
	}

	try {
		readShutDownOn(doc);
	} catch (err) {
		problems.push((err as Error).message);
	}
	return problems;
}

/** The file a new plugin starts with. Its TODO fails validate:plugins until replaced. */
export function starterPluginDocsYaml(displayName: string): string {
	return [
		'# Display copy for the docs, the catalog, corsair.dev and Hub.',
		'# `pnpm validate:plugins` fails until the TODO is replaced.',
		// JSON strings are valid YAML, so names with `:` or `#` survive.
		`displayName: ${JSON.stringify(displayName)}`,
		'description: TODO one sentence on what the API is and what this plugin can do with it.',
		'# Where corsair.dev and Hub list it. One id from scripts/plugin-categories.json.',
		'category: TODO',
		'# What the connect form needs, and a free read that shows a pasted key works. `pnpm check:connect <plugin>`',
		'# runs the plugin with each field empty and says which are required (scripts/plugin-connect.ts has every setting).',
		'connect:',
		'  check:',
		'    none: TODO name a read with `op:` instead, or say why a key cannot be tried',
		'',
	].join('\n');
}
