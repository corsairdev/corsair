import type { CorsairErrorHandler, ErrorContext } from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	MURAL_API_BASE,
	MURAL_REQUEST_TIMEOUT_MS,
	makeMuralRequest,
} from './client';
import { muralOperationDefinitions } from './endpoints/operation';
import { errorHandlers } from './error-handlers';
import { MURAL_PUBLIC_OPERATIONS, mural } from './index';

const handlerMap: CorsairErrorHandler = errorHandlers;

describe('Mural HTTP client', () => {
	afterEach(() => jest.restoreAllMocks());

	it('uses the v1 Public API base and sends OAuth access tokens as Bearer', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(JSON.stringify({ value: [] }), {
				status: 200,
				headers: { 'content-type': 'application/json' },
			}),
		);

		await makeMuralRequest('/workspaces', 'oauth-access-token', {
			method: 'GET',
			query: { limit: 1 },
		});

		const [input, init] = fetch.mock.calls[0] ?? [];
		expect(String(input)).toBe(`${MURAL_API_BASE}/workspaces?limit=1`);
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Bearer oauth-access-token',
		);
		expect(init?.method).toBe('GET');
	});

	it('keeps the documented public access-info request anonymous', async () => {
		expect(muralOperationDefinitions.muralAccessInfo.public).toBe(true);
		expect(MURAL_PUBLIC_OPERATIONS).toContain(
			muralOperationDefinitions.muralAccessInfo.shortPath,
		);
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(JSON.stringify({ value: {} }), {
				status: 200,
				headers: { 'content-type': 'application/json' },
			}),
		);

		await makeMuralRequest('/murals/mural-id/access-info', '', {
			method: 'POST',
			body: { muralState: 'visitor-state' },
			anonymous: true,
		});

		const [, init] = fetch.mock.calls[0] ?? [];
		expect(new Headers(init?.headers).has('authorization')).toBe(false);
		expect(init?.body).toBe(JSON.stringify({ muralState: 'visitor-state' }));
	});

	it('rejects an empty authenticated access token before making a request', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(makeMuralRequest('/workspaces', '')).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(fetch).not.toHaveBeenCalled();
	});

	it('configures Mural OAuth Authorization Code with PKCE and registered redirects', () => {
		expect(mural().oauthConfig).toMatchObject({
			providerName: 'Mural',
			authUrl: 'https://app.mural.co/api/public/v1/authorization/oauth2/',
			tokenUrl: 'https://app.mural.co/api/public/v1/authorization/oauth2/token',
			pkce: true,
			requiresRegisteredRedirect: true,
		});
		expect(mural().oauthConfig?.scopes).toContain('murals:write');
		expect(MURAL_REQUEST_TIMEOUT_MS).toBe(20_000);
	});

	it('strips request and response data from propagated HTTP errors', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(
				JSON.stringify({
					email: 'person@mural.test',
					message: 'private details',
				}),
				{
					status: 400,
					headers: { 'content-type': 'application/json' },
				},
			),
		);

		// unknown because a rejected request can contain any value until narrowed here.
		const outcome: unknown = await makeMuralRequest(
			'/murals/mural-id/users/invite',
			'test-token',
			{
				method: 'POST',
				body: { email: 'person@mural.test' },
			},
		).catch((error: unknown) => error);
		if (!(outcome instanceof ApiError))
			throw new Error('Expected sanitized ApiError');
		expect(outcome.status).toBe(400);
		expect(outcome.request.body).toBeUndefined();
		expect(outcome.body).toBeUndefined();
		expect(outcome.message).not.toContain('person@mural.test');
		expect(outcome.url).not.toContain('mural-id');
	});

	it('lets the shared HTTP transport own 429 retries and keeps Retry-After', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response(JSON.stringify({ limit: 25, remaining: 0 }), {
					status: 429,
					headers: {
						'content-type': 'application/json',
						'retry-after': '0',
					},
				}),
		);

		// unknown because the shared transport's rejection type is narrowed below.
		const outcome: unknown = await makeMuralRequest(
			'/workspaces',
			'test-token',
		).catch((error: unknown) => error);
		if (!(outcome instanceof ApiError))
			throw new Error('Expected sanitized rate-limit ApiError');
		expect(fetch).toHaveBeenCalledTimes(4);
		expect(outcome.status).toBe(429);
		expect(outcome.retryAfter).toBe(0);
		const context: ErrorContext = {
			pluginId: 'mural',
			operation: 'workspaces.getWorkspaces',
			input: {},
			originalError: outcome,
		};
		const rateLimitHandler = handlerMap.RATE_LIMIT_ERROR;
		if (!rateLimitHandler) throw new Error('Missing rate-limit handler');
		expect(rateLimitHandler.match(outcome, context)).toBe(true);
		expect(await rateLimitHandler.handler(outcome, context)).toEqual({
			maxRetries: 0,
		});
	});
});
