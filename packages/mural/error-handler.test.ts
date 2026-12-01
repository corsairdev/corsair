import type { CorsairErrorHandler, ErrorContext } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { mural } from './index';

const handlerMap: CorsairErrorHandler = errorHandlers;

function apiError(status: number, retryAfter?: number): ApiError {
	return new ApiError(
		{ method: 'GET', url: '/workspaces' },
		{
			url: 'https://app.mural.co/api/public/v1/workspaces',
			ok: false,
			status,
			statusText: 'Provider error',
			body: { code: 'ERROR', message: 'Synthetic provider error' },
		},
		`Mural API request failed (${status})`,
		retryAfter === undefined ? undefined : { retryAfter },
	);
}

function contextFor(error: Error): ErrorContext {
	return {
		pluginId: 'mural',
		operation: 'workspaces.getWorkspaces',
		input: {},
		originalError: error,
	};
}

describe('Mural error handlers', () => {
	it('recognizes 429 and leaves retries to core transport', async () => {
		const error = apiError(429, 2500);
		const context = contextFor(error);
		const handler = handlerMap.RATE_LIMIT_ERROR;
		if (!handler) throw new Error('Missing rate-limit handler');
		expect(handler.match(error, context)).toBe(true);
		expect(await handler.handler(error, context)).toEqual({
			maxRetries: 0,
		});
		expect(error.retryAfter).toBe(2500);
	});

	it.each([
		[401, 'AUTH_ERROR'],
		[403, 'PERMISSION_ERROR'],
		[400, 'BAD_REQUEST_ERROR'],
		[422, 'BAD_REQUEST_ERROR'],
		[404, 'NOT_FOUND_ERROR'],
		[500, 'SERVER_ERROR'],
		[503, 'SERVER_ERROR'],
	] as const)(
		'handles HTTP %s without retrying a write',
		async (status, handlerName) => {
			const error = apiError(status);
			const context = contextFor(error);
			const handler = handlerMap[handlerName];
			if (!handler) throw new Error(`Missing ${handlerName} handler`);
			expect(handler.match(error, context)).toBe(true);
			expect(await handler.handler(error, context)).toEqual({ maxRetries: 0 });
		},
	);

	it('classifies timeout, validation, and fallback errors without retries', async () => {
		const timeout = new Error('Mural API request timed out');
		const timeoutContext = contextFor(timeout);
		const timeoutHandler = handlerMap.TIMEOUT_ERROR;
		if (!timeoutHandler) throw new Error('Missing timeout handler');
		expect(timeoutHandler.match(timeout, timeoutContext)).toBe(true);
		expect(await timeoutHandler.handler(timeout, timeoutContext)).toEqual({
			maxRetries: 0,
		});

		const validation = new Error('Invalid mural input');
		validation.name = 'ZodError';
		const validationContext = contextFor(validation);
		const fallbackHandler = handlerMap.DEFAULT;
		if (!fallbackHandler) throw new Error('Missing default handler');
		expect(fallbackHandler.match(validation, validationContext)).toBe(true);
		expect(
			await fallbackHandler.handler(validation, validationContext),
		).toEqual({
			maxRetries: 0,
		});
	});

	it('keeps caller handlers before built-ins and DEFAULT last', () => {
		const plugin = mural({
			errorHandlers: {
				CUSTOM: {
					match: () => false,
					handler: async () => ({ maxRetries: 0 }),
				},
			},
		});
		const handlerNames = Object.keys(plugin.errorHandlers ?? {});
		expect(handlerNames[0]).toBe('CUSTOM');
		expect(handlerNames.at(-1)).toBe('DEFAULT');
	});
});
