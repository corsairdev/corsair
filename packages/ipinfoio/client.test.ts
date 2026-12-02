import { AuthMissingError } from 'corsair/core';
import { ApiError, request } from 'corsair/http';
import { IPINFOIO_API_BASE, makeIpinfoIoRequest } from './client';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockedRequest = jest.mocked(request);

beforeEach(() => {
	mockedRequest.mockReset();
});

describe('makeIpinfoIoRequest', () => {
	it('uses Bearer token configuration without putting credentials in request URLs', async () => {
		mockedRequest.mockResolvedValue({ ip: '8.8.8.8' });

		await makeIpinfoIoRequest('/lookup/8.8.8.8', 'secret-ipinfo-token');

		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toMatchObject({
			BASE: IPINFOIO_API_BASE,
			TOKEN: 'secret-ipinfo-token',
			WITH_CREDENTIALS: false,
			HEADERS: { Accept: 'application/json, text/plain' },
		});
		expect(mockedRequest.mock.calls[0]?.[1]).toEqual({
			method: 'GET',
			url: '/lookup/8.8.8.8',
			body: undefined,
			mediaType: undefined,
		});
		expect(mockedRequest.mock.calls[0]?.[1]).not.toHaveProperty('query');
		expect(mockedRequest.mock.calls[0]?.[1]?.url).not.toContain(
			'secret-ipinfo-token',
		);
		expect(mockedRequest.mock.calls[0]?.[2]).toMatchObject({
			rateLimitConfig: {
				enabled: true,
				maxRetries: 0,
				headerNames: { retryAfter: 'retry-after' },
			},
		});
	});

	it('sends Lite batch arrays as JSON POST bodies', async () => {
		mockedRequest.mockResolvedValue({});

		await makeIpinfoIoRequest('/batch/lite', 'secret-ipinfo-token', {
			method: 'POST',
			body: ['8.8.8.8', '1.1.1.1'],
		});

		expect(mockedRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/batch/lite',
			body: ['8.8.8.8', '1.1.1.1'],
			mediaType: 'application/json; charset=utf-8',
		});
	});

	it('rejects missing credentials before network I/O', async () => {
		await expect(makeIpinfoIoRequest('/lite/me', undefined)).rejects.toThrow(
			AuthMissingError,
		);
		await expect(makeIpinfoIoRequest('/lite/me', '')).rejects.toThrow(
			AuthMissingError,
		);
		expect(mockedRequest).not.toHaveBeenCalled();
	});

	it('sanitizes provider errors while preserving status and Retry-After', async () => {
		const original = new ApiError(
			{ method: 'GET', url: '/lookup/203.0.113.1' },
			{
				url: `${IPINFOIO_API_BASE}/lookup/203.0.113.1`,
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: { error: 'secret-ipinfo-token 203.0.113.1' },
			},
			'secret-ipinfo-token 203.0.113.1',
			{ retryAfter: 4000, rateLimitRemaining: 0 },
		);
		mockedRequest.mockRejectedValue(original);

		let caught: Error | undefined;
		try {
			await makeIpinfoIoRequest('/lookup/203.0.113.1', 'secret-ipinfo-token');
		} catch (error: unknown) {
			// `unknown` because a rejected request has no statically known value.
			if (error instanceof Error) caught = error;
		}

		expect(caught).toBeInstanceOf(ApiError);
		if (!(caught instanceof ApiError))
			throw new Error('Expected sanitized ApiError');
		expect(caught.status).toBe(429);
		expect(caught.retryAfter).toBe(4000);
		expect(caught.rateLimitRemaining).toBe(0);
		expect(caught.message).not.toContain('secret-ipinfo-token');
		expect(caught.message).not.toContain('203.0.113.1');
		expect(caught.url).toBe(`${IPINFOIO_API_BASE}/request`);
		expect(caught.request.url).toBe('/request');
		expect(JSON.stringify(caught.body)).not.toContain('secret-ipinfo-token');
		expect(JSON.stringify(caught.body)).not.toContain('203.0.113.1');
	});

	it('real transport sends the token in Authorization and retains Retry-After without retries', async () => {
		const actualHttp =
			jest.requireActual<typeof import('corsair/http')>('corsair/http');
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(JSON.stringify({ error: 'rate limited' }), {
				status: 429,
				headers: {
					'content-type': 'application/json',
					'retry-after': '4',
				},
			}),
		);
		const config = {
			BASE: IPINFOIO_API_BASE,
			VERSION: '1.0.0',
			WITH_CREDENTIALS: false,
			CREDENTIALS: 'omit' as const,
			TOKEN: 'secret-ipinfo-token',
		};

		let caught: Error | undefined;
		try {
			await actualHttp.request(
				config,
				{ method: 'GET', url: '/lookup/8.8.8.8' },
				{
					rateLimitConfig: {
						enabled: true,
						maxRetries: 0,
						initialRetryDelay: 0,
						backoffMultiplier: 1,
						headerNames: { retryAfter: 'retry-after' },
					},
				},
			);
		} catch (error: unknown) {
			// `unknown` because the transport rejects with an untyped value.
			if (error instanceof Error) caught = error;
		}

		expect(fetchMock).toHaveBeenCalledTimes(1);
		expect(fetchMock.mock.calls[0]?.[0]).toBe(
			`${IPINFOIO_API_BASE}/lookup/8.8.8.8`,
		);
		expect(
			new Headers(fetchMock.mock.calls[0]?.[1]?.headers).get('authorization'),
		).toBe('Bearer secret-ipinfo-token');
		expect(fetchMock.mock.calls[0]?.[0]?.toString()).not.toContain(
			'secret-ipinfo-token',
		);
		expect(caught).toBeInstanceOf(ApiError);
		if (!(caught instanceof ApiError))
			throw new Error('Expected rate-limit ApiError');
		expect(caught.retryAfter).toBe(4000);
		fetchMock.mockRestore();
	});
});
