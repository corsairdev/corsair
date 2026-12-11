import { ApiError } from 'corsair/http';
import { zohobookingsEndpointMeta } from './endpoints/catalog';
import { zohobookingsOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { zohobookings } from './index';

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://example.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`ZohoBookings ${status}`,
	);
}

describe('zohobookings plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = zohobookings();
		expect(plugin.id).toBe('zohobookings');
		const ids = zohobookingsOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(plugin.authConfig).toEqual({
			oauth_2: { account: ['api_domain'] },
			managed: { account: ['api_domain'] },
		});
		expect(plugin.oauthConfig?.tokenAuthMethod).toBe('body');
		expect(plugin.oauthConfig?.scopes[0]).toBeTruthy();
	});

	it('keeps a caller DEFAULT handler last', () => {
		const callerDefault = {
			match: () => true,
			handler: async () => ({ maxRetries: 5 }),
		};
		const plugin = zohobookings({ errorHandlers: { DEFAULT: callerDefault } });
		const keys = Object.keys(plugin.errorHandlers ?? {});
		expect(keys[keys.length - 1]).toBe('DEFAULT');
		expect(plugin.errorHandlers?.DEFAULT).toBe(callerDefault);
	});
});

describe('error handlers', () => {
	it('does not retry a 429 again (core already did)', async () => {
		expect(errorHandlers.RATE_LIMIT_ERROR.match(apiError(429))).toBe(true);
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('matches auth, not found and validation statuses', () => {
		expect(errorHandlers.AUTH_ERROR.match(apiError(401))).toBe(true);
		expect(errorHandlers.AUTH_ERROR.match(apiError(403))).toBe(true);
		expect(errorHandlers.NOT_FOUND_ERROR.match(apiError(404))).toBe(true);
		expect(errorHandlers.BAD_REQUEST_ERROR.match(apiError(422))).toBe(true);
		expect(errorHandlers.SERVER_ERROR.match(apiError(503))).toBe(true);
	});

	it('retries a 5xx only for reads', async () => {
		const read = zohobookingsOperations.find(
			(operation) =>
				zohobookingsEndpointMeta[
					operation.id as keyof typeof zohobookingsEndpointMeta
				].riskLevel === 'read',
		);
		expect(read).toBeDefined();
		if (!read) throw new Error('Required manifest operation is missing');
		await expect(
			errorHandlers.SERVER_ERROR.handler(apiError(503, read.method, read.path)),
		).resolves.toEqual({ maxRetries: 2, retryStrategy: 'exponential_backoff' });
		expect(zohobookingsEndpointMeta['customers.delete'].riskLevel).toBe(
			'destructive',
		);
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				apiError(503, 'POST', '/bookings/v1/json/deletecustomer'),
			),
		).resolves.toEqual({ maxRetries: 0 });
	});
});
