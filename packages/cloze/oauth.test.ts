import { EventEmitter } from 'node:events';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { cloze } from './index';

const options = {} as const;
afterEach(() => {
	jest.restoreAllMocks();
});
it('exchanges an authorization code at the configured endpoint', async () => {
	const config = cloze({ ...options, authType: 'oauth_2' }).oauthConfig!;
	expect(config.tokenUrl).toBe('https://www.cloze.com/oauth/token');
	const write = jest.fn();
	const request = jest.spyOn(
		require('node:https') as typeof import('node:https'),
		'request',
	);
	request.mockImplementation(((
		opts: object,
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
		// The fixture harness exercises heterogeneous operation types and malformed payloads.
	}) as unknown as typeof import('node:https').request);
	expect(
		await exchangeCodeForTokens(
			'example',
			'client',
			'private',
			config,
			'https://example.org/callback',
			'verifier',
		),
	).toMatchObject({ access_token: 'issued' });
	expect(write.mock.calls[0]![0]).toContain('grant_type=authorization_code');
});
it('keeps managed connections separate from options', async () => {
	const plugin = cloze({
		...options,
		authType: 'managed',
		key: 'ignored',
	});
	const ctx = {
		authType: 'managed',
		tenantId: 'default',
		hasExplicitAccount: false,
		hub: {
			apiUrl: 'https://hub.test',
			projectApiKey: 'fixture',
			signingSecret: 'fixture',
		},
		keys: {
			get_access_token: async () => 'managed',
			get_refresh_token: async () => null,
			get_expires_at: async () => null,
		},
	};
	const value = await plugin.keyBuilder!(ctx as never, 'endpoint');
	expect(JSON.parse(value)).toMatchObject({ token: 'managed' });
	await expect(
		plugin.keyBuilder!({ ...ctx, keys: undefined } as never, 'endpoint'),
	).rejects.toThrow();
});
it('retries one refused request, saving the rotated refresh token', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'cloze', 'default');
		const app = createCorsair({
			plugins: [cloze({ ...options, authType: 'oauth_2' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await app.keys.cloze.issue_new_dek();
		await app.keys.cloze.set_client_id('client');
		await app.keys.cloze.set_client_secret('private');
		await app.cloze.keys.issue_new_dek();

		await app.cloze.keys.set_access_token('old');
		await app.cloze.keys.set_refresh_token('first');
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 401 }))
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'next',
					refresh_token: 'rotated',
					expires_in: 3600,
				}),
			)
			.mockResolvedValueOnce(
				Response.json({
					errorcode: 0,
					profile: {
						email: 'someone@company.com',
						name: 'John Q. Public',
						first: 'John',
						last: 'Public',
						country: 'US',
					},
				}),
			);
		await app.cloze.api.account.getProfile({});
		expect(fetchSpy).toHaveBeenCalledTimes(3);
		expect(String(fetchSpy.mock.calls[1]![0])).toBe(
			'https://www.cloze.com/oauth/token',
		);
		expect(
			new Headers(fetchSpy.mock.calls[2]![1]?.headers).get('Authorization'),
		).toBe('Bearer next');
		expect(await app.cloze.keys.get_refresh_token()).toBe('rotated');
	} finally {
		db.cleanup();
	}
});
it('renews the sign-in for a refused change too, and sends it once more', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'cloze', 'default');
		const app = createCorsair({
			plugins: [cloze({ ...options, authType: 'oauth_2' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await app.keys.cloze.issue_new_dek();
		await app.keys.cloze.set_client_id('client');
		await app.keys.cloze.set_client_secret('private');
		await app.cloze.keys.issue_new_dek();

		await app.cloze.keys.set_access_token('old');
		await app.cloze.keys.set_refresh_token('first');
		const fetchSpy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 401 }))
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'next',
					refresh_token: 'rotated',
					expires_in: 3600,
				}),
			)
			.mockResolvedValueOnce(Response.json({ errorcode: 0 }));
		await app.cloze.api.people.create({
			body: {
				name: 'Lucy Gregorian',
				headline: 'Senior VP at Lucid Marketing',
				stage: 'lead',
				segment: 'customer',
				emails: [{ value: 'lucyg@lucidmarketing.com', work: true }],
				customFields: [
					{ id: 'lead-source', type: 'keywords', value: 'hubspot' },
				],
			},
		});
		expect(fetchSpy).toHaveBeenCalledTimes(3);
		expect(String(fetchSpy.mock.calls[1]![0])).toBe(
			'https://www.cloze.com/oauth/token',
		);
		expect(
			new Headers(fetchSpy.mock.calls[2]![1]?.headers).get('Authorization'),
		).toBe('Bearer next');
		expect(await app.cloze.keys.get_refresh_token()).toBe('rotated');
	} finally {
		db.cleanup();
	}
});

it('uses a Hub-backed customer grant without local client credentials', async () => {
	const plugin = cloze({
		...options,
		authType: 'oauth_2',
		key: 'ignored',
	});
	const ctx = {
		authType: 'oauth_2',
		tenantId: 'default',
		hasExplicitAccount: true,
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
			get_access_token: async () => 'account-token',
			get_refresh_token: async () => null,
			get_expires_at: async () => null,
		},
	};
	const value = await plugin.keyBuilder!(ctx as never, 'endpoint');
	expect(JSON.parse(value)).toMatchObject({
		token: 'account-token',
	});
});
