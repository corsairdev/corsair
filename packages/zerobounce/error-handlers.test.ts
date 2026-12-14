import { ApiError } from 'corsair/http';
import { ZeroBounceAPIError } from './client';
import { errorHandlers } from './error-handlers';

type Handlers = typeof errorHandlers;

/** The first handler that matches, as core picks it. */
function pick(error: Error): keyof Handlers {
	const name = (Object.keys(errorHandlers) as (keyof Handlers)[]).find((key) =>
		errorHandlers[key].match(error),
	);
	if (!name) throw new Error('no handler matched');
	return name;
}

async function retries(error: Error): Promise<number | undefined> {
	const handler = errorHandlers[pick(error)].handler as (
		e: Error,
	) => Promise<{ maxRetries?: number }>;
	return (await handler(error)).maxRetries;
}

// unknown: tests pass error bodies of any shape.
function apiError(status: number, url: string, body: unknown = {}): ApiError {
	return new ApiError(
		{ method: url.startsWith('/v2/filestatus') ? 'GET' : 'POST', url },
		{
			url: `https://api.zerobounce.net${url}`,
			ok: false,
			status,
			statusText: 'x',
			body,
		},
		`ZeroBounce ${status}`,
	);
}

describe('zerobounce error handlers', () => {
	it('never retries a refused key or spent balance', async () => {
		const error = new ZeroBounceAPIError('ZeroBounce: Invalid API key', {
			status: 200,
			code: 'INVALID_KEY_OR_NO_CREDITS',
		});
		expect(pick(error)).toBe('AUTH_ERROR');
		expect(await retries(error)).toBe(0);
	});

	it('does not retry a 429, which is a block of a minute or more', async () => {
		const error = apiError(429, '/v2/validate');
		expect(pick(error)).toBe('RATE_LIMIT_ERROR');
		expect(await retries(error)).toBe(0);
	});

	it('does not retry bad input, an unknown id or a firewall 403', async () => {
		for (const error of [
			new ZeroBounceAPIError('ZeroBounce: Invalid Date', {
				code: 'INVALID_INPUT',
			}),
			new ZeroBounceAPIError('ZeroBounce: File cannot be found.', {
				code: 'NOT_FOUND',
			}),
			apiError(403, '/v2//validate'),
			apiError(400, '/v2/filters/add'),
		]) {
			expect(pick(error)).toBe('VALIDATION_ERROR');
			expect(await retries(error)).toBe(0);
		}
	});

	it('replays a 5xx on a free call but not on a paid one', async () => {
		expect(await retries(apiError(500, '/v2/filestatus'))).toBe(2);
		expect(await retries(apiError(524, '/v2/getcredits'))).toBe(2);
		expect(await retries(apiError(500, '/v2/validate'))).toBe(0);
		expect(await retries(apiError(500, '/v2/sendfile'))).toBe(0);
		// Filter add and delete are free writes: a lost response is not replayed.
		expect(await retries(apiError(500, '/v2/filters/add'))).toBe(0);
		expect(await retries(apiError(500, '/v2/filters/delete'))).toBe(0);
		expect(await retries(apiError(500, '/v2/filters/list'))).toBe(2);
	});

	it('replays a dropped free call but not a dropped paid one', async () => {
		const free = new ZeroBounceAPIError('x', {
			transport: true,
			paid: false,
			replayable: true,
		});
		const paid = new ZeroBounceAPIError('x', { transport: true, paid: true });
		expect(pick(free)).toBe('NETWORK_ERROR');
		expect(await retries(free)).toBe(2);
		expect(await retries(paid)).toBe(0);

		const timedOut = new ZeroBounceAPIError('x', {
			transport: true,
			timedOut: true,
			paid: true,
		});
		expect(pick(timedOut)).toBe('TIMEOUT_ERROR');
		expect(await retries(timedOut)).toBe(0);
	});
});
