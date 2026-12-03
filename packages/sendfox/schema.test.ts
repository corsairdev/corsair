import { SendfoxSchema } from './schema';
import { RecordEntity } from './schema/database';

describe('SendfoxSchema', () => {
	it('stores the id only', () => {
		expect(Object.keys(SendfoxSchema.entities)).toEqual(['records']);
		expect(RecordEntity.safeParse({ id: 'rec_1' }).success).toBe(true);
		expect(
			RecordEntity.safeParse({ email: 'person@example.com' }).success,
		).toBe(false);
	});
});
