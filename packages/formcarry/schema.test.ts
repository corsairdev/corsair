import { FormcarrySchema } from './schema';
import { FormcarryRecordEntity } from './schema/database';

describe('FormcarrySchema', () => {
	it('stores an id and an optional name', () => {
		expect(Object.keys(FormcarrySchema.entities)).toEqual(['records']);
		expect(
			FormcarryRecordEntity.safeParse({ id: 'f1', name: 'Contact' }).success,
		).toBe(true);
		expect(FormcarryRecordEntity.safeParse({ name: 'Contact' }).success).toBe(
			false,
		);
	});
});
