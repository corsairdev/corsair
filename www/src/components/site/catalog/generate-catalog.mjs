// From www, refresh with node src/components/site/catalog/generate-catalog.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const { plugins, generatedAt, categories } = JSON.parse(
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
