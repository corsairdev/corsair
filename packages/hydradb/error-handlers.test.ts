import type { ErrorContext, ErrorHandler, ErrorMatcher } from 'corsair/core';
import { ZodError } from 'zod';
import { errorHandlers, mergeErrorHandlers } from './error-handlers';
import { HydraDbApiError, HydraDbTransportError } from './errors';

type HandlerName = keyof typeof errorHandlers;
type ApiErrorOptions = ConstructorParameters<typeof HydraDbApiError>[1];

// Full context, exactly as the binder passes it; the matchers and handlers
// take what they need from it.
const context = (operation: string, error: Error): ErrorContext => ({
	pluginId: 'hydradb',
	operation,
	input: {},
	originalError: error,
});

// The plugin declares single-argument signatures, but the binder always
// supplies the context, so the tests pass both.
function match(name: HandlerName, error: Error): boolean {
	return (errorHandlers[name]?.match as ErrorMatcher)(
		error,
		context('query.search', error),
	);
}

function run(
	name: HandlerName,
	error: Error,
	operation = 'query.search',
): ReturnType<ErrorHandler> {
	return (errorHandlers[name]?.handler as ErrorHandler)(
		error,
		context(operation, error),
	);
}

function apiError(status?: number, options: ApiErrorOptions = {}) {
	return new HydraDbApiError('HydraDB request failed', { status, ...options });
}

// Mirrors corsair core: the first handler whose match() passes, in key order.
function classify(error: Error): HandlerName {
	const name = (Object.keys(errorHandlers) as HandlerName[]).find((key) =>
		match(key, error),
	);
	if (!name) throw new Error('DEFAULT should always match');
	return name;
}

async function strategy(error: Error, operation = 'query.search') {
	return run(classify(error), error, operation);
}

describe('HydraDB error handlers', () => {
	it('matches a 429 and the RATE_LIMITED code, and never retries itself', async () => {
		for (const error of [
			apiError(429),
			apiError(undefined, { code: 'RATE_LIMITED' }),
		]) {
			expect(classify(error)).toBe('RATE_LIMIT_ERROR');
			expect(await strategy(error)).toEqual({ maxRetries: 0 });
		}
		expect(errorHandlers.RATE_LIMIT_ERROR?.match(apiError(500))).toBe(false);
	});

	it('matches UNAUTHORIZED and a bare 401, but not a 403', () => {
		expect(classify(apiError(undefined, { code: 'UNAUTHORIZED' }))).toBe(
			'AUTH_ERROR',
		);
		expect(classify(apiError(401))).toBe('AUTH_ERROR');
		expect(classify(apiError(403))).toBe('PERMISSION_ERROR');
	});

	it('matches FORBIDDEN and a bare 403', async () => {
		for (const error of [
			apiError(undefined, { code: 'FORBIDDEN' }),
			apiError(403),
		]) {
			expect(classify(error)).toBe('PERMISSION_ERROR');
			expect(await strategy(error)).toEqual({ maxRetries: 0 });
		}
		expect(errorHandlers.PERMISSION_ERROR?.match(apiError(401))).toBe(false);
	});

	it.each(['DATABASE_NOT_FOUND', 'FILE_NOT_FOUND', 'NOT_FOUND'])(
		'matches the %s code and a bare 404',
		async (code) => {
			const coded = apiError(undefined, { code });
			expect(classify(coded)).toBe('NOT_FOUND_ERROR');
			expect(await strategy(coded)).toEqual({ maxRetries: 0 });

			const plain = apiError(404);
			expect(classify(plain)).toBe('NOT_FOUND_ERROR');
			expect(await strategy(plain)).toEqual({ maxRetries: 0 });
		},
	);

	it.each([
		'INVALID_INPUT',
		'VALIDATION_ERROR',
		'PARSE_ERROR',
		'DATABASE_ALREADY_EXISTS',
		'TENANT_INFRA_NOT_READY',
		'SOURCE_PROCESSING',
		'PROCESSING_FAILED',
	])('matches the %s code, which no retry can fix', (code) => {
		expect(classify(apiError(undefined, { code }))).toBe('VALIDATION_ERROR');
	});

	it.each([400, 409, 413, 415, 422])(
		'matches a bare %i as validation, and never retries it',
		async (status) => {
			expect(classify(apiError(status))).toBe('VALIDATION_ERROR');
			expect(await strategy(apiError(status))).toEqual({ maxRetries: 0 });
		},
	);

	it('matches a ZodError as validation', async () => {
		const error = new ZodError([]);
		expect(classify(error)).toBe('VALIDATION_ERROR');
		expect(await strategy(error)).toEqual({ maxRetries: 0 });
	});

	it('does not match a 500 as validation', () => {
		expect(errorHandlers.VALIDATION_ERROR?.match(apiError(500))).toBe(false);
	});

	it.each([500, 502, 503])(
		'retries a %i read with backoff and honours the millisecond Retry-After',
		async (status) => {
			const error = apiError(status, { method: 'GET' });
			expect(classify(error)).toBe('SERVER_ERROR');
			expect(await strategy(error)).toEqual({
				maxRetries: 3,
				retryStrategy: 'exponential_backoff',
				headersRetryAfterMs: undefined,
			});
			expect(
				await run(
					'SERVER_ERROR',
					apiError(status, { method: 'GET', retryAfter: 45_000 }),
				),
			).toEqual({
				maxRetries: 3,
				retryStrategy: 'exponential_backoff',
				headersRetryAfterMs: 45_000,
			});
		},
	);

	it('replays a 5xx on an idempotent POST read but not on a write', async () => {
		const read = apiError(500, { method: 'POST', replaySafe: true });
		expect(classify(read)).toBe('SERVER_ERROR');
		expect(await strategy(read)).toEqual({
			maxRetries: 3,
			retryStrategy: 'exponential_backoff',
			headersRetryAfterMs: undefined,
		});

		const write = apiError(500, { method: 'POST', replaySafe: false });
		expect(classify(write)).toBe('DEFAULT');
		expect(await strategy(write)).toEqual({ maxRetries: 0 });
	});

	it('replays a transport failure on reads only', async () => {
		const read = new HydraDbTransportError('fetch failed', {
			cause: new Error('ECONNRESET'),
			method: 'GET',
		});
		expect(classify(read)).toBe('NETWORK_ERROR');
		expect(await strategy(read)).toEqual({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff',
		});

		const replayableWrite = new HydraDbTransportError('fetch failed', {
			cause: new Error('ECONNRESET'),
			method: 'POST',
			replaySafe: true,
		});
		expect(classify(replayableWrite)).toBe('NETWORK_ERROR');

		const write = new HydraDbTransportError('fetch failed', {
			cause: new Error('ECONNRESET'),
			method: 'POST',
		});
		expect(classify(write)).toBe('DEFAULT');
		expect(await strategy(write)).toEqual({ maxRetries: 0 });
	});

	it('falls back to DEFAULT for anything else', async () => {
		const error = new Error('something unexpected');
		expect(classify(error)).toBe('DEFAULT');
		expect(await strategy(error)).toEqual({ maxRetries: 0 });
	});
});

describe('mergeErrorHandlers', () => {
	it('returns the builtin handlers unchanged when the caller adds none', () => {
		expect(mergeErrorHandlers(errorHandlers, undefined)).toBe(errorHandlers);
	});

	it('keeps a caller key first and DEFAULT last', () => {
		const merged = mergeErrorHandlers(errorHandlers, {
			QUOTA_ERROR: {
				match: () => false,
				handler: async () => ({ maxRetries: 0 }),
			},
		});
		const names = Object.keys(merged);

		expect(names.indexOf('QUOTA_ERROR')).toBeLessThan(
			names.indexOf('RATE_LIMIT_ERROR'),
		);
		expect(names.at(-1)).toBe('DEFAULT');
		expect(names).toContain('RATE_LIMIT_ERROR');
	});

	it('lets a caller DEFAULT replace the builtin one', async () => {
		const merged = mergeErrorHandlers(errorHandlers, {
			DEFAULT: {
				match: () => true,
				handler: async () => ({ maxRetries: 5 }),
			},
		});
		const error = new Error('anything');
		await expect(
			(merged.DEFAULT?.handler as ErrorHandler)(error, context('x.y', error)),
		).resolves.toEqual({ maxRetries: 5 });
	});
});
