import 'dotenv/config';
import {
	ApiSportsAPIError,
	makeApiSportsRequest,
	normalizeQuery,
} from './client';
import { API_SPORTS_ROUTES } from './endpoints/routes';
import type { ApiSportsResponse } from './endpoints/types';
import {
	ApiSportsEndpointOutputSchemas,
	ApiSportsResponseSchema,
} from './endpoints/types';

const TEST_API_KEY = process.env.API_SPORTS_API_KEY;

describe('normalizeQuery', () => {
	it('joins array query params with hyphens', () => {
		expect(normalizeQuery({ ids: [1208002, 1208003] })).toEqual({
			ids: '1208002-1208003',
		});
		expect(normalizeQuery({ ids: [1, 2], live: true })).toEqual({
			ids: '1-2',
			live: true,
		});
	});
});

describe('API-Sports auth body errors', () => {
	afterEach(() => jest.restoreAllMocks());
	// Each error names its own field, so no stricter type fits them all.
	const answer = (errors: unknown) =>
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({ errors, response: [] }));
	const countries = () =>
		makeApiSportsRequest<ApiSportsResponse>('football', '/countries', {
			apiKey: 'invalid',
		});

	it('reads a refused key, which comes in a 200, as a 401', async () => {
		answer({ token: 'Error/Missing application key. Go to https://...' });
		await expect(countries()).rejects.toMatchObject({
			name: 'ApiError',
			status: 401,
			body: { error: { message: 'API-Sports says the API key is wrong' } },
		});
	});

	it("passes core's own error on, with its status and wait", async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({ message: 'No' }, { status: 403 }));
		await expect(countries()).rejects.toMatchObject({
			name: 'ApiError',
			status: 403,
		});
	});

	it('leaves other body errors as they were', async () => {
		answer({ team: 'The Team field is required.' });
		await expect(countries()).rejects.toMatchObject({
			message: 'team: The Team field is required.',
			status: undefined,
		});
	});
});

(TEST_API_KEY ? describe : describe.skip)('API-Sports API Type Tests', () => {
	if (!TEST_API_KEY) {
		console.warn('Skipping: API_SPORTS_API_KEY not set');
	}

	it('football countries returns correct type', async () => {
		const response = await makeApiSportsRequest<ApiSportsResponse>(
			'football',
			'/countries',
			{ apiKey: TEST_API_KEY },
		);

		ApiSportsEndpointOutputSchemas.getCountries.parse(response);
		expect(response.response).toBeDefined();
	});

	it('football timezone returns correct type', async () => {
		const response = await makeApiSportsRequest<ApiSportsResponse>(
			'football',
			'/timezone',
			{ apiKey: TEST_API_KEY },
		);

		ApiSportsEndpointOutputSchemas.getTimezone.parse(response);
		expect(response.response).toBeDefined();
	});

	it('nba status returns correct type', async () => {
		const response = await makeApiSportsRequest<ApiSportsResponse>(
			'nba',
			'/status',
			{ apiKey: TEST_API_KEY },
		);

		ApiSportsResponseSchema.parse(response);
		expect(response.response).toBeDefined();
	});

	it('standings stages route hits football host', async () => {
		const route = API_SPORTS_ROUTES.getStandingsStages;
		expect(route.sport).toBe('football');

		const response = await makeApiSportsRequest<ApiSportsResponse>(
			route.sport,
			route.path,
			{ apiKey: TEST_API_KEY, query: { league: 39, season: 2023 } },
		);

		ApiSportsEndpointOutputSchemas.getStandingsStages.parse(response);
		expect(Array.isArray(response.response) || response.response).toBeTruthy();
	});

	it('standings groups route hits football host', async () => {
		const route = API_SPORTS_ROUTES.getStandingsGroups;
		expect(route.sport).toBe('football');

		const response = await makeApiSportsRequest<ApiSportsResponse>(
			route.sport,
			route.path,
			{ apiKey: TEST_API_KEY, query: { league: 39, season: 2023 } },
		);

		ApiSportsEndpointOutputSchemas.getStandingsGroups.parse(response);
	});

	it('games events route hits nfl host', async () => {
		const route = API_SPORTS_ROUTES.getGamesEvents;
		expect(route.sport).toBe('nfl');

		const response = await makeApiSportsRequest<ApiSportsResponse>(
			route.sport,
			route.path,
			{ apiKey: TEST_API_KEY, query: { id: 1 } },
		);

		ApiSportsEndpointOutputSchemas.getGamesEvents.parse(response);
	});

	it('throws on API-Sports body errors', async () => {
		const error = await makeApiSportsRequest<ApiSportsResponse>(
			'nba',
			'/games/events',
			{ apiKey: TEST_API_KEY },
		).catch((e: unknown) => e);

		expect(error).toBeInstanceOf(ApiSportsAPIError);
		expect((error as Error).message).toMatch(/endpoint/i);
	});
});
