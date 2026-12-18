import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { connectProblems, readConnect } from './plugin-connect.ts';
import {
	listPluginDirs,
	PLUGIN_DOCS_FILE,
	pluginDocsProblemsIn,
} from './plugin-docs-requirements.ts';

// The plugin-docs.yaml rule from validate:plugins, on its own, and its connect:
// block against the committed catalog (check:connect runs the plugin itself, which
// needs the install). PR checks run it
// on the docs-only lane, which skips the install and so skips validate:plugins,
// while a docs-only PR is exactly the one that edits these files.
// Usage: node --experimental-strip-types scripts/check-plugin-docs-yaml.ts [plugin...]

const packagesDir = path.join(process.cwd(), 'packages');
const requested = process.argv.slice(2);
const plugins = requested.length > 0 ? requested : listPluginDirs(packagesDir);

/** `connect` names operations and fields of the plugin, and a docs-only PR changes neither: the catalog has both. */
function connectBlockProblems(plugin: string): string[] {
	const entry = path.join('explorer', 'data', 'plugins', `${plugin}.json`);
	if (!existsSync(entry)) return [];
	const connect = readConnect(
		readFileSync(path.join(packagesDir, plugin, PLUGIN_DOCS_FILE), 'utf8'),
	);
	return connectProblems(connect, JSON.parse(readFileSync(entry, 'utf8')));
}

let failed = 0;
for (const plugin of plugins) {
	const problems = pluginDocsProblemsIn(path.join(packagesDir, plugin));
	if (problems.length === 0) problems.push(...connectBlockProblems(plugin));
	for (const problem of problems) {
		console.error(`[ERROR] [${plugin}] ${problem}`);
		failed++;
	}
}
if (failed > 0) {
	console.error(
		'Fix: give each plugin a displayName and description (see packages/slack/plugin-docs.yaml); scripts/plugin-connect.ts says what goes in connect.',
	);
	process.exit(1);
}
console.log(`plugin-docs.yaml OK for ${plugins.length} plugin(s).`);
