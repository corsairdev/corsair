import { z } from 'zod';

/** A lookup id. Passed and failed check details are not stored. */
export const MxLookupEntity = z.object({
	id: z.string().min(1),
	failed: z.number().int().nonnegative().optional(),
	passed: z.number().int().nonnegative().optional(),
});

export type MxLookupEntity = z.infer<typeof MxLookupEntity>;
