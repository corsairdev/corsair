// Live end-to-end run of the operations added after 0.1.2, against a real
// 1Password service account. Skipped unless ONEPASSWORD_LIVE=1 and
// ONEPASSWORD_SERVICE_ACCOUNT_TOKEN are both set.
//
// Runbook (Corsair agent box, branch feat/onepassword-more-ops checked out):
//
//   cd ~/Corsair/corsair-wt-onepassword-ops        # or any checkout of the branch
//   pnpm install --frozen-lockfile && pnpm --filter corsair build
//   cd packages/onepassword && : > /tmp/empty.env
//   opa run --env-file /tmp/empty.env -- sh -c \
//     'ONEPASSWORD_LIVE=1 ONEPASSWORD_SERVICE_ACCOUNT_TOKEN="$OP_SERVICE_ACCOUNT_TOKEN" pnpm exec jest --config jest.config.cjs live.test.ts'
//
// Run the whole file: the steps are one scenario, later steps use the items
// earlier steps create, and a step picked alone with -t fails saying which
// step it needs. The scratch vault is made in beforeAll and always deleted.
//
// `opa` exports the agents' service account token (corsair-machines) as
// OP_SERVICE_ACCOUNT_TOKEN and `op run` passes it through; the empty env file
// keeps `op run` from spending reads (the full corsair.env.tpl would spend one
// read per line against the account's 1,000-a-day limit). corsair.env.tpl has
// no 1Password service account line today.
//
// What it does: creates a scratch vault (corsair-live-<time>) and works only
// inside it: two items, an attached file, a DOCUMENT item, a one-hour one-view
// share link of a throwaway item, an archive, group access changes on that
// vault only, then deletes the items and the vault. It never writes to a vault
// it didn't create, so the service account needs permission to create vaults;
// without it the run stops at vaults.create. About 45 calls.
//
// Optional: ONEPASSWORD_TEST_SHARE_RECIPIENT (an email or domain the share link
// is limited to; without it the link is public if the account allows that),
// ONEPASSWORD_TEST_ENVIRONMENT_ID (a 1Password Environment to read).
// Secret values, file contents and the share link are compared, never printed.
import {
	Environments,
	Files,
	Groups,
	Items,
	Passwords,
	Secrets,
	Shares,
	Vaults,
} from './endpoints';

jest.mock('corsair/core', () => ({
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

jest.setTimeout(120_000);

type AnyEndpoint = (ctx: unknown, input?: unknown) => Promise<unknown>;
type Vault = { id: string; name: string };
type Item = {
	id: string;
	title: string;
	category: string;
	vault: { id: string };
	state?: string;
	fields?: Array<{ id?: string; label?: string; type: string; value?: string }>;
};
type FileInfo = {
	id: string;
	name: string;
	size: number;
	document?: boolean;
	fieldId?: string;
};

const token = process.env.ONEPASSWORD_SERVICE_ACCOUNT_TOKEN;
const enabled = process.env.ONEPASSWORD_LIVE === '1' && Boolean(token);
if (!enabled) {
	console.warn(
		'Skipping the 1Password live run: set ONEPASSWORD_LIVE=1 and ONEPASSWORD_SERVICE_ACCOUNT_TOKEN (see the runbook at the top of live.test.ts).',
	);
}
const live = enabled ? describe : describe.skip;

live('1Password added operations (live)', () => {
	const ctx = { key: token, options: { authType: 'api_key' as const }, db: {} };
	const call = <T>(fn: unknown, input: unknown) =>
		(fn as AnyEndpoint)(ctx, input) as Promise<T>;
	const stamp = new Date().toISOString().replace(/[:.]/g, '-');

	let vault: Vault | undefined;
	let vaultCreation: Promise<Vault> | undefined;
	let vaultDeleted = false;
	const created = new Set<string>();
	let password = '';
	let loginItem: Item | undefined;
	let noteItem: Item | undefined;

	// The steps are one scenario: later ones use what earlier ones create. Run
	// the whole file; a step picked alone with -t fails here, naming the step
	// it needs, instead of calling 1Password with half its inputs.
	const needs = <T>(value: T | undefined, step: string): T => {
		if (value === undefined) {
			throw new Error(
				`Run the whole file: this step uses what "${step}" creates.`,
			);
		}
		return value;
	};
	const scratch = () => needs(vault, 'vaults.create');
	const login = () => needs(loginItem, 'items.createAll');
	const note = () => needs(noteItem, 'items.createAll');

	// Every step works inside this vault, so it is made before any step runs
	// (whichever steps are selected) and always deleted in afterAll.
	beforeAll(async () => {
		vaultCreation = call<Vault>(Vaults.create, {
			name: `corsair-live-${stamp}`,
			description: 'Corsair plugin live test; deleted at the end of the run',
			allowAdminsAccess: true,
		});
		vault = await vaultCreation;
	});

	afterAll(async () => {
		// A create that outlived beforeAll's timeout may still finish: wait for
		// it (up to a minute) so its vault is deleted too.
		if (!vault && vaultCreation) {
			let timer: NodeJS.Timeout | undefined;
			vault = await Promise.race([
				vaultCreation.catch(() => undefined),
				new Promise<undefined>((resolve) => {
					timer = setTimeout(() => resolve(undefined), 60_000);
				}),
			]);
			clearTimeout(timer);
			if (!vault) {
				console.warn(
					`Cleanup: vault creation never finished. Check for a vault named corsair-live-${stamp} and delete it by hand.`,
				);
			}
		}
		const target = vault;
		if (!target) return;
		// Items one by one (an archived item fails a batch delete, and one
		// already deleted is fine), then the scratch vault always goes.
		for (const id of created) {
			await call(Items.delete, { vaultId: target.id, id }).catch(
				(error: Error) =>
					console.warn(`Cleanup: item ${id} not deleted (${error.message})`),
			);
		}
		if (!vaultDeleted) {
			await call(Vaults.delete, { id: target.id }).catch((error: Error) => {
				throw new Error(
					`Live cleanup failed: delete the scratch vault ${target.id} (corsair-live-${stamp}) by hand: ${error.message}`,
				);
			});
		}
	});

	it('passwords.generate (random, pin, memorable)', async () => {
		const random = await call<{ password: string }>(Passwords.generate, {
			length: 24,
		});
		expect(random.password).toHaveLength(24);
		password = random.password;
		const pin = await call<{ password: string }>(Passwords.generate, {
			type: 'pin',
			length: 8,
		});
		expect(pin.password).toMatch(/^\d{8}$/);
		const memorable = await call<{ password: string }>(Passwords.generate, {
			type: 'memorable',
			wordCount: 4,
			separator: 'hyphens',
		});
		expect(memorable.password.split('-')).toHaveLength(4);
	});

	it('secrets.validateReference', async () => {
		await expect(
			call(Secrets.validateReference, { reference: 'op://vault/item/field' }),
		).resolves.toEqual({ valid: true });
		const bad = await call<{ valid: boolean }>(Secrets.validateReference, {
			reference: 'vault/item/field',
		});
		expect(bad.valid).toBe(false);
	});

	it('vaults.create made the scratch vault every step works in', () => {
		expect(scratch().name).toBe(`corsair-live-${stamp}`);
	});

	it('vaults.update renames the scratch vault', async () => {
		const renamed = await call<Vault>(Vaults.update, {
			id: scratch().id,
			name: `corsair-live-${stamp}-renamed`,
		});
		expect(renamed.name).toBe(`corsair-live-${stamp}-renamed`);
	});

	it('vaults.getAccess, groups.get and group access changes on the scratch vault', async () => {
		const details = await call<{
			id: string;
			access: Array<{
				accessorType: string;
				accessorId: string;
				permissionNames: string[];
			}>;
		}>(Vaults.getAccess, { id: scratch().id });
		expect(details.id).toBe(scratch().id);
		expect(Array.isArray(details.access)).toBe(true);
		// Only the administrators group (there with allowAdminsAccess) can be
		// changed: the recovery group's RECOVER_VAULT and the owners group's
		// access can't be removed. groups.get tells them apart.
		let group: (typeof details.access)[number] | undefined;
		for (const entry of details.access) {
			if (entry.accessorType !== 'group') continue;
			const fetched = await call<{ id: string; type: string }>(Groups.get, {
				id: entry.accessorId,
				includeVaultAccess: true,
			});
			expect(fetched.id).toBe(entry.accessorId);
			if (fetched.type === 'administrators') {
				group = entry;
				break;
			}
		}
		expect(group).toBeDefined();
		if (!group) return;

		const original = group.permissionNames;
		await expect(
			call(Vaults.updateGroupAccess, {
				access: [
					{
						vaultId: scratch().id,
						groupId: group.accessorId,
						permissions: original,
					},
				],
			}),
		).resolves.toEqual({ success: true });
		await expect(
			call(Vaults.revokeGroupAccess, {
				vaultId: scratch().id,
				groupId: group.accessorId,
			}),
		).resolves.toEqual({ success: true });
		await expect(
			call(Vaults.grantGroupAccess, {
				vaultId: scratch().id,
				groups: [{ groupId: group.accessorId, permissions: original }],
			}),
		).resolves.toEqual({ success: true });
		const after = await call<{ access: Array<{ accessorId: string }> }>(
			Vaults.getAccess,
			{ id: scratch().id },
		);
		expect(after.access.some((a) => a.accessorId === group.accessorId)).toBe(
			true,
		);
	});

	it('items.createAll', async () => {
		// Normally the password passwords.generate made; any value works.
		password ||= `corsair-live-${stamp}-password-value`;
		const results = await call<Array<{ item?: Item; error?: unknown }>>(
			Items.createAll,
			{
				vaultId: scratch().id,
				items: [
					{
						title: `corsair-live-${stamp}-password`,
						category: 'PASSWORD',
						fields: [
							{
								id: 'password',
								label: 'password',
								type: 'CONCEALED',
								value: password,
							},
						],
					},
					{
						title: `corsair-live-${stamp}-note`,
						category: 'SECURE_NOTE',
						fields: [{ id: 'notesPlain', type: 'STRING', value: 'throwaway' }],
					},
				],
			},
		);
		for (const result of results) {
			if (result.item) created.add(result.item.id);
		}
		expect(results.map((r) => r.error)).toEqual([undefined, undefined]);
		loginItem = results[0]?.item;
		noteItem = results[1]?.item;
	});

	it('items.getAll', async () => {
		const results = await call<
			Array<{ id: string; item?: Item; error?: { type: string } }>
		>(Items.getAll, { vaultId: scratch().id, ids: [login().id, note().id] });
		expect(results.map((r) => r.item?.id)).toEqual([login().id, note().id]);
		const stored = results[0]?.item?.fields?.find((f) => f.id === 'password');
		expect(stored?.value === password).toBe(true);
	});

	it('secrets.resolve and secrets.resolveAll', async () => {
		const reference = `op://${scratch().id}/${login().id}/password`;
		const one = await call<{ value: string }>(Secrets.resolve, { reference });
		expect(one.value === password).toBe(true);
		const missing = `op://${scratch().id}/${login().id}/no-such-field`;
		const all = await call<
			Array<{ reference: string; value?: string; error?: { type: string } }>
		>(Secrets.resolveAll, { references: [reference, missing] });
		expect(all[0]?.value === password).toBe(true);
		expect(all[0]?.error).toBeUndefined();
		expect(all[1]?.value).toBeUndefined();
		expect(all[1]?.error?.type).toBeTruthy();
	});

	it('files.attach, files.list, files.read and files.delete', async () => {
		const text = `corsair live ${stamp}`;
		const attached = await call<{ item: Item; file?: FileInfo }>(Files.attach, {
			vaultId: scratch().id,
			itemId: note().id,
			name: 'live.txt',
			content: text,
		});
		expect(attached.file?.name).toBe('live.txt');
		const listed = await call<FileInfo[]>(Files.list, {
			vaultId: scratch().id,
			itemId: note().id,
		});
		const file = listed.find((f) => f.name === 'live.txt');
		expect(file).toBeDefined();
		const read = await call<{ content: string }>(Files.read, {
			vaultId: scratch().id,
			itemId: note().id,
			fileId: file?.id,
			encoding: 'utf8',
		});
		expect(read.content === text).toBe(true);
		await expect(
			call(Files.delete, {
				vaultId: scratch().id,
				itemId: note().id,
				fileId: file?.id,
			}),
		).resolves.toEqual({ success: true });
		const after = await call<FileInfo[]>(Files.list, {
			vaultId: scratch().id,
			itemId: note().id,
		});
		expect(after.find((f) => f.id === file?.id)).toBeUndefined();
	});

	it('files.createDocument and files.replaceDocument', async () => {
		const first = await call<{ item: Item; file?: FileInfo }>(
			Files.createDocument,
			{
				vaultId: scratch().id,
				title: `corsair-live-${stamp}-document`,
				name: 'first.bin',
				content: Buffer.from([0, 1, 2, 3, 254, 255]).toString('base64'),
				encoding: 'base64',
			},
		);
		const documentItem = first.item;
		created.add(documentItem.id);
		expect(first.item.category).toBe('DOCUMENT');
		expect(first.file?.document).toBe(true);
		const firstRead = await call<{ content: string }>(Files.read, {
			vaultId: scratch().id,
			itemId: documentItem.id,
			fileId: first.file?.id,
		});
		expect(Buffer.from(firstRead.content, 'base64')).toEqual(
			Buffer.from([0, 1, 2, 3, 254, 255]),
		);

		const replaced = await call<{ item: Item; file?: FileInfo }>(
			Files.replaceDocument,
			{
				vaultId: scratch().id,
				itemId: documentItem.id,
				name: 'second.txt',
				content: 'second version',
			},
		);
		expect(replaced.file?.name).toBe('second.txt');
		const secondRead = await call<{ content: string }>(Files.read, {
			vaultId: scratch().id,
			itemId: documentItem.id,
			fileId: replaced.file?.id,
			encoding: 'utf8',
		});
		expect(secondRead.content).toBe('second version');
	});

	it('shares.getAccountPolicy, shares.validateRecipients and shares.create', async () => {
		const policy = await call<{
			defaultExpiry: string;
			allowedTypes: string[];
		}>(Shares.getAccountPolicy, { vaultId: scratch().id, itemId: note().id });
		expect(policy.defaultExpiry).toBeTruthy();

		const recipient = process.env.ONEPASSWORD_TEST_SHARE_RECIPIENT;
		if (recipient) {
			const valid = await call<unknown[]>(Shares.validateRecipients, {
				vaultId: scratch().id,
				itemId: note().id,
				recipients: [recipient],
			});
			expect(valid).toHaveLength(1);
		} else if (!policy.allowedTypes.includes('Public')) {
			console.warn(
				'The account allows no public share links and ONEPASSWORD_TEST_SHARE_RECIPIENT is not set; skipping shares.create.',
			);
			return;
		}
		// A throwaway note, one view, one hour; the item is deleted below.
		const share = await call<{ url: string; oneTimeOnly: boolean }>(
			Shares.create,
			{
				vaultId: scratch().id,
				itemId: note().id,
				expireAfter: 'OneHour',
				oneTimeOnly: true,
				...(recipient ? { recipients: [recipient] } : {}),
			},
		);
		expect(share.url.startsWith('https://')).toBe(true);
		expect(share.oneTimeOnly).toBe(true);
	});

	it('items.archive and items.list state filter', async () => {
		await expect(
			call(Items.archive, { vaultId: scratch().id, id: note().id }),
		).resolves.toEqual({ success: true });
		const archived = await call<Item[]>(Items.list, {
			vaultId: scratch().id,
			state: 'archived',
		});
		expect(archived.find((i) => i.id === note().id)?.state).toBe('ARCHIVED');
		const active = await call<Item[]>(Items.list, { vaultId: scratch().id });
		expect(active.find((i) => i.id === note().id)).toBeUndefined();
	});

	it('environments.getVariables (only with ONEPASSWORD_TEST_ENVIRONMENT_ID)', async () => {
		const environmentId = process.env.ONEPASSWORD_TEST_ENVIRONMENT_ID;
		if (!environmentId) return;
		const out = await call<{ variables: Array<{ name: string }> }>(
			Environments.getVariables,
			{ environmentId },
		);
		expect(Array.isArray(out.variables)).toBe(true);
	});

	it('items.deleteAll', async () => {
		const ids = [...created];
		const results = await call<Array<{ id: string; success: boolean }>>(
			Items.deleteAll,
			{ vaultId: scratch().id, ids },
		);
		expect(results).toEqual(ids.map((id) => ({ id, success: true })));
		created.clear();
		// A deleted item is not active: getAll reports it per item.
		const gone = await call<Array<{ item?: Item; error?: { type: string } }>>(
			Items.getAll,
			{ vaultId: scratch().id, ids: [login().id] },
		);
		expect(gone[0]?.item).toBeUndefined();
		expect(gone[0]?.error).toBeDefined();
	});

	it('vaults.delete removes the scratch vault', async () => {
		await expect(call(Vaults.delete, { id: scratch().id })).resolves.toEqual({
			success: true,
		});
		vaultDeleted = true;
		const vaults = await call<Vault[]>(Vaults.list, {});
		expect(vaults.find((v) => v.id === scratch().id)).toBeUndefined();
	});
});
