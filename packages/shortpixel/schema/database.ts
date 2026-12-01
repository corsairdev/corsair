import { z } from 'zod';

/** A CDN domain. Image URLs and file bytes are not stored. */
export const ShortpixelDomainEntity = z.object({
	id: z.string().min(1),
	statusCode: z.string().optional(),
});

export type ShortpixelDomainEntity = z.infer<typeof ShortpixelDomainEntity>;
