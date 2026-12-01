import { logEventFromContext } from 'corsair/core';
import * as client from './client';
import { Core, Lite, Max, Plus } from './endpoints';
import type { IpinfoIoContext } from './index';
import { ipinfoIoEndpointSchemas, ipinfoio } from './index';

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return { ...actual, logEventFromContext: jest.fn() };
});

jest.mock('./client', () => {
	const actual = jest.requireActual('./client');
	return { ...actual, makeIpinfoIoRequest: jest.fn() };
});

const mockedRequest = jest.mocked(client.makeIpinfoIoRequest);
const mockedLogEvent = jest.mocked(logEventFromContext);
type EndpointContext = Parameters<typeof Lite.lookup>[0];

function buildCtx(): EndpointContext {
	const ctx: IpinfoIoContext = {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: 'test-ipinfo-token',
		options: {},
		keys: {
			get_dek: () => Promise.resolve('test-dek'),
			issue_new_dek: () => Promise.resolve('test-dek'),
			get_api_key: () => Promise.resolve('test-ipinfo-token'),
			set_api_key: () => Promise.resolve(),
			get_webhook_signature: () => Promise.resolve(null),
			set_webhook_signature: () => Promise.resolve(),
		},
		db: {},
	};
	return ctx;
}

const ctx = buildCtx();

beforeEach(() => {
	mockedRequest.mockReset();
	mockedLogEvent.mockReset();
});

describe('IPinfo Lite endpoints', () => {
	it('GET lite.lookup returns parsed country and ASN data without logging the IP or key', async () => {
		const response = {
			ip: '8.8.8.8',
			asn: 'AS15169',
			as_name: 'Google LLC',
			as_domain: 'google.com',
			country_code: 'US',
			country: 'United States',
			continent_code: 'NA',
			continent: 'North America',
		};
		mockedRequest.mockResolvedValue(response);

		await expect(Lite.lookup(ctx, { ip: '8.8.8.8' })).resolves.toEqual(
			response,
		);
		expect(mockedRequest).toHaveBeenCalledWith('/lite/8.8.8.8', ctx.key);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'ipinfoio.lite.lookup',
			{ tier: 'lite' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'8.8.8.8',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'test-ipinfo-token',
		);
	});

	it('defaults Lite lookup to /lite/me', async () => {
		mockedRequest.mockResolvedValue({ ip: '198.51.100.10', bogon: true });

		await Lite.lookup(ctx, {});

		expect(mockedRequest).toHaveBeenCalledWith('/lite/me', ctx.key);
	});

	it('encodes IPv6 addresses as one path segment', async () => {
		const ip = '2001:4860:4860::8888';
		mockedRequest.mockResolvedValue({ ip });

		await Lite.lookup(ctx, { ip });

		expect(mockedRequest).toHaveBeenCalledWith(
			'/lite/2001%3A4860%3A4860%3A%3A8888',
			ctx.key,
		);
	});

	it('GET lite.field returns the documented plaintext field', async () => {
		mockedRequest.mockResolvedValue('US');

		await expect(
			Lite.field(ctx, { ip: '8.8.8.8', field: 'country_code' }),
		).resolves.toBe('US');
		expect(mockedRequest).toHaveBeenCalledWith(
			'/lite/8.8.8.8/country_code',
			ctx.key,
		);
	});

	it('POST lite.batch sends an IP array and logs only its count', async () => {
		const response = {
			'8.8.8.8': { ip: '8.8.8.8', country_code: 'US' },
			'1.1.1.1': { ip: '1.1.1.1', country_code: 'AU' },
		};
		mockedRequest.mockResolvedValue(response);

		await expect(
			Lite.batch(ctx, { ips: ['8.8.8.8', '1.1.1.1'] }),
		).resolves.toEqual(response);
		expect(mockedRequest).toHaveBeenCalledWith('/batch/lite', ctx.key, {
			method: 'POST',
			body: ['8.8.8.8', '1.1.1.1'],
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'ipinfoio.lite.batch',
			{ tier: 'lite', count: 2 },
			'completed',
		);
	});

	it('sanitizes invalid batch response errors and does not log response keys', async () => {
		const ip = '203.0.113.1';
		mockedRequest.mockResolvedValue({ [ip]: { ip: 42 } });

		let validationError: unknown;
		try {
			await Lite.batch(ctx, { ips: [ip] });
		} catch (error) {
			validationError = error;
		}

		expect(validationError).toBeInstanceOf(Error);
		if (!(validationError instanceof Error)) {
			throw new Error('Expected malformed batch response to be rejected');
		}
		expect(validationError.message).toBe('Invalid IPinfo Lite batch response');
		expect(validationError.cause).toBeUndefined();
		expect(
			`${validationError.message}\n${validationError.stack ?? ''}`,
		).not.toContain(ip);
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('rejects invalid input before network or event activity', async () => {
		await expect(Lite.lookup(ctx, { ip: 'not-an-ip' })).rejects.toThrow();
		await expect(
			Lite.field(ctx, { ip: 'not-an-ip', field: 'country_code' }),
		).rejects.toThrow();
		await expect(Lite.batch(ctx, { ips: [] })).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('IPinfo paid lookup endpoints', () => {
	it('GET core.lookup uses the Core contract only', async () => {
		const response = {
			ip: '8.8.8.8',
			geo: { city: 'Mountain View', country_code: 'US' },
			as: { asn: 'AS15169', type: 'hosting' },
			is_anycast: true,
		};
		mockedRequest.mockResolvedValue(response);

		await expect(Core.lookup(ctx, { ip: '8.8.8.8' })).resolves.toEqual(
			response,
		);
		expect(mockedRequest).toHaveBeenCalledWith('/lookup/8.8.8.8', ctx.key);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'ipinfoio.core.lookup',
			{ tier: 'core' },
			'completed',
		);
	});

	it('GET plus.lookup uses the Plus-only carrier, privacy, and venue fields', async () => {
		const response = {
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
		mockedRequest.mockResolvedValue(response);

		await expect(Plus.lookup(ctx, { ip: '8.8.8.8' })).resolves.toEqual(
			response,
		);
		expect(mockedRequest).toHaveBeenCalledWith('/lookup/8.8.8.8', ctx.key);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'ipinfoio.plus.lookup',
			{ tier: 'plus' },
			'completed',
		);
	});

	it('GET max.lookup accepts Max-only residential proxy and place data', async () => {
		const response = {
			ip: '8.8.8.8',
			geo: { city: 'Mountain View', dma_code: '807' },
			place: {
				name: 'Museum of History and Industry (MOHAI)',
				category: 'museum',
				ssid: 'MOHAI-Guest',
				latitude: 37.4056,
				longitude: -122.0775,
			},
			as: { asn: 'AS15169', name: 'Google LLC', type: 'hosting' },
			anonymous: {
				is_vpn: false,
				is_res_proxy: true,
				last_seen: '2026-03-29',
				percent_days_seen: 63,
			},
		};
		mockedRequest.mockResolvedValue(response);

		await expect(Max.lookup(ctx, { ip: '8.8.8.8' })).resolves.toEqual(response);
		expect(mockedRequest).toHaveBeenCalledWith('/lookup/8.8.8.8', ctx.key);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'ipinfoio.max.lookup',
			{ tier: 'max' },
			'completed',
		);
	});

	it('rejects paid response shapes that do not match the selected tier', async () => {
		mockedRequest.mockResolvedValue({
			ip: '8.8.8.8',
			geo: { city: 'Mountain View' },
			place: { category: 'museum', ssid: 'Max-only' },
		});

		await expect(Plus.lookup(ctx, { ip: '8.8.8.8' })).rejects.toThrow();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('IPinfo plugin registration', () => {
	it('registers every operation with input/output schemas and metadata', () => {
		const plugin = ipinfoio({});
		const operationIds = [
			'lite.lookup',
			'lite.field',
			'lite.batch',
			'core.lookup',
			'plus.lookup',
			'max.lookup',
		] as const;

		expect(plugin.endpoints?.lite.lookup).toBeDefined();
		expect(plugin.endpoints?.lite.field).toBeDefined();
		expect(plugin.endpoints?.lite.batch).toBeDefined();
		expect(plugin.endpoints?.core.lookup).toBeDefined();
		expect(plugin.endpoints?.plus.lookup).toBeDefined();
		expect(plugin.endpoints?.max.lookup).toBeDefined();
		expect(plugin.webhooks).toEqual({});
		expect(Object.keys(ipinfoIoEndpointSchemas).sort()).toEqual(
			[...operationIds].sort(),
		);
		for (const operationId of operationIds) {
			expect(ipinfoIoEndpointSchemas[operationId].input).toBeDefined();
			expect(ipinfoIoEndpointSchemas[operationId].output).toBeDefined();
			expect(plugin.endpointMeta?.[operationId]?.riskLevel).toBe('read');
		}
	});
});
