import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { baseUrlOf, IPLOCATE_API_BASE } from './client';
import { iplocateSchemaEntry } from './endpoints/openapi-schema';
import { errorHandlers } from './error-handlers';
import { iplocate } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = createCorsair({ plugins: [iplocate({ key: 'fixture-key' })] })
	.iplocate.api;

afterEach(() => jest.restoreAllMocks());

const google = {
	ip: '8.8.8.8',
	network: '8.8.8.0/24',
	country: 'United States',
	country_code: 'US',
	city: 'Mountain View',
	latitude: 37.386,
	longitude: -122.0838,
	asn: { asn: 'AS15169', name: 'Google LLC', domain: 'google.com' },
};

function expectRequest(
	method: string,
	url: string,
	response: Response,
	body?: string[],
) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			const actual = new URL(String(input));
			const expected = new URL(url);
			actual.searchParams.sort();
			expected.searchParams.sort();
			expect(actual.href).toBe(expected.href);
			expect(init?.method).toBe(method);
			expect(new Headers(init?.headers).has('Authorization')).toBe(false);
			if (body) expect(JSON.parse(String(init?.body))).toEqual(body);
			else expect(init?.body).toBeUndefined();
			return response;
		});
}

it('authenticates an IP lookup with the documented apikey parameter', async () => {
	expectRequest(
		'GET',
		'https://iplocate.io/api/lookup/8.8.8.8?apikey=fixture-key',
		Response.json(google),
	);
	await expect(api.ip.lookup({ ip: '8.8.8.8' })).resolves.toEqual(google);
});

it('looks up the caller without a path IP', async () => {
	expectRequest(
		'GET',
		'https://iplocate.io/api/lookup/?apikey=fixture-key',
		Response.json(google),
	);
	await expect(api.ip.lookupSelf({})).resolves.toEqual(google);
});

it('accepts the plain text and partial JSON forms of filtered results', async () => {
	const body = { asn: { asn: 'AS15169' } };
	expectRequest(
		'GET',
		'https://iplocate.io/api/lookup/8.8.8.8/asn.asn?apikey=fixture-key',
		Response.json(body),
	);
	await expect(
		api.ip.filter({ ip: '8.8.8.8', filter: 'asn.asn' }),
	).resolves.toEqual(body);
	expectRequest(
		'GET',
		'https://iplocate.io/api/lookup/country_code?apikey=fixture-key',
		new Response('US'),
	);
	await expect(api.ip.filterSelf({ filter: 'country_code' })).resolves.toBe(
		'US',
	);
});

// https://www.iplocate.io/docs/ip-intelligence-api/batch-lookup
it('sends a raw JSON array and preserves per-address batch results', async () => {
	const ips = ['invalid-ip', '__proto__', '8.8.8.8'];
	const response = {
		'invalid-ip': { error: 'invalid ip' },
		['__proto__']: { error: 'invalid ip' },
		'8.8.8.8': google,
	};
	expectRequest(
		'POST',
		'https://iplocate.io/api/batch?apikey=fixture-key',
		Response.json(response),
		ips,
	);
	await expect(api.ip.lookupBatch({ ips })).resolves.toEqual(response);
});

it('classifies an invalid key using the documented body', async () => {
	expectRequest(
		'GET',
		'https://iplocate.io/api/lookup/8.8.8.8?apikey=fixture-key',
		Response.json({ error: 'Invalid API key' }, { status: 403 }),
	);
	const result = api.ip.lookup({ ip: '8.8.8.8' });
	await expect(result).rejects.toBeInstanceOf(ApiError);
	await expect(result).rejects.toMatchObject({
		status: 403,
		message: expect.stringContaining('Invalid API key'),
	});
	await expect(result.catch(errorHandlers.AUTH_ERROR.match)).resolves.toBe(
		true,
	);
});

it('requires a string in an inline error even when other entries are valid', async () => {
	const ips = ['invalid-ip', '8.8.8.8'];
	expectRequest(
		'POST',
		'https://iplocate.io/api/batch?apikey=fixture-key',
		Response.json({ 'invalid-ip': { error: 42 }, '8.8.8.8': google }),
		ips,
	);
	await expect(api.ip.lookupBatch({ ips })).rejects.toThrow(
		/documented schema/,
	);
});

it('keeps the vendor explanation when a batch requires a paid plan or credits', async () => {
	const ips = ['8.8.8.8'];
	const error =
		'Batch lookup is not available for free plans without credits. Please purchase credits at https://iplocate.io/account/credits or sign up to a paid plan.';
	expectRequest(
		'POST',
		'https://iplocate.io/api/batch?apikey=fixture-key',
		Response.json({ error }, { status: 400 }),
		ips,
	);
	await expect(api.ip.lookupBatch({ ips })).rejects.toMatchObject({
		status: 400,
		message: `IPLocate HTTP 400: ${error}`,
	});
});

it('uses the default proxy only for the default tenant', () => {
	const options = { baseUrl: 'https://proxy.iplocate.io' };
	expect(baseUrlOf({ key: 'fixture-key', tenantId: 'default', options })).toBe(
		options.baseUrl,
	);
	expect(
		baseUrlOf({ key: 'fixture-key', tenantId: 'named-tenant', options }),
	).toBe(IPLOCATE_API_BASE);
});

it('keeps the batch record visible to consumers inspecting the registered schema', () => {
	const schema = iplocateSchemaEntry('ip.lookupBatch').output;
	expect(z.toJSONSchema(schema)).toMatchObject({
		type: 'object',
		additionalProperties: expect.any(Object),
	});
	expect(schema.safeParse({ 'not-an-ip': { error: 42 } }).success).toBe(false);
});

it('does not expose an account identifier in an undocumented error code', async () => {
	expectRequest(
		'GET',
		'https://iplocate.io/api/lookup/8.8.8.8?apikey=fixture-key',
		Response.json(
			{ code: 'customer_123456', message: 'Access denied' },
			{ status: 403 },
		),
	);
	const result = api.ip.lookup({ ip: '8.8.8.8' });
	await expect(result).rejects.toMatchObject({
		status: 403,
		message: 'IPLocate HTTP 403: Access denied',
		body: undefined,
	});
});
