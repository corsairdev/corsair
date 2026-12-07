import { MxtoolboxSchema } from './schema';
import { MxLookupEntity, MxMonitorEntity } from './schema/database';

describe('MxtoolboxSchema', () => {
	it('stores lookup counts and monitors, not check details', () => {
		expect(Object.keys(MxtoolboxSchema.entities)).toEqual([
			'lookups',
			'monitors',
		]);
		expect(
			MxLookupEntity.safeParse({
				id: 'mx:example.com',
				command: 'mx',
				argument: 'example.com',
				failed: 0,
				warnings: 0,
				passed: 1,
				timeouts: 0,
			}).success,
		).toBe(true);
		expect(MxLookupEntity.safeParse({ failed: 1 }).success).toBe(false);
		expect(
			MxMonitorEntity.safeParse({
				id: 'm-1',
				failing: 0,
				warnings: 0,
				tags: ['production'],
			}).success,
		).toBe(true);
	});
});
