import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { oddsRequest, segment } from '../client';
import type { TheOddsApiContext } from '../context';
import { OddsEventEntity, OddsSportEntity } from '../schema/database';
import type {
	TheOddsApiEndpointInputs,
	TheOddsApiEndpointOutputs,
	TheOddsApiOperationId,
} from './types';
import { EndpointInputSchemas, EndpointOutputSchemas } from './types';

type Route = {
	/** Path; `{sport}` and `{eventId}` are filled from the input. */
	path: string;
	/** Which local table the response's records go to. */
	save?: 'sports' | 'events';
};

/** Every route (all GET), from https://the-odds-api.com/liveapi/guides/v4/. */
export const ODDS_ROUTES = {
	'sports.list': { path: '/v4/sports', save: 'sports' },
	'odds.get': { path: '/v4/sports/{sport}/odds', save: 'events' },
	'scores.get': { path: '/v4/sports/{sport}/scores', save: 'events' },
	'events.list': { path: '/v4/sports/{sport}/events', save: 'events' },
	'events.odds': { path: '/v4/sports/{sport}/events/{eventId}/odds' },
	'events.markets': { path: '/v4/sports/{sport}/events/{eventId}/markets' },
	'participants.list': { path: '/v4/sports/{sport}/participants' },
	'historical.odds': { path: '/v4/historical/sports/{sport}/odds' },
	'historical.events': { path: '/v4/historical/sports/{sport}/events' },
	'historical.eventOdds': {
		path: '/v4/historical/sports/{sport}/events/{eventId}/odds',
	},
	'historical.eventMarkets': {
		path: '/v4/historical/sports/{sport}/events/{eventId}/markets',
	},
	// v3 takes the sport as a query value.
	'odds.legacy': { path: '/v3/odds' },
} as const satisfies Record<TheOddsApiOperationId, Route>;

const PATH_FIELDS = ['sport', 'eventId'] as const;

async function save(
	ctx: TheOddsApiContext,
	table: 'sports' | 'events',
	body: unknown,
): Promise<void> {
	if (!ctx.database || !Array.isArray(body)) return;
	const store = ctx.db[table];
	if (!store) return;
	for (const item of body) {
		if (!item || typeof item !== 'object') continue;
		// `unknown` values: each row is checked by its entity schema.
		const record = item as Record<string, unknown>;
		const parsed =
			table === 'sports'
				? OddsSportEntity.safeParse({ ...record, id: record.key })
				: OddsEventEntity.safeParse(record);
		if (!parsed.success) continue;
		try {
			await store.upsertByEntityId(parsed.data.id, parsed.data);
		} catch {
			// The API result is still returned; only the local copy is missed.
			console.warn(`[theoddsapi] could not save a ${table} record`);
		}
	}
}

function oddsOperation<Id extends TheOddsApiOperationId>(
	id: Id,
): CorsairEndpoint<
	TheOddsApiContext,
	TheOddsApiEndpointInputs[Id],
	TheOddsApiEndpointOutputs[Id]
> {
	const route: Route = ODDS_ROUTES[id];
	return async (ctx, input) => {
		// `unknown` values: each operation's fields differ; they were just validated.
		const fields = EndpointInputSchemas[id].parse(input ?? {}) as Record<
			string,
			string | number | boolean | undefined
		>;
		let path = route.path;
		const query: Record<string, string | number | boolean> = {};
		for (const [name, value] of Object.entries(fields)) {
			if (value === undefined) continue;
			const placeholder = `{${name}}`;
			if (
				(PATH_FIELDS as readonly string[]).includes(name) &&
				path.includes(placeholder)
			) {
				path = path.replace(placeholder, segment(String(value)));
			} else {
				query[name] = value;
			}
		}
		const body = await oddsRequest(ctx.key, path, query);
		const result = EndpointOutputSchemas[id].parse(
			body,
		) as TheOddsApiEndpointOutputs[Id];
		if (route.save) await save(ctx, route.save, result);
		await logEventFromContext(
			ctx,
			`theoddsapi.${id}`,
			{ count: Array.isArray(result) ? result.length : 1 },
			'completed',
		);
		return result;
	};
}

export const sportsList = oddsOperation('sports.list');
export const oddsGet = oddsOperation('odds.get');
export const scoresGet = oddsOperation('scores.get');
export const eventsList = oddsOperation('events.list');
export const eventsOdds = oddsOperation('events.odds');
export const eventsMarkets = oddsOperation('events.markets');
export const participantsList = oddsOperation('participants.list');
export const historicalOdds = oddsOperation('historical.odds');
export const historicalEvents = oddsOperation('historical.events');
export const historicalEventOdds = oddsOperation('historical.eventOdds');
export const historicalEventMarkets = oddsOperation('historical.eventMarkets');
export const oddsLegacy = oddsOperation('odds.legacy');
