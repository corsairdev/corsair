import { ApiError, request } from 'corsair/http';
import { mobbinEndpointsNested as mobbin } from './endpoints';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = jest.mocked(request);
// Endpoints read only `ctx.key`; a full MobbinContext needs a database and the
// binder, so the tests pass just the key and cast it at the call.
const ctx = { key: 'test-key' } as never;

const SCREEN_ID = '3f1c2b7e-9a4d-4e5f-8b6a-1c2d3e4f5a6b';

// The shape documented in Mobbin's openapi.json for POST /v1/screens/search,
// including the deprecated top-level `image_url`.
const searchReply = {
	screens: [
		{
			id: SCREEN_ID,
			image_url: 'https://img.mobbin.com/screens/abc.png?sig=1',
			image: {
				url: 'https://img.mobbin.com/screens/abc.png?sig=1',
				width: 1170,
				height: 2532,
				url_expires_at: '2026-12-09T12:00:00Z',
			},
			mobbin_url: `https://mobbin.com/screens/${SCREEN_ID}`,
			app_name: 'Revolut',
			platform: 'ios',
		},
		{
			id: 'a8b7c6d5-e4f3-4a2b-9c1d-0e9f8a7b6c5d',
			image_url: 'https://img.mobbin.com/screens/def.png?sig=2',
			// Width and height may both be absent when Mobbin doesn't know them.
			image: {
				url: 'https://img.mobbin.com/screens/def.png?sig=2',
				url_expires_at: '2026-12-09T12:00:00Z',
			},
			mobbin_url:
				'https://mobbin.com/screens/a8b7c6d5-e4f3-4a2b-9c1d-0e9f8a7b6c5d',
			app_name: 'Monzo',
			platform: 'ios',
		},
	],
};

// `unknown` because an error body is whatever JSON the provider sent.
function apiError(status: number, body: unknown): ApiError {
	return new ApiError(
		{ method: 'POST', url: 'https://api.mobbin.com/v1/screens/search' },
		{
			url: 'https://api.mobbin.com/v1/screens/search',
			ok: false,
			status,
			statusText: 'Error',
			body,
		},
		'failed',
		{ retryAfter: 7 },
	);
}

describe('mobbin screens.search', () => {
	beforeEach(() => mockRequest.mockReset());

	it('posts the query with the key as a Bearer token', async () => {
		mockRequest.mockResolvedValue(searchReply);
		await mobbin.screens.search(ctx, {
			query: 'login screen with biometric authentication',
			platform: 'ios',
			limit: 5,
		});
		expect(mockRequest).toHaveBeenCalledTimes(1);
		expect(mockRequest.mock.calls[0]?.[0]).toMatchObject({
			BASE: 'https://api.mobbin.com',
			HEADERS: { Authorization: 'Bearer test-key' },
		});
		expect(mockRequest.mock.calls[0]?.[1]).toEqual({
			method: 'POST',
			url: '/v1/screens/search',
			body: {
				query: 'login screen with biometric authentication',
				platform: 'ios',
				limit: 5,
			},
			mediaType: 'application/json',
		});
	});

	it('sends every documented option', async () => {
		mockRequest.mockResolvedValue({ screens: [] });
		await mobbin.screens.search(ctx, {
			query: 'checkout page with promo code field and Apple Pay button',
			platform: 'web',
			mode: 'standard',
			limit: 100,
			image_quality: 'high',
			exclude_screen_ids: [SCREEN_ID],
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			body: {
				query: 'checkout page with promo code field and Apple Pay button',
				platform: 'web',
				mode: 'standard',
				limit: 100,
				image_quality: 'high',
				exclude_screen_ids: [SCREEN_ID],
			},
		});
	});

	it('returns the screens and drops the deprecated image_url', async () => {
		mockRequest.mockResolvedValue(searchReply);
		const result = await mobbin.screens.search(ctx, {
			query: 'login screen',
			platform: 'ios',
		});
		expect(result.screens).toHaveLength(2);
		expect(result.screens[0]).toEqual({
			id: SCREEN_ID,
			image: {
				url: 'https://img.mobbin.com/screens/abc.png?sig=1',
				width: 1170,
				height: 2532,
				url_expires_at: '2026-12-09T12:00:00Z',
			},
			mobbin_url: `https://mobbin.com/screens/${SCREEN_ID}`,
			app_name: 'Revolut',
			platform: 'ios',
		});
		expect(result.screens[0]).not.toHaveProperty('image_url');
		expect(result.screens[1]?.image).toEqual({
			url: 'https://img.mobbin.com/screens/def.png?sig=2',
			url_expires_at: '2026-12-09T12:00:00Z',
		});
	});

	it('returns an empty list when nothing matches', async () => {
		mockRequest.mockResolvedValue({ screens: [] });
		await expect(
			mobbin.screens.search(ctx, { query: 'login screen', platform: 'web' }),
		).resolves.toEqual({ screens: [] });
	});

	it('refuses a reply that is not the documented shape', async () => {
		mockRequest.mockResolvedValue({ results: [] });
		await expect(
			mobbin.screens.search(ctx, { query: 'login screen', platform: 'ios' }),
		).rejects.toThrow(/unexpected screens search response/);
	});

	it.each([
		['an empty query', { query: '', platform: 'ios' }],
		[
			'a query over 500 characters',
			{ query: 'a'.repeat(501), platform: 'ios' },
		],
		['a missing platform', { query: 'login screen' }],
		['an unknown platform', { query: 'login screen', platform: 'android' }],
		['a limit over 100', { query: 'login', platform: 'ios', limit: 101 }],
		['a limit of 0', { query: 'login', platform: 'ios', limit: 0 }],
		['an unknown mode', { query: 'login', platform: 'ios', mode: 'fast' }],
		[
			'an exclude id that is not a UUID',
			{ query: 'login', platform: 'ios', exclude_screen_ids: ['abc'] },
		],
		[
			'more than 100 exclude ids',
			{
				query: 'login',
				platform: 'ios',
				exclude_screen_ids: Array.from({ length: 101 }, () => SCREEN_ID),
			},
		],
	])('rejects %s before calling Mobbin', async (_name, input) => {
		await expect(
			mobbin.screens.search(ctx, input as never),
		).rejects.toBeDefined();
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('keeps Mobbin’s reason and status on an error, without the key', async () => {
		mockRequest.mockRejectedValue(
			apiError(403, {
				error: {
					code: 'forbidden',
					message: 'Team or Enterprise plan required for test-key',
				},
			}),
		);
		const error = (await mobbin.screens
			.search(ctx, { query: 'login screen', platform: 'ios' })
			.catch((e: unknown) => e)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(403);
		expect(error.retryAfter).toBe(7);
		expect(error.message).toBe(
			'Mobbin HTTP 403: forbidden: Team or Enterprise plan required for [redacted]',
		);
		expect(JSON.stringify(error.body)).not.toContain('test-key');
	});

	it('refuses an empty key without calling Mobbin', async () => {
		await expect(
			mobbin.screens.search({ key: '  ' } as never, {
				query: 'login screen',
				platform: 'ios',
			}),
		).rejects.toThrow(/api_key/);
		expect(mockRequest).not.toHaveBeenCalled();
	});
});
