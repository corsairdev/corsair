import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { outline } from './index';

function makeError(status: number, retryAfter?: number): ApiError {
	return new ApiError(
		{ method: 'POST', url: '/auth.info' },
		{
			url: 'https://app.getoutline.com/api/auth.info',
			ok: false,
			status,
			statusText: 'failure',
			body: {},
		},
		'Outline API request failed',
		{ retryAfter },
	);
}

describe('Outline error handlers', () => {
	it('leaves 429 retries to the shared transport and keeps Retry-After', async () => {
		const error = makeError(429, 2500);

		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
		expect(error.retryAfter).toBe(2500);
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it.each([401, 403])(
		'handles auth status %s without retrying',
		async (status) => {
			const error = makeError(status);

			expect(errorHandlers.AUTH_ERROR.match(error)).toBe(true);
			await expect(errorHandlers.AUTH_ERROR.handler()).resolves.toEqual({
				maxRetries: 0,
			});
		},
	);

	it.each([400, 422])(
		'handles validation status %s without retrying',
		async (status) => {
			const error = makeError(status);

			expect(errorHandlers.BAD_REQUEST_ERROR.match(error)).toBe(true);
			await expect(errorHandlers.BAD_REQUEST_ERROR.handler()).resolves.toEqual({
				maxRetries: 0,
			});
		},
	);

	it('does not replay writes after 404 or 5xx and keeps DEFAULT last', async () => {
		const missing = makeError(404);
		const failed = makeError(503);

		expect(errorHandlers.NOT_FOUND_ERROR.match(missing)).toBe(true);
		await expect(errorHandlers.NOT_FOUND_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
		expect(errorHandlers.DEFAULT.match()).toBe(true);
		await expect(errorHandlers.DEFAULT.handler()).resolves.toEqual({
			maxRetries: 0,
		});
		expect(Object.keys(errorHandlers).at(-1)).toBe('DEFAULT');
	});

	it('keeps caller handlers before built-ins and DEFAULT last', () => {
		const plugin = outline({
			errorHandlers: {
				OUTLINE_CUSTOM_ERROR: {
					match: () => false,
					handler: async () => ({ maxRetries: 0 }),
				},
				DEFAULT: {
					match: () => true,
					handler: async () => ({ maxRetries: 0 }),
				},
			},
		});
		const names = Object.keys(plugin.errorHandlers ?? {});

		expect(names[0]).toBe('OUTLINE_CUSTOM_ERROR');
		expect(names.at(-1)).toBe('DEFAULT');
	});
});
