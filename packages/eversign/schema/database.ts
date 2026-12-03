import { z } from 'zod';

/** A public id. Secrets, emails, and message content are not stored. */
export const RecordEntity = z.object({
	id: z.string().min(1),
});

export type RecordEntity = z.infer<typeof RecordEntity>;
