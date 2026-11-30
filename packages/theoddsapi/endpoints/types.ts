import { z } from 'zod';
import { OddsEventEntity } from '../schema/database';

export const OddsResultSchema = z.object({ events: z.array(OddsEventEntity) });
export type OddsResult = z.infer<typeof OddsResultSchema>;

export const SportsListInputSchema = z.object({});

export const OddsGetInputSchema = z.object({
	sport: z.string().min(1),
	regions: z.string().min(1),
	markets: z.string().min(1).optional(),
	oddsFormat: z.string().min(1).optional(),
	dateFormat: z.string().min(1).optional(),
	eventIds: z.string().min(1).optional(),
	bookmakers: z.string().min(1).optional(),
});

export const ScoresGetInputSchema = z.object({
	sport: z.string().min(1),
	daysFrom: z.string().min(1).optional(),
});

export const EventsListInputSchema = z.object({
	sport: z.string().min(1),
});

export const EventsOddsInputSchema = z.object({
	sport: z.string().min(1),
	eventId: z.string().min(1),
	regions: z.string().min(1),
	markets: z.string().min(1).optional(),
	oddsFormat: z.string().min(1).optional(),
	dateFormat: z.string().min(1).optional(),
	bookmakers: z.string().min(1).optional(),
});

export const EventsMarketsInputSchema = z.object({
	sport: z.string().min(1),
	eventId: z.string().min(1),
	regions: z.string().min(1),
});

export const ParticipantsListInputSchema = z.object({
	sport: z.string().min(1),
});

export const OddsLegacyInputSchema = z.object({
	sport: z.string().min(1),
	region: z.string().min(1),
});

export const EndpointInputSchemas = {
	'sports.list': SportsListInputSchema,
	'odds.get': OddsGetInputSchema,
	'scores.get': ScoresGetInputSchema,
	'events.list': EventsListInputSchema,
	'events.odds': EventsOddsInputSchema,
	'events.markets': EventsMarketsInputSchema,
	'participants.list': ParticipantsListInputSchema,
	'odds.legacy': OddsLegacyInputSchema,
} as const;

export const EndpointOutputSchemas = {
	'sports.list': OddsResultSchema,
	'odds.get': OddsResultSchema,
	'scores.get': OddsResultSchema,
	'events.list': OddsResultSchema,
	'events.odds': OddsResultSchema,
	'events.markets': OddsResultSchema,
	'participants.list': OddsResultSchema,
	'odds.legacy': OddsResultSchema,
} as const;
