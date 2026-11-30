import { z } from 'zod';

/** A GTmetrix resource id. Page URLs and report files are not stored. */
export const GtResourceEntity = z.object({
	id: z.string().min(1),
	type: z.string().optional(),
});

export type GtResourceEntity = z.infer<typeof GtResourceEntity>;
