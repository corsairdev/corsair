import { logEventFromContext } from 'corsair/core';
import * as client from './client';
import { Asn, Free, Ip } from './endpoints';
import type { IpdataCoContext } from './index';
import { ipdataCoEndpointSchemas, ipdataco } from './index';

jest.mock('corsair/core', () => {
	const actual =
		jest.requireActual<typeof import('corsair/core')>('corsair/core');
	return { ...actual, logEventFromContext: jest.fn() };
});

jest.mock('./client', () => {
	const actual = jest.requireActual<typeof import('./client')>('./client');
	return {
		...actual,
		makeIpdataCoRequest: jest.fn(),
		makeIpdataFreeRequest: jest.fn(),
	};
});

const mockedRequest = jest.mocked(client.makeIpdataCoRequest);
const mockedFreeRequest = jest.mocked(client.makeIpdataFreeRequest);
const mockedLogEvent = jest.mocked(logEventFromContext);

type IpContext = Parameters<typeof Ip.lookup>[0];

function buildCtx(): IpContext {
	const ctx: IpdataCoContext = {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: 'test-api-key',
		options: {},
		keys: {
			get_dek: () => Promise.resolve('test-dek'),
			issue_new_dek: () => Promise.resolve('test-dek'),
			get_api_key: () => Promise.resolve('test-api-key'),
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
	mockedFreeRequest.mockReset();
	mockedLogEvent.mockReset();
});

describe('ip.lookup', () => {
	it('calls the versioned IP lookup with documented fields and parses the response', async () => {
		const response = {
			ip: '8.8.8.8',
			city: 'Mountain View',
			country_code: 'US',
		};
		mockedRequest.mockResolvedValue(response);

		await expect(
			Ip.lookup(ctx, { ip: '8.8.8.8', fields: 'ip,city,country_code' }),
		).resolves.toEqual(response);
		expect(mockedRequest).toHaveBeenCalledWith('/v1/{ip}/', 'test-api-key', {
			path: { ip: '8.8.8.8' },
			query: { fields: 'ip,city,country_code' },
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'ipdataco.ip.lookup',
			{},
			'completed',
		);
	});

	it('uses the documented EU host option without changing the route or query contract', async () => {
		mockedRequest.mockResolvedValue({ ip: '8.8.8.8' });

		await Ip.lookup(ctx, { ip: '8.8.8.8', region: 'eu' });

		expect(mockedRequest).toHaveBeenCalledWith('/v1/{ip}/', 'test-api-key', {
			path: { ip: '8.8.8.8' },
			query: undefined,
			region: 'eu',
		});
	});

	it('does not log the queried IP or the response payload', async () => {
		mockedRequest.mockResolvedValue({
			ip: '203.0.113.42',
			city: 'Mountain View',
		});

		await Ip.lookup(ctx, { ip: '203.0.113.42' });

		const eventPayload = mockedLogEvent.mock.calls[0]?.[2];
		expect(eventPayload).toEqual({});
		expect(JSON.stringify(eventPayload)).not.toContain('203.0.113.42');
		expect(JSON.stringify(eventPayload)).not.toContain('Mountain View');
	});

	it('rejects invalid input and malformed output before logging', async () => {
		await expect(Ip.lookup(ctx, { ip: '', callback: 'fn' })).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();

		mockedRequest.mockResolvedValue({});
		const result = Ip.lookup(ctx, { ip: '8.8.8.8' });
		await expect(result).rejects.toThrow(
			'IPdata.co returned an invalid IP lookup response',
		);
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('does not expose malformed provider data in output-validation errors', async () => {
		mockedRequest.mockResolvedValue({
			ip: '203.0.113.42',
			latitude: 'private-value',
		});
		const result = await Ip.lookup(ctx, { ip: '203.0.113.42' }).catch(
			// A rejection value has no static type until the test inspects it.
			(caught: unknown) => caught,
		);

		expect(result).toBeInstanceOf(Error);
		if (!(result instanceof Error)) throw new Error('Expected sanitized Error');
		expect(result.message).toBe(
			'IPdata.co returned an invalid IP lookup response',
		);
		expect(JSON.stringify(result)).not.toContain('203.0.113.42');
		expect(JSON.stringify(result)).not.toContain('private-value');
	});
});

describe('asn.lookup', () => {
	it('calls the versioned advanced ASN route and parses the response', async () => {
		const response = {
			name: 'Google LLC',
			domain: 'google.com',
			ipv4_prefixes: ['8.8.8.0/24'],
			num_ips: '256',
		};
		mockedRequest.mockResolvedValue(response);

		await expect(Asn.lookup(ctx, { asn: 'AS15169' })).resolves.toEqual(
			response,
		);
		expect(mockedRequest).toHaveBeenCalledWith('/v1/{asn}/', 'test-api-key', {
			path: { asn: 'AS15169' },
			query: undefined,
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'ipdataco.asn.lookup',
			{},
			'completed',
		);
	});

	it('rejects malformed ASN input before network I/O', async () => {
		await expect(Asn.lookup(ctx, { asn: '15169' })).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
	});
});

describe('free.lookup', () => {
	it('uses the keyless host and parses its narrower free-tier response', async () => {
		const response = {
			ip: '8.8.8.8',
			country: 'US',
			asn: 'AS15169',
			org: 'Google LLC',
			city: 'Mountain View',
			timezone: 'America/Los_Angeles',
		};
		mockedFreeRequest.mockResolvedValue(response);

		await expect(Free.lookup(ctx, { ip: '8.8.8.8' })).resolves.toEqual(
			response,
		);
		expect(mockedFreeRequest).toHaveBeenCalledWith('/8.8.8.8');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'ipdataco.free.lookup',
			{},
			'completed',
		);
	});

	it('supports the documented caller-IP route without including an IP in events', async () => {
		const response = {
			ip: '203.0.113.42',
			country: 'US',
			asn: 'AS15169',
			org: 'Google LLC',
		};
		mockedFreeRequest.mockResolvedValue(response);

		await Free.lookup(ctx, {});

		expect(mockedFreeRequest).toHaveBeenCalledWith('/');
		const eventPayload = mockedLogEvent.mock.calls[0]?.[2];
		expect(eventPayload).toEqual({});
		expect(JSON.stringify(eventPayload)).not.toContain('203.0.113.42');
	});

	it('rejects invalid input and malformed free-tier responses before logging', async () => {
		await expect(
			Free.lookup(ctx, { ip: '', callback: 'fn' }),
		).rejects.toThrow();
		expect(mockedFreeRequest).not.toHaveBeenCalled();

		mockedFreeRequest.mockResolvedValue({ ip: '8.8.8.8' });
		await expect(Free.lookup(ctx, { ip: '8.8.8.8' })).rejects.toThrow();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('does not expose malformed free-tier response data in output errors', async () => {
		mockedFreeRequest.mockResolvedValue({
			ip: '203.0.113.42',
			country: 'US',
			asn: 'AS15169',
			org: 42,
		});
		const result = await Free.lookup(ctx, { ip: '203.0.113.42' }).catch(
			// A rejection value has no static type until the test inspects it.
			(caught: unknown) => caught,
		);

		expect(result).toBeInstanceOf(Error);
		if (!(result instanceof Error)) throw new Error('Expected sanitized Error');
		expect(result.message).toBe(
			'IPdata.co returned an invalid free lookup response',
		);
		expect(JSON.stringify(result)).not.toContain('203.0.113.42');
		expect(JSON.stringify(result)).not.toContain('AS15169');
	});
});

describe('plugin registration', () => {
	it('exposes both read operations with schemas, API-key auth, and no webhooks', () => {
		const plugin = ipdataco({});
		expect(plugin.endpoints?.ip.lookup).toBeDefined();
		expect(plugin.endpoints?.asn.lookup).toBeDefined();
		expect(plugin.endpoints?.free.lookup).toBeDefined();
		expect(plugin.authConfig).toEqual({ api_key: {} });
		expect(plugin.webhooks).toEqual({});
		expect(ipdataCoEndpointSchemas['ip.lookup'].input).toBeDefined();
		expect(ipdataCoEndpointSchemas['ip.lookup'].output).toBeDefined();
		expect(ipdataCoEndpointSchemas['asn.lookup'].input).toBeDefined();
		expect(ipdataCoEndpointSchemas['asn.lookup'].output).toBeDefined();
		expect(ipdataCoEndpointSchemas['free.lookup'].input).toBeDefined();
		expect(ipdataCoEndpointSchemas['free.lookup'].output).toBeDefined();
	});
});
