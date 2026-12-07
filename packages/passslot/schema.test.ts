import { PassslotSchema } from './schema';
import { PassslotRecordEntity } from './schema/database';

describe('PassslotSchema', () => {
	it('stores the id and name only', () => {
		expect(Object.keys(PassslotSchema.entities)).toEqual(['records']);
		expect(
			PassslotRecordEntity.safeParse({ id: '3', name: 'Scanner 3' }).success,
		).toBe(true);
		expect(PassslotRecordEntity.safeParse({ name: 'Scanner 3' }).success).toBe(
			false,
		);
	});
});
