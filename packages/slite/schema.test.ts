import { SliteSchema } from './schema';
import { RecordEntity } from './schema/database';

describe('SliteSchema', () => {
	it('stores the id only', () => {
		expect(Object.keys(SliteSchema.entities)).toEqual(['records']);
		expect(RecordEntity.safeParse({ id: 'rec_1' }).success).toBe(true);
		expect(
			RecordEntity.safeParse({ email: 'person@example.com' }).success,
		).toBe(false);
	});
});
