import { createCorsair } from 'corsair';
import { placekey, placekeyEndpointSchemas } from './index';

const KEY = 'pk_test_key_12345678';

function client() {
	return createCorsair({
		encryptDataAtRest: false,
		plugins: [placekey({ key: KEY, permissions: { mode: 'open' } })],
	}).placekey.api;
}

afterEach(() => jest.restoreAllMocks());

function mockFetch(body: unknown, status = 200, headers = {}) {
	return jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json', ...headers },
		}),
	);
}

function lastCall(fetchMock: jest.SpyInstance) {
	const [url, init] = fetchMock.mock.calls.at(-1) ?? [];
	const headers = new Headers((init as RequestInit).headers);
	return {
		url: String(url),
		headers,
		body: JSON.parse(String((init as RequestInit).body)),
	};
}

// A live answer from 12-02 with every optional field.
const FULL = {
	query_id: '0',
	placekey: '227-223@5vg-82n-pgk',
	address_placekey: '227@5vg-82n-pgk',
	building_placekey: '227@5vg-82n-pgk',
	confidence_score: 'HIGH',
	normalized_address: {
		primary_number: '598',
		street_name: 'Portola',
		street_suffix: 'Dr',
		formatted_street: 'Portola Dr',
		city: 'San Francisco',
		region: 'CA',
		postal_code: '94131',
		iso_country_code: 'US',
	},
	gers: null,
	upi: null,
	parcel: null,
	geoid: null,
	geocode: {
		location: { lat: 37.745826, lng: -122.451806 },
		location_type: 'APPROXIMATE',
	},
};

const ADDRESS = {
	locationName: 'Twin Peaks Petroleum',
	streetAddress: '598 Portola Dr',
	city: 'San Francisco',
	region: 'CA',
	postalCode: '94131',
	isoCountryCode: 'us',
};
const API_ADDRESS = {
	location_name: 'Twin Peaks Petroleum',
	street_address: '598 Portola Dr',
	city: 'San Francisco',
	region: 'CA',
	postal_code: '94131',
	iso_country_code: 'US',
};

it('registers 5 operations', () => {
	expect(Object.keys(placekeyEndpointSchemas).sort()).toEqual([
		'geocode.fromAddress',
		'placekey.fromAddress',
		'placekey.fromCoordinates',
		'placekey.get',
		'placekeys.bulk',
	]);
});

describe('single lookups', () => {
	it('placekey.get sends every query field and fields, and returns the full answer', async () => {
		const fetchMock = mockFetch(FULL);
		const result = await client().placekey.get({
			...ADDRESS,
			queryId: 'q1',
			latitude: 37.74,
			longitude: -122.45,
			placeMetadata: {
				phoneNumber: '4152826400',
				naicsCode: '447110',
				website: 'example.com',
				mccCode: '5541',
				storeId: '12',
			},
			fields: ['address_placekey', 'confidence_score', 'geocode', 'gers'],
		});
		expect(result).toEqual(FULL);
		const call = lastCall(fetchMock);
		expect(call.url).toBe('https://api.placekey.io/v1/placekey');
		expect(call.headers.get('apikey')).toBe(KEY);
		expect(call.headers.get('authorization')).toBeNull();
		expect(call.body).toEqual({
			query: {
				query_id: 'q1',
				...API_ADDRESS,
				latitude: 37.74,
				longitude: -122.45,
				place_metadata: {
					phone_number: '4152826400',
					naics_code: '447110',
					website: 'example.com',
					mcc_code: '5541',
					store_id: '12',
				},
			},
			options: {
				fields: ['address_placekey', 'confidence_score', 'geocode', 'gers'],
			},
		});
	});

	it('placekey.get refuses a query Placekey cannot match before sending it', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		await expect(client().placekey.get({ city: 'Austin' })).rejects.toThrow();
		await expect(client().placekey.get({ latitude: 1 })).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('placekey.fromAddress sends no options when no fields are asked for', async () => {
		const fetchMock = mockFetch({ query_id: '0', placekey: '227@5vg-82n-pgk' });
		await client().placekey.fromAddress(ADDRESS);
		expect(lastCall(fetchMock).body).toEqual({ query: API_ADDRESS });
	});

	it('placekey.fromCoordinates returns the Where part', async () => {
		const fetchMock = mockFetch({ query_id: '0', placekey: '@5vg-82n-kzz' });
		await expect(
			client().placekey.fromCoordinates({
				latitude: 37.7371,
				longitude: -122.44283,
			}),
		).resolves.toEqual({ query_id: '0', placekey: '@5vg-82n-kzz' });
		expect(lastCall(fetchMock).body).toEqual({
			query: { latitude: 37.7371, longitude: -122.44283 },
		});
	});

	it('placekey.fromCoordinates refuses out-of-range coordinates', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		await expect(
			client().placekey.fromCoordinates({ latitude: 95, longitude: 0 }),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('geocode.fromAddress always asks for geocode and returns lat/lng', async () => {
		const fetchMock = mockFetch(FULL);
		const result = await client().geocode.fromAddress({
			...ADDRESS,
			fields: ['confidence_score'],
		});
		expect(result.geocode?.location).toEqual({
			lat: 37.745826,
			lng: -122.451806,
		});
		expect(lastCall(fetchMock).body.options).toEqual({
			fields: ['confidence_score', 'geocode'],
		});
	});

	it('keeps a query-level error (HTTP 200) in the answer', async () => {
		mockFetch({ query_id: '0', error: 'Invalid address' });
		await expect(
			client().placekey.fromAddress({ streetAddress: 'nowhere' }),
		).resolves.toEqual({ query_id: '0', error: 'Invalid address' });
	});
});

describe('placekeys.bulk', () => {
	it('sends up to 100 queries with shared options and returns every answer', async () => {
		const answers = [
			{ query_id: '0', error: 'Not enough fields provided' },
			{ query_id: 'c', placekey: '@5vg-82n-kzz', confidence_score: 'HIGH' },
		];
		const fetchMock = mockFetch(answers);
		await expect(
			client().placekeys.bulk({
				queries: [
					{ streetAddress: 'nowhere', isoCountryCode: 'US' },
					{ queryId: 'c', latitude: 37.7371, longitude: -122.44283 },
				],
				fields: ['confidence_score'],
			}),
		).resolves.toEqual(answers);
		const call = lastCall(fetchMock);
		expect(call.url).toBe('https://api.placekey.io/v1/placekeys');
		expect(call.body).toEqual({
			queries: [
				{ street_address: 'nowhere', iso_country_code: 'US' },
				{ query_id: 'c', latitude: 37.7371, longitude: -122.44283 },
			],
			options: { fields: ['confidence_score'] },
		});
	});

	it('refuses more than 100 queries', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		await expect(
			client().placekeys.bulk({
				queries: Array.from({ length: 101 }, () => ({
					latitude: 1,
					longitude: 1,
				})),
			}),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('refuses queries from two countries in one batch', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		await expect(
			client().placekeys.bulk({
				queries: [
					{ ...ADDRESS, isoCountryCode: 'us' },
					{ ...ADDRESS, isoCountryCode: 'CA' },
				],
			}),
		).rejects.toThrow(/one isoCountryCode/);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('accepts one country in any case, mixed with coordinate-only queries', async () => {
		mockFetch([]);
		await expect(
			client().placekeys.bulk({
				queries: [
					{ ...ADDRESS, isoCountryCode: 'us' },
					{ ...ADDRESS, isoCountryCode: 'US' },
					{ latitude: 37.7371, longitude: -122.44283 },
				],
			}),
		).resolves.toEqual([]);
	});
});

describe('errors', () => {
	type Failure = Error & {
		status?: number;
		retryAfter?: number;
		body?: unknown;
	};
	const failure = (p: Promise<unknown>) =>
		p.then(
			() => undefined,
			(e: unknown) => e as Failure,
		);

	it('keeps the 401 message and drops the queried address', async () => {
		mockFetch({ message: 'Unauthorized', request_id: 'abc' }, 401);
		const error = await failure(client().placekey.fromAddress(ADDRESS));
		expect(error?.status).toBe(401);
		expect(error?.message).toBe(
			'Placekey request failed (HTTP 401): Unauthorized',
		);
		expect(JSON.stringify({ ...error })).not.toContain('Portola');
		expect(JSON.stringify({ ...error })).not.toContain(KEY);
	});

	it('reports a 400 problem body', async () => {
		mockFetch(
			{
				type: 'about:blank',
				title: 'Bad Request',
				status: 400,
				detail: 'Failed to read request',
			},
			400,
		);
		const error = await failure(
			client().placekey.fromCoordinates({ latitude: 1, longitude: 1 }),
		);
		expect(error?.message).toBe(
			'Placekey request failed (HTTP 400): Bad Request: Failed to read request',
		);
	});

	it('does not retry a 429 and passes RateLimit-Reset on', async () => {
		const fetchMock = mockFetch({ message: 'API rate limit exceeded' }, 429, {
			'ratelimit-reset': '30',
		});
		const error = await failure(
			client().placekey.fromCoordinates({ latitude: 1, longitude: 1 }),
		);
		expect(fetchMock).toHaveBeenCalledTimes(1);
		expect(error?.status).toBe(429);
		expect(error?.retryAfter).toBe(30_000);
	});

	it('names the field of an unexpected response', async () => {
		mockFetch({ query_id: '0', placekey: 42 });
		await expect(
			client().placekey.fromCoordinates({ latitude: 1, longitude: 1 }),
		).rejects.toThrow('placekey');
	});
});
