import { SenderSchema } from './schema';
import { RecordEntity } from './schema/database';

describe('SenderSchema', () => {
	it('stores the id only', () => {
		expect(Object.keys(SenderSchema.entities)).toEqual(['records']);
		expect(RecordEntity.safeParse({ id: 'rec_1' }).success).toBe(true);
		expect(
			RecordEntity.safeParse({ email: 'person@example.com' }).success,
		).toBe(false);
	});
});
