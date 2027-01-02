import type { CorsairErrorHandler, ErrorContext } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import {
	conflict,
	dailyQuota,
	internal,
	invalidKey,
	perMinuteLimit,
} from './test-fixtures';

// unknown: an error body is whatever JSON the API sent.
function apiError(status: number, body: unknown, retryAfter?: number) {
	return new ApiError(
		{ method: 'POST', url: '/memory/read' },
		{
			url: 'https://core.mnemoverse.com/api/v1/memory/read',
			ok: false,
			status,
			statusText: '',
			body,
		},
		'request failed',
		{ retryAfter },
	);
}

// The same choice core makes in handleCorsairError: the first named handler
// whose matcher accepts the error, otherwise DEFAULT.
async function strategyFor(
	error: Error,
	operation: string,
	input: Record<string, unknown> = {},
) {
	const context: ErrorContext = {
		pluginId: 'mnemoverse',
		operation,
		input,
		originalError: error,
	};
	const handlers: CorsairErrorHandler = errorHandlers;
	const named = Object.entries(handlers).find(
		([name, entry]) => name !== 'DEFAULT' && entry?.match(error, context),
	);
	const [name, entry] = named ?? ['DEFAULT', handlers.DEFAULT];
	if (!entry) throw new Error(`no handler for ${name}`);
	return { name, strategy: await entry.handler(error, context) };
}

describe('Mnemoverse error handlers', () => {
	it('retries the per-minute 429 three times, waiting as Retry-After says', async () => {
		const { name, strategy } = await strategyFor(
			apiError(429, perMinuteLimit, 12_000),
			'memory.write',
		);
		expect(name).toBe('RATE_LIMIT_ERROR');
		expect(strategy).toEqual({
			maxRetries: 3,
			headersRetryAfterMs: 12_000,
			retryStrategy: 'exponential_backoff',
		});
	});

	it('does not retry a spent daily quota', async () => {
		const { name, strategy } = await strategyFor(
			apiError(429, dailyQuota, 36_000_000),
			'memory.read',
		);
		expect(name).toBe('QUOTA_ERROR');
		expect(strategy.maxRetries).toBe(0);
	});

	it('does not retry a 429 that asks for a wait longer than the per-minute window', async () => {
		const { name, strategy } = await strategyFor(
			apiError(429, perMinuteLimit, 3_600_000),
			'memory.read',
		);
		expect(name).toBe('QUOTA_ERROR');
		expect(strategy.maxRetries).toBe(0);
	});

	it('stops on a rejected key, a conflict and a validation error', async () => {
		const auth = await strategyFor(apiError(401, invalidKey), 'memory.read');
		const clash = await strategyFor(apiError(409, conflict), 'memory.write');
		const invalid = await strategyFor(
			apiError(422, { code: 'VALIDATION_ERROR', retryable: false }),
			'memory.writeBatch',
		);
		expect(auth.name).toBe('AUTH_ERROR');
		expect(clash.name).toBe('CONFLICT_ERROR');
		expect(invalid.name).toBe('VALIDATION_ERROR');
		for (const { strategy } of [auth, clash, invalid]) {
			expect(strategy.maxRetries).toBe(0);
		}
	});

	it('retries a 5xx on reads only', async () => {
		for (const operation of ['memory.read', 'memory.recent', 'memory.stats']) {
			const { name, strategy } = await strategyFor(
				apiError(500, internal),
				operation,
			);
			expect(name).toBe('SERVER_ERROR');
			expect(strategy.maxRetries).toBe(2);
		}
		for (const operation of ['memory.write', 'memory.feedback']) {
			const { name, strategy } = await strategyFor(
				apiError(500, internal),
				operation,
			);
			expect(name).toBe('DEFAULT');
			expect(strategy.maxRetries).toBe(0);
		}
	});

	it('retries a failed batch only when it carries an idempotency key', async () => {
		const keyed = await strategyFor(
			apiError(503, internal),
			'memory.writeBatch',
			{
				items: [{ content: 'x' }],
				idempotency_key: 'import-1',
			},
		);
		const unkeyed = await strategyFor(
			apiError(503, internal),
			'memory.writeBatch',
			{ items: [{ content: 'x' }] },
		);
		expect(keyed.strategy.maxRetries).toBe(2);
		expect(unkeyed.strategy.maxRetries).toBe(0);
	});

	it('retries a network failure on a read but not on a write', async () => {
		const failure = new TypeError('fetch failed');
		const onRead = await strategyFor(failure, 'memory.recent');
		const onWrite = await strategyFor(failure, 'memory.write');
		expect(onRead.name).toBe('NETWORK_ERROR');
		expect(onRead.strategy.maxRetries).toBe(2);
		expect(onWrite.strategy.maxRetries).toBe(0);
	});

	it('keeps DEFAULT as the last key', () => {
		expect(Object.keys(errorHandlers).at(-1)).toBe('DEFAULT');
	});
});
