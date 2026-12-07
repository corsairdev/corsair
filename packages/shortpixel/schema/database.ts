import { z } from 'zod';

/**
 * A CDN (Adaptive Images) domain as read-domain last reported it. Status: 2 OK,
 * 1 credits almost used up, -1 used up, -2 used up a while ago, -3 unreachable.
 * Image URLs and file bytes are not stored.
 */
export const ShortpixelDomainEntity = z.object({
	id: z.string().min(1),
	status: z.number().optional(),
	hasAccount: z.boolean().optional(),
	cdnQuota: z.number().optional(),
	usedCdn: z.number().optional(),
	freeCredits: z.number().optional(),
	usedFreeCredits: z.number().optional(),
});

export type ShortpixelDomainEntity = z.infer<typeof ShortpixelDomainEntity>;
