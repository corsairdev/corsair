import { AuthMissingError, createCorsair } from 'corsair/core';
import { zernio } from './index';
import type { AuthType, Sent } from './signin-test-support';
import {
	accountDatabase,
	bearer,
	FRESH,
	hub,
	kek,
	mockVendor,
	STORED,
	saveCredentials,
} from './signin-test-support';

const TOKEN_URL = 'https://zernio.com/api/oauth/token';
const POST_ID = '507f1f77bcf86cd799439011';

let cleanup: (() => void) | undefined;

async function connect(
	authType: AuthType,
	reply: (sent: Sent) => Response,
	withHub = true,
) {
	const testDb = await accountDatabase('zernio');
	cleanup = () => testDb.cleanup();
	const corsair = createCorsair({
		plugins: [
			zernio({
				authType,
				// A key in the options must never reach a signed-in connection.
				...(authType === 'api_key' ? {} : { key: 'options-key' }),
				permissions: { mode: 'open' },
			}),
		],
		database: testDb.db,
		kek,
		...(withHub ? { hub } : {}),
	});
	await saveCredentials(corsair.keys.zernio, corsair.zernio.keys, authType);
	return { api: corsair.zernio.api, ...mockVendor(TOKEN_URL, reply) };
}

afterEach(() => {
	jest.restoreAllMocks();
	cleanup?.();
	cleanup = undefined;
});

const refused = () =>
	Response.json({ code: 'invalid_credentials' }, { status: 401 });
const denied = () =>
	Response.json({ code: 'insufficient_permissions' }, { status: 403 });
const deleted = () => Response.json({ message: 'Post deleted' });
const profiles = () => Response.json({ profiles: [] });
const whenFresh = (reply: () => Response) => (request: Sent) =>
	bearer(request) === `Bearer ${FRESH}` ? reply() : refused();

it('keeps the API key as the default and describes the Zernio sign-in', () => {
	expect(zernio().options?.authType).toBe('api_key');
	expect(zernio().oauthConfig).toEqual({
		providerName: 'Zernio',
		authUrl: 'https://zernio.com/oauth/authorize',
		tokenUrl: TOKEN_URL,
		scopes: [
			'posts:read',
			'posts:write',
			'accounts:read',
			'accounts:write',
			'automations:read',
			'automations:write',
		],
		tokenAuthMethod: 'body',
		requiresRegisteredRedirect: true,
		pkce: true,
	});
});

describe.each(['managed', 'oauth_2'] as const)('signed in (%s)', (authType) => {
	it('sends the token and never the key', async () => {
		const { api, sent, renewals } = await connect(authType, profiles);
		await api.profiles.list({});
		expect(sent.map(bearer)).toEqual([`Bearer ${STORED.token}`]);
		expect(renewals).toHaveLength(0);
	});

	it('renews once on a 401 and repeats only that write', async () => {
		const { api, sent, renewals } = await connect(authType, whenFresh(deleted));
		await api.posts.delete({ postId: POST_ID });
		expect(sent.map(bearer)).toEqual([
			`Bearer ${STORED.token}`,
			`Bearer ${FRESH}`,
		]);
		expect(sent.map(({ url, method }) => [method, url])).toEqual([
			['DELETE', `https://zernio.com/api/v1/posts/${POST_ID}`],
			['DELETE', `https://zernio.com/api/v1/posts/${POST_ID}`],
		]);
		expect(renewals).toHaveLength(1);
	});

	it('stops after a second 401, for reads and writes', async () => {
		const { api, sent, renewals } = await connect(authType, refused);
		await expect(api.posts.delete({ postId: POST_ID })).rejects.toMatchObject({
			status: 401,
		});
		expect(sent).toHaveLength(2);
		await expect(api.profiles.list({})).rejects.toMatchObject({ status: 401 });
		expect(sent).toHaveLength(4);
		expect(renewals).toHaveLength(2);
	});

	it('names the access to allow when a call is refused, and sends it once', async () => {
		const { api, sent } = await connect(authType, denied);
		for (const [run, area] of [
			[() => api.posts.delete({ postId: POST_ID }), 'Posts'],
			[() => api.accounts.list({}), 'Accounts and profiles'],
			[() => api.webhookEndpoints.list({}), 'Contacts and webhooks'],
		] as const) {
			await expect(run()).rejects.toMatchObject({
				status: 403,
				message: expect.stringContaining(
					`for "${area}", or connect with a Zernio API key`,
				),
			});
		}
		expect(sent).toHaveLength(3);
	});
});

it('without Hub, renews with your own client through the token endpoint', async () => {
	const { api, renewals } = await connect('oauth_2', whenFresh(deleted), false);
	await api.posts.delete({ postId: POST_ID });
	expect(renewals[0]?.url).toBe(TOKEN_URL);
	expect(Object.fromEntries(new URLSearchParams(renewals[0]?.body))).toEqual({
		grant_type: 'refresh_token',
		refresh_token: 'old-refresh',
		client_id: 'own-client',
		client_secret: 'own-secret',
	});
});

it('sends a stored API key as before, never renews it and adds no hint', async () => {
	const { api, sent, renewals } = await connect('api_key', (request) =>
		request.method === 'DELETE' ? denied() : refused(),
	);
	await expect(api.profiles.list({})).rejects.toMatchObject({ status: 401 });
	await expect(api.posts.delete({ postId: POST_ID })).rejects.toMatchObject({
		message: 'Zernio 403 on DELETE /v1/posts/{postId}',
	});
	expect(sent.map(bearer)).toEqual([
		`Bearer ${STORED.key}`,
		`Bearer ${STORED.key}`,
	]);
	expect(renewals).toHaveLength(0);
});

it('asks to connect when a sign-in has no token, even with a key in the options', async () => {
	const ctx = {
		authType: 'managed',
		tenantId: 'default',
		hub,
		keys: {
			get_access_token: async () => null,
			get_refresh_token: async () => null,
			get_expires_at: async () => null,
			get_api_key: async () => STORED.key,
		},
	};
	await expect(
		// The fake context only has the fields the key builder and core read.
		zernio({ authType: 'managed', key: 'options-key' }).keyBuilder?.(
			ctx as never,
			'endpoint',
		),
	).rejects.toBeInstanceOf(AuthMissingError);
	// Core leaves the auth type out when it has no database.
	const { authType: _none, ...bare } = ctx;
	await expect(
		zernio({ authType: 'managed', key: 'options-key' }).keyBuilder?.(
			{ ...bare, keys: undefined } as never,
			'endpoint',
		),
	).rejects.toMatchObject({ name: 'AuthMissingError', authType: 'managed' });
});

it('checks webhooks with the webhook secret either way', async () => {
	for (const authType of ['api_key', 'managed'] as const) {
		const ctx = {
			authType,
			keys: { get_webhook_signature: async () => 'hook-secret' },
		};
		await expect(
			// The fake context only has the field a webhook reads.
			zernio({ authType }).keyBuilder?.(ctx as never, 'webhook'),
		).resolves.toBe('hook-secret');
	}
});

it.each(['managed', 'oauth_2'] as const)(
	'asks to connect an account nobody has connected yet (%s)',
	async (authType) => {
		const testDb = await accountDatabase('zernio');
		cleanup = () => testDb.cleanup();
		const { sent } = mockVendor(TOKEN_URL, () => Response.json({}));
		const corsair = createCorsair({
			plugins: [zernio({ authType, permissions: { mode: 'open' } })],
			database: testDb.db,
			kek,
			hub,
		});
		await expect(corsair.zernio.api.posts.list({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(sent).toHaveLength(0);
	},
);
