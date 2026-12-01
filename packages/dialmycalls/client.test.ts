import { AuthMissingError } from 'corsair/core';
import type { OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { DIALMYCALLS_API_BASE, makeDialMyCallsRequest } from './client';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockedRequest = jest.mocked(request);
const realRequest =
	jest.requireActual<typeof import('corsair/http')>('corsair/http').request;

function apiError(
	status: number,
	message: string,
	retryAfter?: number,
): ApiError {
	return new ApiError(
		{
			method: 'PUT',
			url: '/accessaccount/00000000-0000-4000-8000-000000000001',
			body: { password: 'NotARealSecret1', phone: '5550100100' },
		},
		{
			url: `${DIALMYCALLS_API_BASE}/account`,
			ok: false,
			status,
			statusText: message,
			body: { message: 'Sensitive customer phone 5550100100' },
		},
		message,
		retryAfter === undefined ? undefined : { retryAfter },
	);
}

beforeEach(() => {
	mockedRequest.mockReset();
});

describe('makeDialMyCallsRequest', () => {
	it('uses HTTP Basic authentication with the API key as username and an empty password', async () => {
		mockedRequest.mockResolvedValue({ results: {}, meta: {} });
		await makeDialMyCallsRequest('/account', 'test-api-key');

		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toMatchObject({
			BASE: DIALMYCALLS_API_BASE,
			HEADERS: {
				Authorization: `Basic ${btoa('test-api-key:')}`,
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		});
		expect(mockedRequest.mock.calls[0]?.[0]).not.toHaveProperty('TOKEN');
		expect(mockedRequest.mock.calls[0]?.[1]).toEqual({
			method: 'GET',
			url: '/account',
			mediaType: 'application/json; charset=utf-8',
		});
	});

	it('sends documented JSON bodies and Range headers without putting credentials in URLs', async () => {
		mockedRequest.mockResolvedValue({ ok: true });
		await makeDialMyCallsRequest('/contacts', 'test-api-key', {
			method: 'GET',
			headers: { Range: 'records=1-25' },
		});
		await makeDialMyCallsRequest('/contact', 'test-api-key', {
			method: 'POST',
			body: { phone: '5550100100' },
		});

		expect(mockedRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/contacts',
			headers: { Range: 'records=1-25' },
		});
		expect(mockedRequest.mock.calls[1]?.[1]).toMatchObject({
			method: 'POST',
			url: '/contact',
			body: { phone: '5550100100' },
		});
		expect(mockedRequest.mock.calls[1]?.[1]?.url).not.toContain('test-api-key');
	});

	it('fails fast for a missing or explicitly empty API key', async () => {
		await expect(makeDialMyCallsRequest('/account', undefined)).rejects.toThrow(
			AuthMissingError,
		);
		await expect(makeDialMyCallsRequest('/account', '')).rejects.toThrow(
			AuthMissingError,
		);
		expect(mockedRequest).not.toHaveBeenCalled();
	});

	it('sanitizes provider error content while preserving status and Retry-After metadata', async () => {
		mockedRequest.mockRejectedValue(apiError(429, 'Too Many Requests', 4000));
		const rejected = await makeDialMyCallsRequest(
			'/account',
			'test-api-key',
		).catch(
			// A rejection value has no static type; the assertion below narrows it with instanceof.
			(error: unknown) => error,
		);

		expect(rejected).toBeInstanceOf(ApiError);
		if (rejected instanceof ApiError) {
			expect(rejected.status).toBe(429);
			expect(rejected.retryAfter).toBe(4000);
			expect(rejected.message).not.toContain('5550100100');
			expect(rejected.statusText).toBe('Request failed');
			expect(rejected.body).toBeUndefined();
			expect(rejected.request.body).toBeUndefined();
		}
	});

	it('uses the real shared transport to extract Retry-After without duplicate retries', async () => {
		const originalFetch = globalThis.fetch;
		const fetchMock = jest.fn(
			async () =>
				new Response(JSON.stringify({ error: 'slow down' }), {
					status: 429,
					headers: { 'Content-Type': 'application/json', 'Retry-After': '4' },
				}),
		);
		globalThis.fetch = fetchMock;
		const config: OpenAPIConfig = {
			BASE: DIALMYCALLS_API_BASE,
			VERSION: '2.0',
			WITH_CREDENTIALS: false,
			CREDENTIALS: 'omit',
			HEADERS: { Authorization: `Basic ${btoa('test-api-key:')}` },
		};
		try {
			const rejected = await realRequest(
				config,
				{ method: 'GET', url: '/account' },
				{
					rateLimitConfig: {
						enabled: true,
						maxRetries: 0,
						initialRetryDelay: 0,
						backoffMultiplier: 1,
						headerNames: { retryAfter: 'retry-after' },
					},
				},
			).catch(
				// A rejection value has no static type; the assertion below narrows it with instanceof.
				(error: unknown) => error,
			);
			expect(fetchMock).toHaveBeenCalledTimes(1);
			expect(rejected).toBeInstanceOf(ApiError);
			if (rejected instanceof ApiError) expect(rejected.retryAfter).toBe(4000);
		} finally {
			globalThis.fetch = originalFetch;
		}
	});
});
