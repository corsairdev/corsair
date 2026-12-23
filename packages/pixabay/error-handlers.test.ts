import type { CorsairErrorHandler, ErrorContext } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers, mergeErrorHandlers } from './error-handlers';

const apiError = (status: number, text = 'boom') =>
	new ApiError(
		{ method: 'GET', url: '/api/' },
		{ url: '/api/', ok: false, status, statusText: '', body: text },
		`Pixabay ${status}: ${text}`,
	);

const CONTEXT: ErrorContext = {
	pluginId: 'pixabay',
	operation: 'test',
	input: {},
	originalError: new Error('test'),
};

/** The handler the runtime would pick: the first that matches, in key order. */
async function handled(
	error: Error,
	handlers: CorsairErrorHandler = errorHandlers,
) {
	for (const [name, entry] of Object.entries(handlers)) {
		if (entry?.match(error, CONTEXT))
			return { name, ...(await entry.handler(error, CONTEXT)) };
	}
	throw new Error('nothing matched');
}

describe('error handlers', () => {
	const zodError = Object.assign(new Error('bad'), { name: 'ZodError' });

	it.each([
		[
			'a wrong key, which is a 400',
			apiError(400, 'Invalid API key. Note'),
			'AUTH_ERROR',
		],
		[
			'a missing key',
			apiError(400, 'Invalid or missing API key'),
			'AUTH_ERROR',
		],
		['a 403', apiError(403), 'AUTH_ERROR'],
		[
			'a bad parameter',
			apiError(400, '"page" is out of valid range.'),
			'VALIDATION_ERROR',
		],
		['an unknown id', apiError(404), 'VALIDATION_ERROR'],
		['a refused input', zodError, 'VALIDATION_ERROR'],
		['a 429', apiError(429), 'RATE_LIMIT_ERROR'],
		['anything else', new Error('odd'), 'DEFAULT'],
	])('does not retry %s', async (_, error, name) => {
		expect(await handled(error)).toEqual({ name, maxRetries: 0 });
	});

	it('retries a 5xx twice: every route is a GET', async () => {
		expect(await handled(apiError(503))).toEqual({
			name: 'SERVER_ERROR',
			maxRetries: 2,
			retryStrategy: 'exponential_backoff',
		});
	});
});

describe('mergeErrorHandlers', () => {
	const always = (maxRetries: number) => ({
		match: () => true,
		handler: async () => ({ maxRetries }),
	});

	it('returns the builtin set unchanged without a caller', () => {
		expect(mergeErrorHandlers(errorHandlers, undefined)).toBe(errorHandlers);
	});

	it("runs a caller's own handler first and keeps DEFAULT last", async () => {
		const merged = mergeErrorHandlers(errorHandlers, {
			TEAPOT: {
				match: (error) => error instanceof ApiError && error.status === 418,
				handler: async () => ({ maxRetries: 1 }),
			},
			DEFAULT: always(9),
		});
		expect(Object.keys(merged)[0]).toBe('TEAPOT');
		expect(Object.keys(merged).at(-1)).toBe('DEFAULT');
		expect((await handled(apiError(418), merged)).maxRetries).toBe(1);
		expect((await handled(new Error('odd'), merged)).maxRetries).toBe(9);
	});

	it('lets a caller replace a builtin handler', async () => {
		const merged = mergeErrorHandlers(errorHandlers, {
			RATE_LIMIT_ERROR: {
				match: (error) => error instanceof ApiError && error.status === 429,
				handler: async () => ({ maxRetries: 3 }),
			},
		});
		expect((await handled(apiError(429), merged)).maxRetries).toBe(3);
	});
});
