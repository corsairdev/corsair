import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { placekeyRequest, toApiQuery, withOptions } from '../client';
import type { PlacekeyContext } from '../context';
import { PlaceEntity } from '../schema/database';
import type { PlacekeyQuery, PlacekeyResult } from './types';
import {
	GeocodeFromAddressInputSchema,
	PlacekeyFromAddressInputSchema,
	PlacekeyFromCoordinatesInputSchema,
	PlacekeyGetInputSchema,
	PlacekeyResultListSchema,
	PlacekeyResultSchema,
	PlacekeysBulkInputSchema,
} from './types';

type Endpoint<I extends z.ZodTypeAny, O extends z.ZodTypeAny> = CorsairEndpoint<
	PlacekeyContext,
	z.input<I>,
	z.infer<O>
>;

async function persist(
	ctx: PlacekeyContext,
	event: string,
	results: PlacekeyResult[],
) {
	const table = ctx.database ? ctx.db?.places : undefined;
	if (table) {
		for (const result of results) {
			const row = PlaceEntity.safeParse({
				id: result.placekey,
				addressPlacekey: result.address_placekey ?? undefined,
				buildingPlacekey: result.building_placekey ?? undefined,
				confidenceScore: result.confidence_score ?? undefined,
			});
			if (!row.success) continue;
			try {
				await table.upsertByEntityId(row.data.id, row.data);
			} catch {
				console.warn('Failed to save Placekey place');
			}
		}
	}
	await logEventFromContext(
		ctx,
		`placekey.${event}`,
		{
			count: results.length,
			matched: results.filter((r) => r.placekey).length,
		},
		'completed',
	);
}

async function lookup(
	ctx: PlacekeyContext,
	event: string,
	query: PlacekeyQuery,
	fields: readonly string[] | undefined,
): Promise<PlacekeyResult> {
	const result = await placekeyRequest(
		ctx.key,
		'/v1/placekey',
		withOptions({ query: toApiQuery(query) }, fields),
		PlacekeyResultSchema,
	);
	await persist(ctx, event, [result]);
	return result;
}

export const placekeyGet: Endpoint<
	typeof PlacekeyGetInputSchema,
	typeof PlacekeyResultSchema
> = async (ctx, input) => {
	const { fields, ...query } = PlacekeyGetInputSchema.parse(input);
	return lookup(ctx, 'placekey.get', query, fields);
};

export const placekeyFromAddress: Endpoint<
	typeof PlacekeyFromAddressInputSchema,
	typeof PlacekeyResultSchema
> = async (ctx, input) => {
	const { fields, ...query } = PlacekeyFromAddressInputSchema.parse(input);
	return lookup(ctx, 'placekey.fromAddress', query, fields);
};

export const placekeyFromCoordinates: Endpoint<
	typeof PlacekeyFromCoordinatesInputSchema,
	typeof PlacekeyResultSchema
> = async (ctx, input) => {
	const { fields, ...query } = PlacekeyFromCoordinatesInputSchema.parse(input);
	return lookup(ctx, 'placekey.fromCoordinates', query, fields);
};

/** Always asks for geocode, plus any other fields given. */
export const geocodeFromAddress: Endpoint<
	typeof GeocodeFromAddressInputSchema,
	typeof PlacekeyResultSchema
> = async (ctx, input) => {
	const { fields, ...query } = GeocodeFromAddressInputSchema.parse(input);
	const all = [...new Set([...(fields ?? []), 'geocode'])];
	return lookup(ctx, 'geocode.fromAddress', query, all);
};

export const placekeysBulk: Endpoint<
	typeof PlacekeysBulkInputSchema,
	typeof PlacekeyResultListSchema
> = async (ctx, input) => {
	const { queries, fields } = PlacekeysBulkInputSchema.parse(input);
	const results = await placekeyRequest(
		ctx.key,
		'/v1/placekeys',
		withOptions({ queries: queries.map(toApiQuery) }, fields),
		PlacekeyResultListSchema,
	);
	await persist(ctx, 'placekeys.bulk', results);
	return results;
};
