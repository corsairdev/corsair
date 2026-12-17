import { cache } from 'react';
import {
	getCatalogComboRouteKeys,
	getComboCanonical,
	getComboData,
} from '@/lib/combined-integrations';
import { USE_CASES } from '@/lib/use-cases';

// Without the production combo database, only show pairs documented in
// published two-app recipes. Preserve the order used in the recipe.
export const pairKeys = cache(async () => {
	const keys = await getCatalogComboRouteKeys();
	if (keys.length || process.env.DATABASE_URL) return keys;
	return USE_CASES.filter((job) => job.apps.length === 2).map(
		({ apps: [slugA, slugB] }) => ({ slugA, slugB }),
	);
});
export const loadPair = cache(async (a: string, b: string) => {
	const combo = await getComboData(a, b);
	if (combo)
		return {
			combo,
			path: getComboCanonical(combo),
			title: combo.title,
			lead: combo.description,
		};
	if (process.env.DATABASE_URL || a === b) return null;
	const job = USE_CASES.find(
		(j) => j.apps.length === 2 && j.apps.includes(a) && j.apps.includes(b),
	);
	if (!job) return null;
	return {
		combo: null,
		path: '/integrations/' + job.apps.join('/and/'),
		title: job.name,
		lead: job.summary,
	};
});
