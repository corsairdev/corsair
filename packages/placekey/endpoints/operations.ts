import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { placekeyRequest, queryFields, toPublicResult } from '../client';
import type { PlacekeyContext } from '../context';
import { PlaceEntity } from '../schema/database';
import type { PlaceResult } from './types';
import {
	GeocodeFromAddressInputSchema,
	PlacekeyFromAddressInputSchema,
	PlacekeyFromCoordinatesInputSchema,
	PlacekeyGetInputSchema,
	PlacekeysBulkInputSchema,
	PlaceResultSchema,
} from './types';

async function persist(
	ctx: PlacekeyContext,
	event: string,
	result: PlaceResult,
) {
	const table = ctx.database ? ctx.db.places : undefined;
	if (table) {
		for (const row of result.places) {
			const parsedRow = PlaceEntity.safeParse({ id: row.id });
			if (!parsedRow.success) continue;
			try {
				await table.upsertByEntityId(parsedRow.data.id, parsedRow.data);
			} catch {
				console.warn('Failed to save Placekey place');
			}
		}
	}
	await logEventFromContext(
		ctx,
		`placekey.${event}`,
		{ count: result.places.length },
		'completed',
	);
	return result;
}

async function single(
	ctx: PlacekeyContext,
	event: string,
	body: unknown,
): Promise<PlaceResult> {
	const result = PlaceResultSchema.parse(
		toPublicResult(await placekeyRequest(ctx.key, '/v1/placekey', body)),
	);
	return persist(ctx, event, result);
}

export const placekeyGet: CorsairEndpoint<
	PlacekeyContext,
	z.infer<typeof PlacekeyGetInputSchema>,
	PlaceResult
> = async (ctx, input) => {
	const parsed = PlacekeyGetInputSchema.parse(input);
	return single(ctx, 'placekey.get', { query: queryFields(parsed) });
};

export const placekeyFromAddress: CorsairEndpoint<
	PlacekeyContext,
	z.infer<typeof PlacekeyFromAddressInputSchema>,
	PlaceResult
> = async (ctx, input) => {
	const parsed = PlacekeyFromAddressInputSchema.parse(input);
	return single(ctx, 'placekey.fromAddress', { query: queryFields(parsed) });
};

export const placekeyFromCoordinates: CorsairEndpoint<
	PlacekeyContext,
	z.infer<typeof PlacekeyFromCoordinatesInputSchema>,
	PlaceResult
> = async (ctx, input) => {
	const parsed = PlacekeyFromCoordinatesInputSchema.parse(input);
	return single(ctx, 'placekey.fromCoordinates', {
		query: queryFields(parsed),
	});
};

export const geocodeFromAddress: CorsairEndpoint<
	PlacekeyContext,
	z.infer<typeof GeocodeFromAddressInputSchema>,
	PlaceResult
> = async (ctx, input) => {
	const parsed = GeocodeFromAddressInputSchema.parse(input);
	return single(ctx, 'geocode.fromAddress', {
		query: queryFields(parsed),
		options: { fields: ['geocode'] },
	});
};

export const placekeysBulk: CorsairEndpoint<
	PlacekeyContext,
	z.infer<typeof PlacekeysBulkInputSchema>,
	PlaceResult
> = async (ctx, input) => {
	const parsed = PlacekeysBulkInputSchema.parse(input);
	const queries = parsed.queries.map((item) => ({
		...(item.queryId !== undefined ? { query_id: item.queryId } : {}),
		...queryFields(item),
	}));
	const result = PlaceResultSchema.parse(
		toPublicResult(
			await placekeyRequest(ctx.key, '/v1/placekeys', { queries }),
		),
	);
	return persist(ctx, 'placekeys.bulk', result);
};
