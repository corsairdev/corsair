import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { baseUrlOf, makeTikTokAdsRequest, TIKTOKADS_API_BASE } from './client';

// TikTok answers HTTP 200 and puts the outcome in `code`.
function answer(code: number) {
	return new Response(
		JSON.stringify({ code, message: 'Access token is invalid', data: {} }),
		{
			status: 200,
			headers: { 'Content-Type': 'application/json' },
		},
	);
}

afterEach(() => jest.restoreAllMocks());

describe('dead tokens', () => {
	it.each([40102, 40104, 40105])(
		'asks a managed connection to reconnect on code %i, reads and writes alike',
		async (code) => {
			for (const method of ['GET', 'POST'] as const) {
				jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(answer(code));
				const call = makeTikTokAdsRequest(
					{ key: 'token', authType: 'managed', tenantId: 't1', options: {} },
					{ method, path: '/open_api/v1.3/campaign/get/' },
				);
				await expect(call).rejects.toBeInstanceOf(AuthMissingError);
				await call.catch((error: AuthMissingError) => {
					expect(error.authType).toBe('managed');
					expect(error.reason).toBe('revoked');
					expect(error.message).not.toContain('token,');
				});
			}
		},
	);

	it('keeps the TikTok error for your own app (oauth_2) and for other codes', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(answer(40105));
		await expect(
			makeTikTokAdsRequest(
				{ key: 'token', authType: 'oauth_2', options: {} },
				{ method: 'GET', path: '/open_api/v1.3/campaign/get/' },
			),
		).rejects.toBeInstanceOf(ApiError);

		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(answer(40001));
		await expect(
			makeTikTokAdsRequest(
				{ key: 'token', authType: 'managed', options: {} },
				{ method: 'GET', path: '/open_api/v1.3/campaign/get/' },
			),
		).rejects.toBeInstanceOf(ApiError);
	});
});

describe('managed tokens and the proxy option', () => {
	it('sends a managed token only to TikTok, ignoring baseUrl', () => {
		expect(
			baseUrlOf({
				key: 'k',
				authType: 'managed',
				options: { baseUrl: 'https://proxy.example.com' },
			}),
		).toBe(TIKTOKADS_API_BASE);
		expect(
			baseUrlOf({
				key: 'k',
				authType: 'oauth_2',
				options: { baseUrl: 'https://proxy.example.com' },
			}),
		).toBe('https://proxy.example.com');
	});
});
