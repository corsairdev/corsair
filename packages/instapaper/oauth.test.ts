import { randomBytes } from 'node:crypto';
import { EventEmitter } from 'node:events';
import * as https from 'node:https';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { instapaper } from './index';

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
						token_type: 'Bearer',
						user: { id: 42, username: 'reader@example.com' },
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
		instapaper({ authType: 'oauth_2' }).oauthConfig!,
		'https://example.org/cb',
	);
	expect(tokens.access_token).toBe('access');
	expect(mock).toHaveBeenCalledWith(
		expect.objectContaining({
			hostname: 'www.instapaper.com',
			path: '/oauth2/token',
			method: 'POST',
		}),
		expect.any(Function),
	);
	expect(
		Object.fromEntries(new URLSearchParams(write.mock.calls[0][0])),
	).toEqual({
		code: 'code',
		client_id: 'client',
		client_secret: 'secret',
		grant_type: 'authorization_code',
		redirect_uri: 'https://example.org/cb',
	});
});

it.each(['managed', 'oauth_2'] as const)(
	'keeps using a %s token, which never expires, and asks to reconnect after 401',
	async (authType) => {
		const db = createTestDatabase();
		jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({}));
		try {
			await createIntegrationAndAccount(db.db, 'instapaper', 'default');
			const client = createCorsair({
				plugins: [instapaper({ authType, key: 'ignored' })],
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
			const app = client.keys.instapaper;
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
			const account = client.instapaper;
			await account.keys.issue_new_dek();
			// Instapaper returns no expiry and no refresh token.
			await account.keys.set_access_token('forever');
			const sent: string[] = [];
			const me = { id: 42, username: 'reader@example.com', premium: false };
			jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
				if (!String(url).startsWith('https://www.instapaper.com/api/2/'))
					return Response.json({});
				sent.push(new Headers(init?.headers).get('authorization') ?? '');
				return sent.length > 2
					? Response.json({}, { status: 401 })
					: Response.json(me);
			});
			expect(await account.api.account.get({})).toEqual(me);
			expect(await account.api.account.get({})).toEqual(me);
			await expect(account.api.account.get({})).rejects.toThrow();
			expect(sent).toEqual(Array(3).fill('Bearer forever'));
			// A refused write asks the same, and isn't sent twice.
			await expect(
				account.api.tags.create({ body: { name: 'Recipes' } }),
			).rejects.toThrow(/auth-missing|reconnect/i);
			expect(sent).toHaveLength(4);
		} finally {
			db.cleanup();
		}
	},
);
it('takes the token and the Instaparser key each from where it is saved', async () => {
	const db = createTestDatabase();
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ content: { body: '' } }));
	try {
		await createIntegrationAndAccount(db.db, 'instapaper', 'default');
		const client = createCorsair({
			plugins: [
				instapaper({
					authType: 'api_key',
					key: 'option',
					instaparserApiKey: 'parser',
				}),
			],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await client.keys.instapaper.issue_new_dek();
		await client.instapaper.keys.issue_new_dek();
		await client.instapaper.keys.set_api_key('stored');
		await client.instapaper.api.bookmarks.getContent({ bookmark_id: 1 });
		const [url, init] = spy.mock.calls.at(-1)!;
		expect(String(url)).toContain('instaparser_api_key=parser');
		expect(new Headers(init?.headers).get('Authorization')).toBe(
			'Bearer stored',
		);
	} finally {
		db.cleanup();
	}
});
it.each(['managed', 'oauth_2'] as const)(
	'never substitutes the key for %s',
	async (authType) => {
		const app = createCorsair({
			plugins: [instapaper({ authType, ...{ key: 'ignored' } })],
		});
		await expect(app.instapaper.api.account.get({})).rejects.toThrow(
			'auth-missing',
		);
	},
);

it.each(['oauth_2', 'managed'] as const)(
	'uses a hub-stored %s grant without local app credentials',
	async (authType) => {
		const plugin = instapaper({
			authType,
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
			},
		};
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		const key = await plugin.keyBuilder!(ctx as never, 'endpoint');
		expect(JSON.parse(key as string)).toEqual({ key: 'hub-access' });
	},
);
