import { ShortpixelSchema } from './schema';
import { ShortpixelDomainEntity } from './schema/database';

describe('ShortpixelSchema', () => {
	it('stores CDN domains by name with their status and credits', () => {
		expect(Object.keys(ShortpixelSchema.entities)).toEqual(['domains']);
		expect(
			ShortpixelDomainEntity.safeParse({
				id: 'example.com',
				status: 2,
				hasAccount: true,
				cdnQuota: 100,
				usedCdn: 0,
			}).success,
		).toBe(true);
		expect(ShortpixelDomainEntity.safeParse({ status: 2 }).success).toBe(false);
	});
});
