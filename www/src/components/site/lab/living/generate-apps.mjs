// Run with node generate-apps.mjs after refreshing explorer/data/catalog.json.
import { readFileSync, writeFileSync } from 'node:fs';

const source = new URL(
	'../../../../../../explorer/data/catalog.json',
	import.meta.url,
);
const { plugins } = JSON.parse(readFileSync(source, 'utf8'));
const counts = Object.fromEntries(
	plugins.map(({ displayName, counts }) => [displayName, counts.api]),
);
writeFileSync(
	new URL('apps.json', import.meta.url),
	JSON.stringify(counts, null, 2) + '\n',
);
