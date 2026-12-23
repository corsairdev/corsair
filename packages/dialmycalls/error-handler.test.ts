import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';

function apiError(
	status: number,
	statusText: string,
	retryAfter?: number,
): ApiError {
	return new ApiError(
		{ method: 'POST', url: '/service/text' },
		{
			url: 'https://api.dialmycalls.com/2.0/service/text',
			ok: false,
			status,
			statusText,
			body: {},
		},
		statusText,
		retryAfter === undefined ? undefined : { retryAfter },
	);
}

function route(error: Error): string {
	const matched = Object.entries(errorHandlers).find(([, handler]) =>
		handler.match(error),
	);
	if (!matched) throw new Error('No DialMyCalls error handler matched');
	return matched[0];
}

describe('DialMyCalls error handlers', () => {
	it('routes 429 to the shared transport retry owner and preserves Retry-After', async () => {
		const error = apiError(429, 'Too Many Requests', 2500);
		expect(route(error)).toBe('RATE_LIMIT_ERROR');
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
		expect(error.retryAfter).toBe(2500);
	});

	it('handles every documented client status without replaying the request', async () => {
		const cases = [
			[401, 'Unauthorized', 'AUTH_ERROR'],
			[403, 'Forbidden', 'AUTH_ERROR'],
			[402, 'Payment Required', 'PAYMENT_REQUIRED_ERROR'],
			[400, 'Bad Request', 'BAD_REQUEST_ERROR'],
			[404, 'Not Found', 'NOT_FOUND_ERROR'],
			[500, 'Server Error', 'SERVER_ERROR'],
		] as const;
		for (const [status, message, expected] of cases) {
			const error = apiError(status, message);
			expect(route(error)).toBe(expected);
			const handler = errorHandlers[expected];
			await expect(handler.handler()).resolves.toEqual({ maxRetries: 0 });
		}
	});

	it('sends unrecognized errors to the no-retry default', async () => {
		const error = new Error('network failure');
		expect(route(error)).toBe('DEFAULT');
		await expect(errorHandlers.DEFAULT.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});
});
