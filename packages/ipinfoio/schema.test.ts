import {
	CoreLookupResponseSchema,
	IpLookupInputSchema,
	LiteBatchInputSchema,
	LiteBatchResponseSchema,
	LiteFieldInputSchema,
	LiteLookupResponseSchema,
	MaxLookupResponseSchema,
	PlusLookupResponseSchema,
} from './endpoints/types';
import { IpinfoIoSchema } from './schema';
import { IpinfoIoEntities } from './schema/database';

const coreResponse = {
	ip: '8.8.8.8',
	geo: { city: 'Mountain View', country_code: 'US' },
	as: { asn: 'AS15169', type: 'hosting' },
	is_anycast: true,
};

const plusResponse = {
	ip: '8.8.8.8',
	geo: { city: 'Mountain View', dma_code: '807', geoname_id: '5391959' },
	place: {
		name: 'Museum of History and Industry (MOHAI)',
		category: 'museum',
	},
	as: { asn: 'AS15169', last_changed: '2025-03-09' },
	mobile: { name: 'dtac', mcc: '520', mnc: '05' },
	anonymous: { is_vpn: false, is_proxy: false },
};

const maxResponse = {
	...plusResponse,
	place: {
		name: 'Museum of History and Industry (MOHAI)',
		category: 'museum',
		ssid: 'MOHAI-Guest',
		latitude: 47.6275,
		longitude: -122.3367,
	},
	anonymous: {
		is_vpn: false,
		is_proxy: false,
		is_res_proxy: true,
		last_seen: '2026-03-29',
		percent_days_seen: 63,
	},
};

describe('IPinfo.io database schema', () => {
	it('declares a semver version and no persisted entities', () => {
		expect(IpinfoIoSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
		expect(IpinfoIoSchema.entities).toBe(IpinfoIoEntities);
		expect(IpinfoIoEntities).toEqual({});
	});
});

describe('IPinfo.io request schemas', () => {
	it('accepts me, IPv4, and IPv6 lookups while rejecting invalid IPs and extra fields', () => {
		expect(IpLookupInputSchema.safeParse({}).success).toBe(true);
		expect(IpLookupInputSchema.safeParse({ ip: 'me' }).success).toBe(true);
		expect(IpLookupInputSchema.safeParse({ ip: '8.8.8.8' }).success).toBe(true);
		expect(
			IpLookupInputSchema.safeParse({ ip: '2001:4860:4860::8888' }).success,
		).toBe(true);
		expect(IpLookupInputSchema.safeParse({ ip: 'not-an-ip' }).success).toBe(
			false,
		);
		expect(
			IpLookupInputSchema.safeParse({ ip: '8.8.8.8', token: 'secret' }).success,
		).toBe(false);
	});

	it('accepts only documented Lite field names', () => {
		expect(
			LiteFieldInputSchema.safeParse({ ip: '8.8.8.8', field: 'country' })
				.success,
		).toBe(true);
		expect(
			LiteFieldInputSchema.safeParse({ ip: '8.8.8.8', field: 'privacy' })
				.success,
		).toBe(false);
		expect(
			LiteFieldInputSchema.safeParse({
				ip: '8.8.8.8',
				field: 'country',
				token: 'x',
			}).success,
		).toBe(false);
	});

	it('enforces the documented 1-to-1000 Lite batch bound and IP-only inputs', () => {
		expect(LiteBatchInputSchema.safeParse({ ips: ['8.8.8.8'] }).success).toBe(
			true,
		);
		expect(LiteBatchInputSchema.safeParse({ ips: [] }).success).toBe(false);
		expect(
			LiteBatchInputSchema.safeParse({
				ips: Array.from({ length: 1001 }, () => '8.8.8.8'),
			}).success,
		).toBe(false);
		expect(LiteBatchInputSchema.safeParse({ ips: ['me'] }).success).toBe(false);
	});
});

describe('IPinfo.io response schemas', () => {
	it('validates Lite data and bogon response shapes without accepting paid fields', () => {
		expect(
			LiteLookupResponseSchema.safeParse({
				ip: '8.8.8.8',
				asn: 'AS15169',
				country_code: 'US',
				anycast: true,
			}).success,
		).toBe(true);
		expect(
			LiteLookupResponseSchema.safeParse({ ip: '192.168.1.1', bogon: true })
				.success,
		).toBe(true);
		expect(
			LiteLookupResponseSchema.safeParse({ ip: '8.8.8.8', geo: { city: 'x' } })
				.success,
		).toBe(false);
		expect(LiteLookupResponseSchema.safeParse({ country: 'US' }).success).toBe(
			false,
		);
	});

	it('keeps Core, Plus, and Max output contracts separate', () => {
		expect(CoreLookupResponseSchema.safeParse(coreResponse).success).toBe(true);
		expect(CoreLookupResponseSchema.safeParse(plusResponse).success).toBe(
			false,
		);
		const bogonResponse = { ip: '127.0.0.1', bogon: true };
		expect(CoreLookupResponseSchema.safeParse(bogonResponse).success).toBe(
			true,
		);
		expect(PlusLookupResponseSchema.safeParse(plusResponse).success).toBe(true);
		expect(PlusLookupResponseSchema.safeParse(maxResponse).success).toBe(false);
		expect(PlusLookupResponseSchema.safeParse(bogonResponse).success).toBe(
			true,
		);
		expect(MaxLookupResponseSchema.safeParse(maxResponse).success).toBe(true);
		expect(MaxLookupResponseSchema.safeParse(plusResponse).success).toBe(true);
		expect(MaxLookupResponseSchema.safeParse(bogonResponse).success).toBe(true);
		expect(
			CoreLookupResponseSchema.safeParse({ ...bogonResponse, city: 'x' })
				.success,
		).toBe(false);
		expect(MaxLookupResponseSchema.safeParse({ ip: '8.8.8.8' }).success).toBe(
			false,
		);
		expect(MaxLookupResponseSchema.safeParse({ ip: '8.8.8.8' }).success).toBe(
			false,
		);
		expect(
			MaxLookupResponseSchema.safeParse({
				...maxResponse,
				anonymous: { ...maxResponse.anonymous, percent_days_seen: 101 },
			}).success,
		).toBe(false);
	});

	it('validates documented ISO dates and residential-proxy percentage bounds', () => {
		expect(
			PlusLookupResponseSchema.safeParse({
				...plusResponse,
				geo: { ...plusResponse.geo, last_changed: 'not-a-date' },
			}).success,
		).toBe(false);
		expect(
			MaxLookupResponseSchema.safeParse({
				...maxResponse,
				anonymous: { ...maxResponse.anonymous, last_seen: 'not-a-date' },
			}).success,
		).toBe(false);
	});

	it('validates batch records and rejects malformed response values', () => {
		expect(
			LiteBatchResponseSchema.safeParse({
				'8.8.8.8': { ip: '8.8.8.8', country_code: 'US' },
			}).success,
		).toBe(true);
		expect(
			LiteBatchResponseSchema.safeParse({ '8.8.8.8': { country: 'US' } })
				.success,
		).toBe(false);
	});
});
