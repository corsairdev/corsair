// This branch predates the home catalog. Keep only changed entries in the
// no-database preview. Regenerate alongside generate-catalog from www.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const read = (path) => JSON.parse(readFileSync(path, 'utf8'));
const { now } = read(new URL('../arrivals.json', import.meta.url));
const fromMain = (path) =>
	JSON.parse(
		execFileSync(
			'git',
			['show', now.sha + ':explorer/data/' + path + '.json'],
			{ maxBuffer: 128 * 1024 * 1024 },
		),
	);
const local = read('../explorer/data/catalog.json');
const paths = read(new URL('../operations.json', import.meta.url));
const changed = {};
for (const p of fromMain('catalog').plugins) {
	if (p.deprecated) continue;
	const old = local.plugins.find((a) => a.id === p.id);
	if (old && JSON.stringify(old) === JSON.stringify(p)) continue;
	const { api } = fromMain('plugins/' + p.id);
	if (api.map((o) => o.shortPath).join(' ') !== paths[p.id])
		throw new Error('Refresh the operation index for ' + p.id);
	// Paths already ship in operations.json. Add only the missing metadata.
	changed[p.id] = {
		id: p.id,
		displayName: p.displayName,
		authTypes: p.authTypes,
		counts: p.counts,
		category: p.category,
		description: p.description,
		risks: api.map((o) => (o.riskLevel ?? 'write')[0]).join(''),
		descriptions: api.map((o) => o.description?.slice(0, 180) ?? ''),
	};
}
const output = new URL('./delta.json', import.meta.url);
writeFileSync(output, JSON.stringify(changed, null, 2) + '\n');
execFileSync('../node_modules/.bin/biome', [
	'format',
	'--write',
	fileURLToPath(output),
]);
