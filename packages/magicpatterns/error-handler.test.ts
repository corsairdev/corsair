import { ApiError } from 'corsair/http';
import { MAGICPATTERNS_API_BASE, MagicpatternsAPIError } from './client';
import { errorHandlers } from './error-handlers';
import { magicpatterns } from './index';

function apiError(status: number, retryAfter?: number) {
	return new ApiError(
		{ method: 'POST', url: '/mcp' },
		{
			url: `${MAGICPATTERNS_API_BASE}/mcp`,
			ok: false,
			status,
			statusText: `HTTP ${status}`,
			body: {},
		},
		`HTTP ${status}`,
		retryAfter === undefined ? undefined : { retryAfter },
	);
}

// Core picks the first matching named handler, then falls back to DEFAULT.
function handlerFor(error: Error): string {
	const matching = Object.entries(errorHandlers).find(
		([name, handler]) => name !== 'DEFAULT' && handler.match(error),
	);
	return matching?.[0] ?? 'DEFAULT';
}

describe('error handler matching', () => {
	it.each([
		[
			new MagicpatternsAPIError('Authentication failed. Please log in again.'),
			'AUTH_ERROR',
		],
		[apiError(401), 'AUTH_ERROR'],
		[apiError(403), 'AUTH_ERROR'],
		[apiError(402), 'INSUFFICIENT_CREDITS_ERROR'],
		[
			new MagicpatternsAPIError("You don't have enough credits"),
			'INSUFFICIENT_CREDITS_ERROR',
		],
		[apiError(429, 1000), 'RATE_LIMIT_ERROR'],
		[new MagicpatternsAPIError('Too many requests'), 'RATE_LIMIT_ERROR'],
		[apiError(404), 'NOT_FOUND_ERROR'],
		[new MagicpatternsAPIError('Project not found.'), 'NOT_FOUND_ERROR'],
		[
			new MagicpatternsAPIError(
				'No such file: nope.txt. Use list_files to see this OS.',
			),
			'NOT_FOUND_ERROR',
		],
		[apiError(400), 'VALIDATION_ERROR'],
		[apiError(422), 'VALIDATION_ERROR'],
		[
			new MagicpatternsAPIError(
				'Missing osId. Every tool but list_os and create_os takes the id of the project.',
			),
			'VALIDATION_ERROR',
		],
		[
			new MagicpatternsAPIError('MCP error -32602: osId is required', '-32602'),
			'VALIDATION_ERROR',
		],
		[apiError(503), 'SERVER_ERROR'],
		[
			new MagicpatternsAPIError('Error: API error 500: {"error":"internal"}'),
			'SERVER_ERROR',
		],
		[new Error('Connection closed unexpectedly'), 'DEFAULT'],
	])('%p -> %s', (error, expected) => {
		expect(handlerFor(error)).toBe(expected);
	});

	it('routes an HTTP error by its status, not by words in its message', () => {
		const rateLimited = new ApiError(
			{ method: 'POST', url: '/mcp' },
			{
				url: `${MAGICPATTERNS_API_BASE}/mcp`,
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: {},
			},
			'Credit limit reached for this minute: not found',
		);
		expect(handlerFor(rateLimited)).toBe('RATE_LIMIT_ERROR');
	});

	it('selects NOT_FOUND before SERVER_ERROR for an upstream room lookup', () => {
		const error = new MagicpatternsAPIError(
			'Error: API error 500: {"error":"Room not found"}',
		);
		expect(errorHandlers.NOT_FOUND_ERROR.match(error)).toBe(true);
		expect(errorHandlers.SERVER_ERROR.match(error)).toBe(true);
		expect(handlerFor(error)).toBe('NOT_FOUND_ERROR');
	});

	it('selects NOT_FOUND before VALIDATION_ERROR for an unavailable MCP tool', () => {
		const error = new MagicpatternsAPIError(
			'MCP error -32602: Tool nope not found',
			'-32602',
		);
		expect(errorHandlers.NOT_FOUND_ERROR.match(error)).toBe(true);
		expect(errorHandlers.VALIDATION_ERROR.match(error)).toBe(true);
		expect(handlerFor(error)).toBe('NOT_FOUND_ERROR');
	});

	it('matches both classified and unclassified errors with DEFAULT', () => {
		const matchesDefault: (error: Error) => boolean =
			errorHandlers.DEFAULT.match;
		expect(matchesDefault(apiError(401))).toBe(true);
		expect(matchesDefault(new Error('Connection closed unexpectedly'))).toBe(
			true,
		);
	});

	it.each(Object.entries(errorHandlers))(
		'%s returns zero retries',
		async (_, handler) => {
			await expect(handler.handler()).resolves.toEqual({ maxRetries: 0 });
		},
	);
});

describe('plugin error handler order', () => {
	it('checks a caller handler before the caller DEFAULT', () => {
		const error = new Error('Custom tool failure');
		const custom = {
			match: (candidate: Error) => candidate === error,
			handler: async () => ({ maxRetries: 0 }),
		};
		const fallback = {
			match: () => true,
			handler: async () => ({ maxRetries: 1 }),
		};
		const plugin = magicpatterns({
			errorHandlers: {
				DEFAULT: fallback,
				CUSTOM: custom,
			},
		});
		const handlers = Object.entries(plugin.errorHandlers ?? {});
		expect(handlers[handlers.length - 1]).toEqual(['DEFAULT', fallback]);
		const context = {
			pluginId: 'magicpatterns',
			operation: 'projects.list',
			input: {},
			originalError: error,
		};
		expect(
			handlers.find(([, handler]) => handler?.match(error, context))?.[0],
		).toBe('CUSTOM');
	});
});
