import type { CorsairErrorHandler, ErrorContext } from 'corsair/core';
import { z } from 'zod';
import { FraudLabsProAPIError } from './client';
import { errorHandlers, mergeErrorHandlers } from './error-handlers';

const context: ErrorContext = {
	pluginId: 'fraudlabspro',
	operation: 'orders.screen',
	input: {},
	originalError: new Error('fixture'),
};

function entry(name: keyof typeof errorHandlers) {
	return errorHandlers[name] as NonNullable<
		CorsairErrorHandler[keyof CorsairErrorHandler]
	>;
}

function firstMatch(error: Error): keyof typeof errorHandlers {
	const name = (
		Object.keys(errorHandlers) as (keyof typeof errorHandlers)[]
	).find((key) => entry(key).match(error, context));
	if (!name) throw new Error('no handler matched');
	return name;
}

async function run(name: keyof typeof errorHandlers, error: Error) {
	expect(firstMatch(error)).toBe(name);
	return entry(name).handler(error, context);
}

function apiError(
	message: string,
	options: {
		status?: number;
		errorCode?: number;
		retryAfter?: number;
		replayable?: boolean;
		isTransportError?: boolean;
		cause?: Error;
	} = {},
) {
	return new FraudLabsProAPIError(message, options);
}

function timeoutCause(
	name: 'TimeoutError' | 'AbortError',
	replayable: boolean,
) {
	const cause = new Error('timed out');
	cause.name = name;
	return apiError('timed out', {
		isTransportError: true,
		replayable,
		cause,
	});
}

function transportError(replayable: boolean) {
	return apiError('fetch failed', {
		isTransportError: true,
		replayable,
		cause: new TypeError('fetch failed'),
	});
}

async function matchedStrategy(handlers: CorsairErrorHandler, error: Error) {
	const name = Object.keys(handlers).find((key) =>
		handlers[key]?.match(error, context),
	);
	if (!name) throw new Error('no handler matched');
	const chosen = handlers[name];
	if (!chosen) throw new Error(`missing handler ${name}`);
	return { name, strategy: await chosen.handler(error, context) };
}

describe('error handlers', () => {
	it('does not retry a permission error', async () => {
		const unsupported = apiError('unsupported plan', {
			status: 401,
			errorCode: 10061,
		});
		expect(await run('PERMISSION_ERROR', unsupported)).toEqual({
			maxRetries: 0,
		});
		expect(entry('AUTH_ERROR').match(unsupported, context)).toBe(false);

		const forbidden = apiError('forbidden', { status: 403 });
		expect(await run('PERMISSION_ERROR', forbidden)).toEqual({
			maxRetries: 0,
		});
	});

	it('does not retry an auth error', async () => {
		const cases = [
			apiError('bad key', { errorCode: 10001 }),
			apiError('bad key', { errorCode: 10006 }),
			apiError('unauthorized', { status: 401 }),
		];
		for (const error of cases) {
			expect(await run('AUTH_ERROR', error)).toEqual({ maxRetries: 0 });
		}
	});

	it('does not retry an insufficient credits error', async () => {
		const cases = [
			apiError('credits', { errorCode: 10007 }),
			apiError('credits', { errorCode: 10027 }),
			apiError('credits', { errorCode: 10028 }),
			apiError('payment required', { status: 402 }),
		];
		for (const error of cases) {
			expect(await run('INSUFFICIENT_CREDITS_ERROR', error)).toEqual({
				maxRetries: 0,
			});
		}
	});

	it('retries a 429 with Retry-After and exponential backoff', async () => {
		const limited = apiError('slow down', { status: 429, retryAfter: 5000 });
		expect(await run('RATE_LIMIT_ERROR', limited)).toEqual({
			maxRetries: 3,
			headersRetryAfterMs: 5000,
			retryStrategy: 'exponential_backoff',
		});

		const noHeader = apiError('slow down', { status: 429 });
		expect(await run('RATE_LIMIT_ERROR', noHeader)).toEqual({
			maxRetries: 3,
			headersRetryAfterMs: undefined,
			retryStrategy: 'exponential_backoff',
		});
	});

	it('does not retry a missing record', async () => {
		const cases = [
			apiError('missing', { errorCode: 10011 }),
			apiError('missing', { errorCode: 10035 }),
			apiError('missing', { status: 404 }),
		];
		for (const error of cases) {
			expect(await run('NOT_FOUND_ERROR', error)).toEqual({ maxRetries: 0 });
		}
	});

	it('does not retry a conflict', async () => {
		const cases = [
			apiError('conflict', { errorCode: 10012 }),
			apiError('conflict', { errorCode: 10013 }),
			apiError('conflict', { errorCode: 10014 }),
			apiError('conflict', { errorCode: 10032 }),
			apiError('conflict', { errorCode: 10033 }),
			apiError('conflict', { status: 409 }),
		];
		for (const error of cases) {
			expect(await run('CONFLICT_ERROR', error)).toEqual({ maxRetries: 0 });
		}
	});

	it('does not retry a validation error', async () => {
		const parsed = z.string().safeParse(1);
		if (parsed.success) throw new Error('expected a ZodError');
		expect(parsed.error.name).toBe('ZodError');
		expect(await run('VALIDATION_ERROR', parsed.error)).toEqual({
			maxRetries: 0,
		});

		for (const errorCode of [10002, 10010, 10024, 10026]) {
			expect(
				await run(
					'VALIDATION_ERROR',
					apiError('invalid', { status: 400, errorCode }),
				),
			).toEqual({ maxRetries: 0 });
		}

		expect(
			await run('VALIDATION_ERROR', apiError('unprocessable', { status: 422 })),
		).toEqual({ maxRetries: 0 });
	});

	it('retries a timeout only when the request is replayable', async () => {
		const replayable = [
			apiError('timeout', { status: 408, replayable: true }),
			timeoutCause('TimeoutError', true),
			timeoutCause('AbortError', true),
		];
		for (const error of replayable) {
			expect(await run('TIMEOUT_ERROR', error)).toEqual({
				maxRetries: 2,
				retryStrategy: 'exponential_backoff',
			});
		}

		const stopped = [
			apiError('timeout', { status: 408, replayable: false }),
			timeoutCause('TimeoutError', false),
			timeoutCause('AbortError', false),
		];
		for (const error of stopped) {
			expect(await run('TIMEOUT_ERROR', error)).toEqual({ maxRetries: 0 });
		}
	});

	it('retries a transport error only when the request is replayable', async () => {
		expect(await run('NETWORK_ERROR', transportError(true))).toEqual({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff',
		});

		const blocked = transportError(false);
		expect(entry('NETWORK_ERROR').match(blocked, context)).toBe(false);
		expect(firstMatch(blocked)).toBe('DEFAULT');
		expect(await entry('DEFAULT').handler(blocked, context)).toEqual({
			maxRetries: 0,
		});
	});

	it('retries a server error only when the request is replayable', async () => {
		for (const status of [500, 503]) {
			expect(
				await run(
					'SERVER_ERROR',
					apiError('down', { status, replayable: true }),
				),
			).toEqual({
				maxRetries: 2,
				retryStrategy: 'exponential_backoff',
			});

			const blocked = apiError('down', { status, replayable: false });
			expect(entry('SERVER_ERROR').match(blocked, context)).toBe(false);
			expect(firstMatch(blocked)).toBe('DEFAULT');
			expect(await entry('DEFAULT').handler(blocked, context)).toEqual({
				maxRetries: 0,
			});
		}
	});

	it('keeps DEFAULT last and does not retry an arbitrary error', async () => {
		expect(Object.keys(errorHandlers).at(-1)).toBe('DEFAULT');
		expect(await run('DEFAULT', new Error('anything'))).toEqual({
			maxRetries: 0,
		});
	});
});

describe('mergeErrorHandlers', () => {
	const caller500 = {
		match: (error: Error) =>
			error instanceof FraudLabsProAPIError && error.status === 500,
		handler: async () => ({ maxRetries: 9 }),
	};
	const caller418 = {
		match: (error: Error) =>
			error instanceof FraudLabsProAPIError && error.status === 418,
		handler: async () => ({ maxRetries: 8 }),
	};

	function mergedWithCallers() {
		return mergeErrorHandlers(errorHandlers, {
			CALLER_500: caller500,
			CALLER_418: caller418,
		});
	}

	it('puts caller handlers before builtins', () => {
		const keys = Object.keys(mergedWithCallers());
		const builtinStart = Math.min(
			...Object.keys(errorHandlers)
				.filter((name) => name !== 'DEFAULT')
				.map((name) => keys.indexOf(name)),
		);
		expect(keys[0]).toBe('CALLER_500');
		expect(keys[1]).toBe('CALLER_418');
		expect(keys.indexOf('CALLER_500')).toBeLessThan(builtinStart);
		expect(keys.indexOf('CALLER_418')).toBeLessThan(builtinStart);
	});

	it('keeps DEFAULT last', () => {
		const keys = Object.keys(mergedWithCallers());
		expect(keys.at(-1)).toBe('DEFAULT');
		expect(keys.indexOf('DEFAULT')).toBe(keys.length - 1);
	});

	it('lets a caller status 500 handler win before builtins', async () => {
		const merged = mergedWithCallers();
		const error = apiError('down', { status: 500, replayable: true });
		const keys = Object.keys(merged);
		expect(keys.indexOf('CALLER_500')).toBeLessThan(
			keys.indexOf('SERVER_ERROR'),
		);
		expect(keys.indexOf('SERVER_ERROR')).toBeLessThan(keys.indexOf('DEFAULT'));

		const result = await matchedStrategy(merged, error);
		expect(result.name).toBe('CALLER_500');
		expect(result.strategy).toEqual({ maxRetries: 9 });
	});

	it('lets a caller status 418 handler win before DEFAULT', async () => {
		const merged = mergedWithCallers();
		const error = apiError('teapot', { status: 418, replayable: true });
		const keys = Object.keys(merged);
		expect(keys.indexOf('CALLER_418')).toBeLessThan(keys.indexOf('DEFAULT'));

		const result = await matchedStrategy(merged, error);
		expect(result.name).toBe('CALLER_418');
		expect(result.strategy).toEqual({ maxRetries: 8 });
	});

	it('replaces DEFAULT with the caller handler and keeps it last', async () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 4 }),
		};
		const merged = mergeErrorHandlers(errorHandlers, {
			DEFAULT: callerDefault,
		});
		const keys = Object.keys(merged);

		expect(keys[0]).toBe('PERMISSION_ERROR');
		expect(keys.at(-1)).toBe('DEFAULT');
		expect(merged.DEFAULT?.handler).toBe(callerDefault.handler);
		expect(merged.DEFAULT).not.toBe(errorHandlers.DEFAULT);

		const result = await matchedStrategy(merged, new Error('anything'));
		expect(result.name).toBe('DEFAULT');
		expect(result.strategy).toEqual({ maxRetries: 4 });
	});
});
