import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { opencage } from './index';
import fixtures from './reference-fixtures';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = createCorsair({ plugins: [opencage({ key: 'fixture-key' })] })
	.opencage.api;

afterEach(() => jest.restoreAllMocks());

function expectGet(expectedUrl: string, response: Response, language?: string) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			const url = new URL(String(input));
			const expected = new URL(expectedUrl);
			url.searchParams.sort();
			expected.searchParams.sort();
			expect(url.href).toBe(expected.href);
			expect(init?.method).toBe('GET');
			expect(init?.body).toBeUndefined();
			expect(init?.redirect).toBe('manual');
			expect(new Headers(init?.headers).get('Accept-Language')).toBe(
				language ?? null,
			);
			return response;
		});
}

// Request and response examples from https://opencagedata.com/api#response.
it('geocodes a UTF-8 street name with the account key in the query', async () => {
	expectGet(
		'https://api.opencagedata.com/geocode/v1/json?q=Rua+Cafel%C3%A2ndia%2C+Carapicu%C3%ADba%2C+Brasil&pretty=1&key=fixture-key',
		Response.json(fixtures.forward),
		'pt-BR',
	);
	await expect(
		api.geocoding.lookup({
			q: 'Rua Cafelândia, Carapicuíba, Brasil',
			pretty: 1,
			acceptLanguage: 'pt-BR',
		}),
	).resolves.toEqual(fixtures.forward);
});

it('reverse geocodes decimal coordinates in latitude and longitude order', async () => {
	expectGet(
		'https://api.opencagedata.com/geocode/v1/json?q=-22.6792%2C+14.5272&pretty=1&key=fixture-key',
		Response.json(fixtures.reverse),
	);
	await expect(
		api.geocoding.lookup({ q: '-22.6792, 14.5272', pretty: 1 }),
	).resolves.toEqual(fixtures.reverse);
});

it('preserves the GeoJSON feature collection', async () => {
	expectGet(
		'https://api.opencagedata.com/geocode/v1/geojson?q=-22.6792%2C+14.5272&pretty=1&key=fixture-key',
		Response.json(fixtures.geo),
	);
	await expect(
		api.geocoding.lookupGeoJson({ q: '-22.6792, 14.5272', pretty: 1 }),
	).resolves.toEqual(fixtures.geo);
});

it('returns the XML response as text', async () => {
	const contentType = 'text/xml; charset=utf-8';
	expectGet(
		'https://api.opencagedata.com/geocode/v1/xml?q=-22.6792%2C+14.5272&pretty=1&key=fixture-key',
		new Response(fixtures.xml, { headers: { 'Content-Type': contentType } }),
	);
	await expect(
		api.geocoding.lookupXml({ q: '-22.6792, 14.5272', pretty: 1 }),
	).resolves.toEqual({
		text: fixtures.xml,
		contentType,
	});
});

it('uses the address parameter for Google-compatible results', async () => {
	expectGet(
		'https://api.opencagedata.com/geocode/v1/google-v3-json?address=82+Clerkenwell+Road%2C+London+EC1M+5RF%2C+United+Kingdom&key=fixture-key',
		Response.json(fixtures.google),
	);
	await expect(
		api.geocoding.lookupGoogleCompatible({
			address: '82 Clerkenwell Road, London EC1M 5RF, United Kingdom',
		}),
	).resolves.toEqual(fixtures.google);
});

it('preserves numeric and text coordinates and subdivision code lists from Google-compatible results', async () => {
	const response = {
		status: 'OK',
		results: [
			{
				geometry: {
					bounds: {
						northeast: { lat: 51.5227613, lng: -0.1024124 },
						southwest: { lat: 51.5226092, lng: -0.1026351 },
					},
					location: { lat: '51.5226742', lng: '-0.1025238' },
				},
				address_components: [
					{
						long_name: ['GB-ENG', 'GB-ISL'],
						short_name: ['GB-ENG', 'GB-ISL'],
						types: ['ISO_3166-2'],
					},
				],
			},
			{ geometry: { location: { lat: 51.522678, lng: -0.102523 } } },
		],
	};
	expectGet(
		'https://api.opencagedata.com/geocode/v1/google-v3-json?address=82+Clerkenwell+Road%2C+London+EC1M+5RF%2C+United+Kingdom&key=fixture-key',
		Response.json(response),
	);
	await expect(
		api.geocoding.lookupGoogleCompatible({
			address: '82 Clerkenwell Road, London EC1M 5RF, United Kingdom',
		}),
	).resolves.toEqual(response);
});

it('pings the root URL without an account or key', async () => {
	expectGet('https://api.opencagedata.com/ping', new Response('pong'));
	const corsair = createCorsair({ plugins: [opencage()] });
	await expect(corsair.opencage.api.health.ping({})).resolves.toMatchObject({
		text: 'pong',
	});
});

it('reports the quota error without retrying or exposing the query', async () => {
	const mock = expectGet(
		'https://api.opencagedata.com/geocode/v1/json?q=52.5432379%2C+13.4142133&key=fixture-key&pretty=1&no_annotations=1',
		Response.json(
			{ status: { code: 402, message: 'quota exceeded' } },
			{
				status: 402,
				headers: {
					'X-RateLimit-Remaining': '0',
					'X-RateLimit-Reset': '1718841600',
				},
			},
		),
	);
	const result = api.geocoding.lookup({
		q: '52.5432379, 13.4142133',
		pretty: 1,
		no_annotations: 1,
	});
	await expect(result).rejects.toBeInstanceOf(ApiError);
	await expect(result).rejects.toMatchObject({
		status: 402,
		message: 'OpenCage 402: quota exceeded',
		rateLimitReset: 1718841600000,
		rateLimitRemaining: 0,
		request: { method: 'GET', url: '/geocode/v1/json' },
	});
	await expect(
		result.catch(errorHandlers.BAD_REQUEST_ERROR.match),
	).resolves.toBe(true);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('rejects an out-of-range limit before calling the API', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.geocoding.lookup({ q: 'Berlin', limit: 101 }),
	).rejects.toThrow('limit');
	expect(mock).not.toHaveBeenCalled();
});

it('does not follow a redirect that includes the API key', async () => {
	const mock = expectGet(
		'https://api.opencagedata.com/geocode/v1/json?q=Berlin&key=fixture-key',
		new Response(null, {
			status: 302,
			headers: { Location: 'https://example.test/?key=fixture-key' },
		}),
	);
	await expect(api.geocoding.lookup({ q: 'Berlin' })).rejects.toMatchObject({
		status: 302,
		url: 'https://api.opencagedata.com/geocode/v1/json',
	});
	expect(mock).toHaveBeenCalledTimes(1);
});

it.each(['en\r', 'en\n', 'en\0'])(
	'validates Accept-Language before sending %j',
	async (acceptLanguage) => {
		const mock = jest.spyOn(globalThis, 'fetch');
		await expect(
			api.geocoding.lookup({ q: 'Berlin', acceptLanguage }),
		).rejects.toThrow('acceptLanguage');
		expect(mock).not.toHaveBeenCalled();
	},
);

it('keeps the documented road annotation field types', async () => {
	// https://opencagedata.com/api#annotations
	const result = {
		results: [
			{
				annotations: {
					roadinfo: {
						maxspeed: 140,
						oneway: 'yes',
						surface: 'asphalt',
						width: '7.5',
					},
				},
			},
		],
	};
	expectGet(
		'https://api.opencagedata.com/geocode/v1/json?q=-22.6792%2C+14.5272&roadinfo=1&key=fixture-key',
		Response.json(result),
	);
	await expect(
		api.geocoding.lookup({ q: '-22.6792, 14.5272', roadinfo: 1 }),
	).resolves.toEqual(result);
});
