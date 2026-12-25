import { EventEmitter } from 'node:events';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { lofty } from './index';

const options = {} as const;
afterEach(() => {
	jest.restoreAllMocks();
});
it('exchanges an authorization code at the configured endpoint', async () => {
	const config = lofty({ ...options, authType: 'oauth_2' }).oauthConfig!;
	expect(config.tokenUrl).toBe(
		'https://crm.lofty.com/api/user-web/oauth/token',
	);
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
	const plugin = lofty({
		...options,
		authType: 'managed',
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
		await createIntegrationAndAccount(db.db, 'lofty', 'default');
		const app = createCorsair({
			plugins: [lofty({ ...options, authType: 'oauth_2' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await app.keys.lofty.issue_new_dek();
		await app.keys.lofty.set_client_id('client');
		await app.keys.lofty.set_client_secret('private');
		await app.lofty.keys.issue_new_dek();

		await app.lofty.keys.set_access_token('old');
		await app.lofty.keys.set_refresh_token('first');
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
					id: 11,
					teamId: 12345,
					invitorUserId: 100001,
					memberUserId: 100234,
					role: 0,
					roleName: 'Agent',
					firstLetter: 'A',
					email: 'alice@example.com',
					firstName: 'Alice',
					lastName: 'Johnson',
					phoneNumber: '+14155550199',
					status: 1,
					virtualNumber: '+14155550100',
					newLeadCount: 5,
					assignedLeadCount: 42,
					isAdmin: false,
					agentInfo: {
						licenseId: '1201',
						position: 'Smith',
						companyName: 'Smith',
						companyAddress: 'Smith',
						agentPid: 'Smith',
						licenses: [{ label: 'CA DRE#', value: '01234567' }],
						mlsAgentId: '1201',
					},
					timeZoneId: 'America/Los_Angeles',
					groupId: 12345,
					groupName: 'North Austin Office',
					group: {
						id: 1201,
						teamId: 1201,
						parentId: 1201,
						websiteOwnerId: 1201,
						name: 'Smith',
						type: 3,
						phone: '+14155550123',
						phoneCode: '+14155550123',
						phoneCountry: '+14155550123',
						email: 'ana@example.com',
						city: 'Smith',
						state: 'Smith',
						zipcode: 'Smith',
						streetAddress: 'Smith',
						webSiteUrl: 'https://example.com/a',
						createTime: '2026-05-04T15:00:00Z',
						updateTime: '2026-05-04T15:00:00Z',
						path: 'Smith',
						showInSite: false,
						defaultFlag: false,
						allowManageSub: false,
						agentCount: 3,
						boundNumber: 'Smith',
						status: 'ACTIVE',
						layer: 3,
						childPath: 'Smith',
						creatorId: 1201,
						payerId: 1201,
						chargePlanServiceId: '1201',
						image: 'Smith',
						unit: false,
						notUnit: false,
					},
					accountStatus: 'Smith',
					accountType: 'normal',
					headUrl: 'https://cdn.example.com/avatar/100234.jpg',
				}),
			);
		await app.lofty.api.users.current({});
		expect(fetchSpy).toHaveBeenCalledTimes(3);
		expect(String(fetchSpy.mock.calls[1]![0])).toBe(
			'https://crm.lofty.com/api/user-web/oauth/token',
		);
		expect(
			new Headers(fetchSpy.mock.calls[2]![1]?.headers).get('Authorization'),
		).toBe('Bearer next');
		expect(await app.lofty.keys.get_refresh_token()).toBe('rotated');
	} finally {
		db.cleanup();
	}
});
it('renews the sign-in for a refused change too, and sends it once more', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'lofty', 'default');
		const app = createCorsair({
			plugins: [lofty({ ...options, authType: 'oauth_2' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await app.keys.lofty.issue_new_dek();
		await app.keys.lofty.set_client_id('client');
		await app.keys.lofty.set_client_secret('private');
		await app.lofty.keys.issue_new_dek();

		await app.lofty.keys.set_access_token('old');
		await app.lofty.keys.set_refresh_token('first');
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
				Response.json({ code: 0, message: 'success', data: {} }),
			);
		await app.lofty.api.organization.updateCompany({
			body: { name: 'Lofty Realty Group' },
		});
		expect(fetchSpy).toHaveBeenCalledTimes(3);
		expect(String(fetchSpy.mock.calls[1]![0])).toBe(
			'https://crm.lofty.com/api/user-web/oauth/token',
		);
		expect(
			new Headers(fetchSpy.mock.calls[2]![1]?.headers).get('Authorization'),
		).toBe('Bearer next');
		expect(await app.lofty.keys.get_refresh_token()).toBe('rotated');
	} finally {
		db.cleanup();
	}
});

it('uses a Hub-backed customer grant without local client credentials', async () => {
	const plugin = lofty({
		...options,
		authType: 'oauth_2',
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
