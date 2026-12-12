import { z } from 'zod';
export const filterCondition: z.ZodType<z.infer<ReturnType<typeof z.json>>> =
	z.lazy(() =>
		z.strictObject({
			field: z.string().optional(),
			op: z.string().optional(),
			value: z.string().optional(),
			values: z.array(z.string()).optional(),
			gte: z.string().optional(),
			lte: z.string().optional(),
			ids: z.array(z.int()).optional(),
			include_empty: z.boolean().optional(),
			match: z.string().optional(),
			conditions: z.array(filterCondition).optional(),
		}),
	);
