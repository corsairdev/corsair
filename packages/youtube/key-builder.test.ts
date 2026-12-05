import { AuthMissingError } from 'corsair/core';
import { YoutubeEndpointInputSchemas } from './endpoints/types';
import { youtube } from './index';

// Lives outside api.test.ts, which CI skips (it holds the live API tests).
describe('YouTube keyBuilder', () => {
	const keys = {
		get_access_token: async () => 'managed-token',
		get_expires_at: async () => String(Math.floor(Date.now() / 1000) + 3600),
		get_refresh_token: async () => 'managed-refresh',
	};

	// never: the keyBuilder context is a union over auth types, and this builds
	// only the managed member.
	function managedContext(options: unknown, withHub: boolean): never {
		return {
			authType: 'managed',
			options,
			tenantId: 'tenant-1',
			keys,
			hub: withHub
				? {
						apiUrl: 'https://hub.test',
						projectApiKey: 'ck_prod_test',
						signingSecret: 'sec',
					}
				: undefined,
		} as never;
	}

	it('keeps oauth_2 as the default and adds managed', () => {
		const plugin = youtube();
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(Object.keys(plugin.authConfig ?? {})).toEqual([
			'oauth_2',
			'managed',
		]);
	});

	it('sends the Hub-managed token when connected through Corsair', async () => {
		const plugin = youtube({ authType: 'managed' });

		await expect(
			plugin.keyBuilder?.(managedContext(plugin.options, true), 'endpoint'),
		).resolves.toBe('managed-token');
	});

	it('names the plugin when managed auth has no Hub config', async () => {
		const plugin = youtube({ authType: 'managed' });

		await expect(
			plugin.keyBuilder?.(managedContext(plugin.options, false), 'endpoint'),
		).rejects.toThrow('[auth-missing:youtube:managed]');
	});

	describe('oauth_2', () => {
		type Captured = { url: string; body: string };
		let calls: Captured[] = [];

		// `unknown` because each answer is the token endpoint's own JSON.
		function tokenEndpointReplies(status: number, body: unknown) {
			jest
				.spyOn(globalThis, 'fetch')
				.mockImplementation(async (input, init) => {
					calls.push({ url: String(input), body: String(init?.body) });
					return new Response(JSON.stringify(body), {
						status,
						headers: { 'content-type': 'application/json' },
					});
				});
		}

		function oauthKeys(expiresAt: string) {
			return {
				get_integration_credentials: async () => ({
					client_id: 'yt-client',
					client_secret: 'yt-secret',
				}),
				get_access_token: async () => 'access-1',
				get_expires_at: async () => expiresAt,
				get_refresh_token: async () => 'refresh-1',
				set_access_token: jest.fn().mockResolvedValue(undefined),
				set_expires_at: jest.fn().mockResolvedValue(undefined),
				set_refresh_token: jest.fn().mockResolvedValue(undefined),
				set_scope: jest.fn().mockResolvedValue(undefined),
			};
		}

		// A plain record so the test can read the _refreshAuth hook that core
		// uses to retry after a 401; it is cast to never at the call site.
		function oauthContext(
			keys: ReturnType<typeof oauthKeys>,
			tenantId: string,
		) {
			return {
				authType: 'oauth_2',
				options: youtube().options,
				tenantId,
				keys,
			} as Record<string, unknown>;
		}

		beforeEach(() => {
			calls = [];
		});

		afterEach(() => {
			jest.restoreAllMocks();
		});

		it('returns a stored token that is still fresh without calling Google', async () => {
			tokenEndpointReplies(500, {});
			const keys = oauthKeys(String(Math.floor(Date.now() / 1000) + 3600));
			const ctx = oauthContext(keys, 'tenant-fresh');

			await expect(
				youtube().keyBuilder?.(ctx as never, 'endpoint'),
			).resolves.toBe('access-1');
			expect(calls).toHaveLength(0);
			expect(typeof ctx._refreshAuth).toBe('function');
		});

		it('refreshes an expired token at Google and stores the new one', async () => {
			tokenEndpointReplies(200, {
				access_token: 'access-2',
				expires_in: 3599,
				scope: 'https://www.googleapis.com/auth/youtube.force-ssl',
				token_type: 'Bearer',
			});
			const keys = oauthKeys('1');

			await expect(
				youtube().keyBuilder?.(
					oauthContext(keys, 'tenant-expired') as never,
					'endpoint',
				),
			).resolves.toBe('access-2');
			expect(calls).toHaveLength(1);
			expect(calls[0]?.url).toBe('https://oauth2.googleapis.com/token');
			const sent = new URLSearchParams(calls[0]?.body);
			expect(sent.get('grant_type')).toBe('refresh_token');
			expect(sent.get('refresh_token')).toBe('refresh-1');
			expect(sent.get('client_id')).toBe('yt-client');
			expect(sent.get('client_secret')).toBe('yt-secret');
			expect(keys.set_access_token).toHaveBeenCalledWith('access-2');
		});

		it('asks for a new connection when Google refuses the refresh token', async () => {
			tokenEndpointReplies(400, { error: 'invalid_grant' });

			await expect(
				youtube().keyBuilder?.(
					oauthContext(oauthKeys('1'), 'tenant-revoked') as never,
					'endpoint',
				),
			).rejects.toBeInstanceOf(AuthMissingError);
		});
	});

	it('requests the minimum Google scopes', () => {
		expect(youtube().oauthConfig?.scopes).toEqual([
			'https://www.googleapis.com/auth/youtube.force-ssl',
		]);
	});
});

describe('YouTube channels.getStatistics parts', () => {
	const schema = YoutubeEndpointInputSchemas.channelsGetStatistics;

	it('refuses auditDetails, which needs a partner scope the plugin does not request', () => {
		expect(
			schema.safeParse({ mine: true, part: 'snippet, auditDetails' }).success,
		).toBe(false);
	});

	it('accepts the parts youtube.force-ssl covers', () => {
		expect(
			schema.safeParse({
				mine: true,
				part: 'snippet,statistics,contentDetails',
			}).success,
		).toBe(true);
		expect(schema.safeParse({ mine: true }).success).toBe(true);
	});
});
