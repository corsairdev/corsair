import type { RefinementCtx } from 'zod';
import { z } from 'zod';

const searchCriteria = z.looseObject({
	conditions: z.array(z.unknown()).optional(),
	pattern: z.string().optional(),
});

export function checkInputContract(
	id: string,
	value: unknown,
	ctx: RefinementCtx,
): void {
	if (!value || typeof value !== 'object') return;

	if (id === 'reports.listRecords') {
		const page =
			'page' in value && typeof value.page === 'number' ? value.page : 1;
		const limit =
			'limit' in value && typeof value.limit === 'number' ? value.limit : 50;
		if (page * limit > 100_000) {
			ctx.addIssue({
				code: 'custom',
				path: ['page'],
				message: 'page multiplied by limit must be at most 100000',
			});
		}
	}

	if (
		(id === 'records.search' || id === 'reports.searchRecords') &&
		'search' in value
	) {
		const search = searchCriteria.safeParse(value.search);
		if (
			search.success &&
			(search.data.conditions?.length ?? 0) > 1 &&
			!search.data.pattern?.trim()
		) {
			ctx.addIssue({
				code: 'custom',
				path: ['search', 'pattern'],
				message: 'A search with multiple conditions requires a pattern',
			});
		}
	}
}
