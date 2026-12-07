import { z } from 'zod';

/**
 * Records kept locally when a database is configured: the sports list and
 * the events seen in events, odds and scores responses. Prices and scores
 * change by the minute, so they are not stored; read them from the API.
 */

const Text = z.string().nullable().optional();

export const OddsSportEntity = z.object({
	/** The sport key (`basketball_nba`). */
	id: z.string().min(1),
	title: Text,
	group: Text,
	description: Text,
	active: z.boolean().nullable().optional(),
	has_outrights: z.boolean().nullable().optional(),
});

export const OddsEventEntity = z.object({
	id: z.string().min(1),
	sport_key: Text,
	sport_title: Text,
	commence_time: z.union([z.string(), z.number()]).nullable().optional(),
	home_team: Text,
	away_team: Text,
	completed: z.boolean().nullable().optional(),
});

export type OddsSportEntity = z.infer<typeof OddsSportEntity>;
export type OddsEventEntity = z.infer<typeof OddsEventEntity>;
