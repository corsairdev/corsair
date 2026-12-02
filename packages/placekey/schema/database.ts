import { z } from 'zod';

/**
 * A Placekey that was looked up, with the related keys and match confidence
 * when they were asked for. Addresses, coordinates, phone numbers and
 * websites are not stored.
 */
export const PlaceEntity = z.object({
	id: z.string().min(1),
	addressPlacekey: z.string().optional(),
	buildingPlacekey: z.string().optional(),
	confidenceScore: z.string().optional(),
});

export type PlaceEntity = z.infer<typeof PlaceEntity>;
