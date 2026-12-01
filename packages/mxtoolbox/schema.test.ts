import { MxtoolboxSchema } from './schema';
import { MxLookupEntity } from './schema/database';

describe('MxtoolboxSchema', () => {
	it('stores the lookup id and the check counts', () => {
		expect(Object.keys(MxtoolboxSchema.entities)).toEqual(['lookups']);
		expect(
			MxLookupEntity.safeParse({ id: 'u1', failed: 1, passed: 2 }).success,
		).toBe(true);
		expect(MxLookupEntity.safeParse({ failed: 1 }).success).toBe(false);
	});
});
