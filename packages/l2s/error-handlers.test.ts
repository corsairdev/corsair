import type { ApiRequestOptions, ApiResult } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { L2sAPIError } from './client';
import { errorHandlers } from './error-handlers';

function httpError(status: number): ApiError {
	const requestOptions = { method: 'GET', url: '/url' } as ApiRequestOptions;
	const response = {
		url: 'https://api.l2s.is/url',
		status,
		statusText: 'error',
		body: {},
		ok: false,
	} as ApiResult;
	return new ApiError(requestOptions, response, `status ${status}`);
}

function matchedHandlerName(error: Error): string {
	const name = Object.keys(errorHandlers).find((key) =>
		errorHandlers[key as keyof typeof errorHandlers].match(error),
	);
	if (!name) throw new Error('no handler matched');
	return name;
}

describe('errorHandlers', () => {
	it('classifies a 429 as RATE_LIMIT_ERROR and does not retry again', async () => {
		const error = httpError(429);
		expect(matchedHandlerName(error)).toBe('RATE_LIMIT_ERROR');
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('classifies a 401 as AUTH_ERROR', () => {
		expect(matchedHandlerName(httpError(401))).toBe('AUTH_ERROR');
	});

	it('classifies a 400 as VALIDATION_ERROR', () => {
		expect(matchedHandlerName(httpError(400))).toBe('VALIDATION_ERROR');
	});

	it('falls back to DEFAULT for an application error', () => {
		expect(matchedHandlerName(new L2sAPIError('Invalid url', 'url'))).toBe(
			'DEFAULT',
		);
	});
});
