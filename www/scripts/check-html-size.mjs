// Fails the build when a prerendered page's HTML gets close to the 2 MB
// Googlebot reads (it drops everything after). Runs after `next build`, on the
// HTML Next wrote for every static page, /integrations and its pages included.
//
//   node scripts/check-html-size.mjs [dir] [budget-bytes]

import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const GOOGLEBOT_HTML_LIMIT = 2 * 1024 * 1024;
// A quarter of the limit left, so a page fails here long before Google cuts it.
const DEFAULT_BUDGET = 1.5 * 1024 * 1024;

const dir = process.argv[2] ?? join('.next', 'server', 'app');
const budget = Number(process.argv[3] ?? DEFAULT_BUDGET);
if (!Number.isFinite(budget) || budget <= 0) {
	console.error(
		`check-html-size: budget must be a number of bytes, got ${process.argv[3]}`,
	);
	process.exit(1);
}

function* htmlFiles(folder) {
	for (const entry of readdirSync(folder, { withFileTypes: true })) {
		const path = join(folder, entry.name);
		if (entry.isDirectory()) yield* htmlFiles(path);
		else if (entry.name.endsWith('.html')) yield path;
	}
}

const pages = [...htmlFiles(dir)].map((path) => ({
	page: relative(dir, path),
	bytes: statSync(path).size,
}));
const integrations = pages.find((p) => p.page === 'integrations.html');
if (!integrations) {
	console.error(`check-html-size: no integrations.html under ${dir}`);
	process.exit(1);
}

const tooBig = pages.filter((p) => p.bytes >= budget);
const largest = [...pages].sort((a, b) => b.bytes - a.bytes).slice(0, 3);
console.log(
	`check-html-size: ${pages.length} pages, largest ${largest
		.map((p) => `${p.page} ${p.bytes}`)
		.join(', ')}; budget ${budget}, Googlebot reads ${GOOGLEBOT_HTML_LIMIT}`,
);
if (tooBig.length > 0) {
	for (const p of tooBig) {
		console.error(
			`check-html-size: ${p.page} is ${p.bytes} bytes, over the ${budget}-byte budget`,
		);
	}
	process.exit(1);
}
