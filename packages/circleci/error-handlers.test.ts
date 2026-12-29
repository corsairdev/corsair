/** Error classification for `CircleCIAPIError`, which every transport throws. */
import { CircleCIAPIError } from './client';
import { errorHandlers } from './error-handlers';

function classify(error: Error): string {
	for (const [name, handler] of Object.entries(errorHandlers)) {
		if (handler.match(error)) return name;
	}
	return 'UNMATCHED';
}

describe('CircleCI error handlers', () => {
	describe('rate limiting', () => {
		it('classifies a 429 CircleCIAPIError', () => {
			expect(classify(new CircleCIAPIError('rate limited', 429))).toBe(
				'RATE_LIMIT_ERROR',
			);
		});

		it('does not retry again: the shared request helper already retried it three times', async () => {
			const result = await errorHandlers.RATE_LIMIT_ERROR.handler();
			expect(result).toEqual({ maxRetries: 0 });
		});
	});

	describe('authentication', () => {
		it('classifies a 401', () => {
			expect(classify(new CircleCIAPIError('unauthorized', 401))).toBe(
				'AUTH_ERROR',
			);
		});

		it('never retries', async () => {
			const result = await errorHandlers.AUTH_ERROR.handler();
			expect(result.maxRetries).toBe(0);
		});
	});

	describe('permission / not-accessible', () => {
		it('classifies a 403 CircleCIAPIError', () => {
			expect(classify(new CircleCIAPIError('Forbidden', 403))).toBe(
				'PERMISSION_ERROR',
			);
		});

		it('never retries - confirmed live this covers "does not exist" as well as "no access"', async () => {
			const result = await errorHandlers.PERMISSION_ERROR.handler();
			expect(result.maxRetries).toBe(0);
		});
	});

	describe('not found', () => {
		it('classifies a 404 CircleCIAPIError', () => {
			expect(classify(new CircleCIAPIError('Not Found', 404))).toBe(
				'NOT_FOUND_ERROR',
			);
		});
	});

	describe('everything else', () => {
		it('falls through to DEFAULT without retrying', async () => {
			expect(classify(new CircleCIAPIError('teapot', 418))).toBe('DEFAULT');
			const result = await errorHandlers.DEFAULT.handler();
			expect(result.maxRetries).toBe(0);
		});

		it('does not misclassify an ordinary error as rate-limited', () => {
			expect(classify(new Error('something unrelated'))).toBe('DEFAULT');
		});
	});

	describe('a CircleCIAPIError is classified by status alone, never by scanning its message', () => {
		// `ApiError`'s message embeds the response body verbatim for any status
		// this plugin does not explicitly map, so a genuine unrelated failure
		// (500, in every case here) whose body happens to mention a job number,
		// org id, or any digit string containing a trigger word must not be
		// reclassified as rate-limiting, an auth failure, or a not-found. Each
		// case below plants exactly that collision.
		const collisions: [string, string][] = [
			['a job number that reads as a rate-limit trigger', 'job 429 failed'],
			['a job number that reads as an auth trigger', 'job 401 failed'],
			[
				'a body that mentions "not found" for an unrelated reason',
				'Generic Error: status: 500; status text: Internal Server Error; body: {"message":"upstream dependency not found in registry"}',
			],
		];

		for (const [label, message] of collisions) {
			it(`does not misclassify: ${label}`, () => {
				const error = new CircleCIAPIError(message, 500);
				const result = classify(error);
				expect(result).not.toBe('RATE_LIMIT_ERROR');
				expect(result).not.toBe('AUTH_ERROR');
				expect(result).not.toBe('NOT_FOUND_ERROR');
				expect(result).toBe('DEFAULT');
			});
		}

		it('a bare Error (no status to check instead) still falls back to its message - the one case the fallback exists for', () => {
			expect(classify(new Error('429 too many requests'))).toBe(
				'RATE_LIMIT_ERROR',
			);
			expect(classify(new Error('401 unauthorized'))).toBe('AUTH_ERROR');
			expect(classify(new Error('resource not found'))).toBe('NOT_FOUND_ERROR');
		});
	});
});
