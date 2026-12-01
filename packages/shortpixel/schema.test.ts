import { ShortpixelSchema } from './schema';
import { ShortpixelDomainEntity } from './schema/database';

describe('ShortpixelSchema', () => {
	it('stores the domain id and status code', () => {
		expect(Object.keys(ShortpixelSchema.entities)).toEqual(['domains']);
		expect(
			ShortpixelDomainEntity.safeParse({ id: 'example.com', statusCode: '2' })
				.success,
		).toBe(true);
		expect(ShortpixelDomainEntity.safeParse({ statusCode: '2' }).success).toBe(
			false,
		);
	});
});
