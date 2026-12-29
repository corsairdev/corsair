import type { CorsairInternalConfig } from '../core';
import {
	AccountSelectionError,
	answersTo,
	listAccounts,
	resolveAccount,
	upsertAccount,
} from '../core/account-lookup';
import {
	encryptConfig,
	encryptDEK,
	generateDEK,
} from '../core/auth/encryption';
import { managementHandler } from '../core/management';
import { updateAccount } from '../core/management/operations';
import { createTestDatabase } from './setup-db';

const KEK = 'test-kek-with-at-least-32-characters!!';

type TestDb = ReturnType<typeof createTestDatabase>;

async function seedIntegration(t: TestDb) {
	const now = new Date('2026-01-01');
	await t.database.db
		.insertInto('corsair_integrations')
		.values({
			id: 'integ-gmail',
			created_at: now,
			updated_at: now,
			name: 'gmail',
			config: encryptConfig({}, generateDEK()),
			dek: await encryptDEK(generateDEK(), KEK),
		})
		.execute();
}

async function seedAccount(
	t: TestDb,
	id: string,
	createdAt: string,
	sealed: Record<string, string>,
	tenantId = 't1',
) {
	const at = new Date(createdAt);
	const dek = generateDEK();
	await t.database.db
		.insertInto('corsair_accounts')
		.values({
			id,
			created_at: at,
			updated_at: at,
			tenant_id: tenantId,
			integration_id: 'integ-gmail',
			config: encryptConfig({ access_token: `tok-${id}`, ...sealed }, dek),
			dek: await encryptDEK(dek, KEK),
		})
		.execute();
}

const scope = (t: TestDb, ref?: string) => ({
	db: t.db,
	kek: KEK,
	integrationId: 'integ-gmail',
	tenantId: 't1',
	ref,
});

// Only plugins, database and kek are read; the rest of the internal config is irrelevant here.
const internalFor = (t: TestDb, kek: string | undefined = KEK) =>
	({
		plugins: [{ id: 'gmail' }],
		database: t.database,
		kek,
	}) as unknown as CorsairInternalConfig;

// Record<string, unknown>: the tests send bad shapes too (a number tenant, a string default).
const update = (t: TestDb, input: Record<string, unknown>) =>
	updateAccount(internalFor(t), {
		plugin: 'gmail',
		tenantId: 't1',
		...input,
	} as Parameters<typeof updateAccount>[1]);

describe('account names, notes and the default', () => {
	let t: TestDb;
	beforeEach(async () => {
		t = createTestDatabase();
		await seedIntegration(t);
		await seedAccount(t, 'w', '2026-01-01', {
			account_ref: 'pranay@corsair.dev',
			account_label: 'pranay@corsair.dev',
		});
		await seedAccount(t, 'h', '2026-01-02', {
			account_ref: 'pranay@gmail.com',
			account_label: 'pranay@gmail.com',
		});
	});
	afterEach(() => t.cleanup());

	test('a named account is picked by its name, any case, and still by its address', async () => {
		await update(t, { account: 'pranay@gmail.com', name: 'personal' });
		expect((await resolveAccount(scope(t, 'Personal')))?.id).toBe('h');
		expect((await resolveAccount(scope(t, 'pranay@gmail.com')))?.id).toBe('h');
	});

	test('a name makes two accounts that share a short name pickable without an address', async () => {
		// Both are "pranay" before the @, so the short name alone is refused.
		await expect(resolveAccount(scope(t, 'pranay'))).rejects.toBeInstanceOf(
			AccountSelectionError,
		);
		await update(t, { account: 'pranay@corsair.dev', name: 'work' });
		expect((await resolveAccount(scope(t, 'work')))?.id).toBe('w');
	});

	test('with no account named, a call goes to the default once one is set', async () => {
		const before = await resolveAccount(scope(t)).catch((e) => e);
		expect(before).toBeInstanceOf(AccountSelectionError);
		expect(before.code).toBe('account_required');
		await update(t, { account: 'pranay@corsair.dev', default: true });
		expect((await resolveAccount(scope(t)))?.id).toBe('w');
	});

	test('setting a default moves it: only one account is the default', async () => {
		await update(t, { account: 'w', default: true });
		await update(t, { account: 'h', default: true });
		const list = await listAccounts(scope(t));
		expect(list.filter((a) => a.isDefault).map((a) => a.id)).toEqual(['h']);
		expect((await resolveAccount(scope(t)))?.id).toBe('h');
		await update(t, { account: 'h', default: false });
		await expect(resolveAccount(scope(t))).rejects.toBeInstanceOf(
			AccountSelectionError,
		);
	});

	test('a note is kept for agents and cleared with null or an empty string', async () => {
		const out = await update(t, {
			account: 'w',
			note: '  use this one for sending  ',
		});
		expect(out.account).toEqual({
			id: 'w',
			ref: 'pranay@corsair.dev',
			label: 'pranay@corsair.dev',
			note: 'use this one for sending',
		});
		await update(t, { account: 'w', note: '' });
		expect((await listAccounts(scope(t)))[0]?.note).toBeUndefined();
	});

	test('a note may run over several lines; a name may not', async () => {
		const out = await update(t, {
			account: 'w',
			note: 'Use this one for sending.\r\nNever for newsletters.',
		});
		expect(out.account.note).toBe(
			'Use this one for sending.\nNever for newsletters.',
		);
		const err = await update(t, { account: 'w', name: 'two\nlines' }).catch(
			(e) => e,
		);
		expect(err.status).toBe(400);
		const tab = await update(t, { account: 'w', note: 'a\u0007bell' }).catch(
			(e) => e,
		);
		expect(tab.status).toBe(400);
	});

	test('the account keeps its tokens when named', async () => {
		await update(t, { account: 'w', name: 'work', note: 'n', default: true });
		const row = await t.database.db
			.selectFrom('corsair_accounts')
			.selectAll()
			.where('id', '=', 'w')
			.executeTakeFirstOrThrow();
		const { decryptConfig, decryptDEK } = await import(
			'../core/auth/encryption'
		);
		const raw =
			typeof row.config === 'string' ? JSON.parse(row.config) : row.config;
		const plain = decryptConfig(raw, await decryptDEK(row.dek!, KEK));
		expect(plain.access_token).toBe('tok-w');
		expect(plain.account_ref).toBe('pranay@corsair.dev');
		expect(plain.account_name).toBe('work');
	});

	test('a reconnect of the same login keeps its name, note and default', async () => {
		await update(t, { account: 'w', name: 'work', note: 'n', default: true });
		await upsertAccount({
			database: t.database,
			kek: KEK,
			integrationName: 'gmail',
			tenantId: 't1',
			identity: {
				id: 'pranay@corsair.dev',
				label: 'Pranay <pranay@corsair.dev>',
			},
			allowMany: true,
		});
		const w = (await listAccounts(scope(t))).find((a) => a.id === 'w');
		expect(w).toMatchObject({ name: 'work', note: 'n', isDefault: true });
	});

	test('a client bound by name stays on that account', async () => {
		await update(t, { account: 'w', name: 'work' });
		const row = await t.database.db
			.selectFrom('corsair_accounts')
			.selectAll()
			.where('id', '=', 'w')
			.executeTakeFirstOrThrow();
		expect(await answersTo(row, 'WORK', KEK)).toBe(true);
		expect(await answersTo(row, 'personal', KEK)).toBe(false);
	});

	test('a name another account answers to is refused with 409', async () => {
		await update(t, { account: 'h', name: 'personal' });
		for (const name of ['personal', 'PERSONAL', 'pranay@gmail.com', 'h']) {
			const err = await update(t, { account: 'w', name }).catch((e) => e);
			expect(err.status).toBe(409);
			expect(err.code).toBe('name_taken');
		}
		// Its own address, or a name nobody uses, is fine.
		expect((await update(t, { account: 'w', name: 'work' })).account.name).toBe(
			'work',
		);
	});

	test('refuses what it cannot apply', async () => {
		const status = (input: Record<string, unknown>) =>
			update(t, input).then(
				() => 200,
				(e) => e.status,
			);
		expect(await status({ account: 'w' })).toBe(400);
		expect(await status({ account: '', name: 'x' })).toBe(400);
		expect(await status({ account: 'w', name: 'x'.repeat(61) })).toBe(400);
		expect(await status({ account: 'w', name: 'a\nb' })).toBe(400);
		expect(await status({ account: 'w', note: 'x'.repeat(281) })).toBe(400);
		expect(await status({ account: 'w', default: 'yes' })).toBe(400);
		expect(await status({ account: 'nobody', name: 'x' })).toBe(404);
		// "pranay" is both accounts' short name: which one is meant isn't clear.
		expect(await status({ account: 'pranay', name: 'x' })).toBe(400);
		const noKek = await updateAccount(internalFor(t, ''), {
			plugin: 'gmail',
			tenantId: 't1',
			account: 'w',
			name: 'x',
		}).catch((e) => e.status);
		expect(noKek).toBe(400);
	});

	test("a new account's automatic label skips names someone gave: 'Account 2' still picks the account named so", async () => {
		// "Account 1" is taken by a label, so without the fix the next free label is "Account 2".
		await seedAccount(t, 'x', '2026-01-03', {
			account_ref: 'acct_x',
			account_label: 'Account 1',
		});
		await update(t, { account: 'w', name: 'Account 2' });
		const added = await upsertAccount({
			database: t.database,
			kek: KEK,
			integrationName: 'gmail',
			tenantId: 't1',
			identity: { id: 'acct_new1' },
			allowMany: true,
			nameNew: true,
		});
		const list = await listAccounts(scope(t));
		expect(list.find((a) => a.id === added.accountId)?.label).toBe('Account 3');
		expect((await resolveAccount(scope(t, 'Account 2')))?.id).toBe('w');
	});

	test('a name reserves its label without regard to case', async () => {
		await seedAccount(t, 'x', '2026-01-03', {
			account_ref: 'acct_x',
			account_label: 'Account 1',
		});
		await update(t, { account: 'w', name: 'account 2' });
		const added = await upsertAccount({
			database: t.database,
			kek: KEK,
			integrationName: 'gmail',
			tenantId: 't1',
			identity: { id: 'acct_new2' },
			allowMany: true,
			nameNew: true,
		});
		const list = await listAccounts(scope(t));
		expect(list.find((a) => a.id === added.accountId)?.label).toBe('Account 3');
	});

	test("a token write keeps the account's login, name, note and default", async () => {
		await update(t, { account: 'w', name: 'work', note: 'n', default: true });
		const { createAccountKeyManager } = await import(
			'../core/auth/key-manager'
		);
		const m = createAccountKeyManager({
			authType: 'oauth_2',
			integrationName: 'gmail',
			tenantId: 't1',
			kek: KEK,
			database: t.database,
			account: { ref: 'work' },
		});
		await m.set_access_token('fresh-token');
		const w = (await listAccounts(scope(t))).find((a) => a.id === 'w');
		expect(w).toMatchObject({
			ref: 'pranay@corsair.dev',
			label: 'pranay@corsair.dev',
			name: 'work',
			note: 'n',
			isDefault: true,
		});
		expect(await m.get_access_token()).toBe('fresh-token');
	});

	test('a tenant given as anything but a string is refused, not read as the default tenant', async () => {
		const err = await update(t, {
			tenantId: 123,
			account: 'w',
			name: 'x',
		}).catch((e) => e);
		expect(err.status).toBe(400);
	});

	test('the account-limit error carries names, notes and the default too', async () => {
		await update(t, { account: 'w', name: 'work', default: true });
		for (const [id, at] of [
			['c', '2026-01-03'],
			['d', '2026-01-04'],
			['e', '2026-01-05'],
		] as const) {
			await seedAccount(t, id, at, {
				account_ref: `${id}@x.com`,
				account_label: `${id}@x.com`,
			});
		}
		const err = await upsertAccount({
			database: t.database,
			kek: KEK,
			integrationName: 'gmail',
			tenantId: 't1',
			identity: { id: 'sixth@x.com', label: 'sixth@x.com' },
			allowMany: true,
		}).catch((e) => e);
		expect(err.code).toBe('account_limit');
		expect(
			err.accounts.find((a: { id: string }) => a.id === 'w'),
		).toMatchObject({
			name: 'work',
			isDefault: true,
		});
	});

	test('POST /accounts/update through the management handler, and a 409 as JSON', async () => {
		const corsair = {
			[Symbol.for('corsair:internal')]: {
				...internalFor(t),
				multiTenancy: true,
			},
		};
		const post = (body: unknown) =>
			managementHandler(corsair as never)(
				new Request('http://x/api/corsair/accounts/update', {
					method: 'POST',
					headers: { 'content-type': 'application/json' },
					body: JSON.stringify(body),
				}),
			);
		const ok = await post({
			plugin: 'gmail',
			tenantId: 't1',
			account: 'w',
			name: 'work',
			default: true,
		});
		expect(ok.status).toBe(200);
		expect(await ok.json()).toEqual({
			ok: true,
			account: {
				id: 'w',
				ref: 'pranay@corsair.dev',
				label: 'pranay@corsair.dev',
				name: 'work',
				isDefault: true,
			},
		});
		const taken = await post({
			plugin: 'gmail',
			tenantId: 't1',
			account: 'h',
			name: 'WORK',
		});
		expect(taken.status).toBe(409);
		expect(await taken.json()).toMatchObject({ error: 'name_taken' });
	});
});
