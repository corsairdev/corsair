import { inspect } from 'node:util';
import { ApiError } from 'corsair/http';
import {
	makeScheduleonceRequest,
	oncehubErrorBody,
	SCHEDULEONCE_API_BASE,
	ScheduleonceTransportError,
	seg,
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

async function rejection(
	promise: Promise<unknown>, // unknown: a rejection can be any value
): Promise<Error> {
	const outcome = await promise.then(
		(value: unknown) => ({ fulfilled: true as const, value }), // unknown: whatever the promise resolved with
		(error: unknown) => ({ fulfilled: false as const, error }), // unknown: any rejection value
	);
	if (outcome.fulfilled) {
		throw new Error(
			`expected a rejection, got ${JSON.stringify(outcome.value)}`,
		);
	}
	const { error } = outcome;
	expect(error).toBeInstanceOf(Error);
	if (!(error instanceof Error)) throw error;
	return error;
}

beforeEach(() => {
	// A call with no queued response fails here instead of reaching the real
	// fetch, so a retry regression can never send a live request.
	fetchMock = jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
		throw new Error('unmocked fetch: queue a response with respond first');
	});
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

	it('lets core ApiError through unchanged on a 401, after one attempt', async () => {
		respond({ type: 'authentication_error', message: 'Invalid API key.' }, 401);

		const error = await rejection(
			makeScheduleonceRequest('/users', 'wrong-key'),
		);
		expect(error).toBeInstanceOf(ApiError);
		if (!(error instanceof ApiError)) throw error;
		expect(error.status).toBe(401);
		// Core's status word with OnceHub's reason after it.
		expect(error.message).toBe('Unauthorized: Invalid API key.');
		expect(error.body).toEqual({
			type: 'authentication_error',
			message: 'Invalid API key.',
		});
		expect(error.request.method).toBe('GET');
		expect(oncehubErrorBody(error)).toEqual({
			type: 'authentication_error',
			message: 'Invalid API key.',
			param: undefined,
		});
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('strips the echoed webhook name from a 409', async () => {
		respond(
			{
				type: 'invalid_request_error',
				message:
					"A webhook subscription with this name already exists: 'alice@example.com'",
				param: 'name',
			},
			409,
		);

		const error = await rejection(
			makeScheduleonceRequest('/webhooks', API_KEY, {
				method: 'POST',
				body: { name: 'alice@example.com' },
			}),
		);
		expect(error).toBeInstanceOf(ApiError);
		if (!(error instanceof ApiError)) throw error;
		expect(error.status).toBe(409);
		expect(error.message).not.toContain('alice@example.com');
		expect(JSON.stringify(error.body)).not.toContain('alice@example.com');
		expect(oncehubErrorBody(error).param).toBe('name');
	});

	it('keeps the API key out of the thrown ApiError', async () => {
		respond({ type: 'authentication_error', message: 'Invalid API key.' }, 401);

		const error = await rejection(makeScheduleonceRequest('/users', API_KEY));
		expect(inspect(error, { depth: 10 })).not.toContain(API_KEY);
		expect(JSON.stringify(error)).not.toContain(API_KEY);
	});

	it('lets the plan-gated 403 through as core built it', async () => {
		respond(
			{
				type: 'invalid_request_error',
				message: 'Your account plan does not support API access.',
			},
			403,
		);

		const error = await rejection(makeScheduleonceRequest('/users', API_KEY));
		expect(error).toBeInstanceOf(ApiError);
		if (!(error instanceof ApiError)) throw error;
		expect(error.status).toBe(403);
		expect(error.message).toBe(
			'Forbidden: Your account plan does not support API access.',
		);
		expect(oncehubErrorBody(error).message).toBe(
			'Your account plan does not support API access.',
		);
	});

	it.each(['line\nbreak', 'nul\u0000char', 'cr\rlf'])(
		'refuses a key with a control character without quoting it (%j)',
		async (badKey) => {
			const key = `${API_KEY}-${badKey}`;
			const error = await rejection(makeScheduleonceRequest('/users', key));
			expect(error).not.toBeInstanceOf(ScheduleonceTransportError);
			expect(error.message).toContain('line break or NUL');
			expect(inspect(error, { depth: 10 })).not.toContain(API_KEY);
			expect(error.cause).toBeUndefined();
			expect(fetchMock).not.toHaveBeenCalled();
		},
	);

	it('trims whitespace around the key before it goes in the header', async () => {
		respond({ object: 'list', data: [] }, 200);

		await makeScheduleonceRequest('/users', `  ${API_KEY}\n`);

		const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(new Headers(init.headers).get('API-Key')).toBe(API_KEY);
	});

	it('retries a 429 in core before the ApiError reaches the caller', async () => {
		jest.useFakeTimers({ doNotFake: ['nextTick', 'setImmediate'] });
		try {
			respond({ type: 'rate_limit_error', message: 'Too many requests' }, 429);
			respond({ object: 'list', data: [] }, 200);

			const pending = makeScheduleonceRequest('/users', API_KEY);
			await jest.advanceTimersByTimeAsync(1000);
			await expect(pending).resolves.toEqual({ object: 'list', data: [] });
			expect(fetchMock).toHaveBeenCalledTimes(2);
		} finally {
			jest.useRealTimers();
		}
	});

	it('wraps a network failure with its cause and method kept', async () => {
		fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));

		const error = await rejection(
			makeScheduleonceRequest('/users', API_KEY, { method: 'POST' }),
		);
		expect(error).toBeInstanceOf(ScheduleonceTransportError);
		if (!(error instanceof ScheduleonceTransportError)) throw error;
		expect(error.method).toBe('POST');
		expect(error.cause).toBeInstanceOf(TypeError);
		expect(error.message).toBe('fetch failed');
	});
});

describe('oncehubErrorBody', () => {
	it('returns nothing for errors that are not ApiError', () => {
		expect(oncehubErrorBody(new Error('x'))).toEqual({});
	});
});

describe('seg', () => {
	it('encodes path-breaking characters in an ID', () => {
		expect(seg('BKNG-1')).toBe('BKNG-1');
		expect(seg('../users?x=1')).toBe('..%2Fusers%3Fx%3D1');
	});
});
