import { GtmetrixSchema } from './schema';
import { GtResourceEntity } from './schema/database';

describe('GtmetrixSchema', () => {
	it('stores the resource id and type', () => {
		expect(Object.keys(GtmetrixSchema.entities)).toEqual(['resources']);
		expect(GtResourceEntity.safeParse({ id: 'r1', type: 'test' }).success).toBe(
			true,
		);
		expect(GtResourceEntity.safeParse({ type: 'test' }).success).toBe(false);
	});
});
