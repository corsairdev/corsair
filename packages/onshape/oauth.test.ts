import { randomBytes } from 'node:crypto';
import { EventEmitter } from 'node:events';
import * as https from 'node:https';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { onshape } from './index';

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
		onshape({ authType: 'oauth_2' }).oauthConfig!,
		'https://example.org/cb',
	);
	expect(tokens.access_token).toBe('access');
	expect(mock).toHaveBeenCalledWith(
		expect.objectContaining({
			hostname: 'oauth.onshape.com',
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
			await createIntegrationAndAccount(db.db, 'onshape', 'default');
			const client = createCorsair({
				plugins: [onshape({ authType, ...{ key: 'ignored' } })],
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
			const app = client.keys.onshape;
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
			const account = client.onshape;
			await account.keys.issue_new_dek();
			await account.keys.set_access_token('previous');
			await account.keys.set_refresh_token('original');
			await account.keys.set_expires_at(String(Date.now() + 3600000));
			expect(await client.manage.connectionStatus.get()).toMatchObject({
				onshape: 'connected',
			});
			const seen: string[] = [];
			const tokenUrl =
				authType === 'managed'
					? 'https://hub.test/oauth/refresh'
					: 'https://oauth.onshape.com/oauth/token';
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
				if (
					String(url) === 'https://cad.onshape.com/api/v17/users/sessioninfo'
				) {
					seen.push(new Headers(init?.headers).get('authorization') ?? '');
					return seen.length === 1
						? Response.json({}, { status: 401 })
						: Response.json({
								href: 'https://example.org/page',
								id: 'a1b2c3',
								name: 'Acme',
								viewRef: 'https://example.org/page',
								image: 'Image',
								isOnshapeSupport: true,
								state: 1,
								jsonType: 'Json type',
								documentationName: 'Documentation name',
								email: 'jane.doe@example.com',
								firstName: 'First name',
								lastName: 'Last name',
								canMakePersonalCopies: true,
								company: {
									admin: true,
									awsCmkKmsArn: 'Aws cmk kms arn',
									description: 'Made by hand in small runs',
									domainPrefix: 'acme',
									enterpriseBaseUrl: 'Enterprise base url',
									enterpriseSubtype: 1,
									href: 'https://example.org/page',
									id: 'a1b2c3',
									image: 'Image',
									name: 'Acme',
									noPublicDocuments: true,
									ownerId: 'a1b2c3',
									secondaryDomainPrefixes: ['Secondary domain prefixes'],
									state: 0,
									type: 1,
									viewRef: 'https://example.org/page',
								},
								companyUserState: 0,
								confirmationRequested: true,
								documentationNameOverride: 'Documentation name override',
								globalPermissions: {
									accessReports: true,
									adminEnterprise: true,
									allowAccessToPublicLibraries: true,
									allowAppStoreAccess: true,
									allowManagingPublicLibraries: true,
									allowPublicDocumentsAccess: true,
									approveReleases: true,
									branchLockPermissions: true,
									createDocumentsInRoot: true,
									createProject: true,
									createReleases: true,
									createTasks: true,
									deletePermanently: true,
									enableLabs: true,
									exportFiles: true,
									importFiles: true,
									makePersonalCopies: true,
									manageGuestUsers: true,
									manageNonGeometricItems: true,
									manageRbac: true,
									manageStandardContentMetadata: true,
									manageUsers: true,
									manageWorkflows: true,
									shareForAnonymousAccess: true,
									transferDocumentsFromEnterprise: true,
									useRevisionTools: true,
								},
								invitationState: 0,
								isExternal: true,
								isGuest: true,
								isLight: true,
								lastLoginTime: '2026-01-15T09:00:00Z',
								personalMessageAllowed: true,
								scheduledRemovalDate: '2026-01-15T09:00:00Z',
								showOffBoardingNotification: true,
								source: 1,
								clientId: 'a1b2c3',
								companyPlan: true,
								oauth2Scopes: 1,
								planGroup: 'Plan group',
								role: 1,
								roles: ['ANONYMOUS'],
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
			plugins: [onshape({ authType, ...{ key: 'ignored' } })],
		});
		await expect(app.onshape.api.account.get({})).rejects.toThrow(
			'auth-missing',
		);
	},
);

it.each(['oauth_2', 'managed'] as const)(
	'uses a hub-stored %s grant without local app credentials',
	async (authType) => {
		const plugin = onshape({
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
