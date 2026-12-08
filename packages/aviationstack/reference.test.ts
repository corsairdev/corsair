import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { aviationstack } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = createCorsair({
	plugins: [aviationstack({ key: 'fixture-access-key' })],
}).aviationstack.api;

afterEach(() => jest.restoreAllMocks());

function expectGet(url: string, body: object, status = 200) {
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
			expect(new Headers(init?.headers).has('Authorization')).toBe(false);
			return Response.json(body, { status });
		});
}

// https://blog.apilayer.com/flights-timetable-or-flightsfuture-which-aviationstack-endpoint-do-you-actually-need/
it('uses the next flight offset from the response metadata', async () => {
	const first = {
		pagination: { limit: 1, offset: 0, count: 1, total: 1669022 },
		data: [
			{
				flight_status: 'active',
				departure: { airport: 'San Francisco International' },
				arrival: { airport: 'Dallas/Fort Worth International' },
			},
		],
	};
	const second = {
		pagination: { limit: 1, offset: 1, count: 0, total: 1669022 },
		data: [],
	};
	expectGet(
		'https://api.aviationstack.com/v1/flights?access_key=fixture-access-key&flight_iata=AA1004&limit=1&offset=0',
		first,
	);
	expectGet(
		'https://api.aviationstack.com/v1/flights?access_key=fixture-access-key&flight_iata=AA1004&limit=1&offset=1',
		second,
	);
	const page = await api.flights.list({
		flight_iata: 'AA1004',
		limit: 1,
		offset: 0,
	});
	expect(page).toEqual(first);
	await expect(
		api.flights.list({
			flight_iata: 'AA1004',
			limit: 1,
			offset: (page.pagination?.offset ?? 0) + (page.pagination?.count ?? 0),
		}),
	).resolves.toEqual(second);
});

it('looks up a future schedule using the camelCase airport parameter', async () => {
	const response = {
		data: [
			{
				departure: {
					iataCode: 'BER',
					icaoCode: 'EDDB',
					terminal: '2',
					gate: 'B36',
					scheduledTime: '09:15',
				},
				arrival: {
					iataCode: 'BCN',
					icaoCode: 'LEBL',
					terminal: '2',
					gate: 'B30',
					scheduledTime: '11:50',
				},
				airline: { name: 'Ryanair', iataCode: 'FR', icaoCode: 'RYR' },
			},
		],
	};
	expectGet(
		'https://api.aviationstack.com/v1/flightsFuture?access_key=fixture-access-key&iataCode=BER&type=departure&date=2026-12-15',
		response,
	);
	await expect(
		api.schedules.listFuture({
			iataCode: 'BER',
			type: 'departure',
			date: '2026-12-15',
		}),
	).resolves.toEqual(response);
});

it('requests the departure board without a pagination parameter', async () => {
	const response = {
		data: [
			{
				departure: { scheduledTime: '2026-09-18T19:10:00.000', delay: '97' },
				arrival: { scheduledTime: '2026-09-18T22:05:00.000', delay: '65' },
				status: 'scheduled',
				type: 'departure',
			},
		],
	};
	expectGet(
		'https://api.aviationstack.com/v1/timetable?access_key=fixture-access-key&iataCode=BER&type=departure',
		response,
	);
	await expect(
		api.schedules.listTimetable({ iataCode: 'BER', type: 'departure' }),
	).resolves.toEqual(response);
});

// https://docs.apilayer.com/aviationstack/docs/api-features
it('sends the documented search query and keeps the airline details', async () => {
	const response = {
		pagination: { limit: 100, offset: 0, count: 100, total: 1 },
		data: [
			{
				airline_name: 'American Airlines',
				iata_code: 'AA',
				icao_code: 'AAL',
				fleet_size: '963',
				country_iso2: 'US',
			},
		],
	};
	expectGet(
		'https://api.aviationstack.com/v1/airlines?access_key=fixture-access-key&search=american',
		response,
	);
	await expect(api.airlines.list({ search: 'american' })).resolves.toEqual(
		response,
	);
});

// https://docs.apilayer.com/aviationstack/docs/getting-started
it('maps the documented invalid-key error', async () => {
	expectGet(
		'https://api.aviationstack.com/v1/flights?access_key=fixture-access-key',
		{
			error: {
				code: 'invalid_access_key',
				message: 'An invalid API access key was supplied.',
			},
		},
		401,
	);
	const result = api.flights.list({});
	await expect(result).rejects.toBeInstanceOf(ApiError);
	await expect(result).rejects.toMatchObject({
		status: 401,
		message: expect.stringContaining('An invalid API access key was supplied'),
	});
	await expect(result.catch(errorHandlers.AUTH_ERROR.match)).resolves.toBe(
		true,
	);
});

it('does not spend an extra request on an exhausted monthly quota', async () => {
	const mock = expectGet(
		'https://api.aviationstack.com/v1/flights?access_key=fixture-access-key',
		{
			error: {
				code: 'usage_limit_reached',
				message:
					'The given user account has reached its monthly allowed request volume.',
			},
		},
		429,
	);
	await expect(api.flights.list({})).rejects.toMatchObject({
		status: 429,
		message: expect.stringContaining(
			'has reached its monthly allowed request volume',
		),
	});
	expect(mock).toHaveBeenCalledTimes(1);
});
