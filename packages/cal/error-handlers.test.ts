import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';

function apiError(status: number, retryAfter?: number) {
	return new ApiError(
		{ method: 'GET', url: '/v2/bookings' },
		{
			url: 'https://api.cal.com/v2/bookings',
			status,
			ok: false,
			statusText: '',
			body: undefined,
		},
		'Cal request failed',
		{ retryAfter },
	);
}

const context = (operation: string, originalError: Error) => ({
	operation,
	originalError,
	pluginId: 'cal',
	input: {},
});

it('leaves 429 retries to the core client', async () => {
	const error = apiError(429, 100);
	expect(error.retryAfter).toBe(100);
	expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
	await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
		maxRetries: 0,
	});
});

it.each([
	'bookings.list',
	'insights.getBookingKpis',
	'routingForms.calculateSlots',
])('retries 5xx and network failures for %s', async (id) => {
	const server = apiError(503);
	const network = new TypeError('fetch failed');
	expect(errorHandlers.SERVER_ERROR.match(server)).toBe(true);
	expect(errorHandlers.NETWORK_ERROR.match(network)).toBe(true);
	await expect(
		errorHandlers.SERVER_ERROR.handler(server, context(id, server)),
	).resolves.toEqual({ maxRetries: 2 });
	await expect(
		errorHandlers.NETWORK_ERROR.handler(network, context(id, network)),
	).resolves.toEqual({ maxRetries: 2 });
});

it.each(['bookings.create', 'eventTypes.update', 'webhooks.delete'])(
	'avoids replay on ambiguous failure for %s',
	async (id) => {
		const server = apiError(502);
		const network = new TypeError('fetch failed');
		await expect(
			errorHandlers.SERVER_ERROR.handler(server, context(id, server)),
		).resolves.toEqual({ maxRetries: 0 });
		await expect(
			errorHandlers.NETWORK_ERROR.handler(network, context(id, network)),
		).resolves.toEqual({ maxRetries: 0 });
	},
);
