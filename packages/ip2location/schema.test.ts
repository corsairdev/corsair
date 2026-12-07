import { Ip2locationSchema } from './schema';
import { Ip2locationLookupEntity } from './schema/database';

const ROW = {
	ip: '8.8.8.8',
	country_code: 'US',
	country_name: 'United States of America',
	region_name: 'California',
	city_name: 'Mountain View',
	latitude: 37.38605,
	longitude: -122.08385,
	zip_code: '94043',
	time_zone: '-08:00',
	asn: '15169',
	as: 'Google LLC',
	is_proxy: false,
};

describe('IP2Location.io schema', () => {
	it('declares a semver version and the lookups entity', () => {
		expect(Ip2locationSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
		expect(Object.keys(Ip2locationSchema.entities)).toEqual(['lookups']);
	});

	it('accepts a lookup row and rejects one with no address', () => {
		expect(Ip2locationLookupEntity.parse(ROW)).toEqual(ROW);
		expect(
			Ip2locationLookupEntity.safeParse({ country_code: 'US' }).success,
		).toBe(false);
		expect(Ip2locationLookupEntity.safeParse({ ip: '' }).success).toBe(false);
	});

	it('accepts a row with only the address', () => {
		expect(Ip2locationLookupEntity.parse({ ip: '1.1.1.1' })).toEqual({
			ip: '1.1.1.1',
		});
	});
});
