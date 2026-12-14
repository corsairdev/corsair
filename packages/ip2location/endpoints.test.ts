import { AuthMissingError, logEventFromContext } from 'corsair/core';
import { ApiError, request } from 'corsair/http';
import { lookup, lookupBulk } from './endpoints/lookup';
import type { Ip2locationContext } from './index';

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return {
		...actual,
		logEventFromContext: jest.fn().mockResolvedValue(undefined),
	};
});

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return {
		...actual,
		request: jest.fn(),
	};
});

const mockRequest = jest.mocked(request);
const mockLog = jest.mocked(logEventFromContext);

// The Free plan and keyless fields, as in the docs sample for 8.8.8.8.
const FREE_SAMPLE = {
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

// Live keyless body for 127.0.0.1 (also 10.0.0.1 and ::1): HTTP 200, no location.
const NULL_SAMPLE = {
	ip: '127.0.0.1',
	country_code: null,
	country_name: null,
	region_name: null,
	city_name: null,
	latitude: null,
	longitude: null,
	zip_code: null,
	time_zone: null,
	asn: null,
	as: null,
	is_proxy: false,
};

const SECURITY_EXTRAS = {
	district: 'Santa Clara County',
	as_info: {
		as_number: '15169',
		as_name: 'Google LLC',
		as_domain: 'google.com',
		as_usage_type: 'DCH',
		as_cidr: '8.8.8.0/24',
	},
	isp: 'Google LLC',
	usage_type: 'DCH',
	address_type: 'Anycast',
	mcc: '-',
	mnc: '-',
	mobile_brand: '-',
	continent: {
		name: 'North America',
		code: 'NA',
		hemisphere: ['north', 'west'],
		translation: { lang: 'ko', value: '북아메리카' },
	},
	country: {
		name: 'United States of America',
		alpha3_code: 'USA',
		numeric_code: 840,
		currency: { code: 'USD', name: 'United States Dollar', symbol: '$' },
		language: { code: 'EN', name: 'English' },
		tld: 'us',
		translation: { lang: 'ko', value: '미국' },
	},
	city: { name: 'Mountain View', translation: { lang: null, value: null } },
	time_zone_info: {
		olson: 'America/Los_Angeles',
		gmt_offset: -28800,
		is_dst: false,
		dst_start_date: '2026-03-08',
		dst_end_date: null,
	},
	geotargeting: { metro: '807' },
	fraud_score: 0,
	proxy: {
		last_seen: 13,
		proxy_type: 'DCH',
		threat: '-',
		provider: '-',
		is_vpn: false,
		is_tor: false,
		is_data_center: true,
		is_bogon: false,
	},
};

// Endpoint tests stub the key and lookup table. Core supplies the remaining binder fields in production.
function context(key: string, upsert?: jest.Mock): Ip2locationContext {
	return {
		key,
		db: upsert ? { lookups: { upsertByEntityId: upsert } } : undefined,
	} as unknown as Ip2locationContext;
}

function apiError(status: number, body: unknown): ApiError {
	return new ApiError(
		{ method: 'GET', url: '/' },
		{
			url: 'https://api.ip2location.io/',
			ok: false,
			status,
			statusText: 'error',
			body,
		},
		'error',
	);
}

describe('ip.lookup', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it('looks up an address and sends the key as a Bearer token', async () => {
		mockRequest.mockResolvedValue(FREE_SAMPLE);
		const result = await lookup(context('test-key'), { ip: '8.8.8.8' });
		expect(result).toEqual(FREE_SAMPLE);
		const config = mockRequest.mock.calls[0]?.[0];
		const options = mockRequest.mock.calls[0]?.[1];
		expect(config?.BASE).toBe('https://api.ip2location.io');
		expect(config?.TOKEN).toBe('test-key');
		expect(options).toMatchObject({
			method: 'GET',
			url: '/',
			query: { format: 'json', ip: '8.8.8.8' },
		});
		// The key never goes into the URL.
		expect(options?.query).not.toHaveProperty('key');
	});

	it('works without a key: no token is sent', async () => {
		mockRequest.mockResolvedValue({
			...FREE_SAMPLE,
			message: 'Limit to 1,000 queries per day.',
		});
		const result = await lookup(context(''), { ip: '8.8.8.8' });
		expect(result.message).toBe('Limit to 1,000 queries per day.');
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
	});

	it('leaves ip out of the query to look up the caller', async () => {
		mockRequest.mockResolvedValue(FREE_SAMPLE);
		await lookup(context('test-key'), {});
		const query = mockRequest.mock.calls[0]?.[1]?.query;
		expect(query?.ip).toBeUndefined();
		expect(query?.format).toBe('json');
	});

	it('passes lang through', async () => {
		mockRequest.mockResolvedValue(FREE_SAMPLE);
		await lookup(context('test-key'), { ip: '8.8.8.8', lang: 'ko' });
		expect(mockRequest.mock.calls[0]?.[1]?.query?.lang).toBe('ko');
	});

	it('rejects a language the docs do not list', async () => {
		await expect(
			lookup(context('test-key'), { ip: '8.8.8.8', lang: 'xx' as never }),
		).rejects.toThrow();
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('types the higher-plan fields, including the proxy object', async () => {
		mockRequest.mockResolvedValue({ ...FREE_SAMPLE, ...SECURITY_EXTRAS });
		const result = await lookup(context('test-key'), { ip: '8.8.8.8' });
		expect(result.fraud_score).toBe(0);
		expect(result.proxy?.proxy_type).toBe('DCH');
		expect(result.proxy?.is_data_center).toBe(true);
		expect(result.as_info?.as_cidr).toBe('8.8.8.0/24');
		expect(result.country?.currency?.code).toBe('USD');
		expect(result.country?.numeric_code).toBe(840);
		expect(result.continent?.hemisphere).toEqual(['north', 'west']);
		expect(result.city?.translation?.value).toBeNull();
		expect(result.time_zone_info?.dst_end_date).toBeNull();
		expect(result.geotargeting?.metro).toBe('807');
		expect(result.district).toBe('Santa Clara County');
	});

	it('leaves higher-plan fields undefined on the Free plan', async () => {
		mockRequest.mockResolvedValue(FREE_SAMPLE);
		const result = await lookup(context('test-key'), { ip: '8.8.8.8' });
		expect(result.proxy).toBeUndefined();
		expect(result.isp).toBeUndefined();
		expect(result.fraud_score).toBeUndefined();
	});

	it('keeps a field the docs do not list', async () => {
		mockRequest.mockResolvedValue({ ...FREE_SAMPLE, new_field: 'x' });
		const result = await lookup(context('test-key'), { ip: '8.8.8.8' });
		expect((result as Record<string, unknown>).new_field).toBe('x');
	});

	it('rejects a response that is missing a Free plan field', async () => {
		const { as: _as, ...incomplete } = FREE_SAMPLE;
		mockRequest.mockResolvedValue(incomplete);
		await expect(
			lookup(context('test-key'), { ip: '8.8.8.8' }),
		).rejects.toThrow();
		expect(mockLog).not.toHaveBeenCalled();
	});

	it('accepts a 200 body whose location fields are null', async () => {
		mockRequest.mockResolvedValue(NULL_SAMPLE);
		const result = await lookup(context('test-key'), { ip: '127.0.0.1' });
		expect(result).toEqual(NULL_SAMPLE);
		expect(result.country_code).toBeNull();
		expect(result.latitude).toBeNull();
		expect(result.as).toBeNull();
		expect(result.is_proxy).toBe(false);
	});

	it('saves a named lookup whose location fields are null', async () => {
		mockRequest.mockResolvedValue(NULL_SAMPLE);
		const upsert = jest.fn().mockResolvedValue(undefined);
		await lookup(context('test-key', upsert), { ip: '127.0.0.1' });
		expect(upsert).toHaveBeenCalledWith('127.0.0.1', NULL_SAMPLE);
	});

	it('logs the event without the address', async () => {
		mockRequest.mockResolvedValue(FREE_SAMPLE);
		await lookup(context('test-key'), { ip: '8.8.8.8', lang: 'fr' });
		expect(mockLog).toHaveBeenCalledWith(
			expect.anything(),
			'ip2location.ip.lookup',
			{ lang: 'fr' },
			'completed',
		);
	});

	it('saves a lookup of a named address', async () => {
		mockRequest.mockResolvedValue({ ...FREE_SAMPLE, ...SECURITY_EXTRAS });
		const upsert = jest.fn().mockResolvedValue(undefined);
		await lookup(context('test-key', upsert), { ip: '8.8.8.8' });
		expect(upsert).toHaveBeenCalledTimes(1);
		expect(upsert).toHaveBeenCalledWith('8.8.8.8', FREE_SAMPLE);
	});

	it('does not save a lookup of the caller address', async () => {
		mockRequest.mockResolvedValue(FREE_SAMPLE);
		const upsert = jest.fn();
		await lookup(context('test-key', upsert), {});
		expect(upsert).not.toHaveBeenCalled();
	});

	it('still returns the result when saving fails', async () => {
		mockRequest.mockResolvedValue(FREE_SAMPLE);
		const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
		const upsert = jest.fn().mockRejectedValue(new Error('db down'));
		const result = await lookup(context('test-key', upsert), { ip: '8.8.8.8' });
		expect(result).toEqual(FREE_SAMPLE);
		expect(warn).toHaveBeenCalledWith('Failed to save IP2Location.io lookup');
		warn.mockRestore();
	});

	it('throws the API error message from a 200 body and does not log', async () => {
		mockRequest.mockResolvedValue({
			error: { error_code: 10001, error_message: 'Invalid IP address.' },
		});
		await expect(lookup(context('test-key'), { ip: 'nope' })).rejects.toThrow(
			'IP2Location.io lookup failed: Invalid IP address.',
		);
		expect(mockLog).not.toHaveBeenCalled();
	});

	it.each([
		[
			400,
			{ error: { error_code: 10001, error_message: 'Invalid IP address.' } },
		],
		[401, { error: { error_code: 10000, error_message: 'Invalid API key.' } }],
		[
			429,
			{ error: { error_code: 10007, error_message: 'Daily quota exceeded' } },
		],
	])('lets an HTTP %s ApiError through unchanged', async (status, body) => {
		const error = apiError(status, body);
		mockRequest.mockRejectedValue(error);
		await expect(lookup(context('test-key'), { ip: '8.8.8.8' })).rejects.toBe(
			error,
		);
		expect(mockLog).not.toHaveBeenCalled();
	});
});

describe('ip.lookupBulk', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	const BULK_RECORD = (() => {
		const { ip: _ip, ...rest } = FREE_SAMPLE;
		return rest;
	})();

	it('posts the addresses as a JSON array with the key as a Bearer token', async () => {
		mockRequest.mockResolvedValue({
			'1.1.1.1': { ...BULK_RECORD, country_code: 'AU' },
			'8.8.8.8': BULK_RECORD,
		});
		const result = await lookupBulk(context('test-key'), {
			ips: ['1.1.1.1', '8.8.8.8'],
		});
		expect(Object.keys(result)).toEqual(['1.1.1.1', '8.8.8.8']);
		expect(result['1.1.1.1']?.country_code).toBe('AU');
		const config = mockRequest.mock.calls[0]?.[0];
		const options = mockRequest.mock.calls[0]?.[1];
		expect(config?.BASE).toBe('https://bulk.ip2location.io');
		expect(config?.TOKEN).toBe('test-key');
		expect(options).toMatchObject({
			method: 'POST',
			url: '/',
			query: { format: 'json' },
			body: ['1.1.1.1', '8.8.8.8'],
			mediaType: 'application/json',
		});
		expect(options?.query).not.toHaveProperty('key');
	});

	it('requires a key and does not call the API without one', async () => {
		await expect(
			lookupBulk(context(''), { ips: ['8.8.8.8'] }),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('accepts 1,000 addresses and rejects 0 or 1,001', async () => {
		mockRequest.mockResolvedValue({});
		const thousand = Array.from(
			{ length: 1000 },
			(_, i) => `10.0.${Math.floor(i / 250)}.${i % 250}`,
		);
		await expect(
			lookupBulk(context('test-key'), { ips: thousand }),
		).resolves.toEqual({});
		await expect(
			lookupBulk(context('test-key'), { ips: [...thousand, '10.9.9.9'] }),
		).rejects.toThrow();
		await expect(
			lookupBulk(context('test-key'), { ips: [] }),
		).rejects.toThrow();
		expect(mockRequest).toHaveBeenCalledTimes(1);
	});

	it('turns the empty-array answer into an empty result', async () => {
		mockRequest.mockResolvedValue([]);
		await expect(
			lookupBulk(context('test-key'), { ips: ['8.8.8.8'] }),
		).resolves.toEqual({});
	});

	it('leaves out addresses the API dropped', async () => {
		mockRequest.mockResolvedValue({ '8.8.8.8': BULK_RECORD });
		const result = await lookupBulk(context('test-key'), {
			ips: ['8.8.8.8', 'not-an-ip'],
		});
		expect(Object.keys(result)).toEqual(['8.8.8.8']);
	});

	it('accepts a bulk record whose location fields are null', async () => {
		const { ip: _ip, ...nullRecord } = NULL_SAMPLE;
		mockRequest.mockResolvedValue({ '127.0.0.1': nullRecord });
		const result = await lookupBulk(context('test-key'), {
			ips: ['127.0.0.1'],
		});
		expect(result['127.0.0.1']?.country_code).toBeNull();
		expect(result['127.0.0.1']?.latitude).toBeNull();
		expect(result['127.0.0.1']?.is_proxy).toBe(false);
	});

	it('accepts the numeric string the bulk API uses for country.numeric_code', async () => {
		mockRequest.mockResolvedValue({
			'8.8.8.8': { ...BULK_RECORD, country: { numeric_code: '840' } },
		});
		const result = await lookupBulk(context('test-key'), { ips: ['8.8.8.8'] });
		expect(result['8.8.8.8']?.country?.numeric_code).toBe('840');
	});

	it('saves each returned record under the address that was sent', async () => {
		mockRequest.mockResolvedValue({
			'1.1.1.1': BULK_RECORD,
			'8.8.8.8': BULK_RECORD,
		});
		const upsert = jest.fn().mockResolvedValue(undefined);
		await lookupBulk(context('test-key', upsert), {
			ips: ['1.1.1.1', '8.8.8.8'],
		});
		expect(upsert).toHaveBeenCalledTimes(2);
		expect(upsert).toHaveBeenCalledWith('1.1.1.1', {
			...BULK_RECORD,
			ip: '1.1.1.1',
		});
	});

	it('logs counts, not addresses', async () => {
		mockRequest.mockResolvedValue({ '8.8.8.8': BULK_RECORD });
		await lookupBulk(context('test-key'), { ips: ['8.8.8.8', 'bad'] });
		expect(mockLog).toHaveBeenCalledWith(
			expect.anything(),
			'ip2location.ip.lookupBulk',
			{ requested: 2, returned: 1 },
			'completed',
		);
	});

	it('lets a 401 ApiError through unchanged', async () => {
		const error = apiError(401, {
			error: { error_code: 10000, error_message: 'Invalid API key.' },
		});
		mockRequest.mockRejectedValue(error);
		await expect(
			lookupBulk(context('test-key'), { ips: ['8.8.8.8'] }),
		).rejects.toBe(error);
	});
});
