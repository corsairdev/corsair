import { z } from 'zod';

const leaf = z.strictObject({
	field: z.string(),
	op: z.string(),
	value: z.string().optional(),
	values: z.array(z.string()).optional(),
	gte: z.string().optional(),
	lte: z.string().optional(),
	ids: z.array(z.int()).optional(),
	include_empty: z.boolean().optional(),
});
const group = z.strictObject({
	match: z.enum(['all', 'any']).optional(),
	conditions: z.array(leaf).min(1).max(10),
});
export const filterSet = z
	.strictObject({
		match: z.enum(['all', 'any']).optional(),
		conditions: z
			.array(z.union([leaf, group]))
			.min(1)
			.max(10),
		timezone: z.string().optional(),
	})
	.refine(
		({ conditions }) =>
			conditions.reduce(
				(count, item) =>
					count + ('conditions' in item ? item.conditions.length : 1),
				0,
			) <= 10,
		'Use at most ten leaf conditions.',
	);
