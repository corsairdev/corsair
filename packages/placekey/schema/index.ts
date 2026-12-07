import { PlaceEntity } from './database';

export const PlacekeySchema = {
	version: '1.0.0',
	entities: { places: PlaceEntity },
} as const;
