import { RawgSchema } from './schema';
import { RawgRecordEntity } from './schema/database';

describe('RawgSchema', () => {
	it('stores id, name, and slug', () => {
		expect(RawgSchema.version).toBe('1.0.0');
		expect(Object.keys(RawgSchema.entities)).toEqual(['records']);
		expect(
			RawgRecordEntity.safeParse({ id: '1', name: 'Portal', slug: 'portal' })
				.success,
		).toBe(true);
		expect(RawgRecordEntity.safeParse({ name: 'Portal' }).success).toBe(false);
	});
});
