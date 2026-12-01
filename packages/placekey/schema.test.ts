import { PlacekeySchema } from './schema';
import { PlaceEntity } from './schema/database';

describe('PlacekeySchema', () => {
	it('stores the placekey id only', () => {
		expect(Object.keys(PlacekeySchema.entities)).toEqual(['places']);
		expect(PlaceEntity.safeParse({ id: 'pk1' }).success).toBe(true);
		expect(PlaceEntity.safeParse({ latitude: 1 }).success).toBe(false);
	});
});
