import { z } from 'zod';

/** A sport or event. Bookmaker prices are not stored. */
export const OddsEventEntity = z.object({
	id: z.string().min(1),
	sportKey: z.string().optional(),
	homeTeam: z.string().optional(),
	awayTeam: z.string().optional(),
});

export type OddsEventEntity = z.infer<typeof OddsEventEntity>;
