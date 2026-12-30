import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { accuweather } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = createCorsair({ plugins: [accuweather({ key: 'accu-fixture' })] })
	.accuweather.api;

afterEach(() => jest.restoreAllMocks());

function get(url: string, answer: unknown, status = 200) {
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
			const headers = new Headers(init?.headers);
			expect(headers.get('Authorization')).toBe('Bearer accu-fixture');
			expect(headers.get('Accept-Encoding')).toBe('gzip');
			return Response.json(answer, { status });
		});
}

it('gets current New York conditions using the authentication guide headers', async () => {
	const answer = [
		{
			WeatherText: 'Sunny',
			IsDayTime: true,
			Temperature: { Metric: { Value: 25, Unit: 'C', UnitType: 17 } },
		},
	];
	get(
		'https://dataservice.accuweather.com/currentconditions/v1/349727',
		answer,
	);
	await expect(
		api.currentConditions.get({ locationKey: '349727' }),
	).resolves.toEqual(answer);
});

it('uses a location key for the five-day forecast', async () => {
	const answer = { Headline: { Text: 'Mostly sunny' }, DailyForecasts: [] };
	get(
		'https://dataservice.accuweather.com/forecasts/v1/daily/5day/349727?metric=true',
		answer,
	);
	await expect(
		api.dailyForecasts.get5Day({ locationKey: '349727', metric: true }),
	).resolves.toEqual(answer);
});

it('passes the city autocomplete text without converting it to a path', async () => {
	const answer = [
		{
			Key: '349727',
			LocalizedName: 'New York',
			Country: { ID: 'US', LocalizedName: 'United States' },
		},
	];
	get(
		'https://dataservice.accuweather.com/locations/v1/cities/autocomplete?q=New+York',
		answer,
	);
	await expect(api.cities.autocomplete({ q: 'New York' })).resolves.toEqual(
		answer,
	);
});

it.each([
	{
		operation: 'pointsOfInterest.searchByCoordinates',
		url: 'https://dataservice.accuweather.com/locations/v1/poi/geoposition/search?q=40.7128%2C-74.0060',
		call: () =>
			api.pointsOfInterest.searchByCoordinates({ q: '40.7128,-74.0060' }),
	},
	{
		operation: 'storms.getActive',
		url: 'https://dataservice.accuweather.com/tropical/v1/gov/storms/active/AL/1',
		call: () => api.storms.getActive({ basin: 'AL', govId: 1 }),
	},
	{
		operation: 'storms.listForecasts',
		url: 'https://dataservice.accuweather.com/tropical/v1/gov/storms/2025/AL/1/forecasts',
		call: () => api.storms.listForecasts({ year: 2025, basin: 'AL', govId: 1 }),
	},
])('preserves the live JSON null from $operation', async ({ url, call }) => {
	get(url, null);
	await expect(call()).resolves.toBeNull();
});

it('uses the returned lightning page count to request the next offset', async () => {
	const answer = {
		pageCount: 2,
		resultsCount: 5000,
		totalCount: 5001,
		lightningStrikes: { type: 'FeatureCollection', features: [] },
	};
	const last = {
		pageCount: 2,
		resultsCount: 1,
		totalCount: 5001,
		lightningStrikes: { type: 'FeatureCollection', features: [] },
	};
	const fetchMock = get(
		'https://dataservice.accuweather.com/lightning/v1/historical/geoposition/radius?q=40.7128%2C-74.0060&startDate=2026-11-01T00%3A00%3A00Z&offset=0&distanceRadius=25',
		answer,
	);
	get(
		'https://dataservice.accuweather.com/lightning/v1/historical/geoposition/radius?q=40.7128%2C-74.0060&startDate=2026-11-01T00%3A00%3A00Z&offset=1&distanceRadius=25',
		last,
	);
	const options = {
		q: '40.7128,-74.0060',
		startDate: '2026-11-01T00:00:00Z',
		distanceRadius: 25,
	};
	const page = await api.lightning.listHistorical({ ...options, offset: 0 });
	expect(page).toEqual(answer);
	expect(page?.pageCount).toBe(2);
	await expect(
		api.lightning.listHistorical({ ...options, offset: 1 }),
	).resolves.toEqual(last);
	expect(fetchMock).toHaveBeenCalledTimes(2);
});

it('classifies the documented 401 and retains the fixed provider reason', async () => {
	const answer = {
		type: 'https://httpproblems.com/http-status/401',
		title: 'Unauthorized',
		status: 401,
		instance: '/currentconditions/v1/349727',
		Code: 'Unauthorized',
		Message: 'API authorization failed',
		Reference:
			'https://dataservice.accuweather.com/currentconditions/v1/349727',
	};
	get(
		'https://dataservice.accuweather.com/currentconditions/v1/349727',
		answer,
		401,
	);
	const result = api.currentConditions.get({ locationKey: '349727' });
	await expect(result).rejects.toBeInstanceOf(ApiError);
	await expect(result).rejects.toMatchObject({
		status: 401,
		message: 'AccuWeather HTTP 401: API authorization failed',
	});
	await expect(result.catch(errorHandlers.AUTH_ERROR.match)).resolves.toBe(
		true,
	);
});

it('requires JSON even when the successful language output is a string', async () => {
	const args = { languageID: 1, format: 'json' };
	get(
		'https://dataservice.accuweather.com/translations/v1/languages/id/1?format=json',
		'en-us',
	);
	await expect(api.translations.getLanguageById(args)).resolves.toBe('en-us');
	const response = new Response('Bad Gateway', {
		headers: { 'Content-Type': 'text/plain' },
	});
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(response);
	await expect(api.translations.getLanguageById(args)).rejects.toThrow(
		/not JSON/,
	);
});

it('rejects a lightning radius above the documented 60-mile limit', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.lightning.listNearPoint({
			timeInterval: 15,
			q: '40.7128,-74.0060',
			distanceRadius: 61,
		}),
	).rejects.toThrow(/distanceRadius/);
	expect(fetch).not.toHaveBeenCalled();
});
