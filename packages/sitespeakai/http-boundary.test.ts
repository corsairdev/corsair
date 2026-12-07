import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { ZodError } from 'zod';
import {
	makeSiteSpeakAIRequest,
	pathSegment,
	SITESPEAKAI_API_BASE,
} from './client';
import { sitespeakai } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

describe('SiteSpeakAI HTTP boundary', () => {
	afterEach(() => jest.restoreAllMocks());
	it('uses the documented base URL and bearer header without OpenAPI TOKEN auth', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('{"ok":true}', {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}),
		);
		await makeSiteSpeakAIRequest('me', 'secret', { method: 'GET' });
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(SITESPEAKAI_API_BASE).toBe('https://api.sitespeak.ai/v1');
		expect(url).toBe('https://api.sitespeak.ai/v1/me');
		expect(new Headers(init.headers).get('authorization')).toBe(
			'Bearer secret',
		);
		expect(new Headers(init.headers).get('content-type')).toBeNull();
		fetchMock.mockRestore();
	});

	it('fails closed when API auth is missing', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		await expect(
			makeSiteSpeakAIRequest('me', '', { method: 'GET' }),
		).rejects.toThrow('API key is required');
		expect(fetchMock).not.toHaveBeenCalled();
		fetchMock.mockRestore();
	});

	it('routes createCorsair API calls through fetch with the resolved key', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response(
				JSON.stringify({
					user: {
						id: 'u1',
						name: 'Test',
						email: 'test@example.com',
						social_id: null,
						social_type: null,
						current_team_id: null,
						profile_photo_path: null,
						created_at: '2026-01-01',
						updated_at: '2026-01-01',
						avatar: '',
						profile_photo_url: '',
					},
				}),
				{ status: 200, headers: { 'Content-Type': 'application/json' } },
			),
		);
		const client = createCorsair({
			plugins: [sitespeakai({ key: 'from-options' })],
		}).sitespeakai;
		await expect(client.api.user.get({})).resolves.toMatchObject({
			user: { id: 'u1' },
		});
		const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
		expect(url).toBe('https://api.sitespeak.ai/v1/me');
		expect(new Headers(init.headers).get('authorization')).toBe(
			'Bearer from-options',
		);
		fetchMock.mockRestore();
	});

	it('fails closed through createCorsair when credentials are absent', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		const client = createCorsair({ plugins: [sitespeakai()] }).sitespeakai;
		await expect(client.api.user.get({})).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
		fetchMock.mockRestore();
	});

	it('rejects malformed provider output through the createCorsair public seam', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('{"user":{"id":7}}', {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}),
		);
		const client = createCorsair({
			plugins: [sitespeakai({ key: 'from-options' })],
		}).sitespeakai;
		await expect(client.api.user.get({})).rejects.toBeInstanceOf(ZodError);
		expect(fetchMock).toHaveBeenCalledTimes(1);
		fetchMock.mockRestore();
	});

	it.each(['', '.', '..', '/', '\\', 'quoted"', "quoted'", 'a/b', 'a\\b'])(
		'rejects unsafe path segment %p before encoding',
		(value) => {
			expect(() => pathSegment(value)).toThrow(
				'Invalid SiteSpeakAI path parameter',
			);
		},
	);

	it('encodes a safe path segment', () => {
		expect(pathSegment('client id')).toBe('client%20id');
	});

	it('does not retry a write after 429', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('{"message":"rate limited"}', {
				status: 429,
				headers: { 'Content-Type': 'application/json', 'Retry-After': '0' },
			}),
		);
		await expect(
			makeSiteSpeakAIRequest('agency/clients', 'secret', {
				method: 'POST',
				body: { name: 'Acme' },
			}),
		).rejects.toMatchObject({ status: 429 });
		expect(fetchMock).toHaveBeenCalledTimes(1);
		fetchMock.mockRestore();
	});

	it('retries a safe read after 429 and honors Retry-After', async () => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response('{"message":"rate limited"}', {
					status: 429,
					headers: { 'Content-Type': 'application/json', 'Retry-After': '0' },
				}),
			)
			.mockResolvedValueOnce(
				new Response('{"user":{}}', {
					status: 200,
					headers: { 'Content-Type': 'application/json' },
				}),
			);
		await expect(
			makeSiteSpeakAIRequest('me', 'secret', { method: 'GET' }),
		).resolves.toEqual({ user: {} });
		expect(fetchMock).toHaveBeenCalledTimes(2);
		fetchMock.mockRestore();
	});

	it('removes customer query values from rethrown error URLs', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('{"message":"forbidden"}', {
				status: 403,
				headers: { 'Content-Type': 'application/json' },
			}),
		);
		let caught: unknown;
		try {
			await makeSiteSpeakAIRequest('agency/clients', 'secret', {
				method: 'GET',
				query: { external_reference: 'customer-sensitive-ref' },
			});
		} catch (error) {
			caught = error;
		}
		expect(caught).toBeInstanceOf(ApiError);
		expect(JSON.stringify(caught)).not.toContain('customer-sensitive-ref');
		expect((caught as ApiError).url).not.toContain('?');
		expect((caught as ApiError).status).toBe(403);
		fetchMock.mockRestore();
	});

	it('strips request query and body from rethrown ApiError while preserving the response contract', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('{"secret":"response"}', {
				status: 401,
				statusText: 'Unauthorized',
				headers: { 'Content-Type': 'application/json' },
			}),
		);
		let caught: unknown;
		try {
			await makeSiteSpeakAIRequest(
				'agency/clients?email=private@example.com',
				'secret',
				{
					method: 'POST',
					body: { customer: 'private' },
					query: { token: 'sensitive' },
				},
			);
		} catch (error) {
			caught = error;
		}
		expect(caught).toBeInstanceOf(ApiError);
		expect(caught).toMatchObject({
			status: 401,
			body: { secret: 'response' },
			message: expect.stringContaining('Unauthorized'),
		});
		expect((caught as ApiError).retryAfter).toBeUndefined();
		expect((caught as ApiError).request).not.toHaveProperty('body');
		expect((caught as ApiError).request).not.toHaveProperty('query');
		fetchMock.mockRestore();
	});
});
