import { PlacekeySchema } from './schema';
import { PlaceEntity } from './schema/database';

describe('PlacekeySchema', () => {
	it('stores Placekeys and match details, not addresses', () => {
		expect(Object.keys(PlacekeySchema.entities)).toEqual(['places']);
		expect(
			PlaceEntity.safeParse({
				id: '227-223@5vg-82n-pgk',
				addressPlacekey: '227@5vg-82n-pgk',
				confidenceScore: 'HIGH',
			}).success,
		).toBe(true);
		expect(PlaceEntity.safeParse({ addressPlacekey: 'x' }).success).toBe(false);
		expect(Object.keys(PlaceEntity.shape)).not.toContain('streetAddress');
	});
});
