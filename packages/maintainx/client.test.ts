import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { MAINTAINX_API_BASE, makeMaintainxRequest } from './client';

describe('MaintainX HTTP client', () => {
	let fetchMock: jest.SpiedFunction<typeof fetch>;

	beforeEach(() => {
		fetchMock = jest.spyOn(globalThis, 'fetch');
	});

	afterEach(() => {
		fetchMock.mockRestore();
	});

	it('sends Bearer authentication, organization headers, query, and JSON body', async () => {
		fetchMock.mockResolvedValue(
			new Response(JSON.stringify({ workOrder: { id: 17 } }), {
				status: 201,
				headers: { 'Content-Type': 'application/json' },
			}),
		);

		const result = await makeMaintainxRequest(
			'/workorders',
			'maintainx-test-key',
			{
				method: 'POST',
				query: { skipWebhook: true },
				headers: { 'x-organization-id': '12345' },
				body: { title: 'Inspect pump' },
			},
		);

		expect(result).toEqual({ workOrder: { id: 17 } });
		expect(fetchMock).toHaveBeenCalledTimes(1);
		const [url, init] = fetchMock.mock.calls[0] ?? [];
		expect(url).toBe(`${MAINTAINX_API_BASE}/workorders?skipWebhook=true`);
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBe('Bearer maintainx-test-key');
		expect(headers.get('x-organization-id')).toBe('12345');
		expect(headers.get('Content-Type')).toBe('application/json');
		expect(init?.method).toBe('POST');
		expect(init?.body).toBe(JSON.stringify({ title: 'Inspect pump' }));
	});

	it('encodes path parameters as a single URL segment', async () => {
		fetchMock.mockResolvedValue(
			new Response(JSON.stringify({ asset: { id: 1 } }), {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}),
		);

		await makeMaintainxRequest('/assets/external/{externalId}', 'key', {
			method: 'GET',
			path: { externalId: 'ERP/part 1' },
		});

		expect(fetchMock.mock.calls[0]?.[0]).toBe(
			`${MAINTAINX_API_BASE}/assets/external/ERP%2Fpart%201`,
		);
	});

	it('fails before network I/O when an authenticated call has no API key', async () => {
		await expect(
			makeMaintainxRequest('/assets', '', { method: 'GET' }),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('keeps documented keyless endpoints unauthenticated', async () => {
		fetchMock.mockResolvedValue(
			new Response(JSON.stringify({ versions: ['v1'] }), {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}),
		);

		await makeMaintainxRequest('/versions', undefined, {
			method: 'GET',
			authRequired: false,
		});

		const [, init] = fetchMock.mock.calls[0] ?? [];
		expect(new Headers(init?.headers).get('Authorization')).toBeNull();
	});

	it('preserves Retry-After and rate-limit reset metadata without transport replay', async () => {
		fetchMock.mockResolvedValue(
			new Response(JSON.stringify({ error: 'private customer details' }), {
				status: 429,
				statusText: 'Too Many Requests',
				headers: {
					'Content-Type': 'application/json',
					'X-Rate-Limit-Limit': '100',
					'X-Rate-Limit-Remaining': '0',
					'X-Rate-Limit-Reset': '4',
					'Retry-After': '4',
				},
			}),
		);

		// `unknown` because a rejected request has no statically declared error type.
		const error = await makeMaintainxRequest('/assets', 'sensitive-api-key', {
			method: 'GET',
		}).catch((caught: unknown) => caught);

		expect(error).toBeInstanceOf(ApiError);
		expect(fetchMock).toHaveBeenCalledTimes(1);
		if (error instanceof ApiError) {
			expect(error.status).toBe(429);
			expect(error.retryAfter).toBe(4_000);
			expect(error.rateLimitReset).toBe(4_000);
			expect(error.rateLimitLimit).toBe(100);
			expect(error.rateLimitRemaining).toBe(0);
			expect(error.message).toBe(
				'MaintainX API request failed with status 429',
			);
			expect(JSON.stringify(error)).not.toContain('private customer details');
			expect(JSON.stringify(error)).not.toContain('sensitive-api-key');
		}
	});

	it('uses X-Rate-Limit-Reset when Retry-After is absent', async () => {
		fetchMock.mockResolvedValue(
			new Response(JSON.stringify({ error: 'rate limited' }), {
				status: 429,
				headers: {
					'Content-Type': 'application/json',
					'X-Rate-Limit-Reset': '9',
				},
			}),
		);

		// `unknown` because a rejected request has no statically declared error type.
		const error = await makeMaintainxRequest('/assets', 'key', {
			method: 'GET',
		}).catch((caught: unknown) => caught);

		expect(error).toBeInstanceOf(ApiError);
		if (error instanceof ApiError) {
			expect(error.retryAfter).toBeUndefined();
			expect(error.rateLimitReset).toBe(9_000);
		}
	});
});
