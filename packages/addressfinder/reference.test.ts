import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createTokenResolver } from './auth';
import { errorHandlers } from './error-handlers';
import { addressfinder } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = createCorsair({
	plugins: [
		addressfinder({
			key: 'fixture-key',
			apiSecret: 'fixture-secret',
		}),
	],
}).addressfinder.api;

afterEach(() => jest.restoreAllMocks());

function expectGet(url: string, response: object, auth = 'fixture-secret') {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			const actual = new URL(String(input));
			const expected = new URL(url);
			actual.searchParams.sort();
			expected.searchParams.sort();
			expect(actual.href).toBe(expected.href);
			expect(init?.method).toBe('GET');
			expect(init?.body).toBeUndefined();
			expect(new Headers(init?.headers).get('Authorization')).toBe(auth);
			return Response.json(response);
		});
}

// https://addressfinder.com/au/docs/api/authentication/overview
it('authenticates a Wellington autocomplete call with the key and secret', async () => {
	const body = {
		success: true,
		completions: [
			{ a: '184 Williams Street, Kaiapoi 7630', pxid: '2-.3.1q.2.4G.4c' },
		],
	};
	expectGet(
		'https://api.addressfinder.io/api/nz/address/autocomplete?key=fixture-key&q=184+will&format=json',
		body,
	);
	await expect(
		api.nzAddresses.autocomplete({ q: '184 will' }),
	).resolves.toEqual(body);
});

it('passes the documented Australian address identifier on metadata lookups', async () => {
	const body = { success: true, id: '8097e3df-a3ab-43ad-bc66-22c8f5812361' };
	expectGet(
		'https://api.addressfinder.io/api/au/address/metadata?key=fixture-key&id=a9cd30a9-d682-ee4a-91aa-ab9a66446934&format=json',
		body,
	);
	await expect(
		api.auAddresses.get({ id: 'a9cd30a9-d682-ee4a-91aa-ab9a66446934' }),
	).resolves.toEqual(body);
});

it('passes the NZ pxid on a separate metadata lookup', async () => {
	const body = {
		success: true,
		pxid: '3-.1.1d.2.42.1T.2',
		a: 'Unit 2, 1703A State Highway 1, Warkworth 0983',
	};
	expectGet(
		'https://api.addressfinder.io/api/nz/address/metadata?key=fixture-key&pxid=2-.F.1W.p.0G1Jx&format=json',
		body,
	);
	await expect(
		api.nzAddresses.get({ pxid: '2-.F.1W.p.0G1Jx' }),
	).resolves.toEqual(body);
});

// https://addressfinder.com/au/docs/api/error-codes
it('maps Addressfinder’s HTTP 200 authentication error to an ApiError', async () => {
	expectGet(
		'https://api.addressfinder.io/api/nz/address/autocomplete?key=fixture-key&q=184+will&format=json',
		{
			completions: [],
			message: 'Key not found',
			error_code: '1001',
			success: false,
		},
	);
	const result = api.nzAddresses.autocomplete({ q: '184 will' });
	await expect(result).rejects.toBeInstanceOf(ApiError);
	await expect(result).rejects.toMatchObject({
		status: 401,
		message: expect.stringContaining('Key not found'),
	});
	await expect(result.catch(errorHandlers.AUTH_ERROR.match)).resolves.toBe(
		true,
	);
});

// https://addressfinder.com/au/docs/api/authentication/oauth2-client-credentials
it('exchanges client credentials and reuses the scoped bearer token until expiry', async () => {
	const oauth = createCorsair({
		plugins: [
			addressfinder({
				clientId: 'fixture-client',
				clientSecret: 'fixture-client-secret',
			}),
		],
	}).addressfinder.api;
	const initial = Date.now();
	const clock = jest.spyOn(Date, 'now').mockReturnValue(initial);
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	const token = async (
		input: Parameters<typeof fetch>[0],
		init?: RequestInit,
	) => {
		expect(String(input)).toBe('https://api.addressfinder.io/oauth/token');
		expect(init?.method).toBe('POST');
		expect(init?.redirect).toBe('manual');
		expect(new URLSearchParams(String(init?.body))).toEqual(
			new URLSearchParams({
				grant_type: 'client_credentials',
				client_id: 'fixture-client',
				client_secret: 'fixture-client-secret',
			}),
		);
		return Response.json({
			token_type: 'Bearer',
			access_token: 'fixture-token',
			expires_in: 900,
			scope: 'address',
		});
	};
	fetchMock.mockImplementationOnce(token);
	const url =
		'https://api.addressfinder.io/api/nz/address/autocomplete?q=184+will&format=json';
	const body = { success: true, completions: [] };
	expectGet(url, body, 'Bearer fixture-token');
	expectGet(url, body, 'Bearer fixture-token');
	await expect(
		oauth.nzAddresses.autocomplete({ q: '184 will' }),
	).resolves.toEqual(body);
	await expect(
		oauth.nzAddresses.autocomplete({ q: '184 will' }),
	).resolves.toEqual(body);
	expect(fetchMock).toHaveBeenCalledTimes(3);
	clock.mockReturnValue(initial + 900_000);
	fetchMock.mockImplementationOnce(token);
	expectGet(url, body, 'Bearer fixture-token');
	await expect(
		oauth.nzAddresses.autocomplete({ q: '184 will' }),
	).resolves.toEqual(body);
	expect(fetchMock).toHaveBeenCalledTimes(5);
});

it('passes a monitoring domain and comma-separated state filters on the wire', async () => {
	const body = { success: true, completions: [] };
	expectGet(
		'https://api.addressfinder.io/api/nz/address/autocomplete?key=fixture-key&q=184+will&format=json&domain=addressfinder.com',
		body,
	);
	await expect(
		api.nzAddresses.autocomplete({
			q: '184 will',
			domain: 'addressfinder.com',
		}),
	).resolves.toEqual(body);
	expectGet(
		'https://api.addressfinder.io/api/au/address/v2/verification?key=fixture-key&q=100+Harris+Street&format=json&state_codes=NSW%2CVIC',
		body,
	);
	await expect(
		api.auAddresses.verify({ q: '100 Harris Street', state_codes: 'NSW,VIC' }),
	).resolves.toEqual(body);
	await expect(
		api.auAddresses.verify({ q: '100 Harris Street', state_codes: 'NSW,NZ' }),
	).rejects.toThrow('state_codes');
});

it('validates international autocomplete length and accepts a monitoring domain', async () => {
	const body = { success: true, completions: [] };
	const query = '10 Downing Street';
	expectGet(
		'https://api.addressfinder.io/api/gb/address/v2/autocomplete?key=fixture-key&q=10+Downing+Street&format=json&domain=addressfinder.com',
		body,
	);
	await expect(
		api.internationalAddresses.autocomplete({
			country: 'gb',
			q: query,
			domain: 'addressfinder.com',
		}),
	).resolves.toEqual(body);
	await expect(
		api.internationalAddresses.autocomplete({
			country: 'gb',
			q: 'a'.repeat(201),
		}),
	).rejects.toThrow('q');
});

it('shares a single forced token exchange between concurrent refreshes', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: 'first-token', expires_in: 900 }),
		)
		.mockResolvedValueOnce(
			Response.json({ access_token: 'second-token', expires_in: 900 }),
		);
	const resolve = createTokenResolver();
	await expect(resolve('client', 'client-secret')).resolves.toContain(
		'first-token',
	);
	await expect(
		Promise.all([
			resolve('client', 'client-secret', true),
			resolve('client', 'client-secret', true),
		]),
	).resolves.toEqual(
		Array(2).fill(JSON.stringify({ authorization: 'Bearer second-token' })),
	);
	expect(fetchMock).toHaveBeenCalledTimes(2);
});
