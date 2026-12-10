import { createAccountKeyManager, createCorsair } from '../core';
import { listAccountSummaries } from '../core/account-lookup';
import type { CorsairPlugin } from '../core/plugins';
import { getCorsairInternal } from '../core/utils/corsair-instance';
import { signDeliveryEnvelope } from '../hub/signing/envelope';
import { setupCorsair } from '../setup';
import { processCorsair } from '../tunnel';
import { createTestDatabase } from './setup-db';

jest.mock('../hub/report-connection-status', () => ({
	...jest.requireActual('../hub/report-connection-status'),
	reportPluginConnectionStatus: jest.fn().mockResolvedValue(undefined),
}));

import {
	AuthCredentialsDeliveryError,
	processAuthCredentialsDelivery,
} from '../hub/credentials-delivery';

const KEK = 'test-kek-with-at-least-32-characters!!';
const SECRET = 'csec_key_accounts';

// unknown: delivery reads only a plugin's id and auth type, and a full
// CorsairPlugin also needs endpoints, schema and hooks this test never runs.
// The stripe package isn't a dependency of corsair's tests, so it's stubbed.
const stripe = {
	id: 'stripe',
	options: { authType: 'api_key' as const },
} as unknown as CorsairPlugin;

type Account = { id: string; label?: string };

function setup(multiAccount: boolean) {
	const env = createTestDatabase();
	const corsair = createCorsair({
		plugins: [stripe],
		database: env.db,
		kek: KEK,
		multiTenancy: true,
		multiAccount,
	});
	// A Kysely input is assumed Postgres; the sqlite test DB has no FOR UPDATE.
	getCorsairInternal(corsair).database!.isPg = false;
	const database = () => getCorsairInternal(corsair).database!;
	return {
		env,
		corsair,
		ready: () => setupCorsair(corsair, { tenantId: 't1' }),
		rows: () =>
			database().db.selectFrom('corsair_accounts').selectAll().execute(),
		keyOf: (ref?: string) =>
			createAccountKeyManager({
				authType: 'api_key',
				integrationName: 'stripe',
				tenantId: 't1',
				kek: KEK,
				database: database(),
				account: ref ? { ref } : undefined,
			}).get_api_key(),
		names: async () =>
			(
				await listAccountSummaries({
					db: database().db,
					kek: KEK,
					integrationName: 'stripe',
					tenantId: 't1',
				})
			).map((a) => a.ref ?? a.id),
		deliver: (key: string, account?: Account, accounts?: Account[]) =>
			processAuthCredentialsDelivery(corsair, {
				plugin: 'stripe',
				tenantId: 't1',
				credentials: { api_key: key },
				account,
				accounts,
			}),
	};
}

describe('key delivery by account', () => {
	let t: ReturnType<typeof setup>;
	beforeEach(async () => {
		t = setup(true);
		await t.ready();
	});
	afterEach(() => t.env?.cleanup?.());

	it('two keys for two accounts are kept apart', async () => {
		await t.deliver('sk_prod', { id: 'acct_p', label: 'Account 1' });
		await t.deliver('sk_test', { id: 'acct_t', label: 'Account 2' });
		expect(await t.rows()).toHaveLength(2);
		expect(await t.keyOf('acct_p')).toBe('sk_prod');
		expect(await t.keyOf('acct_t')).toBe('sk_test');
		// `as` takes the label Hub gave it.
		expect(await t.keyOf('Account 2')).toBe('sk_test');
	});

	it('a new key for an account it already has replaces only that key', async () => {
		await t.deliver('sk_prod', { id: 'acct_p', label: 'Account 1' });
		await t.deliver('sk_test', { id: 'acct_t', label: 'Account 2' });
		await t.deliver('sk_test_2', { id: 'acct_t', label: 'Account 2' });
		expect(await t.rows()).toHaveLength(2);
		expect(await t.keyOf('acct_p')).toBe('sk_prod');
		expect(await t.keyOf('acct_t')).toBe('sk_test_2');
	});

	// A key saved before keys had names, then a second key added: Hub's list
	// says the unnamed row is the first account, so it keeps its key.
	it('a key added beside one from before names keeps the old key', async () => {
		await t.deliver('sk_old');
		await t.deliver('sk_new', { id: 'acct_new', label: 'Account 2' }, [
			{ id: 'acct_old', label: 'Account 1' },
			{ id: 'acct_new', label: 'Account 2' },
		]);
		expect(await t.rows()).toHaveLength(2);
		expect(await t.keyOf('acct_old')).toBe('sk_old');
		expect(await t.keyOf('acct_new')).toBe('sk_new');
		expect(await t.names()).toEqual(['acct_old', 'acct_new']);
	});

	it('a key naming no account is refused when there are two, and neither key changes', async () => {
		await t.deliver('sk_prod', { id: 'acct_p' });
		await t.deliver('sk_test', { id: 'acct_t' });
		const err = await t.deliver('sk_stray').catch((e) => e);
		expect(err).toBeInstanceOf(AuthCredentialsDeliveryError);
		expect(err.code).toBe('account_required');
		expect(await t.keyOf('acct_p')).toBe('sk_prod');
		expect(await t.keyOf('acct_t')).toBe('sk_test');
	});

	it('a key naming no account still replaces the only key', async () => {
		await t.deliver('sk_prod', { id: 'acct_p' });
		await t.deliver('sk_prod_2');
		expect(await t.rows()).toHaveLength(1);
		expect(await t.keyOf('acct_p')).toBe('sk_prod_2');
	});

	it('a sixth key is refused with account_limit', async () => {
		for (const n of [1, 2, 3, 4, 5]) {
			await t.deliver(`sk_${n}`, { id: `acct_${n}` });
		}
		const err = await t.deliver('sk_6', { id: 'acct_6' }).catch((e) => e);
		expect(err).toBeInstanceOf(AuthCredentialsDeliveryError);
		expect(err.code).toBe('account_limit');
		expect(await t.rows()).toHaveLength(5);
	});

	it('a key with an unknown field changes no account', async () => {
		await t.deliver('sk_prod', { id: 'acct_p', label: 'Account 1' });
		const err = await processAuthCredentialsDelivery(t.corsair, {
			plugin: 'stripe',
			tenantId: 't1',
			credentials: { not_a_field: 'x' },
			account: { id: 'acct_new', label: 'Account 2' },
		}).catch((e) => e);
		expect(err).toBeInstanceOf(AuthCredentialsDeliveryError);
		expect(err.code).toBe('invalid_credentials');
		expect(await t.names()).toEqual(['acct_p']);
	});

	it('a blank account id is treated as no account', async () => {
		await t.deliver('sk_blank', { id: '  ' });
		expect(await t.rows()).toHaveLength(1);
		expect(await t.keyOf()).toBe('sk_blank');
	});

	it('the tunnel auth.credentials payload carries the account and the list', async () => {
		await t.deliver('sk_old');
		const { body, headers } = signDeliveryEnvelope({
			projectId: 'proj_keys',
			signingSecret: SECRET,
			type: 'auth.credentials',
			payload: {
				plugin: 'stripe',
				tenantId: 't1',
				credentials: { api_key: 'sk_tunnel' },
				account: { id: 'acct_new', label: 'Account 2' },
				accounts: [
					{ id: 'acct_old', label: 'Account 1' },
					{ id: 'acct_new', label: 'Account 2' },
				],
			},
		});
		const ack = await processCorsair(
			t.corsair,
			{ headers, body },
			{ signingSecret: SECRET },
		);
		expect(ack.status).toBe('ok');
		expect(await t.keyOf('acct_old')).toBe('sk_old');
		expect(await t.keyOf('acct_new')).toBe('sk_tunnel');
	});
});

describe('key delivery with multi-account off', () => {
	let t: ReturnType<typeof setup>;
	beforeEach(async () => {
		t = setup(false);
		await t.ready();
	});
	afterEach(() => t.env?.cleanup?.());

	it('a key for another account replaces the one account, starting it clean', async () => {
		await t.deliver('sk_prod', { id: 'acct_p' });
		await t.deliver('sk_test', { id: 'acct_t' });
		expect(await t.rows()).toHaveLength(1);
		expect(await t.keyOf('acct_t')).toBe('sk_test');
	});

	it('a key naming no account goes to the one account, as before', async () => {
		await t.deliver('sk_1');
		await t.deliver('sk_2');
		expect(await t.rows()).toHaveLength(1);
		expect(await t.keyOf()).toBe('sk_2');
	});
});
