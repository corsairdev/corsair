/**
 * Mintlify renders an API page at roughly 20x its MDX size, and pages from
 * about 3 MB of MDX fail with a 500 (stripe, aws, github, googlecloud on
 * 2026-12-09). Each operation gets its full schemas until those reach this
 * many characters of MDX; the rest get the brief form.
 */
export const API_PAGE_BUDGET = 100_000;

export type ApiOperationMdx = { full: string; brief: string };

/**
 * Full form while the running total fits, then the brief form for every
 * operation after the first that doesn't, so detail never resumes mid-page.
 */
export function fitApiOperations(
	operations: ApiOperationMdx[],
	budget: number,
): { mdx: string[]; fullCount: number } {
	let used = 0;
	let fullCount = 0;
	let fits = true;
	const mdx = operations.map((op) => {
		fits &&= used + op.full.length <= budget;
		if (!fits) return op.brief;
		used += op.full.length;
		fullCount++;
		return op.full;
	});
	return { mdx, fullCount };
}
