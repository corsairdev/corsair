import { z } from 'zod';

/** Public RAWG record. Descriptions, stores, and clip URLs are not stored. */
export const RawgRecordEntity = z.object({
	id: z.string().min(1),
	name: z.string().optional(),
	slug: z.string().optional(),
});

export type RawgRecordEntity = z.infer<typeof RawgRecordEntity>;
