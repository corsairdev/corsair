import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { yelp } from './index';

afterEach(() => jest.restoreAllMocks());

function connect() {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	const corsair = createCorsair({
		plugins: [yelp({ key: 'mock-yelp-places-key' })],
	});
	return { fetchMock, api: corsair.yelp.api };
}

it('pages Yelp search using the literal offset and keeps the response total', async () => {
	const { api, fetchMock } = connect();
	const first = {
		businesses: [{ id: 'YqvoyaNvtoC8N5dA8pD2JA', name: 'Delfina' }],
		total: 2,
	};
	const second = {
		businesses: [{ id: 'vu6PlPyKptsT6oEq50qOzA', name: 'Delarosa' }],
		total: 2,
	};
	fetchMock
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const page = await api.businesses.search({
		location: 'San Francisco, CA',
		term: 'delis',
		limit: 1,
		offset: 0,
	});
	expect(page).toEqual(first);
	await expect(
		api.businesses.search({
			location: 'San Francisco, CA',
			term: 'delis',
			limit: 1,
			offset: page.businesses?.length,
		}),
	).resolves.toEqual(second);
	expect(
		fetchMock.mock.calls.map(([url, init]) => [url, init?.method]),
	).toEqual([
		[
			'https://api.yelp.com/v3/businesses/search?location=San%20Francisco%2C%20CA&term=delis&limit=1&offset=0',
			'GET',
		],
		[
			'https://api.yelp.com/v3/businesses/search?location=San%20Francisco%2C%20CA&term=delis&limit=1&offset=1',
			'GET',
		],
	]);
});

it('sends the documented coordinates on autocomplete and preserves Yelp suggestions', async () => {
	const { api, fetchMock } = connect();
	const response = {
		terms: [{ text: 'Delivery' }],
		businesses: [{ id: 'YqvoyaNvtoC8N5dA8pD2JA', name: 'Delfina' }],
		categories: [{ alias: 'delis', title: 'Delis' }],
	};
	fetchMock.mockResolvedValueOnce(Response.json(response));
	await expect(
		api.suggestions.autocomplete({
			text: 'del',
			latitude: 37.786882,
			longitude: -122.399972,
		}),
	).resolves.toEqual(response);
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://api.yelp.com/v3/autocomplete?text=del&latitude=37.786882&longitude=-122.399972',
	);
	expect(init?.method).toBe('GET');
	expect(init?.body).toBeUndefined();
});

it('requests category details with Bearer authentication', async () => {
	const { api, fetchMock } = connect();
	const response = {
		category: {
			alias: 'delis',
			title: 'Delis',
			parent_aliases: ['restaurants'],
		},
	};
	fetchMock.mockResolvedValueOnce(Response.json(response));
	await expect(
		api.categories.get({ alias: 'delis', locale: 'en_US' }),
	).resolves.toEqual(response);
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('https://api.yelp.com/v3/categories/delis?locale=en_US');
	expect(init?.method).toBe('GET');
	expect(new Headers(init?.headers).get('authorization')).toBe(
		'Bearer mock-yelp-places-key',
	);
});

it('sends a phone number as a query field without losing the leading plus', async () => {
	const { api, fetchMock } = connect();
	const response = { businesses: [], total: 0 };
	fetchMock.mockResolvedValueOnce(Response.json(response));
	await expect(
		api.businesses.searchByPhone({ phone: '+14155550100' }),
	).resolves.toEqual(response);
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe(
		'https://api.yelp.com/v3/businesses/search/phone?phone=%2B14155550100',
	);
	expect(init?.method).toBe('GET');
	expect(init?.body).toBeUndefined();
});

it('keeps the published TOKEN_INVALID description on a 401', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: 'TOKEN_INVALID',
					description: 'Invalid API key or authorization header.',
				},
			},
			{ status: 401 },
		),
	);
	const failure = await api.categories
		.list({})
		.catch((error: unknown) => error);
	expect(failure).toBeInstanceOf(ApiError);
	expect(errorHandlers.AUTH_ERROR.match(failure as ApiError)).toBe(true);
	expect(failure).toMatchObject({
		status: 401,
		message: 'Yelp 401: Invalid API key or authorization header.',
	});
	expect(fetchMock.mock.calls[0]?.[0]).toBe(
		'https://api.yelp.com/v3/categories',
	);
	expect(fetchMock.mock.calls[0]?.[1]?.method).toBe('GET');
});

it('rejects a business search without a location or a complete coordinate pair', async () => {
	const { api, fetchMock } = connect();
	await expect(api.businesses.search({ latitude: 37.786882 })).rejects.toThrow(
		'longitude',
	);
	await expect(api.businesses.search({ term: 'delis' })).rejects.toThrow(
		'location',
	);
	expect(fetchMock).not.toHaveBeenCalled();
});

it('retries QPS throttling and leaves the exhausted daily quota alone', async () => {
	const failure = (code: string) =>
		new ApiError(
			{ method: 'GET', url: '/v3/categories' },
			{
				url: 'https://api.yelp.com/v3/categories',
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: { error: { code } },
			},
			'Yelp rate limit',
		);
	await expect(
		errorHandlers.RATE_LIMIT_ERROR.handler(
			failure('TOO_MANY_REQUESTS_PER_SECOND'),
		),
	).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
	await expect(
		errorHandlers.RATE_LIMIT_ERROR.handler(failure('ACCESS_LIMIT_REACHED')),
	).resolves.toEqual({ maxRetries: 0 });
});
