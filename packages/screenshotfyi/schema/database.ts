import { z } from 'zod';

/** A screenshot id. Page contents and access keys are not stored. */
export const ScreenshotEntity = z.object({
	id: z.string().min(1),
});

export type ScreenshotEntity = z.infer<typeof ScreenshotEntity>;
