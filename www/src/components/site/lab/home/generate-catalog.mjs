// From www, refresh with node src/components/site/lab/home/generate-catalog.mjs
// Snapshot for this lab: git show 0c9df1425:explorer/data/catalog.json
// Pass the extracted file as the first argument on older branches.
import { readFileSync, writeFileSync } from 'node:fs';

const { plugins, generatedAt, categories, search } = JSON.parse(
	readFileSync(process.argv[2] ?? '../explorer/data/catalog.json', 'utf8'),
);
const apps = plugins.filter((p) => !p.deprecated);
const data = {
	date: generatedAt.slice(0, 10),
	categories: categories.length,
	operations: apps.reduce((sum, p) => sum + p.counts.api, 0),
	apps: apps.map((p) => ({
		id: p.id,
		name: p.displayName,
		count: p.counts.api,
	})),
};
writeFileSync(
	new URL('./catalog.json', import.meta.url),
	JSON.stringify(data, null, 2) + '\n',
);

// Group paths by plugin so the browser can lazy-load the task index without
// pulling down catalog descriptions, webhooks or database entries.
const paths = new Map(apps.map(({ id }) => [id, []]));
for (const { kind, pluginId, shortPath } of search) {
	if (kind === 'api') paths.get(pluginId)?.push(shortPath);
}
for (const app of apps) {
	if (paths.get(app.id).length !== app.counts.api)
		throw new Error('Operation count mismatch for ' + app.id);
}
writeFileSync(
	new URL('./operations.json', import.meta.url),
	JSON.stringify(
		Object.fromEntries([...paths].map(([id, ops]) => [id, ops.join(' ')])),
		null,
		2,
	) + '\n',
);
