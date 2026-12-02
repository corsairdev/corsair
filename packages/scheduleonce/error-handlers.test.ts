import type { CorsairErrorHandler } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { SCHEDULEONCE_API_BASE, ScheduleonceTransportError } from './client';
import { errorHandlers, mergeErrorHandlers } from './error-handlers';

type HandlerName = keyof typeof errorHandlers;

// Mirrors corsair core: the first handler whose match() passes, in key order.
function classify(error: Error): HandlerName {
	const name = (Object.keys(errorHandlers) as HandlerName[]).find((key) =>
		errorHandlers[key].match(error),
	);
	if (!name) throw new Error('DEFAULT should always match');
	return name;
}

async function strategy(error: Error) {
	return errorHandlers[classify(error)].handler(error);
}

function apiError(
	status: number,
	body: unknown, // unknown: one of OnceHub's error bodies per case
	method: ApiRequestOptions['method'] = 'GET',
): ApiError {
	const request: ApiRequestOptions = {
		method,
		url: `${SCHEDULEONCE_API_BASE}/bookings/BKNG-J4FR05BKEWEX`,
	};
	return new ApiError(
		request,
		{ url: request.url, ok: false, status, statusText: 'Error', body },
		typeof body === 'object' && body !== null && 'message' in body
			? String((body as { message: unknown }).message) // unknown: test body
			: 'Request failed',
	);
}

describe('Scheduleonce error handlers', () => {
	it('does not retry a 429 again: core already retried it', async () => {
		const error = apiError(429, {
			type: 'rate_limit_error',
			message: 'Too many requests',
		});
		expect(classify(error)).toBe('RATE_LIMIT_ERROR');
		expect(await strategy(error)).toEqual({ maxRetries: 0 });
	});

	it('matches a rate_limit_error by body type', () => {
		expect(classify(apiError(400, { type: 'rate_limit_error' }))).toBe(
			'RATE_LIMIT_ERROR',
		);
	});

	it('does not retry a 401', async () => {
		const error = apiError(401, {
			type: 'authentication_error',
			message: 'Invalid API key.',
		});
		expect(classify(error)).toBe('AUTH_ERROR');
		expect(await strategy(error)).toEqual({ maxRetries: 0 });
	});

	it('does not retry the plan-gated 403', async () => {
		const error = apiError(403, {
			type: 'invalid_request_error',
			message: 'Your account plan does not support API access.',
		});
		expect(classify(error)).toBe('FORBIDDEN_ERROR');
		expect(error.message).toContain('plan does not support');
		expect(await strategy(error)).toEqual({ maxRetries: 0 });
	});

	it('does not retry a 404', async () => {
		const error = apiError(404, { type: 'invalid_request_error' });
		expect(classify(error)).toBe('NOT_FOUND_ERROR');
		expect(await strategy(error)).toEqual({ maxRetries: 0 });
	});

	it('treats a 400 invalid_request_error with param id as a not-found', () => {
		const error = apiError(400, {
			type: 'invalid_request_error',
			message: 'No such booking',
			param: 'id',
		});
		expect(classify(error)).toBe('NOT_FOUND_ERROR');
	});

	it.each([400, 409, 422])('does not retry a %i', async (status) => {
		const error = apiError(status, { type: 'invalid_request_error' });
		expect(classify(error)).toBe('INVALID_REQUEST_ERROR');
		expect(await strategy(error)).toEqual({ maxRetries: 0 });
	});

	it('retries a 5xx on a read', async () => {
		const error = apiError(500, { type: 'api_error' }, 'GET');
		expect(classify(error)).toBe('API_ERROR');
		expect(await strategy(error)).toEqual({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff',
		});
	});

	it.each(['POST', 'PATCH', 'DELETE'] as const)(
		'never replays a %s after a 5xx or 408',
		async (method) => {
			expect(await strategy(apiError(502, {}, method))).toEqual({
				maxRetries: 0,
			});
			expect(await strategy(apiError(408, {}, method))).toEqual({
				maxRetries: 0,
			});
		},
	);

	it('retries a transport failure on a read only', async () => {
		const read = new ScheduleonceTransportError(
			'GET',
			new TypeError('fetch failed'),
		);
		const write = new ScheduleonceTransportError(
			'POST',
			new DOMException('The operation timed out', 'TimeoutError'),
		);
		expect(classify(read)).toBe('TRANSPORT_ERROR');
		expect(await strategy(read)).toEqual({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff',
		});
		expect(await strategy(write)).toEqual({ maxRetries: 0 });
	});

	it('falls back to DEFAULT for anything else', async () => {
		const error = new Error('boom');
		expect(classify(error)).toBe('DEFAULT');
		expect(await strategy(error)).toEqual({ maxRetries: 0 });
	});
});

describe('mergeErrorHandlers', () => {
	const custom = {
		match: () => true,
		handler: async () => ({ maxRetries: 5 }),
	};

	it('returns the builtin untouched when the caller adds none', () => {
		expect(mergeErrorHandlers(errorHandlers, undefined)).toBe(errorHandlers);
	});

	it('runs a caller override before the builtin of the same name', () => {
		const merged = mergeErrorHandlers(errorHandlers, {
			RATE_LIMIT_ERROR: custom,
		});
		expect(Object.keys(merged)[0]).toBe('RATE_LIMIT_ERROR');
		expect(merged.RATE_LIMIT_ERROR).toBe(custom);
	});

	it('puts a caller-only key first without dropping builtins', () => {
		const merged = mergeErrorHandlers(errorHandlers, { MINE: custom });
		const keys = Object.keys(merged);
		expect(keys[0]).toBe('MINE');
		expect(keys).toContain('AUTH_ERROR');
		expect(keys.at(-1)).toBe('DEFAULT');
	});

	it('lets a caller DEFAULT replace the builtin DEFAULT, kept last', () => {
		const merged = mergeErrorHandlers(errorHandlers, {
			DEFAULT: custom,
			MINE: custom,
		});
		const keys = Object.keys(merged);
		expect(keys.at(-1)).toBe('DEFAULT');
		expect(merged.DEFAULT).toBe(custom);
	});

	it('keeps the builtin when the caller sets a key to undefined', () => {
		const merged = mergeErrorHandlers(errorHandlers, {
			API_ERROR: undefined,
			DEFAULT: undefined,
		} as unknown as CorsairErrorHandler);
		expect(merged.API_ERROR).toBe(errorHandlers.API_ERROR);
		expect(merged.DEFAULT).toBe(errorHandlers.DEFAULT);
		expect(Object.keys(merged).at(-1)).toBe('DEFAULT');
	});
});
