// Run after git fetch origin. Use main's commit dates (UTC), not the time
// stamped by the catalog generator, which can predate a merge by days.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const git = (...args) =>
	execFileSync('git', args, {
		cwd: fileURLToPath(new URL('../../../../../../', import.meta.url)),
		encoding: 'utf8',
		maxBuffer: 128 * 1024 * 1024,
	});
const file = 'explorer/data/catalog.json';
const history = git(
	'log',
	'origin/main',
	'--first-parent',
	'--reverse',
	'--format=%H %ct',
	'--',
	file,
)
	.trim()
	.split('\n');
const baseline = '2026-11-01';
const firstSeen = new Map();
let then;
let now;
let apps;
for (const line of history) {
	const [sha, seconds] = line.split(' ');
	const date = new Date(Number(seconds) * 1000).toISOString().slice(0, 10);
	const { plugins } = JSON.parse(git('show', sha + ':' + file));
	apps = plugins.filter((p) => !p.deprecated);
	for (const app of apps)
		if (!firstSeen.has(app.id)) firstSeen.set(app.id, date);
	now = { date, sha, count: apps.length };
	if (date <= baseline) then = { ...now, date: baseline };
}
if (!then || !now || !apps)
	throw new Error('Fetch full main history before generating arrivals.');
const arrivals = apps
	.map(({ id }) => ({ id, date: firstSeen.get(id) }))
	.sort(
		(a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id, 'en'),
	);
writeFileSync(
	new URL('./arrivals.json', import.meta.url),
	JSON.stringify({ then, now, arrivals: arrivals.slice(0, 60) }, null, 2) +
		'\n',
);
