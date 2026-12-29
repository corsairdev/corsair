import { randomBytes } from 'node:crypto';
import { EventEmitter } from 'node:events';
import * as https from 'node:https';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { genesys } from './index';

jest.mock('node:https', () => ({
	...jest.requireActual('node:https'),
	request: jest.fn(),
}));
it('exchanges a code with a registered confidential client', async () => {
	const write = jest.fn();
	const mock = jest.mocked(https.request);
	mock.mockImplementationOnce(((
		_options: object,
		callback: (res: EventEmitter) => void,
	) => {
		const response = Object.assign(new EventEmitter(), { statusCode: 200 });
		callback(response);
		return {
			on: jest.fn(),
			write,
			end() {
				response.emit(
					'data',
					JSON.stringify({
						access_token: 'access',
						refresh_token: 'first',
						expires_in: 3600,
					}),
				);
				response.emit('end');
			},
		};
		// The mock implements only the HTTP overload used in this exchange.
	}) as unknown as typeof https.request);
	const tokens = await exchangeCodeForTokens(
		'code',
		'client',
		'secret',
		genesys().oauthConfig!,
		'https://example.org/cb',
	);
	expect(tokens.access_token).toBe('access');
	expect(mock).toHaveBeenCalledWith(
		expect.objectContaining({
			hostname: 'login.mypurecloud.com',
			path: '/oauth/token',
			method: 'POST',
			headers: expect.objectContaining({
				Authorization:
					'Basic ' + Buffer.from('client:secret').toString('base64'),
			}),
		}),
		expect.any(Function),
	);
	expect(
		Object.fromEntries(new URLSearchParams(write.mock.calls[0][0])),
	).toEqual({
		code: 'code',
		grant_type: 'authorization_code',
		redirect_uri: 'https://example.org/cb',
	});
});

it.each(['managed', 'oauth_2'] as const)(
	'renews %s once after 401 and saves the replacement',
	async (authType) => {
		const db = createTestDatabase();
		jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({}));
		try {
			await createIntegrationAndAccount(db.db, 'genesys', 'default');
			const client = createCorsair({
				plugins: [genesys({ authType, ...{ key: 'ignored' } })],
				database: db.db,
				kek: randomBytes(32).toString('base64'),
				hub:
					authType === 'oauth_2'
						? undefined
						: {
								apiUrl: 'https://hub.test',
								projectApiKey: 'mock-project',
								signingSecret: 'mock-secret',
							},
			});
			const app = client.keys.genesys;
			await app.issue_new_dek();
			if (authType === 'oauth_2') {
				// The runtime auth mode determines which credential setters exist on this test client.
				const credentials = app as typeof app & {
					set_client_id: (s: string) => Promise<void>;
					set_client_secret: (s: string) => Promise<void>;
				};
				await credentials.set_client_id('client');
				await credentials.set_client_secret('secret');
			}
			const account = client.genesys;
			await account.keys.issue_new_dek();
			await account.keys.set_region('eu_west_1');
			await account.keys.set_access_token('previous');
			await account.keys.set_refresh_token('original');
			await account.keys.set_expires_at(String(Date.now() + 3600000));
			const seen: string[] = [];
			const tokenUrl =
				authType === 'managed'
					? 'https://hub.test/oauth/refresh'
					: 'https://login.mypurecloud.ie/oauth/token';
			jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
				if (String(url) === tokenUrl) {
					seen.push('refresh');
					if (authType === 'oauth_2') {
						expect(
							new URLSearchParams(String(init?.body)).get('refresh_token'),
						).toBe('original');
						expect(new Headers(init?.headers).get('Authorization')).toMatch(
							/^Basic /,
						);
					}
					return Response.json({
						access_token: 'next',
						refresh_token: 'rotated',
						expires_in: 3600,
					});
				}
				if (String(url) === 'https://api.mypurecloud.ie/api/v2/users/me') {
					seen.push(new Headers(init?.headers).get('authorization') ?? '');
					return seen.length === 1
						? Response.json({}, { status: 401 })
						: Response.json({ id: 'u', version: 1 });
				}
				return Response.json({});
			});
			await account.api.users.current({});
			expect(seen).toEqual(['Bearer previous', 'refresh', 'Bearer next']);
			expect(await account.keys.get_refresh_token()).toBe('rotated');
		} finally {
			db.cleanup();
		}
	},
);
it.each(['managed', 'oauth_2'] as const)(
	'never substitutes the key for %s',
	async (authType) => {
		const app = createCorsair({
			plugins: [genesys({ authType, ...{ key: 'ignored' } })],
		});
		await expect(app.genesys.api.users.current({})).rejects.toThrow(
			'auth-missing',
		);
	},
);

it.each(['oauth_2', 'managed'] as const)(
	'uses a hub-stored %s grant without local app credentials',
	async (authType) => {
		const plugin = genesys({
			authType,
			region: 'us_east_1',
			...{ key: 'ignored', webhookSecret: 'ignored' },
		});
		const ctx = {
			authType,
			tenantId: 'default',
			hasExplicitAccount: false,
			hub: {
				apiUrl: 'https://hub.test',
				projectApiKey: 'test',
				signingSecret: 'test',
			},
			keys: {
				get_access_token: async () => 'hub-access',
				get_refresh_token: async () => null,
				get_expires_at: async () => String(Date.now() + 3600000),
				get_integration_credentials: async () => ({}),
				get_region: async () => 'eu_west_1',
			},
		};
		const emptyRegion = {
			...ctx,
			keys: { ...ctx.keys, get_region: async () => null },
		};
		const ireland = genesys({ region: 'eu_west_1', authType });
		for (const tenantId of ['default', 'acme'])
			for (const hasExplicitAccount of [false, true]) {
				const scoped = { ...emptyRegion, tenantId, hasExplicitAccount };
				expect(
					// The test supplies only the credential and callbacks this handler reads from the bound context.
					JSON.parse(await ireland.keyBuilder!(scoped as never, 'endpoint')),
				).toMatchObject({ region: 'eu_west_1' });
			}
		if (authType === 'managed')
			await expect(
				// The test supplies only the credential and callbacks this handler reads from the bound context.
				genesys({ authType }).keyBuilder!(emptyRegion as never, 'endpoint'),
			).rejects.toThrow('region');
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		const key = await plugin.keyBuilder!(ctx as never, 'endpoint');
		expect(key).toBe(
			JSON.stringify({ region: 'eu_west_1', token: 'hub-access' }),
		);
	},
);

it('limits default consent and honors the configured scopes', () => {
	expect(genesys().oauthConfig?.scopes).toEqual(['user-basic-info']);
	expect(
		genesys({ scopes: ['messaging', 'billing:readonly'] }).oauthConfig?.scopes,
	).toEqual(['messaging', 'billing:readonly']);
});
