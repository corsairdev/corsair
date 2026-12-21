import {
	createAccountKeyManager,
	createCorsair,
	createIntegrationKeyManager,
} from '../core';
import { getOAuthAccessToken } from '../core/auth/oauth-access';
import { getPluginAuthStatus } from '../core/auth/plugin-auth-status';
import type { CorsairPlugin } from '../core/plugins';
import { getCorsairInternal } from '../core/utils/corsair-instance';
import { processManagedOAuthDelivery } from '../hub/managed-oauth';
import { signDeliveryEnvelope } from '../hub/signing/envelope';
import { setupCorsair } from '../setup';
import { processCorsair } from '../tunnel';
import { createTestDatabase } from './setup-db';

jest.mock('../hub/report-connection-status', () => ({
	...jest.requireActual('../hub/report-connection-status'),
	reportPluginConnectionStatus: jest.fn().mockResolvedValue(undefined),
}));

const kek = 'test-kek-with-at-least-32-characters!!';
const signingSecret = 'csec_account_oauth';
const plugin = {
	id: 'sample',
	options: { authType: 'oauth_2' },
	authConfig: { oauth_2: { account: ['region'] } },
} as unknown as CorsairPlugin;
const tenantId = 't1';
const grant = (id: string) => ({
	plugin: plugin.id,
	tenantId,
	authType: 'oauth_2' as const,
	account: { id },
	accountClient: { clientId: 'app-' + id, clientSecret: 'secret-' + id },
	accessToken: 'access-' + id,
	refreshToken: 'refresh-' + id,
	expiresIn: 30,
	providerData: { region: 'eu' },
});
const opts = {
	plugin: plugin.id,
	tokenUrl: 'https://provider.test/token',
	tokenAuthMethod: 'body' as const,
};

describe('account-owned OAuth clients', () => {
	const fetchBefore = global.fetch;
	let env: ReturnType<typeof createTestDatabase>;
	let corsair: ReturnType<typeof createCorsair>;
	const db = () => getCorsairInternal(corsair).database!;
	const keys = (ref: string) =>
		createAccountKeyManager({
			authType: 'oauth_2',
			integrationName: plugin.id,
			tenantId,
			kek,
			database: db(),
			extraAccountFields: ['region'],
			account: { ref },
		});
	beforeEach(async () => {
		env = createTestDatabase();
		corsair = createCorsair({
			plugins: [plugin],
			database: env.db,
			kek,
			multiTenancy: true,
			multiAccount: true,
		});
		db().isPg = false;
		await setupCorsair(corsair, { tenantId });
	});
	afterEach(() => {
		global.fetch = fetchBefore;
		env.cleanup();
	});

	it('files a signed grant with its account and leaves the environment client alone', async () => {
		const request = signDeliveryEnvelope({
			projectId: 'test',
			signingSecret,
			type: 'oauth.tokens',
			payload: grant('a'),
		});
		expect(
			(await processCorsair(corsair, request, { signingSecret })).status,
		).toBe('ok');
		expect(
			await getPluginAuthStatus(getCorsairInternal(corsair), plugin, tenantId),
		).toMatchObject({ connected: true, status: 'ready' });
		const integration = createIntegrationKeyManager({
			authType: 'oauth_2',
			integrationName: plugin.id,
			kek,
			database: db(),
		});
		expect(await integration.get_client_secret()).toBeNull();
		const rows = await db()
			.db.selectFrom('corsair_accounts')
			.selectAll()
			.execute();
		expect(JSON.stringify(rows)).not.toContain('secret-a');
		await processManagedOAuthDelivery(corsair, grant('b'));
		expect(await keys('a').get_integration_credentials()).toMatchObject({
			client_id: 'app-a',
			client_secret: 'secret-a',
		});
		expect(await keys('b').get_integration_credentials()).toMatchObject({
			client_id: 'app-b',
			client_secret: 'secret-b',
		});
		expect(
			await (
				keys('a') as unknown as { get_region(): Promise<string> }
			).get_region(),
		).toBe('eu');
	});

	it('uses the normal single-flight refresh and keeps the rotated token on the right account', async () => {
		await processManagedOAuthDelivery(corsair, grant('a'));
		await processManagedOAuthDelivery(corsair, grant('b'));
		const sent: URLSearchParams[] = [];
		global.fetch = async (_url, init) => {
			expect(init?.redirect).toBe('error');
			sent.push(new URLSearchParams(String(init?.body)));
			return Response.json({
				access_token: 'fresh',
				refresh_token: 'next',
				expires_in: 3600,
			});
		};
		const read = () => getOAuthAccessToken({ keys: keys('a'), tenantId }, opts);
		expect(await Promise.all([read(), read()])).toEqual(['fresh', 'fresh']);
		expect(await read()).toBe('fresh');
		expect(sent).toHaveLength(1);
		expect(Object.fromEntries(sent[0]!)).toMatchObject({
			client_id: 'app-a',
			client_secret: 'secret-a',
			refresh_token: 'refresh-a',
		});
		expect(await keys('a').get_refresh_token()).toBe('next');
		expect(await keys('b').get_refresh_token()).toBe('refresh-b');
	});

	it('refuses partial or managed imports before changing a working grant', async () => {
		await processManagedOAuthDelivery(corsair, grant('a'));
		for (const change of [
			{ refreshToken: '' },
			{ accountClient: { clientId: 'b', clientSecret: '' } },
			{ authType: 'managed' as const },
		]) {
			await expect(
				processManagedOAuthDelivery(corsair, {
					...grant('a'),
					accessToken: 'wrong',
					...change,
				}),
			).rejects.toMatchObject({ code: 'invalid_account_client' });
		}
		expect(await keys('a').get_access_token()).toBe('access-a');
	});

	it('a redirect sign-in removes the account override and its old refresh token', async () => {
		await processManagedOAuthDelivery(corsair, grant('a'));
		await processManagedOAuthDelivery(corsair, {
			...grant('a'),
			accountClient: undefined,
			refreshToken: undefined,
			expiresIn: undefined,
			providerData: { __oauth_client_secret: 'untrusted' },
		});
		expect(
			(await keys('a').get_integration_credentials()).client_secret,
		).toBeNull();
		expect(await keys('a').get_refresh_token()).toBeNull();
		expect(await keys('a').get_expires_at()).toBeNull();
	});

	it('a refresh finishing after a replacement cannot write over it', async () => {
		await processManagedOAuthDelivery(corsair, grant('a'));
		global.fetch = async () => {
			await processManagedOAuthDelivery(corsair, {
				...grant('b'),
				account: { id: 'a' },
			});
			return Response.json({ access_token: 'late', refresh_token: 'late' });
		};
		await expect(
			getOAuthAccessToken({ keys: keys('a'), tenantId }, opts),
		).rejects.toThrow('changed during refresh');
		expect(await keys('a').get_refresh_token()).toBe('refresh-b');
		expect((await keys('a').get_integration_credentials()).client_secret).toBe(
			'secret-b',
		);
	});
});
