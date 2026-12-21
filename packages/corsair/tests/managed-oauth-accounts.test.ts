import { sql } from 'kysely';
import { createAccountKeyManager, createCorsair } from '../core';
import * as accounts from '../core/account-lookup';
import type { CorsairPlugin } from '../core/plugins';
import { getCorsairInternal } from '../core/utils/corsair-instance';
import { registerHubWebhookTenantLink } from '../hub/report-connection-status';
import { signDeliveryEnvelope } from '../hub/signing/envelope';
import { setupCorsair } from '../setup';
import { processCorsair } from '../tunnel';
import { createTestDatabase } from './setup-db';

jest.mock('../hub/report-connection-status', () => ({
	...jest.requireActual('../hub/report-connection-status'),
	registerHubWebhookTenantLink: jest.fn().mockResolvedValue(undefined),
	reportPluginConnectionStatus: jest.fn().mockResolvedValue(undefined),
}));

jest.mock('../oauth/subscribe-report', () => ({
	subscribeAndReport: jest.fn().mockResolvedValue(undefined),
}));

jest.mock('../webhooks/resolve-oauth-tenant-link', () => ({
	resolveOAuthWebhookTenantLink: jest.fn().mockResolvedValue(null),
}));

import {
	ManagedOAuthDeliveryError,
	processManagedOAuthDelivery,
} from '../hub/managed-oauth';
import { subscribeAndReport } from '../oauth/subscribe-report';
import { resolveOAuthWebhookTenantLink } from '../webhooks/resolve-oauth-tenant-link';
import * as tenantLinks from '../webhooks/tenant-links';

const KEK = 'test-kek-with-at-least-32-characters!!';
const SECRET = 'csec_accounts';

const gmail = {
	id: 'gmail',
	options: { authType: 'managed' as const },
	authConfig: { managed: { account: ['team_id'] as const } },
} as unknown as CorsairPlugin;

describe('managed oauth delivery by account identity', () => {
	let env: ReturnType<typeof createTestDatabase>;
	let corsair: ReturnType<typeof createCorsair>;
	beforeEach(async () => {
		jest.clearAllMocks();
		env = createTestDatabase();
		corsair = createCorsair({
			plugins: [gmail],
			database: env.db,
			kek: KEK,
			multiTenancy: true,
			multiAccount: true,
		});
		// A Kysely input is assumed Postgres; the sqlite test DB has no FOR UPDATE.
		getCorsairInternal(corsair).database!.isPg = false;
		await setupCorsair(corsair, { tenantId: 't1' });
	});
	afterEach(() => env?.cleanup?.());

	const database = () => getCorsairInternal(corsair).database!;
	const rows = () =>
		database().db.selectFrom('corsair_accounts').selectAll().execute();
	const km = (ref?: string) =>
		createAccountKeyManager({
			authType: 'managed',
			integrationName: 'gmail',
			tenantId: 't1',
			kek: KEK,
			database: database(),
			extraAccountFields: ['team_id'],
			account: ref ? { ref } : undefined,
		});
	const teamIdOf = (ref: string) =>
		(
			km(ref) as unknown as { get_team_id(): Promise<string | null> }
		).get_team_id();
	const deliver = (
		accessToken: string,
		account?: { id: string; label?: string },
		accounts?: { id: string; label?: string }[],
	) =>
		processManagedOAuthDelivery(corsair, {
			plugin: 'gmail',
			tenantId: 't1',
			accessToken,
			account,
			accounts,
		});

	it('stores the subscription link on the account the delivery is for', async () => {
		await deliver('at-a', { id: 'a', label: 'a@x.com' });
		jest
			.mocked(subscribeAndReport)
			.mockResolvedValueOnce({ linkType: 'team_id', externalId: 'T9' });
		await deliver('at-b', { id: 'b', label: 'b@x.com' });
		expect(await teamIdOf('b')).toBe('T9');
		expect(await teamIdOf('a')).toBeNull();
	});

	it('delivery without account writes the default row', async () => {
		await deliver('at-default');
		expect(await rows()).toHaveLength(1);
		expect(await km().get_access_token()).toBe('at-default');
	});

	it('publishes all managed reconnect credentials in one config update', async () => {
		await deliver('old');
		// Each config update is visible to an independent refresh once committed.
		await sql`CREATE TABLE delivery_writes (id INTEGER PRIMARY KEY)`.execute(
			database().db,
		);
		await sql`CREATE TRIGGER count_delivery AFTER UPDATE OF config ON corsair_accounts
			BEGIN INSERT INTO delivery_writes (id) VALUES (NULL); END`.execute(
			database().db,
		);
		await processManagedOAuthDelivery(corsair, {
			plugin: 'gmail',
			tenantId: 't1',
			accessToken: 'connected',
			refreshToken: 'connected-rt',
			expiresIn: 3600,
			scope: 'read',
		});
		const { rows } = await sql<{
			count: number;
		}>`SELECT COUNT(*) AS count FROM delivery_writes`.execute(database().db);
		expect(rows[0]?.count).toBe(1);
		const stored = km();
		expect(await stored.get_access_token()).toBe('connected');
		expect(await stored.get_refresh_token()).toBe('connected-rt');
		expect(await stored.get_scope()).toBe('read');
		expect(Number(await stored.get_expires_at())).toBeGreaterThan(
			Date.now() / 1000,
		);
	});

	it('does not deliver a grant after a different login takes the selected row', async () => {
		await deliver('first', { id: 'a' });
		const resolve = accounts.resolveAccount;
		const lookup = jest
			.spyOn(accounts, 'resolveAccount')
			.mockImplementationOnce(async (input) => {
				const selected = await resolve(input);
				// Single-account reconnect between the named lookup and the write lock.
				await accounts.upsertAccount({
					database: database(),
					kek: KEK,
					integrationName: 'gmail',
					tenantId: 't1',
					identity: { id: 'b' },
					allowMany: false,
				});
				await processManagedOAuthDelivery(corsair, {
					plugin: 'gmail',
					tenantId: 't1',
					account: { id: 'b' },
					accessToken: 'second',
					refreshToken: 'second-rt',
				});
				return selected;
			});
		try {
			const late = processManagedOAuthDelivery(corsair, {
				plugin: 'gmail',
				tenantId: 't1',
				account: { id: 'a' },
				accessToken: 'late',
				refreshToken: 'late-rt',
			});
			await expect(late).rejects.toThrow('Managed account changed');
			expect(await km('b').get_access_token()).toBe('second');
			expect(await km('b').get_refresh_token()).toBe('second-rt');
		} finally {
			lookup.mockRestore();
		}
	});

	it('a delivery with no account is refused when the tenant has two accounts', async () => {
		await deliver('at-a', { id: 'a' });
		await deliver('at-b', { id: 'b' });
		const err = await deliver('at-none').catch((e) => e);
		expect(err).toBeInstanceOf(ManagedOAuthDeliveryError);
		expect(err.code).toBe('account_required');
		expect(await km('a').get_access_token()).toBe('at-a');
		expect(await km('b').get_access_token()).toBe('at-b');
	});

	it('a delivery with no account still writes the only account', async () => {
		await deliver('at-a', { id: 'a' });
		await deliver('at-next');
		expect(await rows()).toHaveLength(1);
		expect(await km('a').get_access_token()).toBe('at-next');
	});

	it('a delivery with an empty account id is treated as no account', async () => {
		await deliver('at-blank', { id: '  ' });
		expect(await rows()).toHaveLength(1);
		expect(await km().get_access_token()).toBe('at-blank');
		// A sealed blank identity would block adoption and force a second row.
		await deliver('at-a', { id: 'a' });
		expect(await rows()).toHaveLength(1);
	});

	it('two deliveries with different account ids create two rows with separate tokens', async () => {
		await deliver('at-a', { id: 'a', label: 'a@x.com' });
		await deliver('at-b', { id: 'b', label: 'b@x.com' });
		expect(await rows()).toHaveLength(2);
		expect(await km('a').get_access_token()).toBe('at-a');
		expect(await km('b').get_access_token()).toBe('at-b');
	});

	it('the same account id delivered twice updates one row', async () => {
		await deliver('at-1', { id: 'a', label: 'a@x.com' });
		await deliver('at-2', { id: 'a', label: 'a@x.com' });
		expect(await rows()).toHaveLength(1);
		expect(await km('a').get_access_token()).toBe('at-2');
	});

	it('a delivery with an account adopts a legacy ref-less row', async () => {
		await deliver('at-legacy');
		await deliver('at-new', { id: 'a', label: 'a@x.com' });
		expect(await rows()).toHaveLength(1);
		expect(await km('a').get_access_token()).toBe('at-new');
	});

	// An account connected before accounts had names, then a second one added:
	// the hub's list says the unnamed row is the first account, not the new one.
	it('a new account beside an unnamed one is added, and the unnamed one takes its name', async () => {
		await deliver('at-first');
		const both = [
			{ id: 'a', label: 'a@x.com' },
			{ id: 'b', label: 'b@x.com' },
		];
		await deliver('at-second', { id: 'b', label: 'b@x.com' }, both);
		expect(await rows()).toHaveLength(2);
		expect(await km('a').get_access_token()).toBe('at-first');
		expect(await km('b').get_access_token()).toBe('at-second');
	});

	// The hub holds a second account whose delivery never landed: the unnamed
	// row is still the first account's, so reconnecting it keeps that row.
	it('reconnecting the first account adopts the unnamed row even when the hub knows another', async () => {
		await deliver('at-first');
		await deliver('at-first-again', { id: 'a', label: 'a@x.com' }, [
			{ id: 'a', label: 'a@x.com' },
			{ id: 'b', label: 'b@x.com' },
		]);
		expect(await rows()).toHaveLength(1);
		expect(await km('a').get_access_token()).toBe('at-first-again');
	});

	// Setup leaves an empty row; it holds no account, so the delivery takes it.
	it('an empty unnamed row from setup is taken by the delivered account, not named after another', async () => {
		await deliver('at-b', { id: 'b', label: 'b@x.com' }, [
			{ id: 'a', label: 'a@x.com' },
			{ id: 'b', label: 'b@x.com' },
		]);
		expect(await rows()).toHaveLength(1);
		expect(await km('b').get_access_token()).toBe('at-b');
	});

	it('an unnamed row is still adopted when the hub knows only the account being delivered', async () => {
		await deliver('at-legacy');
		await deliver('at-new', { id: 'a', label: 'a@x.com' }, [
			{ id: 'a', label: 'a@x.com' },
		]);
		expect(await rows()).toHaveLength(1);
		expect(await km('a').get_access_token()).toBe('at-new');
	});

	it('a sixth account is refused with ManagedOAuthDeliveryError account_limit and the existing five are untouched', async () => {
		for (const n of [1, 2, 3, 4, 5]) {
			await deliver(`at-${n}`, { id: `id${n}` });
		}
		const err = await deliver('at-6', { id: 'id6' }).catch((e) => e);
		expect(err).toBeInstanceOf(ManagedOAuthDeliveryError);
		expect(err.code).toBe('account_limit');
		expect(await rows()).toHaveLength(5);
		expect(await km('id1').get_access_token()).toBe('at-1');
	});

	it('still tells Hub about the link when the local copy cannot be saved', async () => {
		getCorsairInternal(corsair).hub = {
			apiUrl: 'https://hub.example',
			projectApiKey: 'fixture',
			signingSecret: 'fixture',
		};
		const link = { linkType: 'team_id', externalId: 'T1' };
		jest.mocked(resolveOAuthWebhookTenantLink).mockResolvedValueOnce(link);
		const save = jest
			.spyOn(tenantLinks, 'setWebhookTenantLink')
			.mockRejectedValueOnce(new Error('db down'));
		await deliver('at', { id: 'a' }).finally(() => save.mockRestore());
		expect(registerHubWebhookTenantLink).toHaveBeenCalledWith(
			expect.anything(),
			expect.objectContaining({ link }),
		);
	});

	it.each([
		{ name: 'the refresh token kept', rotations: [undefined] },
		{ name: 'the refresh token rotated', rotations: ['r1'] },
		{ name: 'two rotations', rotations: ['r1', 'r2'] },
		{ name: 'no refresh token in the delivery', rotations: ['r1'], omit: true },
	])(
		'keeps the link when tokens refresh during the lookup ($name)',
		async ({ rotations, omit }) => {
			const send = (accessToken: string, refreshToken?: string) =>
				processManagedOAuthDelivery(corsair, {
					plugin: 'gmail',
					tenantId: 't1',
					accessToken,
					refreshToken,
					account: { id: 'a' },
				});
			if (omit) await send('earlier', 'r0');
			jest
				.mocked(resolveOAuthWebhookTenantLink)
				.mockImplementationOnce(async () => {
					const keys = km('a');
					for (const [i, refresh_token] of rotations.entries())
						await keys.saveManagedTokens!(
							{ access_token: `refreshed-${i}`, refresh_token },
							undefined,
							{
								accountId: await keys.getManagedAccountId!(),
								accessToken: await keys.get_access_token(),
								refreshToken: await keys.get_refresh_token(),
							},
						);
					return { linkType: 'team_id', externalId: 'T1' };
				});
			await send('at', omit ? undefined : 'r0');
			expect(await km('a').get_access_token()).toBe(
				`refreshed-${rotations.length - 1}`,
			);
			expect(await teamIdOf('a')).toBe('T1');
		},
	);

	it('keeps the link when Hub repeats a sign-in and the repeat cannot look it up', async () => {
		jest
			.mocked(resolveOAuthWebhookTenantLink)
			.mockImplementationOnce(async () => {
				await deliver('at', { id: 'a' });
				return { linkType: 'team_id', externalId: 'T1' };
			})
			.mockRejectedValueOnce(new Error('provider down'));
		await deliver('at', { id: 'a' });
		expect(await teamIdOf('a')).toBe('T1');
	});

	it('ignores a late managed webhook lookup after a second delivery', async () => {
		getCorsairInternal(corsair).hub = {
			apiUrl: 'https://hub.example',
			projectApiKey: 'fixture',
			signingSecret: 'fixture',
		};
		const account = { id: 'a' };
		jest
			.mocked(resolveOAuthWebhookTenantLink)
			.mockImplementationOnce(async () => {
				await deliver('at-new', account);
				return { linkType: 'team_id', externalId: 'old' };
			})
			.mockResolvedValueOnce({ linkType: 'team_id', externalId: 'current' });
		await deliver('at-old', account);
		expect(await km('a').get_access_token()).toBe('at-new');
		expect(await teamIdOf('a')).toBe('current');
		expect(registerHubWebhookTenantLink).toHaveBeenCalledTimes(1);
		expect(registerHubWebhookTenantLink).toHaveBeenCalledWith(
			expect.anything(),
			expect.objectContaining({
				link: { linkType: 'team_id', externalId: 'current' },
			}),
		);
	});

	it('the webhook tenant link is stored on the delivered account, not the default', async () => {
		(resolveOAuthWebhookTenantLink as jest.Mock).mockImplementation(
			async (_plugins, _id, tokens) => ({
				linkType: 'team_id',
				externalId: `T-${tokens.access_token}`,
			}),
		);
		await deliver('at-a', { id: 'a' });
		await deliver('at-b', { id: 'b' });
		expect(await teamIdOf('b')).toBe('T-at-b');
		expect(await teamIdOf('a')).toBe('T-at-a');
	});

	it('tunnel oauth.tokens payload with account reaches the delivery', async () => {
		const { body, headers } = signDeliveryEnvelope({
			projectId: 'proj_acc',
			signingSecret: SECRET,
			type: 'oauth.tokens',
			payload: {
				plugin: 'gmail',
				tenantId: 't1',
				accessToken: 'at-tunnel',
				account: { id: 'a', label: 'a@x.com' },
			},
		});
		const ack = await processCorsair(
			corsair,
			{ headers, body },
			{ signingSecret: SECRET },
		);
		expect(ack.status).toBe('ok');
		expect(await km('a@x.com').get_access_token()).toBe('at-tunnel');
	});

	it('tunnel oauth.tokens payload carries the hub account list to the delivery', async () => {
		await deliver('at-first');
		const { body, headers } = signDeliveryEnvelope({
			projectId: 'proj_acc',
			signingSecret: SECRET,
			type: 'oauth.tokens',
			payload: {
				plugin: 'gmail',
				tenantId: 't1',
				accessToken: 'at-second',
				account: { id: 'b', label: 'b@x.com' },
				accounts: [
					{ id: 'a', label: 'a@x.com' },
					{ id: 'b', label: 'b@x.com' },
				],
			},
		});
		await processCorsair(corsair, { headers, body }, { signingSecret: SECRET });
		expect(await rows()).toHaveLength(2);
		expect(await km('a').get_access_token()).toBe('at-first');
	});

	it('a payload with no account behaves as before', async () => {
		const { body, headers } = signDeliveryEnvelope({
			projectId: 'proj_acc',
			signingSecret: SECRET,
			type: 'oauth.tokens',
			payload: { plugin: 'gmail', tenantId: 't1', accessToken: 'at-plain' },
		});
		await processCorsair(corsair, { headers, body }, { signingSecret: SECRET });
		expect(await rows()).toHaveLength(1);
		expect(await km().get_access_token()).toBe('at-plain');
	});
});
