import { AuthMissingError } from 'corsair/core';
import { ApiError, request } from 'corsair/http';
import { makeOutlineRequest, OUTLINE_API_BASE } from './client';
import { errorHandlers } from './error-handlers';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockedRequest = jest.mocked(request);

beforeEach(() => mockedRequest.mockReset());

function makeApiError(status: number, retryAfter?: number): ApiError {
	return new ApiError(
		{
			method: 'POST',
			url: '/documents.info',
			body: { title: 'private document title' },
		},
		{
			url: 'https://app.getoutline.com/api/documents.info',
			ok: false,
			status,
			statusText: 'failure',
			body: { error: 'private document title' },
		},
		'private document title',
		{ retryAfter },
	);
}

describe('makeOutlineRequest', () => {
	it('uses POST JSON, the configured API base and Bearer token config', async () => {
		const body = { id: '00000000-0000-4000-8000-000000000001' };
		mockedRequest.mockResolvedValue({ data: {} });

		await makeOutlineRequest('/documents.info', 'ol_api_test-token', { body });

		expect(mockedRequest.mock.calls[0]?.[0]).toMatchObject({
			BASE: OUTLINE_API_BASE,
			TOKEN: 'ol_api_test-token',
			HEADERS: { Accept: 'application/json' },
			WITH_CREDENTIALS: false,
		});
		expect(mockedRequest.mock.calls[0]?.[1]).toEqual(
			expect.objectContaining({
				method: 'POST',
				url: '/documents.info',
				body,
				mediaType: 'application/json; charset=utf-8',
			}),
		);
	});

	it('normalizes a self-hosted HTTPS API base', async () => {
		mockedRequest.mockResolvedValue({ data: {} });

		await makeOutlineRequest('/auth.info', 'key', {
			baseUrl: 'https://wiki.example.test/api/',
		});

		expect(mockedRequest.mock.calls[0]?.[0]?.BASE).toBe(
			'https://wiki.example.test/api',
		);
	});

	it('makes auth.config keyless and sends no body', async () => {
		mockedRequest.mockResolvedValue({ data: {} });

		await makeOutlineRequest('/auth.config', undefined);

		expect(mockedRequest.mock.calls[0]?.[0]).not.toHaveProperty('TOKEN');
		expect(mockedRequest.mock.calls[0]?.[1]).toEqual(
			expect.objectContaining({
				method: 'POST',
				url: '/auth.config',
				body: undefined,
			}),
		);
	});

	it('throws AuthMissingError for an explicitly empty key before network I/O', async () => {
		await expect(makeOutlineRequest('/documents.info', '')).rejects.toThrow(
			AuthMissingError,
		);
		expect(mockedRequest).not.toHaveBeenCalled();
	});

	it('rejects invalid bases without echoing the configured URL', async () => {
		await expect(
			makeOutlineRequest('/auth.info', 'key', {
				baseUrl: 'http://wiki.example.test/private?token=hidden',
			}),
		).rejects.toThrow('Outline baseUrl must be an HTTPS URL ending in /api');
		await expect(
			makeOutlineRequest('/auth.info', 'key', {
				baseUrl: 'https://wiki.example.test',
			}),
		).rejects.toThrow('Outline baseUrl must be an HTTPS URL ending in /api');
		expect(mockedRequest).not.toHaveBeenCalled();
	});

	it('redacts ApiError request and response data but retains status and Retry-After', async () => {
		mockedRequest.mockRejectedValue(makeApiError(429, 4000));
		// `unknown` because a rejected promise may carry any value; the assertion below narrows it.
		const result = await makeOutlineRequest('/documents.info', 'key').catch(
			(caught: unknown) => caught,
		);

		expect(result).toBeInstanceOf(ApiError);
		if (!(result instanceof ApiError)) throw new Error('Expected ApiError');
		expect(result.status).toBe(429);
		expect(result.retryAfter).toBe(4000);
		expect(result.request).not.toHaveProperty('body');
		expect(
			JSON.stringify({
				message: result.message,
				body: result.body,
				request: result.request,
			}),
		).not.toContain('private document title');
		expect(errorHandlers.RATE_LIMIT_ERROR.match(result)).toBe(true);
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('sends multipart data without setting a JSON content type', async () => {
		const file = new File(['# sample'], 'sample.md', { type: 'text/markdown' });
		mockedRequest.mockResolvedValue({ data: {} });

		await makeOutlineRequest('/documents.import', 'key', {
			formData: { file, collectionId: 'personal' },
		});

		expect(mockedRequest.mock.calls[0]?.[1]).toEqual(
			expect.objectContaining({
				method: 'POST',
				url: '/documents.import',
				body: undefined,
				formData: { file, collectionId: 'personal' },
				mediaType: undefined,
			}),
		);
	});

	it('parses Retry-After in the real transport without a second retry owner', async () => {
		const actualHttp =
			jest.requireActual<typeof import('corsair/http')>('corsair/http');
		const originalFetch = globalThis.fetch;
		let fetchCount = 0;
		let authorization: string | null = null;
		globalThis.fetch = async (_input, init) => {
			fetchCount += 1;
			authorization = new Headers(init?.headers).get('Authorization');
			return new Response(
				JSON.stringify({ ok: false, error: 'Too Many Requests' }),
				{
					status: 429,
					headers: {
						'Content-Type': 'application/json',
						'Retry-After': '4',
					},
				},
			);
		};

		try {
			// `unknown` because the shared transport rejects failed HTTP responses with an untyped value.
			const result = await actualHttp
				.request(
					{
						BASE: OUTLINE_API_BASE,
						VERSION: '0.1.0',
						WITH_CREDENTIALS: false,
						CREDENTIALS: 'omit',
						TOKEN: 'test-key',
					},
					{ method: 'POST', url: '/auth.info' },
					{
						rateLimitConfig: {
							enabled: true,
							maxRetries: 0,
							initialRetryDelay: 0,
							backoffMultiplier: 1,
							headerNames: { retryAfter: 'retry-after' },
						},
					},
				)
				.catch((caught: unknown) => caught);

			expect(fetchCount).toBe(1);
			expect(authorization).toBe('Bearer test-key');
			expect(result).toBeInstanceOf(ApiError);
			if (!(result instanceof ApiError)) throw new Error('Expected ApiError');
			expect(result.retryAfter).toBe(4000);
		} finally {
			globalThis.fetch = originalFetch;
		}
	});
});
