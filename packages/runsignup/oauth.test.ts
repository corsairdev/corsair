import { EventEmitter } from 'node:events';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { runsignup } from './index';

afterEach(() => {
	jest.restoreAllMocks();
});

it('exchanges a code at the documented address, with the secret in the body', async () => {
	const config = runsignup({ authType: 'oauth_2' }).oauthConfig!;
	expect(config).toMatchObject({
		authUrl: 'https://api.runsignup.com/Profile/OAuth2/RequestGrant',
		tokenUrl:
			'https://api.runsignup.com/rest/v2/auth/auth-code-redemption.json',
		requiresRegisteredRedirect: true,
	});
	const write = jest.fn();
	const request = jest.spyOn(
		require('node:https') as typeof import('node:https'),
		'request',
	);
	request.mockImplementation(((
		_options: object,
		callback: (res: EventEmitter) => void,
	) => {
		const res = Object.assign(new EventEmitter(), { statusCode: 200 });
		callback(res);
		return Object.assign(new EventEmitter(), {
			write,
			end() {
				res.emit('data', JSON.stringify({ access_token: 'issued' }));
				res.emit('end');
			},
		});
		// Only the parts of a request that core uses are here.
	}) as unknown as typeof import('node:https').request);
	expect(
		await exchangeCodeForTokens(
			'a-code',
			'client',
			'private',
			config,
			'https://example.org/callback',
		),
	).toMatchObject({ access_token: 'issued' });
	const sent = new URLSearchParams(write.mock.calls[0]![0]);
	expect(Object.fromEntries(sent)).toMatchObject({
		grant_type: 'authorization_code',
		code: 'a-code',
		client_id: 'client',
		client_secret: 'private',
	});
});

it('renews a refused token once and saves the new refresh token', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'runsignup', 'default');
		const app = createCorsair({
			plugins: [runsignup({ authType: 'oauth_2' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await app.keys.runsignup.issue_new_dek();
		await app.keys.runsignup.set_client_id('client');
		await app.keys.runsignup.set_client_secret('private');
		await app.runsignup.keys.issue_new_dek();
		await app.runsignup.keys.set_access_token('old');
		await app.runsignup.keys.set_refresh_token('first');
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					error: { error_code: 6, error_msg: 'Key authentication failed' },
				}),
			)
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'next',
					refresh_token: 'rotated',
					expires_in: 7200,
				}),
			)
			.mockResolvedValueOnce(Response.json({ timers: [] }));
		await app.runsignup.api.users.listTimers({});
		expect(mock).toHaveBeenCalledTimes(3);
		expect(String(mock.mock.calls[1]![0])).toBe(
			'https://api.runsignup.com/rest/v2/auth/refresh-token.json',
		);
		const headers = new Headers(mock.mock.calls[2]![1]?.headers);
		expect(headers.get('Authorization')).toBe('Bearer next');
		expect(await app.runsignup.keys.get_refresh_token()).toBe('rotated');
	} finally {
		db.cleanup();
	}
});

it('sends a refused change once more with a new token', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'runsignup', 'default');
		const app = createCorsair({
			plugins: [runsignup({ authType: 'oauth_2' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await app.keys.runsignup.issue_new_dek();
		await app.keys.runsignup.set_client_id('client');
		await app.keys.runsignup.set_client_secret('private');
		await app.runsignup.keys.issue_new_dek();
		await app.runsignup.keys.set_access_token('old');
		await app.runsignup.keys.set_refresh_token('first');
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					error: { error_code: 6, error_msg: 'Key authentication failed' },
				}),
			)
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'next',
					refresh_token: 'rotated',
					expires_in: 7200,
				}),
			)
			.mockResolvedValueOnce(Response.json({ success: 'T' }));
		await app.runsignup.api.resultSets.hide({
			race_id: 1,
			event_id: 2,
			individual_result_set_id: 3,
		});
		expect(mock).toHaveBeenCalledTimes(3);
		expect(String(mock.mock.calls[1]![0])).toBe(
			'https://api.runsignup.com/rest/v2/auth/refresh-token.json',
		);
		const headers = new Headers(mock.mock.calls[2]![1]?.headers);
		expect(headers.get('Authorization')).toBe('Bearer next');
		expect(await app.runsignup.keys.get_refresh_token()).toBe('rotated');
	} finally {
		db.cleanup();
	}
});

const account = {
	tenantId: 'default',
	hasExplicitAccount: false,
	hub: {
		apiUrl: 'https://hub.test',
		projectApiKey: 'fixture',
		signingSecret: 'fixture',
	},
	keys: {
		get_integration_credentials: async () => ({
			client_id: null,
			client_secret: null,
		}),
		get_access_token: async () => 'granted',
		get_refresh_token: async () => null,
		get_expires_at: async () => null,
	},
};

it.each(['managed', 'oauth_2'] as const)(
	'takes the stored token of a %s sign-in, never a key from the options',
	async (authType) => {
		const plugin = runsignup({ authType, callerToken: 'caller' });
		const build = (ctx: object) =>
			plugin.keyBuilder!({ ...account, authType, ...ctx } as never, 'endpoint');
		expect(JSON.parse(await build({}))).toEqual({
			token: 'granted',
			lane: 'default',
		});
		await expect(build({ keys: undefined })).rejects.toThrow();
		await expect(build({ authType: 'api_key' })).rejects.toThrow();
	},
);
