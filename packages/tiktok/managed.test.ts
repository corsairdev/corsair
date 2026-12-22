import { AuthMissingError } from 'corsair/core';
import type { TikTokPluginOptions } from './index';
import { tiktok } from './index';

const NOW = 1_800_000_000;

/** An account as a Hub sign-in leaves it: a 2-hour token and a refresh token. */
function account(expiresAt = NOW + 7200) {
	const stored = { access: 'access-1', refresh: 'refresh-1' };
	return {
		stored,
		authType: 'managed',
		tenantId: 'default',
		hub: {
			apiUrl: 'https://hub.test',
			projectApiKey: 'test-project',
			signingSecret: 'test-secret',
		},
		keys: {
			get_access_token: async () => stored.access,
			get_refresh_token: async () => stored.refresh,
			get_expires_at: async () => String(expiresAt),
			set_access_token: async (value: string) => {
				stored.access = value;
			},
			set_refresh_token: async (value: string) => {
				stored.refresh = value;
			},
			set_expires_at: async () => {},
		},
	};
}

function keyFor(options: TikTokPluginOptions, ctx: object) {
	// The fake context only has the fields the key builder and core read.
	return tiktok(options).keyBuilder!(ctx as never, 'endpoint');
}

beforeEach(() => jest.spyOn(Date, 'now').mockReturnValue(NOW * 1000));
afterEach(() => jest.restoreAllMocks());

describe('tiktok managed sign-in', () => {
	it('uses the stored token while it is valid', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		await expect(keyFor({ authType: 'managed' }, account())).resolves.toBe(
			'access-1',
		);
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('renews through Hub, never at TikTok, and keeps the rotated refresh token', async () => {
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () =>
				Response.json({
					access_token: 'access-2',
					refresh_token: 'refresh-2',
					expires_in: 7200,
				}),
			);
		const ctx = account(NOW - 60);
		await expect(keyFor({ authType: 'managed' }, ctx)).resolves.toBe(
			'access-2',
		);
		expect(ctx.stored).toEqual({ access: 'access-2', refresh: 'refresh-2' });
		for (const [url] of fetchSpy.mock.calls) {
			expect(new URL(String(url)).host).toBe('hub.test');
		}
	});

	it('never falls back to a key passed in options', async () => {
		await expect(
			keyFor({ authType: 'managed', key: 'inline' }, { keys: {} }),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});
