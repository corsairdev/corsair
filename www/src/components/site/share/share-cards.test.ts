import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { featurePages } from '../products/feature-copy';
import { slugs } from '../shell/products';
import { departments } from '../use-cases/departments';
import { fixed } from './share-cards';

const site = join(process.cwd(), 'src/app/(site)');
const pages = (readdirSync(site, { recursive: true }) as string[]).filter(
	(file) => file.endsWith('page.tsx') && !file.includes('['),
);
// Pages whose picture comes from their own copy.
const drawn = new Set([
	...Object.values(featurePages).map((page) => page.path.slice(1)),
	...slugs,
	...departments.map(({ slug }) => 'use-cases/' + slug),
]);

test('every page that names a share picture has one', () => {
	const missing: string[] = [];
	for (const file of pages) {
		const source = readFileSync(join(site, file), 'utf8');
		for (const [, path] of source.matchAll(/\bmeta\(\s*['"]\/([^'"]*)['"]/g))
			if (!fixed.has(path || 'home') && !drawn.has(path)) missing.push(path);
	}
	assert.deepEqual(missing, []);
});
