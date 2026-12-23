import { AuthMissingError } from 'corsair/core';
import type * as http from 'corsair/http';
import type { ApiResult } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { makeProductlaneRequest, PRODUCTLANE_API_BASE } from './client';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});
const mockedRequest = jest.mocked(request);

beforeEach(() => mockedRequest.mockReset());

describe('Productlane HTTP client', () => {
	it('uses the v2 base URL, bearer authorization, and a named user agent', async () => {
		mockedRequest.mockResolvedValue({ ok: true });
		await makeProductlaneRequest('/me', 'pl_v2_test-token');
		expect(mockedRequest).toHaveBeenCalledWith(
			expect.objectContaining({
				BASE: PRODUCTLANE_API_BASE,
				VERSION: '2.0.0',
				WITH_CREDENTIALS: false,
				CREDENTIALS: 'omit',
				HEADERS: expect.objectContaining({
					Authorization: 'Bearer pl_v2_test-token',
					'User-Agent': 'corsair-productlane/0.1.0',
					Accept: 'application/json',
				}),
			}),
			expect.objectContaining({ method: 'GET', url: '/me' }),
			expect.objectContaining({
				rateLimitConfig: expect.objectContaining({
					enabled: true,
					maxRetries: 0,
				}),
			}),
		);
	});

	it('sends documented query and JSON body placements', async () => {
		mockedRequest.mockResolvedValue({ ok: true });
		await makeProductlaneRequest('/threads', 'pl_v2_test-token', {
			method: 'PATCH',
			query: { status: 'open', limit: 50 },
			body: { status: 'done' },
		});
		expect(mockedRequest).toHaveBeenCalledWith(
			expect.any(Object),
			expect.objectContaining({
				method: 'PATCH',
				url: '/threads',
				query: { status: 'open', limit: 50 },
				body: { status: 'done' },
				mediaType: 'application/json; charset=utf-8',
			}),
			expect.any(Object),
		);
	});

	it('fails fast for a missing API key', async () => {
		await expect(makeProductlaneRequest('/me', '')).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(mockedRequest).not.toHaveBeenCalled();
	});

	it('removes request and response data from propagated Productlane errors while preserving status and request id', async () => {
		const result: ApiResult = {
			url: `${PRODUCTLANE_API_BASE}/threads/thread_private`,
			ok: false,
			status: 422,
			statusText: 'Unprocessable Entity',
			body: {
				error: {
					code: 'validation_failed',
					message: 'Rejected',
					request_id: 'req_safe',
				},
			},
		};
		const failed = new ApiError(
			{
				method: 'POST',
				url: '/threads/thread_private',
				body: { contact_email: 'agent@acme.invalid' },
				query: { email: 'agent@acme.invalid' },
			},
			result,
			'Email agent@acme.invalid was rejected',
		);
		mockedRequest.mockRejectedValue(failed);
		// `unknown` because a rejection value has no static type until checked against ApiError.
		const caught = await makeProductlaneRequest(
			'/threads/thread_private',
			'pl_v2_test-token',
			{ method: 'POST', body: { contact_email: 'agent@acme.invalid' } },
		).catch((error: unknown) => error);
		expect(caught).toBeInstanceOf(ApiError);
		if (caught instanceof ApiError) {
			expect(caught.status).toBe(422);
			expect(caught.retryAfter).toBeUndefined();
			expect(caught.message).toContain('validation_failed');
			expect(caught.message).toContain('req_safe');
			expect(caught.request.body).toBeUndefined();
			expect(caught.request.query).toBeUndefined();
			expect(caught.url).not.toContain('thread_private');
			expect(
				`${caught.message} ${JSON.stringify(caught.body)} ${JSON.stringify(caught.request)}`,
			).not.toContain('agent@acme.invalid');
		}
	});

	it('uses real transport extraction for Retry-After without an inner retry', async () => {
		const actualRequest =
			jest.requireActual<typeof http>('corsair/http').request;
		mockedRequest.mockImplementation(actualRequest);
		const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(
				JSON.stringify({
					error: {
						code: 'rate_limited',
						message: 'Slow down',
						request_id: 'req_rate',
					},
				}),
				{
					status: 429,
					headers: { 'Content-Type': 'application/json', 'Retry-After': '4' },
				},
			),
		);
		try {
			// `unknown` because a rejected request is not statically typed until checked against ApiError.
			const caught = await makeProductlaneRequest(
				'/threads',
				'pl_v2_test-token',
			).catch((error: unknown) => error);
			expect(caught).toBeInstanceOf(ApiError);
			if (caught instanceof ApiError) {
				expect(caught.status).toBe(429);
				expect(caught.retryAfter).toBe(4000);
				expect(caught.message).toContain('req_rate');
			}
			expect(fetchSpy).toHaveBeenCalledTimes(1);
		} finally {
			fetchSpy.mockRestore();
		}
	});
});
