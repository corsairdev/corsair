// Writes docs/sitemap.xml: the pages of docs.corsair.dev that search engines
// may index. Mintlify serves this file in place of the one it generates, which
// also lists every page with a robots noindex tag (about 22,000 generated
// plugin reference pages, see noindexFrontmatter in generate-plugin-docs.ts).
//
//   node scripts/docs-sitemap.mjs
//
// release-on-merge.yml runs it, so a merged plugin's pages get listed with its
// release and plugin PRs never touch the file.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const SITE_URL = 'https://docs.corsair.dev';

/** Every page path in docs.json's navigation, in order, once. */
export function navPages(node) {
	const found = [];
	const walk = (value, key) => {
		if (typeof value === 'string') {
			if (key === 'pages' || key === 'root') found.push(value);
		} else if (Array.isArray(value)) {
			for (const item of value) walk(item, key);
		} else if (value && typeof value === 'object') {
			for (const [k, v] of Object.entries(value)) walk(v, k);
		}
	};
	walk(node);
	return [...new Set(found)];
}

/** The navigation's pages, less those docs.json redirects (exact paths; it has no wildcard redirects). */
export function listedPages({ navigation, redirects = [] }) {
	const redirected = new Set(redirects.map(({ source }) => source));
	return navPages(navigation).filter((page) => !redirected.has(`/${page}`));
}

/** Whether a page's front matter keeps it out of search. */
export function isNoindex(mdx) {
	const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(mdx)?.[1] ?? '';
	return /^(robots:.*noindex|noindex:\s*true|hidden:\s*true)/m.test(
		frontmatter,
	);
}

export function sitemapXml(pages) {
	const urls = pages.map(
		(page) =>
			`<url><loc>${SITE_URL}/${encodeURI(page).replaceAll('&', '&amp;')}</loc></url>`,
	);
	return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
	const docs = JSON.parse(readFileSync('docs/docs.json', 'utf8'));
	const pages = listedPages(docs).filter((page) => {
		const file = `docs/${page}.mdx`;
		return existsSync(file) && !isNoindex(readFileSync(file, 'utf8'));
	});
	if (pages.length === 0) throw new Error('No docs pages found');
	writeFileSync('docs/sitemap.xml', sitemapXml(pages));
	console.log(`wrote docs/sitemap.xml (${pages.length} pages)`);
}
