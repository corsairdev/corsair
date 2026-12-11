import {
	AsnLookupInputSchema,
	AsnLookupResponseSchema,
	FreeIpLookupInputSchema,
	FreeIpLookupResponseSchema,
	IPDATA_FIELDS,
	IpLookupInputSchema,
	IpLookupResponseSchema,
} from './endpoints/types';
import { IpdataCoSchema } from './schema';
import { ipdataCoEntities } from './schema/database';

describe('IPdata.co schema', () => {
	it('declares a semver version and no persisted entities', () => {
		expect(IpdataCoSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
		expect(IpdataCoSchema.entities).toBe(ipdataCoEntities);
		expect(IpdataCoSchema.entities).toEqual({});
	});
});

describe('IP lookup schemas', () => {
	const response = {
		ip: '8.8.8.8',
		is_eu: false,
		city: null,
		region: null,
		region_code: null,
		country_name: 'United States',
		country_code: 'US',
		continent_name: 'North America',
		continent_code: 'NA',
		latitude: 37.751,
		longitude: -97.822,
		postal: null,
		calling_code: '1',
		flag: 'https://ipdata.co/flags/us.png',
		emoji_flag: '🇺🇸',
		emoji_unicode: 'U+1F1FA U+1F1F8',
		asn: {
			asn: 'AS15169',
			name: 'Google LLC',
			domain: 'google.com',
			route: '35.192.0.0/14',
			type: 'hosting',
		},
		threat: {
			is_tor: false,
			is_proxy: false,
			is_anonymous: false,
			is_known_attacker: false,
			is_known_abuser: false,
			is_threat: false,
			is_bogon: false,
			blocklists: [],
		},
	};

	it('accepts documented IP lookup inputs and rejects undocumented fields', () => {
		expect(IpLookupInputSchema.safeParse({ ip: '8.8.8.8' }).success).toBe(true);
		expect(
			IpLookupInputSchema.safeParse({ ip: '8.8.8.8', fields: 'city,asn' })
				.success,
		).toBe(true);
		expect(
			IpLookupInputSchema.safeParse({ ip: '8.8.8.8', fields: 'city,unknown' })
				.success,
		).toBe(false);
		expect(IpLookupInputSchema.safeParse({ ip: '' }).success).toBe(false);
		expect(
			IpLookupInputSchema.safeParse({ ip: '8.8.8.8', region: 'eu' }).success,
		).toBe(true);
		expect(
			IpLookupInputSchema.safeParse({ ip: '8.8.8.8', region: 'other' }).success,
		).toBe(false);
		expect(
			IpLookupInputSchema.safeParse({ ip: '8.8.8.8', callback: 'fn' }).success,
		).toBe(false);
	});

	it('matches a documented full response and nullable location fields', () => {
		expect(IpLookupResponseSchema.safeParse(response).success).toBe(true);
		expect(
			IpLookupResponseSchema.safeParse({ ...response, carrier: null }).success,
		).toBe(true);
		expect(
			IpLookupResponseSchema.safeParse({
				...response,
				carrier: { name: 'Verizon', mcc: '310', mnc: '004' },
			}).success,
		).toBe(true);
		expect(
			IpLookupResponseSchema.safeParse({ city: 'Mountain View' }).success,
		).toBe(true);
		expect(IpLookupResponseSchema.safeParse({}).success).toBe(false);
		expect(
			IpLookupResponseSchema.safeParse({ ...response, latitude: '37.751' })
				.success,
		).toBe(false);
		expect(
			IpLookupResponseSchema.safeParse({ ...response, extra_field: true })
				.success,
		).toBe(false);
	});

	it('allows only documented field names in the filtering query', () => {
		expect(IPDATA_FIELDS).toContain('threat');
		expect(IPDATA_FIELDS).toContain('is_satellite');
		expect(IPDATA_FIELDS).toContain('is_leased');
		expect(
			IpLookupInputSchema.safeParse({
				ip: '8.8.8.8',
				fields: 'is_satellite,is_leased',
			}).success,
		).toBe(true);
		expect(
			IpLookupInputSchema.safeParse({
				ip: '8.8.8.8',
				fields: 'is_satellite,unknown',
			}).success,
		).toBe(false);
		expect(IPDATA_FIELDS).not.toContain('region_type');
	});
});

describe('ASN lookup schemas', () => {
	it('requires an uppercase AS prefix and numeric ASN', () => {
		expect(AsnLookupInputSchema.safeParse({ asn: 'AS15169' }).success).toBe(
			true,
		);
		expect(AsnLookupInputSchema.safeParse({ asn: '15169' }).success).toBe(
			false,
		);
		expect(AsnLookupInputSchema.safeParse({ asn: 'ASfoo' }).success).toBe(
			false,
		);
		expect(
			AsnLookupInputSchema.safeParse({ asn: 'AS15169', region: 'eu' }).success,
		).toBe(true);
		expect(
			AsnLookupInputSchema.safeParse({ asn: 'AS15169', ip: '8.8.8.8' }).success,
		).toBe(false);
	});

	it('validates the documented advanced ASN response', () => {
		const response = {
			domain: 'google.com',
			usage: 'hosting',
			name: 'Google LLC',
			ipv4_prefixes: ['8.8.8.0/24'],
			ipv6_prefixes: ['2001:4860::/32'],
			num_ips: '16777216',
			registry: 'arin',
			country: 'US',
			date: '2000-03-30',
			status: 'assigned',
			upstream: [174, 3356],
			downstream: [15169],
			peers: [6939],
		};
		expect(AsnLookupResponseSchema.safeParse(response).success).toBe(true);
		expect(
			AsnLookupResponseSchema.safeParse({ ...response, num_ips: 16777216 })
				.success,
		).toBe(true);
		expect(AsnLookupResponseSchema.safeParse({}).success).toBe(false);
		expect(
			AsnLookupResponseSchema.safeParse({ ...response, peers: '6939' }).success,
		).toBe(false);
	});
});

describe('ipdata.free schemas', () => {
	it('accepts a keyless caller-IP lookup or a specific IP and rejects extras', () => {
		expect(FreeIpLookupInputSchema.safeParse({}).success).toBe(true);
		expect(FreeIpLookupInputSchema.safeParse({ ip: '8.8.8.8' }).success).toBe(
			true,
		);
		expect(FreeIpLookupInputSchema.safeParse({ ip: '' }).success).toBe(false);
		expect(
			FreeIpLookupInputSchema.safeParse({ ip: '8.8.8.8', fields: 'city' })
				.success,
		).toBe(false);
	});

	it('validates the separate compact free-tier response and quota-reduced shape', () => {
		const fullResponse = {
			ip: '8.8.8.8',
			country: 'US',
			asn: 'AS15169',
			org: 'Google LLC',
			city: 'Mountain View',
			region: 'California',
			latitude: 37.751,
			longitude: -97.822,
			postal: '94043',
			timezone: 'America/Los_Angeles',
		};
		expect(FreeIpLookupResponseSchema.safeParse(fullResponse).success).toBe(
			true,
		);
		expect(
			FreeIpLookupResponseSchema.safeParse({
				ip: '8.8.8.8',
				country: 'US',
				asn: 'AS15169',
				org: 'Google LLC',
			}).success,
		).toBe(true);
		expect(
			FreeIpLookupResponseSchema.safeParse({ ...fullResponse, city: null })
				.success,
		).toBe(false);
	});
});
