import { randomBytes } from 'node:crypto';
import { EventEmitter } from 'node:events';
import * as https from 'node:https';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { foxyio } from './index';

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
		foxyio({ authType: 'oauth_2' }).oauthConfig!,
		'https://example.org/cb',
	);
	expect(tokens.access_token).toBe('access');
	expect(mock).toHaveBeenCalledWith(
		expect.objectContaining({
			hostname: 'api.foxycart.com',
			path: '/token',
			method: 'POST',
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
			await createIntegrationAndAccount(db.db, 'foxyio', 'default');
			const client = createCorsair({
				plugins: [foxyio({ authType, ...{ key: 'ignored' } })],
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
			const app = client.keys.foxyio;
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
			const account = client.foxyio;
			await account.keys.issue_new_dek();
			await account.keys.set_access_token('previous');
			await account.keys.set_refresh_token('original');
			await account.keys.set_expires_at(String(Date.now() + 3600000));
			expect(await client.manage.connectionStatus.get()).toMatchObject({
				foxyio: 'connected',
			});
			const seen: string[] = [];
			const tokenUrl =
				authType === 'managed'
					? 'https://hub.test/oauth/refresh'
					: 'https://api.foxycart.com/token';
			jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
				if (String(url) === tokenUrl) {
					seen.push('refresh');
					if (authType === 'oauth_2') {
						expect(
							new URLSearchParams(String(init?.body)).get('refresh_token'),
						).toBe('original');
						expect(new Headers(init?.headers).get('Authorization')).toBe(
							'Basic ' + Buffer.from('client:secret').toString('base64'),
						);
					}
					return Response.json({
						access_token: 'next',
						refresh_token: 'rotated',
						expires_in: 3600,
					});
				}
				if (String(url) === 'https://api.foxycart.com/') {
					seen.push(new Headers(init?.headers).get('authorization') ?? '');
					return seen.length === 1
						? Response.json({}, { status: 401 })
						: Response.json({
								_links: {
									self: {
										href: 'https://api.foxycart.com/',
										title: 'Your API starting point.',
									},
									'fx:store': {
										href: 'https://api.foxycart.com/stores/456',
										title: 'The current store',
									},
								},
								message: 'Welcome to the FoxyCart API!',
							});
				}
				return Response.json({});
			});
			await account.api.account.get({});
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
			plugins: [foxyio({ authType, ...{ key: 'ignored' } })],
		});
		await expect(app.foxyio.api.account.get({})).rejects.toThrow(
			'auth-missing',
		);
	},
);

it.each(['oauth_2', 'managed'] as const)(
	'uses a hub-stored %s grant without local app credentials',
	async (authType) => {
		const plugin = foxyio({
			authType,
			...{ key: 'ignored', clientId: 'ignored', webhookSecret: 'ignored' },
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
			},
		};
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		const key = await plugin.keyBuilder!(ctx as never, 'endpoint');
		expect(key).toBe('hub-access');
	},
);
