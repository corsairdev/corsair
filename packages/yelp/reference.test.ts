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
		message:
			'Yelp 401 (TOKEN_INVALID): Invalid API key or authorization header.',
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

it('uses one comma-delimited value per multi-value search filter', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(Response.json({ businesses: [], total: 0 }));
	await api.businesses.search({
		location: 'San Francisco',
		categories: ['bars', 'french'],
		price: [1, 2],
		attributes: ['hot_and_new', 'open_to_all'],
	});
	expect(fetchMock.mock.calls[0]?.[0]).toBe(
		'https://api.yelp.com/v3/businesses/search?location=San%20Francisco&categories=bars%2Cfrench&price=1%2C2&attributes=hot_and_new%2Copen_to_all',
	);
});

it('rejects mutually exclusive opening filters even when false and zero', async () => {
	const { api, fetchMock } = connect();
	await expect(
		api.businesses.search({ location: 'Chicago', open_now: false, open_at: 0 }),
	).rejects.toThrow(/cannot be combined/);
	expect(fetchMock).not.toHaveBeenCalled();
	fetchMock
		.mockResolvedValueOnce(Response.json({ businesses: [] }))
		.mockResolvedValueOnce(Response.json({ businesses: [] }));
	await api.businesses.search({ location: 'Chicago', open_now: false });
	await api.businesses.search({ location: 'Chicago', open_at: 0 });
	expect(
		fetchMock.mock.calls.map(([url]) => new URL(String(url)).search),
	).toEqual([
		'?location=Chicago&open_now=false',
		'?location=Chicago&open_at=0',
	]);
});

it('parses flat business categories on details and each search variant', async () => {
	const { api, fetchMock } = connect();
	const business = {
		id: 'WavvLdfdP6g8aZTtbBQHTw',
		rating: 4.5,
		categories: [{ alias: 'pizza', title: 'Pizza' }],
	};
	const list = { businesses: [business], total: 1 };
	fetchMock.mockResolvedValueOnce(Response.json(business));
	for (let i = 0; i < 3; i++)
		fetchMock.mockResolvedValueOnce(Response.json(list));
	await expect(
		api.businesses.get({ businessIdOrAlias: business.id }),
	).resolves.toEqual(business);
	await expect(
		api.businesses.search({ location: 'San Francisco' }),
	).resolves.toEqual(list);
	await expect(
		api.businesses.searchByPhone({ phone: '+14155550100' }),
	).resolves.toEqual(list);
	await expect(
		api.businesses.searchByTransaction({
			location: 'San Francisco',
			transactionType: 'delivery',
		}),
	).resolves.toEqual(list);
});

it('carries Retry-After and protects numeric coordinate echoes in Yelp errors', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: 'ACCESS_LIMIT_REACHED',
					description: 'Daily limit reached at latitude 37.786882',
					latitude: 37.786882,
				},
			},
			{ status: 429, headers: { 'Retry-After': '60' } },
		),
	);
	const error = await api.businesses
		.search({ latitude: 37.786882, longitude: -122.399972 })
		.catch((failure: unknown) => failure);
	expect(error).toMatchObject({
		status: 429,
		retryAfter: 60_000,
		body: { error: { code: 'ACCESS_LIMIT_REACHED', latitude: '[REDACTED]' } },
	});
	expect(JSON.stringify(error)).not.toContain('37.786882');
	expect(fetchMock).toHaveBeenCalledTimes(1);

	const throttled = new ApiError(
		{ method: 'GET', url: '/v3/businesses/search' },
		{
			url: 'https://api.yelp.com/v3/businesses/search',
			ok: false,
			status: 429,
			statusText: 'Too Many Requests',
			body: { error: { code: 'TOO_MANY_REQUESTS_PER_SECOND' } },
		},
		'Too Many Requests',
		{ retryAfter: 60_000 },
	);
	await expect(
		errorHandlers.RATE_LIMIT_ERROR.handler(throttled),
	).resolves.toMatchObject({ headersRetryAfterMs: 60_000 });
});

it('retries QPS throttling when a search term equals a Yelp response field', async () => {
	const { api, fetchMock } = connect();
	fetchMock
		.mockResolvedValueOnce(
			Response.json(
				{
					error: {
						code: 'TOO_MANY_REQUESTS_PER_SECOND',
						description: 'QPS limit reached',
					},
				},
				{ status: 429 },
			),
		)
		.mockResolvedValueOnce(Response.json({ businesses: [], total: 0 }));
	await expect(
		api.businesses.search({ location: 'San Francisco', term: 'error' }),
	).resolves.toEqual({ businesses: [], total: 0 });
	expect(fetchMock).toHaveBeenCalledTimes(2);
});
