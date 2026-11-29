import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { MEZMO_API_BASE, makeMezmoRequest } from './client';
import { errorHandlers } from './error-handlers';

function okResponse(): Response {
	return new Response(JSON.stringify({ ok: true }), {
		status: 200,
		headers: { 'content-type': 'application/json' },
	});
}

describe('makeMezmoRequest', () => {
	afterEach(() => {
		jest.restoreAllMocks();
	});

	it('sends an access token to the official API host with a bounded timeout', async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(okResponse());
		await makeMezmoRequest('/v3/auth/account', 'synthetic-token', {
			method: 'GET',
		});
		const call = fetchSpy.mock.calls[0];
		expect(call?.[0]).toBe(MEZMO_API_BASE + '/v3/auth/account');
		expect(new Headers(call?.[1]?.headers).get('authorization')).toBe(
			'Token synthetic-token',
		);
		expect(new Headers(call?.[1]?.headers).get('content-type')).toBeNull();
		expect(call?.[1]?.signal).toBeInstanceOf(AbortSignal);
		expect(call?.[1]?.credentials).toBeUndefined();
	});

	it('encodes path parameters and includes optional enterprise delegation', async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(okResponse());
		await makeMezmoRequest('/v1/config/members/{email}', 'synthetic-token', {
			method: 'GET',
			path: { email: 'operator+test@invalid.test' },
			delegateAccountId: 'delegate-123',
		});
		const call = fetchSpy.mock.calls[0];
		expect(call?.[0]).toBe(
			MEZMO_API_BASE + '/v1/config/members/operator%2Btest%40invalid.test',
		);
		expect(new Headers(call?.[1]?.headers).get('x-delegate-account-id')).toBe(
			'delegate-123',
		);
		expect(new Headers(call?.[1]?.headers).get('authorization')).toBe(
			'Token synthetic-token',
		);
	});

	it('sends query and JSON body using the requested method', async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(okResponse());
		await makeMezmoRequest('/v1/config/keys', 'synthetic-token', {
			method: 'POST',
			query: { type: 'service' },
			body: { name: 'synthetic test key' },
		});
		const call = fetchSpy.mock.calls[0];
		expect(call?.[0]).toBe(MEZMO_API_BASE + '/v1/config/keys?type=service');
		expect(call?.[1]?.method).toBe('POST');
		expect(call?.[1]?.body).toBe(
			JSON.stringify({ name: 'synthetic test key' }),
		);
		expect(new Headers(call?.[1]?.headers).get('content-type')).toBe(
			'application/json; charset=utf-8',
		);
	});

	it('fails before network I/O when the access token is missing or empty', async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(okResponse());
		await expect(
			makeMezmoRequest('/v3/auth/account', undefined),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			makeMezmoRequest('/v3/auth/account', ''),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('preserves the transport Retry-After value while avoiding handler-level retries', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response(JSON.stringify({ code: 'RATE_LIMITED' }), {
					status: 429,
					statusText: 'Too Many Requests',
					headers: { 'content-type': 'application/json', 'retry-after': '1' },
				}),
		);
		// unknown because a rejected request has no statically declared error type; narrow it below.
		const failure: unknown = await makeMezmoRequest(
			'/v3/auth/account',
			'synthetic-token',
		).catch((error: unknown) => error);
		expect(failure).toBeInstanceOf(ApiError);
		if (failure instanceof ApiError) {
			expect(failure.status).toBe(429);
			expect(failure.retryAfter).toBe(1000);
			expect(failure.request.url).toBe('[REDACTED]');
			expect(failure.message).toBe('Mezmo API request failed with HTTP 429');
			expect(errorHandlers.RATE_LIMIT_ERROR.match(failure)).toBe(true);
			await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
				maxRetries: 0,
			});
		}
		expect(fetchSpy).toHaveBeenCalledTimes(4);
	});

	it('redacts request data and echoed text without losing HTTP retry metadata', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response(
					JSON.stringify({
						message: 'operator@invalid.test synthetic-secret',
						token: 'synthetic-secret',
					}),
					{
						status: 400,
						statusText: 'Bad Request',
						headers: { 'content-type': 'application/json', 'retry-after': '2' },
					},
				),
		);
		// unknown because rejected values are not statically typed; narrow through ApiError below.
		const failure: unknown = await makeMezmoRequest(
			'/v1/config/members/{email}',
			'synthetic-secret',
			{
				method: 'POST',
				path: { email: 'operator@invalid.test' },
				body: { email: 'operator@invalid.test', password: 'synthetic-secret' },
			},
		).catch((error: unknown) => error);
		expect(failure).toBeInstanceOf(ApiError);
		if (failure instanceof ApiError) {
			const serialized = JSON.stringify({
				message: failure.message,
				request: failure.request,
				body: failure.body,
				url: failure.url,
			});
			expect(serialized).not.toContain('operator@invalid.test');
			expect(serialized).not.toContain('synthetic-secret');
			expect(failure.status).toBe(400);
			expect(failure.retryAfter).toBeUndefined();
		}
		expect(fetchSpy).toHaveBeenCalledTimes(1);
	});
});
