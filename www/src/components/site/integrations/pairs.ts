import { cache } from 'react';
import {
	getCatalogComboRouteKeys,
	getComboCanonical,
	getComboData,
} from '@/lib/combined-integrations';
import { USE_CASES } from '@/lib/use-cases';
import catalog from '../catalog/catalog.json';
import published from './published-pairs.json';

// The public sitemap and workflow text, 2026-12-22. Keep the published
// slug order even when the recipe reads the other app first.
const matches =
	(a: string, b: string) => (p: { slugA: string; slugB: string }) =>
		(p.slugA === a && p.slugB === b) || (p.slugA === b && p.slugB === a);
const recipes = USE_CASES.filter((job) => job.apps.length === 2);
export const pairKeys = cache(async () => {
	const keys = await getCatalogComboRouteKeys();
	if (keys.length || process.env.DATABASE_URL) return keys;
	const local = published.map(({ slugA, slugB }) => ({ slugA, slugB }));
	for (const {
		apps: [slugA, slugB],
	} of recipes)
		if (!local.some(matches(slugA, slugB))) local.push({ slugA, slugB });
	// Preview resolves an integration only if it appears in the bundled catalog.
	const ids = new Set(catalog.apps.map((app) => app.id));
	return local.filter(({ slugA, slugB }) => ids.has(slugA) && ids.has(slugB));
});
export const loadPair = cache(async (a: string, b: string) => {
	if (a === b) return null;
	const live = await getComboData(a, b);
	if (live)
		return {
			combo: live,
			path: getComboCanonical(live),
			title: live.title,
			lead: live.description,
		};
	if (process.env.DATABASE_URL) return null;
	const combo = published.find(matches(a, b));
	if (combo)
		return {
			combo,
			path: '/integrations/' + combo.slugA + '/and/' + combo.slugB,
			title: combo.title,
			lead: combo.description,
		};
	const job = recipes.find((j) => j.apps.includes(a) && j.apps.includes(b));
	if (!job) return null;
	return {
		combo: null,
		path: '/integrations/' + job.apps.join('/and/'),
		title: job.name,
		lead: job.summary,
	};
});
