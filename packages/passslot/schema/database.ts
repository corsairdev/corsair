import { z } from 'zod';

/** A PassSlot id and name. Scanner tokens, pins, and emails are not stored. */
export const PassslotRecordEntity = z.object({
	id: z.string().min(1),
	name: z.string().min(1).optional(),
});

export type PassslotRecordEntity = z.infer<typeof PassslotRecordEntity>;
