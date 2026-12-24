import { randomBytes } from 'node:crypto';
import { EventEmitter } from 'node:events';
import * as https from 'node:https';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { teamup } from './index';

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
		teamup({ authType: 'oauth_2' }).oauthConfig!,
		'https://example.org/cb',
	);
	expect(tokens.access_token).toBe('access');
	expect(mock).toHaveBeenCalledWith(
		expect.objectContaining({
			hostname: 'goteamup.com',
			path: '/api/v2/auth/oauth/token',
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
	'renews %s once after 401 and saves the replacement',
	async (authType) => {
		const db = createTestDatabase();
		jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({}));
		try {
			await createIntegrationAndAccount(db.db, 'teamup', 'default');
			const client = createCorsair({
				plugins: [teamup({ authType, ...{ key: 'ignored' } })],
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
			const app = client.keys.teamup;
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
			const account = client.teamup;
			await account.keys.issue_new_dek();
			await account.keys.set_access_token('previous');
			await account.keys.set_refresh_token('original');
			await account.keys.set_expires_at(String(Date.now() + 3600000));
			expect(await client.manage.connectionStatus.get()).toMatchObject({
				teamup: 'connected',
			});
			const seen: string[] = [];
			const tokenUrl =
				authType === 'managed'
					? 'https://hub.test/oauth/refresh'
					: 'https://goteamup.com/api/v2/auth/refresh_access_token';
			jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
				if (String(url) === tokenUrl) {
					seen.push('refresh');
					if (authType === 'oauth_2') {
						expect(JSON.parse(String(init?.body))).toMatchObject({
							refresh_token: 'original',
						});
						expect(new Headers(init?.headers).get('Content-Type')).toContain(
							'json',
						);
					}
					return Response.json({
						access_token: 'next',
						refresh_token: 'rotated',
						expires_in: 3600,
					});
				}
				if (
					String(url) ===
					'https://goteamup.com/api/v2/providers?page=1&page_size=1'
				) {
					seen.push(new Headers(init?.headers).get('authorization') ?? '');
					return seen.length === 1
						? Response.json({}, { status: 401 })
						: Response.json({
								count: 123,
								next: 'http://api.example.org/accounts/?page=4',
								previous: 'http://api.example.org/accounts/?page=2',
								results: [
									{
										id: 1,
										object: 'provider',
										name: 'sample',
										description: 'sample',
										logo: {
											id: 13314,
											url: 'https://example.org/page',
											original_width: 64,
											original_height: 64,
										},
										country: 'sample',
										currency: {
											iso_currency_code: 'sample',
											symbol: 'sample',
											position: 'before',
										},
										is_marketing_preference_on_customer_forms: true,
										icalendar_links: {
											link: 'https://example.org/page',
											webcal_url: 'https://example.org/page',
											integrations: [],
										},
										contact_info: { email: 'sample', phone_number: 'sample' },
										default_registration_settings: {
											registrations_open_interval: 'sample',
											registrations_close_interval: 'sample',
											cancellation_notice_interval: 'sample',
										},
										registration_settings: {
											late_cancellation_note: 'sample',
											max_daily_registrations_per_customer: 1,
											max_daily_waitlists_per_customer: 1,
										},
										address: {
											street: 'sample',
											street_secondary: 'sample',
											city: 'sample',
											region: 'sample',
											postal_code: 'sample',
											country: 'sample',
											timezone: 'sample',
										},
									},
								],
								page: 1,
								page_size: 100,
							});
				}
				return Response.json({});
			});
			await account.api.businesses.list({ page: 1, page_size: 1 });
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
			plugins: [teamup({ authType, ...{ key: 'ignored' } })],
		});
		await expect(
			app.teamup.api.businesses.list({ page: 1, page_size: 1 }),
		).rejects.toThrow('auth-missing');
	},
);

it.each(['oauth_2', 'managed'] as const)(
	'uses a hub-stored %s grant without local app credentials',
	async (authType) => {
		const plugin = teamup({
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
		expect(key).toBe('hub-access');
	},
);
