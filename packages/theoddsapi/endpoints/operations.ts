import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { oddsRequest, segment, toPublicResult } from '../client';
import type { TheOddsApiContext } from '../context';
import { OddsEventEntity } from '../schema/database';
import type { OddsResult } from './types';
import {
	EventsListInputSchema,
	EventsMarketsInputSchema,
	EventsOddsInputSchema,
	OddsGetInputSchema,
	OddsLegacyInputSchema,
	OddsResultSchema,
	ParticipantsListInputSchema,
	ScoresGetInputSchema,
	SportsListInputSchema,
} from './types';

export const sportsList: CorsairEndpoint<
	TheOddsApiContext,
	z.infer<typeof SportsListInputSchema>,
	OddsResult
> = async (ctx, input) => {
	const parsed = SportsListInputSchema.parse(input);
	let url = '/v4/sports';
	const result = OddsResultSchema.parse(
		toPublicResult(await oddsRequest(ctx.key, url)),
	);
	const table = ctx.database ? ctx.db.events : undefined;
	if (table) {
		for (const row of result.events) {
			const parsedRow = OddsEventEntity.safeParse(row);
			if (!parsedRow.success) continue;
			try {
				await table.upsertByEntityId(parsedRow.data.id, parsedRow.data);
			} catch {
				console.warn('Failed to save Odds API event');
			}
		}
	}
	await logEventFromContext(
		ctx,
		'theoddsapi.sports.list',
		{ count: result.events.length },
		'completed',
	);
	return result;
};

export const oddsGet: CorsairEndpoint<
	TheOddsApiContext,
	z.infer<typeof OddsGetInputSchema>,
	OddsResult
> = async (ctx, input) => {
	const parsed = OddsGetInputSchema.parse(input);
	let url = '/v4/sports/{sport}/odds';
	url = url.replace('{sport}', segment(String(parsed['sport'])));
	const query = new URLSearchParams();
	if (parsed['regions'] !== undefined)
		query.set('regions', String(parsed['regions']));
	if (parsed['markets'] !== undefined)
		query.set('markets', String(parsed['markets']));
	if (parsed['oddsFormat'] !== undefined)
		query.set('oddsFormat', String(parsed['oddsFormat']));
	if (parsed['dateFormat'] !== undefined)
		query.set('dateFormat', String(parsed['dateFormat']));
	if (parsed['eventIds'] !== undefined)
		query.set('eventIds', String(parsed['eventIds']));
	if (parsed['bookmakers'] !== undefined)
		query.set('bookmakers', String(parsed['bookmakers']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = OddsResultSchema.parse(
		toPublicResult(await oddsRequest(ctx.key, url)),
	);
	const table = ctx.database ? ctx.db.events : undefined;
	if (table) {
		for (const row of result.events) {
			const parsedRow = OddsEventEntity.safeParse(row);
			if (!parsedRow.success) continue;
			try {
				await table.upsertByEntityId(parsedRow.data.id, parsedRow.data);
			} catch {
				console.warn('Failed to save Odds API event');
			}
		}
	}
	await logEventFromContext(
		ctx,
		'theoddsapi.odds.get',
		{ count: result.events.length },
		'completed',
	);
	return result;
};

export const scoresGet: CorsairEndpoint<
	TheOddsApiContext,
	z.infer<typeof ScoresGetInputSchema>,
	OddsResult
> = async (ctx, input) => {
	const parsed = ScoresGetInputSchema.parse(input);
	let url = '/v4/sports/{sport}/scores';
	url = url.replace('{sport}', segment(String(parsed['sport'])));
	const query = new URLSearchParams();
	if (parsed['daysFrom'] !== undefined)
		query.set('daysFrom', String(parsed['daysFrom']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = OddsResultSchema.parse(
		toPublicResult(await oddsRequest(ctx.key, url)),
	);
	const table = ctx.database ? ctx.db.events : undefined;
	if (table) {
		for (const row of result.events) {
			const parsedRow = OddsEventEntity.safeParse(row);
			if (!parsedRow.success) continue;
			try {
				await table.upsertByEntityId(parsedRow.data.id, parsedRow.data);
			} catch {
				console.warn('Failed to save Odds API event');
			}
		}
	}
	await logEventFromContext(
		ctx,
		'theoddsapi.scores.get',
		{ count: result.events.length },
		'completed',
	);
	return result;
};

export const eventsList: CorsairEndpoint<
	TheOddsApiContext,
	z.infer<typeof EventsListInputSchema>,
	OddsResult
> = async (ctx, input) => {
	const parsed = EventsListInputSchema.parse(input);
	let url = '/v4/sports/{sport}/events';
	url = url.replace('{sport}', segment(String(parsed['sport'])));
	const result = OddsResultSchema.parse(
		toPublicResult(await oddsRequest(ctx.key, url)),
	);
	const table = ctx.database ? ctx.db.events : undefined;
	if (table) {
		for (const row of result.events) {
			const parsedRow = OddsEventEntity.safeParse(row);
			if (!parsedRow.success) continue;
			try {
				await table.upsertByEntityId(parsedRow.data.id, parsedRow.data);
			} catch {
				console.warn('Failed to save Odds API event');
			}
		}
	}
	await logEventFromContext(
		ctx,
		'theoddsapi.events.list',
		{ count: result.events.length },
		'completed',
	);
	return result;
};

export const eventsOdds: CorsairEndpoint<
	TheOddsApiContext,
	z.infer<typeof EventsOddsInputSchema>,
	OddsResult
> = async (ctx, input) => {
	const parsed = EventsOddsInputSchema.parse(input);
	let url = '/v4/sports/{sport}/events/{eventId}/odds';
	url = url.replace('{sport}', segment(String(parsed['sport'])));
	url = url.replace('{eventId}', segment(String(parsed['eventId'])));
	const query = new URLSearchParams();
	if (parsed['regions'] !== undefined)
		query.set('regions', String(parsed['regions']));
	if (parsed['markets'] !== undefined)
		query.set('markets', String(parsed['markets']));
	if (parsed['oddsFormat'] !== undefined)
		query.set('oddsFormat', String(parsed['oddsFormat']));
	if (parsed['dateFormat'] !== undefined)
		query.set('dateFormat', String(parsed['dateFormat']));
	if (parsed['bookmakers'] !== undefined)
		query.set('bookmakers', String(parsed['bookmakers']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = OddsResultSchema.parse(
		toPublicResult(await oddsRequest(ctx.key, url)),
	);
	const table = ctx.database ? ctx.db.events : undefined;
	if (table) {
		for (const row of result.events) {
			const parsedRow = OddsEventEntity.safeParse(row);
			if (!parsedRow.success) continue;
			try {
				await table.upsertByEntityId(parsedRow.data.id, parsedRow.data);
			} catch {
				console.warn('Failed to save Odds API event');
			}
		}
	}
	await logEventFromContext(
		ctx,
		'theoddsapi.events.odds',
		{ count: result.events.length },
		'completed',
	);
	return result;
};

export const eventsMarkets: CorsairEndpoint<
	TheOddsApiContext,
	z.infer<typeof EventsMarketsInputSchema>,
	OddsResult
> = async (ctx, input) => {
	const parsed = EventsMarketsInputSchema.parse(input);
	let url = '/v4/sports/{sport}/events/{eventId}/markets';
	url = url.replace('{sport}', segment(String(parsed['sport'])));
	url = url.replace('{eventId}', segment(String(parsed['eventId'])));
	const query = new URLSearchParams();
	if (parsed['regions'] !== undefined)
		query.set('regions', String(parsed['regions']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = OddsResultSchema.parse(
		toPublicResult(await oddsRequest(ctx.key, url)),
	);
	const table = ctx.database ? ctx.db.events : undefined;
	if (table) {
		for (const row of result.events) {
			const parsedRow = OddsEventEntity.safeParse(row);
			if (!parsedRow.success) continue;
			try {
				await table.upsertByEntityId(parsedRow.data.id, parsedRow.data);
			} catch {
				console.warn('Failed to save Odds API event');
			}
		}
	}
	await logEventFromContext(
		ctx,
		'theoddsapi.events.markets',
		{ count: result.events.length },
		'completed',
	);
	return result;
};

export const participantsList: CorsairEndpoint<
	TheOddsApiContext,
	z.infer<typeof ParticipantsListInputSchema>,
	OddsResult
> = async (ctx, input) => {
	const parsed = ParticipantsListInputSchema.parse(input);
	let url = '/v4/sports/{sport}/participants';
	url = url.replace('{sport}', segment(String(parsed['sport'])));
	const result = OddsResultSchema.parse(
		toPublicResult(await oddsRequest(ctx.key, url)),
	);
	const table = ctx.database ? ctx.db.events : undefined;
	if (table) {
		for (const row of result.events) {
			const parsedRow = OddsEventEntity.safeParse(row);
			if (!parsedRow.success) continue;
			try {
				await table.upsertByEntityId(parsedRow.data.id, parsedRow.data);
			} catch {
				console.warn('Failed to save Odds API event');
			}
		}
	}
	await logEventFromContext(
		ctx,
		'theoddsapi.participants.list',
		{ count: result.events.length },
		'completed',
	);
	return result;
};

export const oddsLegacy: CorsairEndpoint<
	TheOddsApiContext,
	z.infer<typeof OddsLegacyInputSchema>,
	OddsResult
> = async (ctx, input) => {
	const parsed = OddsLegacyInputSchema.parse(input);
	let url = '/v3/odds';
	const query = new URLSearchParams();
	if (parsed['sport'] !== undefined)
		query.set('sport', String(parsed['sport']));
	if (parsed['region'] !== undefined)
		query.set('region', String(parsed['region']));
	const qs = query.toString();
	if (qs) url = `${url}?${qs}`;
	const result = OddsResultSchema.parse(
		toPublicResult(await oddsRequest(ctx.key, url)),
	);
	const table = ctx.database ? ctx.db.events : undefined;
	if (table) {
		for (const row of result.events) {
			const parsedRow = OddsEventEntity.safeParse(row);
			if (!parsedRow.success) continue;
			try {
				await table.upsertByEntityId(parsedRow.data.id, parsedRow.data);
			} catch {
				console.warn('Failed to save Odds API event');
			}
		}
	}
	await logEventFromContext(
		ctx,
		'theoddsapi.odds.legacy',
		{ count: result.events.length },
		'completed',
	);
	return result;
};
