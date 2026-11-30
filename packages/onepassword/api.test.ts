// Live run against a real 1Password service account. Skipped unless
// OP_SERVICE_ACCOUNT_TOKEN is set; ONEPASSWORD_TEST_VAULT names the vault to
// use (default: the first one the account can see). It creates one item,
// reads, updates and deletes that item, and touches nothing else.
import { Items, Vaults } from './endpoints';

jest.mock('corsair/core', () => ({
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

type AnyEndpoint = (ctx: unknown, input?: unknown) => Promise<unknown>;
type Vault = { id: string; name: string; type?: string };
type Item = {
	id: string;
	title: string;
	category: string;
	vault: { id: string };
	urls?: Array<{ href: string; primary?: boolean }>;
	fields?: Array<{ id?: string; label?: string; type: string; value?: string }>;
};

const token = process.env.OP_SERVICE_ACCOUNT_TOKEN;
if (!token) {
	console.warn(
		'Skipping the 1Password live tests: set OP_SERVICE_ACCOUNT_TOKEN to a service account token.',
	);
}
const live = token ? describe : describe.skip;

live('1Password service account (live)', () => {
	const ctx = { key: token, options: { authType: 'api_key' as const }, db: {} };
	let vault: Vault;
	let created: Item | undefined;

	afterAll(async () => {
		// Never leave the test item behind, even when an assertion failed.
		if (created) {
			const { id, vault } = created;
			await (Items.delete as AnyEndpoint)(ctx, {
				vaultId: vault.id,
				id,
			}).catch(() => {
				throw new Error(
					`Could not delete the live test item ${id}: delete it by hand from the test vault.`,
				);
			});
		}
	});

	it('vaults.list and vaults.get', async () => {
		const vaults = (await (Vaults.list as AnyEndpoint)(ctx, {})) as Vault[];
		expect(vaults.length).toBeGreaterThan(0);
		const wanted = process.env.ONEPASSWORD_TEST_VAULT;
		const found = wanted ? vaults.find((v) => v.name === wanted) : vaults[0];
		expect(found).toBeDefined();
		vault = found as Vault;
		const one = (await (Vaults.get as AnyEndpoint)(ctx, {
			id: vault.id,
		})) as Vault;
		expect(one.id).toBe(vault.id);
		expect(one.name).toBe(vault.name);
		console.log(`vaults: ${vaults.length}; using one of type ${one.type}`);
	});

	it('items.list pages', async () => {
		const page = (await (Items.list as AnyEndpoint)(ctx, {
			vaultId: vault.id,
			limit: 2,
		})) as Item[];
		expect(page.length).toBeLessThanOrEqual(2);
		for (const item of page) {
			expect(item.vault.id).toBe(vault.id);
			expect(item.category).toMatch(/^[A-Z_]+$/);
		}
	});

	it('items.create, get, update, delete on one throwaway item', async () => {
		const title = `corsair-plugin-test-${Date.now()}`;
		created = (await (Items.create as AnyEndpoint)(ctx, {
			vaultId: vault.id,
			title,
			category: 'LOGIN',
			urls: [{ href: 'https://example.com', primary: true }],
			fields: [
				{
					id: 'username',
					label: 'username',
					type: 'STRING',
					value: 'test-user',
				},
				{ label: 'credential', type: 'CONCEALED', value: 'not-a-real-key' },
				{ label: 'expires', type: 'MONTH_YEAR', value: '203012' },
				{
					label: 'env',
					type: 'STRING',
					value: 'test',
					section: { id: 'meta' },
				},
				{
					id: 'notesPlain',
					type: 'STRING',
					value: 'made by the plugin live test',
				},
			],
		})) as Item;
		expect(created.title).toBe(title);
		expect(created.category).toBe('LOGIN');

		const read = (await (Items.get as AnyEndpoint)(ctx, {
			vaultId: vault.id,
			id: created.id,
		})) as Item;
		const byLabel = Object.fromEntries(
			(read.fields ?? []).map((f) => [f.label, f]),
		);
		expect(byLabel.username?.value).toBe('test-user');
		expect(byLabel.credential?.value).toBe('not-a-real-key');
		expect(byLabel.credential?.type).toBe('CONCEALED');
		expect(byLabel.env?.value).toBe('test');
		// Stored as MM/YYYY by 1Password, read back as Connect's YYYYMM.
		expect(byLabel.expires?.value).toBe('203012');
		expect(byLabel.notesPlain?.value).toBe('made by the plugin live test');
		expect(read.urls?.[0]?.href).toBe('https://example.com');

		const updated = (await (Items.update as AnyEndpoint)(ctx, {
			vaultId: vault.id,
			id: created.id,
			title: `${title}-updated`,
			category: 'LOGIN',
			fields: [{ label: 'credential', type: 'CONCEALED', value: 'rotated' }],
		})) as Item;
		expect(updated.title).toBe(`${title}-updated`);
		const after = (await (Items.get as AnyEndpoint)(ctx, {
			vaultId: vault.id,
			id: created.id,
		})) as Item;
		expect(after.fields?.find((f) => f.label === 'credential')?.value).toBe(
			'rotated',
		);
		// Notes were not in the update, so they stay.
		expect(after.fields?.find((f) => f.id === 'notesPlain')?.value).toBe(
			'made by the plugin live test',
		);

		await expect(
			(Items.update as AnyEndpoint)(ctx, {
				vaultId: vault.id,
				id: created.id,
				title,
				category: 'API_CREDENTIAL',
			}),
		).rejects.toThrow(/category/);

		await expect(
			(Items.delete as AnyEndpoint)(ctx, { vaultId: vault.id, id: created.id }),
		).resolves.toEqual({ success: true });
		const gone = created;
		created = undefined;
		await expect(
			(Items.get as AnyEndpoint)(ctx, { vaultId: vault.id, id: gone.id }),
		).rejects.toThrow();
	});
});
