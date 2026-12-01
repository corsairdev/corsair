import { z } from 'zod';

/** A Placekey id. Addresses, coordinates, phones, and websites are not stored. */
export const PlaceEntity = z.object({
	id: z.string().min(1),
});

export type PlaceEntity = z.infer<typeof PlaceEntity>;
