import { EventEmitter } from 'node:events';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { onepagecrm } from './index';

const options = { userId: '5417f8291da41712270a0042' } as const;
afterEach(() => {
	jest.restoreAllMocks();
});
it('exchanges an authorization code at the configured endpoint', async () => {
	const config = onepagecrm({ ...options, authType: 'oauth_2' }).oauthConfig!;
	expect(config.tokenUrl).toBe('https://secure.onepagecrm.com/oauth/token');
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
	const plugin = onepagecrm({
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
		await createIntegrationAndAccount(db.db, 'onepagecrm', 'default');
		const app = createCorsair({
			plugins: [onepagecrm({ ...options, authType: 'oauth_2' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await app.keys.onepagecrm.issue_new_dek();
		await app.keys.onepagecrm.set_client_id('client');
		await app.keys.onepagecrm.set_client_secret('private');
		await app.onepagecrm.keys.issue_new_dek();

		await app.onepagecrm.keys.set_access_token('old');
		await app.onepagecrm.keys.set_refresh_token('first');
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
					status: 0,
					message: 'OK',
					timestamp: 1528373119,
					data: [
						{
							user: {
								id: '5aba31e99007ba0f570c12f7',
								first_name: 'Jane',
								last_name: 'Doe',
								email: 'jane.doe@example.com',
								company_name: 'Big Company Inc.',
								account_rights: [
									'activity',
									'edit_target',
									'pipeline',
									'export',
									'private_contacts',
								],
								photo_url: 'https://{foo.bar}/jane-doe.jpg',
								country_code: 'IE',
								bcc_email: '5abg31e93007ba0f470c92q6@users.onepagecrm.com',
								google_contacts_email: 'jane.doe@example.com',
							},
						},
					],
				}),
			);
		await app.onepagecrm.api.users.list({});
		expect(fetchSpy).toHaveBeenCalledTimes(3);
		expect(String(fetchSpy.mock.calls[1]![0])).toBe(
			'https://secure.onepagecrm.com/oauth/token',
		);
		expect(
			new Headers(fetchSpy.mock.calls[2]![1]?.headers).get('Authorization'),
		).toBe('Bearer next');
		expect(await app.onepagecrm.keys.get_refresh_token()).toBe('rotated');
	} finally {
		db.cleanup();
	}
});
it('renews the sign-in for a refused change too, and sends it once more', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'onepagecrm', 'default');
		const app = createCorsair({
			plugins: [onepagecrm({ ...options, authType: 'oauth_2' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await app.keys.onepagecrm.issue_new_dek();
		await app.keys.onepagecrm.set_client_id('client');
		await app.keys.onepagecrm.set_client_secret('private');
		await app.onepagecrm.keys.issue_new_dek();

		await app.onepagecrm.keys.set_access_token('old');
		await app.onepagecrm.keys.set_refresh_token('first');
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
					status: 0,
					message: 'OK',
					timestamp: 1528373119,
					data: {
						user: {
							id: '5aba31e99007ba0f570c12f7',
							first_name: 'Jane',
							last_name: 'Doe',
							email: 'jane.doe@example.com',
							company_name: 'Big Company Inc.',
							account_rights: [
								'activity',
								'edit_target',
								'pipeline',
								'export',
								'private_contacts',
							],
							photo_url: 'https://{foo.bar}/jane-doe.jpg',
							country_code: 'IE',
							bcc_email: '5abg31e93007ba0f470c92q6@users.onepagecrm.com',
							google_contacts_email: 'jane.doe@example.com',
						},
					},
				}),
			);
		await app.onepagecrm.api.users.update({
			user_id: '1201',
			body: { first_name: 'Jane' },
		});
		expect(fetchSpy).toHaveBeenCalledTimes(3);
		expect(String(fetchSpy.mock.calls[1]![0])).toBe(
			'https://secure.onepagecrm.com/oauth/token',
		);
		expect(
			new Headers(fetchSpy.mock.calls[2]![1]?.headers).get('Authorization'),
		).toBe('Bearer next');
		expect(await app.onepagecrm.keys.get_refresh_token()).toBe('rotated');
	} finally {
		db.cleanup();
	}
});

it('uses a Hub-backed customer grant without local client credentials', async () => {
	const plugin = onepagecrm({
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
