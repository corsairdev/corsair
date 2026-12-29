import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { makeNusiiProposalsRequest } from './client';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockedRequest = jest.mocked(request);

function makeApiError(status: number, retryAfter?: number): ApiError {
	return new ApiError(
		{
			method: 'POST',
			url: '/api/v2/proposals/123/send_proposal',
			body: { email: 'private@example.com', message: 'private body' },
		},
		{
			url: 'https://app.nusii.com/api/v2/proposals/123/send_proposal',
			ok: false,
			status,
			statusText: 'Request failed',
			body: { error: 'private@example.com private body' },
		},
		'private@example.com private body',
		retryAfter === undefined ? undefined : { retryAfter },
	);
}

beforeEach(() => {
	mockedRequest.mockReset();
});

describe('makeNusiiProposalsRequest', () => {
	it('uses the Nusii v2 URL and documented token authorization header', async () => {
		mockedRequest.mockResolvedValue({ data: [] });

		await makeNusiiProposalsRequest('/clients', 'test-api-key', {
			method: 'GET',
			query: { page: 2, per: 10, query: 'Acme' },
		});

		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toMatchObject({
			BASE: 'https://app.nusii.com',
			VERSION: 'v2',
			WITH_CREDENTIALS: false,
			CREDENTIALS: 'omit',
			HEADERS: {
				Authorization: 'Token token=test-api-key',
				Accept: 'application/vnd.api+json, application/json',
				'Content-Type': 'application/json',
			},
		});
		expect(mockedRequest.mock.calls[0]?.[0]).not.toHaveProperty('TOKEN');
		expect(mockedRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/api/v2/clients',
			query: { page: 2, per: 10, query: 'Acme' },
		});
	});

	it('sends Nusii resource wrapper JSON bodies on writes', async () => {
		mockedRequest.mockResolvedValue({ data: { id: '7' } });

		await makeNusiiProposalsRequest('/clients', 'test-api-key', {
			method: 'POST',
			body: { client: { email: 'alex@example.com', name: 'Alex' } },
		});

		expect(mockedRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/api/v2/clients',
			body: { client: { email: 'alex@example.com', name: 'Alex' } },
			mediaType: 'application/json',
		});
	});

	it('rejects an empty key before network I/O', async () => {
		await expect(makeNusiiProposalsRequest('/clients', '')).rejects.toThrow(
			AuthMissingError,
		);
		expect(mockedRequest).not.toHaveBeenCalled();
	});

	it('sanitizes propagated API errors while preserving status and Retry-After', async () => {
		mockedRequest.mockRejectedValue(makeApiError(429, 4000));

		// A caught rejection has no declared type; this comment justifies the
		// unknown until the instanceof check narrows it.
		const caught = await makeNusiiProposalsRequest(
			'/proposals',
			'test-api-key',
		).catch((error: unknown) => error);

		expect(caught).toBeInstanceOf(ApiError);
		if (!(caught instanceof ApiError))
			throw new Error('Expected sanitized ApiError');
		expect(caught.status).toBe(429);
		expect(caught.retryAfter).toBe(4000);
		expect(caught.message).toBe('Nusii API request failed with HTTP 429');
		expect(JSON.stringify(caught)).not.toContain('private@example.com');
		expect(JSON.stringify(caught)).not.toContain('private body');
		expect(caught.request).toEqual({
			method: 'POST',
			url: '/api/v2/[redacted]',
		});
		expect(caught.body).toBeUndefined();
	});

	it('does not propagate an untrusted transport error message', async () => {
		mockedRequest.mockRejectedValue(new Error('https://host/?token=secret'));

		await expect(
			makeNusiiProposalsRequest('/clients', 'test-api-key'),
		).rejects.toThrow('Nusii API request failed');
	});

	it('extracts Retry-After from the real Corsair transport without an extra retry loop', async () => {
		const realRequest =
			jest.requireActual<typeof import('corsair/http')>('corsair/http').request;
		const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(JSON.stringify({ error: 'Too many requests' }), {
				status: 429,
				statusText: 'Too Many Requests',
				headers: { 'Content-Type': 'application/json', 'Retry-After': '4' },
			}),
		);
		const config: OpenAPIConfig = {
			BASE: 'https://app.nusii.com',
			VERSION: 'v2',
			WITH_CREDENTIALS: false,
			CREDENTIALS: 'omit',
			HEADERS: { Authorization: 'Token token=test-key' },
		};
		const options: ApiRequestOptions = {
			method: 'GET',
			url: '/api/v2/clients',
		};

		try {
			// The transport rejection can be any value; narrow it before reading rate-limit metadata.
			const caught = await realRequest(config, options, {
				rateLimitConfig: {
					enabled: true,
					maxRetries: 0,
					initialRetryDelay: 0,
					backoffMultiplier: 1,
					headerNames: { retryAfter: 'retry-after' },
				},
			}).catch((error: unknown) => error);

			expect(caught).toBeInstanceOf(ApiError);
			if (!(caught instanceof ApiError))
				throw new Error('Expected rate-limit ApiError');
			expect(caught.status).toBe(429);
			expect(caught.retryAfter).toBe(4000);
			expect(fetchSpy).toHaveBeenCalledTimes(1);
		} finally {
			fetchSpy.mockRestore();
		}
	});

	it('returns Nusii JSON:API media bodies as text for plugin-level validation', async () => {
		const realRequest =
			jest.requireActual<typeof import('corsair/http')>('corsair/http').request;
		const responseBody = JSON.stringify({ data: [] });
		const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(responseBody, {
				status: 200,
				headers: { 'Content-Type': 'application/vnd.api+json' },
			}),
		);
		const config: OpenAPIConfig = {
			BASE: 'https://app.nusii.com',
			VERSION: 'v2',
			WITH_CREDENTIALS: false,
			CREDENTIALS: 'omit',
		};
		const options: ApiRequestOptions = {
			method: 'GET',
			url: '/api/v2/clients',
		};

		try {
			const response: unknown = await realRequest<unknown>(config, options);
			expect(response).toBe(responseBody);
		} finally {
			fetchSpy.mockRestore();
		}
	});
});
