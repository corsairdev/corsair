import { ApiError } from 'corsair/http';
import { ZodError } from 'zod';
import { errorHandlers } from './error-handlers';
import { breachhouseInvalidToken, hibrDatasetInvalid } from './test-fixtures';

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
	return errorHandlers[classify(error)].handler();
}

function apiError(
	status: number,
	// unknown: each case passes one of the APIs' error bodies.
	body: unknown = {},
	options: { retryAfter?: number; method?: 'GET' | 'POST' } = {},
) {
	return new ApiError(
		{ method: options.method ?? 'GET', url: '/search' },
		{
			url: 'https://breach.house/api/v1/search',
			ok: false,
			status,
			statusText: `status ${status}`,
			body,
		},
		`DarkEye ${status}`,
		options.retryAfter === undefined
			? undefined
			: { retryAfter: options.retryAfter },
	);
}

describe('DarkEye error handlers', () => {
	it('does not retry a 429: both tokens are metered by a daily budget', async () => {
		const error = apiError(
			429,
			{ error: 'rate_limited' },
			{ retryAfter: 120_000 },
		);

		expect(classify(error)).toBe('RATE_LIMIT_ERROR');
		expect(await strategy(error)).toEqual({ maxRetries: 0 });
	});

	it('does not retry a 401, which means the product key needs replacing', async () => {
		const error = apiError(401, breachhouseInvalidToken);

		expect(classify(error)).toBe('AUTH_ERROR');
		expect(await strategy(error)).toEqual({ maxRetries: 0 });
	});

	it('does not retry a 403, which a plan change would have to fix', async () => {
		expect(classify(apiError(403, {}))).toBe('PERMISSION_ERROR');
		expect(await strategy(apiError(403, {}))).toEqual({ maxRetries: 0 });
	});

	it('does not retry a 404', async () => {
		expect(classify(apiError(404, { error: 'not_found' }))).toBe(
			'NOT_FOUND_ERROR',
		);
	});

	it('does not retry a 400, including a bad dataset', async () => {
		const error = apiError(400, hibrDatasetInvalid);

		expect(classify(error)).toBe('VALIDATION_ERROR');
		expect(await strategy(error)).toEqual({ maxRetries: 0 });
	});

	it('does not retry a ZodError, which never reached the network', async () => {
		const error = new ZodError([]);

		expect(classify(error)).toBe('VALIDATION_ERROR');
		expect(await strategy(error)).toEqual({ maxRetries: 0 });
	});

	it('replays a 5xx on a read, which may have been a transient outage', async () => {
		const error = apiError(503, {}, { method: 'GET' });

		expect(classify(error)).toBe('SERVER_ERROR');
		expect(await strategy(error)).toEqual({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff',
		});
	});

	it('does not replay a 5xx on a non-read, even though none exist yet', async () => {
		expect(classify(apiError(500, {}, { method: 'POST' }))).toBe('DEFAULT');
	});

	it('falls back to DEFAULT for anything else', async () => {
		expect(classify(new Error('other'))).toBe('DEFAULT');
		expect(await strategy(new Error('other'))).toEqual({ maxRetries: 0 });
	});
});
