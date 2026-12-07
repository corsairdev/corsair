import { z } from 'zod';

/** A form or submission id. Submission field values and emails are not stored. */
export const FormcarryRecordEntity = z.object({
	id: z.string().min(1),
	name: z.string().min(1).optional(),
});

export type FormcarryRecordEntity = z.infer<typeof FormcarryRecordEntity>;
