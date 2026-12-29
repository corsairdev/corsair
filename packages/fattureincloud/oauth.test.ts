import { randomBytes } from 'node:crypto';
import { EventEmitter } from 'node:events';
import * as https from 'node:https';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { fattureincloud } from './index';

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
		fattureincloud({ authType: 'oauth_2' }).oauthConfig!,
		'https://example.org/cb',
	);
	expect(tokens.access_token).toBe('access');
	expect(mock).toHaveBeenCalledWith(
		expect.objectContaining({
			hostname: 'api-v2.fattureincloud.it',
			path: '/oauth/token',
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
			await createIntegrationAndAccount(db.db, 'fattureincloud', 'default');
			const client = createCorsair({
				plugins: [fattureincloud({ authType, ...{ key: 'ignored' } })],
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
			const app = client.keys.fattureincloud;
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
			const account = client.fattureincloud;
			await account.keys.issue_new_dek();
			await account.keys.set_access_token('previous');
			await account.keys.set_refresh_token('original');
			await account.keys.set_expires_at(String(Date.now() + 3600000));
			expect(await client.manage.connectionStatus.get()).toMatchObject({
				fattureincloud: 'connected',
			});
			const seen: string[] = [];
			const tokenUrl =
				authType === 'managed'
					? 'https://hub.test/oauth/refresh'
					: 'https://api-v2.fattureincloud.it/oauth/token';
			jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
				if (String(url) === tokenUrl) {
					seen.push('refresh');
					if (authType === 'oauth_2') {
						expect(
							new URLSearchParams(String(init?.body)).get('refresh_token'),
						).toBe('original');
						expect(
							new URLSearchParams(String(init?.body)).get('client_secret'),
						).toBe('secret');
					}
					return Response.json({
						access_token: 'next',
						refresh_token: 'rotated',
						expires_in: 3600,
					});
				}
				if (String(url) === 'https://api-v2.fattureincloud.it/user/companies') {
					seen.push(new Headers(init?.headers).get('authorization') ?? '');
					return seen.length === 1
						? Response.json({}, { status: 401 })
						: Response.json({
								data: {
									companies: [
										{
											id: 12345,
											name: 'Studio Commercialista',
											tax_code: 'ABCSFN94T17A794K',
											vat_number: 3881520161,
											type: 'accountant',
											access_token:
												'4ff5f0fe5abcd1d7157fa13ca72ab62b6183db0667a576a0e19164801c18c4f7362a848fa32dbb8c3a3f94c34f3df95',
											connection_id: 94566,
											controlled_companies: [
												{
													id: 12246,
													name: 'Studio Commercialista',
													tax_code: 'ABCSFN94T17A794K',
													vat_number: 3881520161,
													type: 'company',
													access_token:
														'4ff5f0fe5abcdf1d7157fa13ca72ab62b6183db0667a576a0e19164801c18c4f7362a848fa32dbb8c3a3f94c34f3df95',
													connection_id: 94566,
													controlled_companies: [],
													fic: true,
													dic: true,
													fic_plan: 'premium_plus',
													fic_license_expire: '2021-12-31',
													permissions: {
														fic_situation: 'write',
														fic_clients: 'write',
														fic_suppliers: 'write',
														fic_products: 'write',
														fic_issued_documents: 'write',
														fic_received_documents: 'write',
														fic_receipts: 'write',
														fic_calendar: 'write',
														fic_archive: 'write',
														fic_taxes: 'write',
														fic_stock: 'write',
														fic_cashbook: 'write',
														fic_settings: 'write',
														fic_emails: 'write',
														dic_employees: 'write',
														dic_timesheet: 'write',
														dic_settings: 'write',
													},
												},
												{
													id: 12347,
													name: 'Mario Rossi SRL',
													tax_code: '57398280214',
													type: 'company',
													access_token:
														'86690c98be13592e78b763c52fab2ba0c22faa118708ca5273da2b4dcdc7ad1234517107266d463fd9ae424a78c16cde',
													connection_id: 94566,
													controlled_companies: [],
													fic: true,
													dic: false,
													fic_plan: 'trial',
													fic_license_expire: '2021-12-31',
													permissions: {
														fic_situation: 'write',
														fic_clients: 'write',
														fic_suppliers: 'write',
														fic_products: 'write',
														fic_issued_documents: 'write',
														fic_received_documents: 'write',
														fic_receipts: 'write',
														fic_calendar: 'write',
														fic_archive: 'write',
														fic_taxes: 'write',
														fic_stock: 'write',
														fic_cashbook: 'write',
														fic_settings: 'write',
														fic_emails: 'write',
														dic_employees: 'none',
														dic_timesheet: 'none',
														dic_settings: 'none',
													},
												},
											],
										},
									],
								},
							});
				}
				return Response.json({});
			});
			await account.api.user.listCompanies({});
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
			plugins: [fattureincloud({ authType, ...{ key: 'ignored' } })],
		});
		await expect(app.fattureincloud.api.user.listCompanies({})).rejects.toThrow(
			'auth-missing',
		);
	},
);

it.each(['oauth_2', 'managed'] as const)(
	'uses a hub-stored %s grant without local app credentials',
	async (authType) => {
		const plugin = fattureincloud({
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
