import { AuthMissingError } from 'corsair/core';
import { ApiError, request } from 'corsair/http';
import {
	IPDATA_FREE_API_BASE,
	IPDATACO_API_BASE,
	IPDATACO_EU_API_BASE,
	makeIpdataCoRequest,
	makeIpdataFreeRequest,
} from './client';

jest.mock('corsair/http', () => {
	const actual =
		jest.requireActual<typeof import('corsair/http')>('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockedRequest = jest.mocked(request);

// The provider error body is untrusted and may echo the queried IP or key.
function apiError(status: number, body: unknown, retryAfter?: number) {
	return new ApiError(
		{
			method: 'GET',
			url: '/v1/{ip}/',
			path: { ip: '203.0.113.42' },
			query: { 'api-key': 'sensitive-key' },
		},
		{
			url: `${IPDATACO_API_BASE}/v1/203.0.113.42/?api-key=sensitive-key`,
			ok: false,
			status,
			statusText: 'Request failed',
			body,
		},
		'provider error includes 203.0.113.42 and sensitive-key',
		retryAfter === undefined ? undefined : { retryAfter },
	);
}

beforeEach(() => {
	mockedRequest.mockReset();
});

describe('makeIpdataCoRequest', () => {
	it('sends api-key only as the documented query parameter and uses the global host', async () => {
		mockedRequest.mockResolvedValue({ ip: '8.8.8.8' });

		await makeIpdataCoRequest('/v1/{ip}/', 'private-key', {
			path: { ip: '8.8.8.8' },
			query: { fields: 'ip,city' },
		});

		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toMatchObject({
			BASE: IPDATACO_API_BASE,
			VERSION: '1',
			ENCODE_PATH: encodeURIComponent,
			HEADERS: { Accept: 'application/json' },
		});
		expect(mockedRequest.mock.calls[0]?.[0]).not.toHaveProperty('TOKEN');
		expect(mockedRequest.mock.calls[0]?.[1]).toEqual({
			method: 'GET',
			url: '/v1/{ip}/',
			path: { ip: '8.8.8.8' },
			query: { fields: 'ip,city', 'api-key': 'private-key' },
		});
		expect(mockedRequest.mock.calls[0]?.[2]).toMatchObject({
			rateLimitConfig: {
				enabled: true,
				maxRetries: 0,
				headerNames: { retryAfter: 'retry-after' },
			},
		});
	});

	it('uses the documented EU host when requested', async () => {
		mockedRequest.mockResolvedValue({ ip: '8.8.8.8' });

		await makeIpdataCoRequest('/v1/{ip}/', 'private-key', {
			path: { ip: '8.8.8.8' },
			region: 'eu',
		});

		expect(mockedRequest.mock.calls[0]?.[0]).toMatchObject({
			BASE: IPDATACO_EU_API_BASE,
		});
	});

	it('calls ipdata.free without a query key or account credentials', async () => {
		mockedRequest.mockResolvedValue({ ip: '8.8.8.8' });

		await makeIpdataFreeRequest('/8.8.8.8');

		expect(mockedRequest).toHaveBeenCalledWith(
			expect.objectContaining({
				BASE: IPDATA_FREE_API_BASE,
				HEADERS: { Accept: 'application/json' },
			}),
			{ method: 'GET', url: '/8.8.8.8' },
			expect.objectContaining({
				rateLimitConfig: expect.objectContaining({
					maxRetries: 0,
					headerNames: { retryAfter: 'retry-after' },
				}),
			}),
		);
		expect(mockedRequest.mock.calls[0]?.[1]).not.toHaveProperty('query');
		expect(mockedRequest.mock.calls[0]?.[0]).not.toHaveProperty('TOKEN');
	});

	it('strips the queried address and provider payload from keyless-host errors', async () => {
		mockedRequest.mockRejectedValue(
			apiError(400, { message: '203.0.113.42 is not a public address' }),
		);

		const result = makeIpdataFreeRequest('/203.0.113.42');
		// A rejected transport promise has no static error type until narrowed.
		const error = await Promise.resolve(result).catch(
			(caught: unknown) => caught,
		);

		expect(error).toBeInstanceOf(ApiError);
		if (!(error instanceof ApiError)) throw new Error('Expected ApiError');
		expect(error.status).toBe(400);
		expect(error.message).toBe('IPdata.co free request failed with HTTP 400');
		expect(error.body).toEqual({});
		expect(error.url).toBe(IPDATA_FREE_API_BASE);
		expect(JSON.stringify(error)).not.toContain('203.0.113.42');
	});

	it('strips an echoed queried IP and provider body from ipdata.free errors', async () => {
		mockedRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'GET',
					url: '/203.0.113.42',
				},
				{
					url: `${IPDATA_FREE_API_BASE}/203.0.113.42`,
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: { message: 'Invalid address 203.0.113.42' },
				},
				'Invalid address 203.0.113.42',
			),
		);

		const result = makeIpdataFreeRequest('/203.0.113.42');
		// A rejected transport promise has no static error type until narrowed.
		const error = await Promise.resolve(result).catch(
			(caught: unknown) => caught,
		);

		expect(error).toBeInstanceOf(ApiError);
		if (!(error instanceof ApiError)) throw new Error('Expected ApiError');
		expect(error.status).toBe(400);
		expect(error.body).toEqual({});
		expect(error.url).toBe(IPDATA_FREE_API_BASE);
		expect(JSON.stringify(error)).not.toContain('203.0.113.42');
	});

	it('fails without a key before network I/O', async () => {
		await expect(makeIpdataCoRequest('/v1/{ip}/', undefined)).rejects.toThrow(
			AuthMissingError,
		);
		await expect(makeIpdataCoRequest('/v1/{ip}/', '')).rejects.toThrow(
			AuthMissingError,
		);
		expect(mockedRequest).not.toHaveBeenCalled();
	});

	it('strips key, IP, provider body, and echoed message from errors while preserving 429 metadata', async () => {
		mockedRequest.mockRejectedValue(
			apiError(429, { message: '203.0.113.42 sensitive-key' }, 2500),
		);

		const result = makeIpdataCoRequest('/v1/{ip}/', 'sensitive-key', {
			path: { ip: '203.0.113.42' },
		});
		// A rejected transport promise has no static error type until narrowed.
		const error = await Promise.resolve(result).catch(
			(caught: unknown) => caught,
		);

		expect(error).toBeInstanceOf(ApiError);
		if (!(error instanceof ApiError)) throw new Error('Expected ApiError');
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(2500);
		expect(error.message).toBe('IPdata.co request failed with HTTP 429');
		expect(error.body).toEqual({});
		expect(error.url).toBe(IPDATACO_API_BASE);
		expect(JSON.stringify(error)).not.toContain('sensitive-key');
		expect(JSON.stringify(error)).not.toContain('203.0.113.42');
	});

	it('uses the real transport to extract Retry-After without retrying undocumented 429s', async () => {
		const actualRequest =
			jest.requireActual<typeof import('corsair/http')>('corsair/http').request;
		const originalFetch = global.fetch;
		const fetchMock = jest.fn().mockResolvedValue(
			new Response(JSON.stringify({ message: 'redacted provider response' }), {
				status: 429,
				headers: { 'Content-Type': 'application/json', 'Retry-After': '4' },
			}),
		);
		global.fetch = fetchMock;
		mockedRequest.mockImplementation((config, options, requestOptions) =>
			actualRequest(config, options, requestOptions),
		);

		try {
			const result = makeIpdataCoRequest('/v1/{ip}/', 'secret-key', {
				path: { ip: '8.8.8.8' },
			});
			// A rejected transport promise has no static error type until narrowed.
			const error = await Promise.resolve(result).catch(
				(caught: unknown) => caught,
			);
			expect(fetchMock).toHaveBeenCalledTimes(1);
			expect(error).toBeInstanceOf(ApiError);
			if (!(error instanceof ApiError)) throw new Error('Expected ApiError');
			expect(error.retryAfter).toBe(4000);
			expect(error.url).toBe(IPDATACO_API_BASE);
		} finally {
			global.fetch = originalFetch;
		}
	});
});
