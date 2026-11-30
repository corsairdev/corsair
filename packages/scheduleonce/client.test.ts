import { inspect } from 'node:util';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import {
	makeScheduleonceRequest,
	parseOncehubError,
	SCHEDULEONCE_API_BASE,
	ScheduleonceAPIError,
} from './client';

const API_KEY = 'oncehub-secret-test-key';

let fetchMock: jest.SpyInstance;

function respond(
	body: unknown, // unknown: response bodies are arbitrary JSON or text
	status: number,
) {
	fetchMock.mockResolvedValueOnce(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'Content-Type': 'application/json' },
		}),
	);
}

async function failure(
	promise: Promise<unknown>, // unknown: a rejection can be any value
): Promise<ScheduleonceAPIError> {
	const error = await promise.catch((e: unknown) => e); // unknown: any rejection value
	expect(error).toBeInstanceOf(ScheduleonceAPIError);
	if (!(error instanceof ScheduleonceAPIError)) throw error;
	return error;
}

function rawApiError(
	status: number,
	body: unknown, // unknown: one of OnceHub's four error bodies per case
	options: { retryAfter?: number; headers?: Record<string, string> } = {},
): ApiError {
	const request: ApiRequestOptions = {
		method: 'GET',
		url: `${SCHEDULEONCE_API_BASE}/bookings/BKNG-J4FR05BKEWEX`,
		headers: { 'API-Key': API_KEY, ...(options.headers ?? {}) },
	};
	return new ApiError(
		request,
		{
			url: request.url,
			ok: false,
			status,
			statusText: 'Error',
			body,
		},
		'Request failed',
		options.retryAfter === undefined
			? undefined
			: { retryAfter: options.retryAfter },
	);
}

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch');
});

afterEach(() => {
	fetchMock.mockRestore();
});

describe('makeScheduleonceRequest', () => {
	it('authenticates with the raw API-Key header and no Authorization header', async () => {
		respond({ object: 'list', data: [] }, 200);

		const result = await makeScheduleonceRequest('/bookings', API_KEY, {
			method: 'GET',
			query: { limit: 5, after: undefined },
		});

		expect(result).toEqual({ object: 'list', data: [] });
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toBe(`${SCHEDULEONCE_API_BASE}/bookings?limit=5`);
		expect(init.method).toBe('GET');
		const headers = new Headers(init.headers);
		expect(headers.get('API-Key')).toBe(API_KEY);
		expect(headers.get('authorization')).toBeNull();
	});

	it('reads query params through onto the URL', async () => {
		respond({ object: 'list', data: [] }, 200);

		await makeScheduleonceRequest(
			'/booking-calendars/BKC-1/time-slots',
			API_KEY,
			{
				query: { after: '2026-01-01', before: '2026-01-02' },
			},
		);

		const [url] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toContain('after=2026-01-01');
		expect(url).toContain('before=2026-01-02');
	});

	it.each(['POST', 'PUT', 'PATCH'] as const)(
		'sends a JSON body on %s and none on GET or DELETE',
		async (method) => {
			respond({ object: 'user', id: 'USR-1' }, 200);

			await makeScheduleonceRequest('/users', API_KEY, {
				method,
				body: { name: 'Ambi' },
			});

			const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
			expect(init.method).toBe(method);
			expect(JSON.parse(String(init.body))).toEqual({ name: 'Ambi' });
			expect(new Headers(init.headers).get('content-type')).toBe(
				'application/json',
			);
		},
	);

	it('sends no body or content type on a GET even when query is set', async () => {
		respond({ object: 'list', data: [] }, 200);

		await makeScheduleonceRequest('/contacts', API_KEY, {
			query: { limit: 10 },
		});

		const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(init.body).toBeUndefined();
		expect(new Headers(init.headers).get('content-type')).toBeNull();
	});

	it('wraps a 401 with the parsed body fields and makes one attempt', async () => {
		respond({ type: 'authentication_error', message: 'Invalid API key.' }, 401);

		const error = await failure(makeScheduleonceRequest('/users', 'wrong-key'));
		expect(error.status).toBe(401);
		expect(error.errorType).toBe('authentication_error');
		expect(error.message).toContain('Invalid API key.');
		expect(error.method).toBe('GET');
		expect(error.cause).toBeUndefined();
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('wraps network failures with the cause and method kept', async () => {
		fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));

		const error = await failure(
			makeScheduleonceRequest('/users', API_KEY, { method: 'POST' }),
		);
		expect(error.isTransport).toBe(true);
		expect(error.status).toBeUndefined();
		expect(error.method).toBe('POST');
		expect(error.cause).toBeInstanceOf(TypeError);
	});
});

describe('parseOncehubError', () => {
	it('parses an authentication_error', () => {
		const error = parseOncehubError(
			rawApiError(401, {
				type: 'authentication_error',
				message: 'Invalid API key.',
			}),
		);
		expect(error.status).toBe(401);
		expect(error.errorType).toBe('authentication_error');
		expect(error.param).toBeUndefined();
		expect(error.method).toBe('GET');
		expect(error.isTransport).toBe(false);
		expect(error.cause).toBeUndefined();
		expect(error.message).toBe(
			'Scheduleonce 401 authentication_error: Invalid API key.',
		);
	});

	it('parses a not-found invalid_request_error with its param', () => {
		const error = parseOncehubError(
			rawApiError(404, {
				type: 'invalid_request_error',
				message: "No such booking: '123'",
				param: 'id',
			}),
		);
		expect(error.status).toBe(404);
		expect(error.errorType).toBe('invalid_request_error');
		expect(error.param).toBe('id');
	});

	it('parses a rate_limit_error and reads Retry-After', () => {
		const error = parseOncehubError(
			rawApiError(
				429,
				{
					type: 'rate_limit_error',
					message: 'Request rate limit exceeded',
				},
				{ retryAfter: 2000 },
			),
		);
		expect(error.status).toBe(429);
		expect(error.errorType).toBe('rate_limit_error');
		expect(error.retryAfter).toBe(2000);
	});

	it('parses a 5xx api_error', () => {
		const error = parseOncehubError(
			rawApiError(502, { type: 'api_error', message: 'Upstream broke' }),
		);
		expect(error.status).toBe(502);
		expect(error.errorType).toBe('api_error');
	});

	it('rewrites a plan-403 to say the Enterprise plan is required', () => {
		const error = parseOncehubError(
			rawApiError(403, {
				type: 'invalid_request_error',
				message: 'Your account plan does not support API access.',
			}),
		);
		expect(error.message).toContain('requires an Enterprise plan');
		expect(error.message).toContain('plan does not support');
		expect(error.status).toBe(403);
	});

	it('wraps a transport failure with its cause and no status', () => {
		const cause = new DOMException('The operation timed out', 'TimeoutError');
		const error = parseOncehubError(cause, 'DELETE');
		expect(error.isTransport).toBe(true);
		expect(error.status).toBeUndefined();
		expect(error.errorType).toBeUndefined();
		expect(error.method).toBe('DELETE');
		expect(error.cause).toBe(cause);
	});

	it('keeps neither the ApiError nor its request, so no key leaks', () => {
		const raw = rawApiError(401, {
			type: 'authentication_error',
			message: 'Invalid API key.',
		});
		const error = parseOncehubError(raw);
		expect(error.cause).toBeUndefined();
		expect(error.message).not.toContain(API_KEY);
		expect(inspect(error)).not.toContain(API_KEY);
		expect(JSON.stringify(error)).not.toContain(API_KEY);
	});
});
