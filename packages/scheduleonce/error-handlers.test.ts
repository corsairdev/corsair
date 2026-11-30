import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import {
	parseOncehubError,
	SCHEDULEONCE_API_BASE,
	ScheduleonceAPIError,
} from './client';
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

function rawApiError(
	status: number,
	body: unknown, // unknown: one of OnceHub's four error bodies per case
	retryAfter?: number,
): ApiError {
	const request: ApiRequestOptions = {
		method: 'GET',
		url: `${SCHEDULEONCE_API_BASE}/bookings/BKNG-J4FR05BKEWEX`,
	};
	return new ApiError(
		request,
		{ url: request.url, ok: false, status, statusText: 'Error', body },
		'Request failed',
		retryAfter === undefined ? undefined : { retryAfter },
	);
}

function oncehubError(
	status: number,
	body: unknown, // unknown: one of OnceHub's four error bodies per case
	options: { retryAfter?: number; method?: string } = {},
): ScheduleonceAPIError {
	return parseOncehubError(
		rawApiError(status, body, options.retryAfter),
		options.method,
	);
}

function transportError(method: string, name?: string): ScheduleonceAPIError {
	return name
		? parseOncehubError(
				new DOMException('The operation timed out', name),
				method,
			)
		: parseOncehubError(new TypeError('fetch failed'), method);
}

// For the body-type-only branches a status cannot reach.
function bodyTypedError(
	errorType: string,
	options: { param?: string; method?: string } = {},
): ScheduleonceAPIError {
	return new ScheduleonceAPIError(`Scheduleonce ${errorType}`, {
		errorType,
		param: options.param,
		method: options.method,
	});
}

describe('Scheduleonce error handlers', () => {
	it('retries a 429 with backoff, whatever the method was', async () => {
		const error = oncehubError(
			429,
			{ type: 'rate_limit_error', message: 'Request rate limit exceeded' },
			{ method: 'POST' },
		);
		expect(classify(error)).toBe('RATE_LIMIT_ERROR');
		expect(await strategy(error)).toEqual({
			maxRetries: 3,
			headersRetryAfterMs: undefined,
			retryStrategy: 'exponential_backoff',
		});
	});

	it('matches a rate_limit_error by body type without a status', async () => {
		const error = bodyTypedError('rate_limit_error', { method: 'GET' });
		expect(classify(error)).toBe('RATE_LIMIT_ERROR');
		expect(await strategy(error)).toEqual({
			maxRetries: 3,
			headersRetryAfterMs: undefined,
			retryStrategy: 'exponential_backoff',
		});
	});

	it('also matches a raw ApiError 429, should one escape the client', () => {
		expect(classify(rawApiError(429, {}))).toBe('RATE_LIMIT_ERROR');
	});

	it('honours Retry-After when OnceHub sends one', async () => {
		const error = oncehubError(
			429,
			{ type: 'rate_limit_error' },
			{
				retryAfter: 5000,
			},
		);
		expect(await strategy(error)).toEqual({
			maxRetries: 3,
			headersRetryAfterMs: 5000,
			retryStrategy: 'exponential_backoff',
		});
	});

	it('does not retry a 401', async () => {
		const error = oncehubError(401, {
			type: 'authentication_error',
			message: 'Invalid API key.',
		});
		expect(classify(error)).toBe('AUTH_ERROR');
		expect(await strategy(error)).toEqual({ maxRetries: 0 });
	});

	it('does not retry the plan-gated 403, and says the Enterprise plan is required', async () => {
		const error = oncehubError(403, {
			type: 'invalid_request_error',
			message: 'Your account plan does not support API access.',
		});
		expect(classify(error)).toBe('PLAN_ERROR');
		expect(error.message).toContain('Enterprise plan');
		expect(await strategy(error)).toEqual({ maxRetries: 0 });
	});

	it('does not retry any other 403', async () => {
		const error = oncehubError(403, {
			type: 'invalid_request_error',
			message: 'Not allowed on this resource.',
		});
		expect(classify(error)).toBe('FORBIDDEN_ERROR');
		expect(await strategy(error)).toEqual({ maxRetries: 0 });
	});

	it('does not retry a 404', async () => {
		const error = oncehubError(
			404,
			{
				type: 'invalid_request_error',
				message: "No such booking: '123'",
				param: 'id',
			},
			{ method: 'GET' },
		);
		expect(classify(error)).toBe('NOT_FOUND_ERROR');
		expect(await strategy(error)).toEqual({ maxRetries: 0 });
	});

	it('treats a 400 invalid_request_error with param id as a not-found', async () => {
		const error = oncehubError(400, {
			type: 'invalid_request_error',
			message: "No such booking: '123'",
			param: 'id',
		});
		expect(classify(error)).toBe('NOT_FOUND_ERROR');
	});

	it.each([400, 422])(
		'does not retry an invalid request answering %i',
		async (status) => {
			const error = oncehubError(status, {
				type: 'invalid_request_error',
				message: 'start_time is invalid',
			});
			expect(classify(error)).toBe('INVALID_REQUEST_ERROR');
			expect(await strategy(error)).toEqual({ maxRetries: 0 });
		},
	);

	it('retries a 408 on a read but never replays a write', async () => {
		const read = oncehubError(408, { type: 'api_error' }, { method: 'GET' });
		const write = oncehubError(408, { type: 'api_error' }, { method: 'POST' });
		expect(classify(read)).toBe('TIMEOUT_ERROR');
		expect(await strategy(read)).toEqual({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff',
		});
		expect(classify(write)).toBe('TIMEOUT_ERROR');
		expect(await strategy(write)).toEqual({ maxRetries: 0 });
	});

	it('retries a fetch timeout on a read only', async () => {
		const read = transportError('GET', 'TimeoutError');
		const write = transportError('POST', 'TimeoutError');
		expect(classify(read)).toBe('TIMEOUT_ERROR');
		expect(await strategy(read)).toEqual({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff',
		});
		expect(classify(write)).toBe('TIMEOUT_ERROR');
		expect(await strategy(write)).toEqual({ maxRetries: 0 });
	});

	it.each([500, 502, 503])('retries a read that got a %i', async (status) => {
		const error = oncehubError(
			status,
			{ type: 'api_error' },
			{
				method: 'GET',
			},
		);
		expect(classify(error)).toBe('API_ERROR');
		expect(await strategy(error)).toEqual({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff',
		});
	});

	it('matches api_error by body type and does not replay a 5xx write', async () => {
		const byType = bodyTypedError('api_error', { method: 'GET' });
		expect(classify(byType)).toBe('API_ERROR');
		const write = oncehubError(500, {}, { method: 'DELETE' });
		expect(classify(write)).toBe('API_ERROR');
		expect(await strategy(write)).toEqual({ maxRetries: 0 });
	});

	it('retries a transport failure on a read, bounded at two attempts', async () => {
		const read = transportError('GET');
		const write = transportError('DELETE');
		expect(classify(read)).toBe('TRANSPORT_ERROR');
		expect(await strategy(read)).toEqual({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff',
		});
		expect(classify(write)).toBe('TRANSPORT_ERROR');
		expect(await strategy(write)).toEqual({ maxRetries: 0 });
	});

	it('falls back to DEFAULT for anything else', async () => {
		const error = new Error('something unexpected');
		expect(classify(error)).toBe('DEFAULT');
		expect(await strategy(error)).toEqual({ maxRetries: 0 });
	});
});

describe('mergeErrorHandlers', () => {
	const builtin = errorHandlers;

	function userHandler() {
		return {
			match: (error: Error) => error.message.includes('mine'),
			handler: async () => ({ maxRetries: 5 }),
		};
	}

	it('returns the builtin untouched when the caller adds none', () => {
		expect(mergeErrorHandlers(builtin, undefined)).toBe(builtin);
	});

	it('runs a caller override before the builtin of the same name', () => {
		const mine = userHandler();
		const merged = mergeErrorHandlers(builtin, {
			RATE_LIMIT_ERROR: mine,
		});
		expect(merged.RATE_LIMIT_ERROR).toBe(mine);
		expect(Object.keys(merged)[0]).toBe('RATE_LIMIT_ERROR');
		// Builtins the caller did not name survive, after the caller keys.
		expect(merged.AUTH_ERROR).toBe(builtin.AUTH_ERROR);
		expect(Object.keys(merged).indexOf('RATE_LIMIT_ERROR')).toBeLessThan(
			Object.keys(merged).indexOf('AUTH_ERROR'),
		);
	});

	it('puts a caller-only key first without dropping builtins', () => {
		const mine = userHandler();
		const merged = mergeErrorHandlers(builtin, { PLAN_MINE: mine });
		expect(merged.PLAN_MINE).toBe(mine);
		expect(merged.RATE_LIMIT_ERROR).toBe(builtin.RATE_LIMIT_ERROR);
		expect(Object.keys(merged)[0]).toBe('PLAN_MINE');
	});

	it('lets a caller DEFAULT replace the builtin DEFAULT, kept last', () => {
		const mine = userHandler();
		const merged = mergeErrorHandlers(builtin, { DEFAULT: mine });
		expect(merged.DEFAULT).toBe(mine);
		expect(merged.DEFAULT).not.toBe(builtin.DEFAULT);
		expect(Object.keys(merged)[Object.keys(merged).length - 1]).toBe('DEFAULT');
	});
});
