import { sql } from 'kysely';
import { bindEndpointsRecursively } from '../core/endpoints/bind';
import {
	buildPermissionsNamespace,
	PermissionRequiredError,
} from '../core/permissions';
import { CLAIM_ABANDONED_MS } from '../core/permissions/claim';
import type { EndpointHooks, EndpointMetaEntry } from '../core/plugins';
import type { CorsairDatabase } from '../db/kysely/database';
import { executePermission } from '../permissions';
import { applyPermissionDecision } from '../tunnel';
import { createTestDatabase } from './setup-db';

const META: Record<string, EndpointMetaEntry> = {
	purge: { riskLevel: 'destructive' },
};

type Args = { id: number };
type Api = { purge: (args: Args) => Promise<string> };

const tick = (ms = 5) => new Promise<void>((r) => setTimeout(r, ms));

describe('one approval runs one call', () => {
	let database: CorsairDatabase;
	let cleanup: () => void;
	let runs: number;
	/** What the endpoint does, swapped per test. */
	let body: () => Promise<string>;

	beforeEach(async () => {
		({ database, cleanup } = createTestDatabase());
		await sql`CREATE TABLE corsair_permissions (
			id TEXT PRIMARY KEY, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL,
			token TEXT NOT NULL, plugin TEXT NOT NULL, endpoint TEXT NOT NULL, args TEXT NOT NULL,
			tenant_id TEXT NOT NULL, status TEXT NOT NULL, expires_at TEXT NOT NULL, error TEXT
		)`.execute(database.db);
		runs = 0;
		body = async () => {
			await tick();
			return 'purged';
		};
		jest.spyOn(console, 'log').mockImplementation(() => {});
		jest.spyOn(console, 'error').mockImplementation(() => {});
	});

	afterEach(() => {
		jest.restoreAllMocks();
		cleanup();
	});

	function bind(options?: {
		hooks?: { purge: EndpointHooks };
		mode?: 'synchronous' | 'asynchronous';
		keyBuilder?: () => Promise<string>;
	}): Api {
		// unknown: bindEndpointsRecursively declares `tree` an out-param of this
		// shape and writes the endpoints into it, so nothing narrower is assignable.
		const tree: Record<string, unknown> = {};
		bindEndpointsRecursively({
			endpoints: {
				purge: async () => {
					runs += 1;
					return body();
				},
			},
			hooks: options?.hooks,
			ctx: {},
			tree,
			pluginId: 'demo',
			errorHandlers: {},
			currentPath: [],
			endpointMeta: META,
			permissionsConfig: { mode: 'cautious' },
			permissionsOptions: {
				timeout: '10m',
				onTimeout: 'deny',
				mode: options?.mode ?? 'asynchronous',
			},
			keyBuilder: options?.keyBuilder,
			database,
		});
		return tree as Api;
	}

	const rows = () =>
		database.db
			.selectFrom('corsair_permissions')
			.selectAll()
			.orderBy('created_at')
			.execute();

	/** Asks once, so a request exists, and approves it as a person would. */
	async function approved(api: Api, args: Args = { id: 1 }): Promise<string> {
		await expect(api.purge(args)).rejects.toThrow(PermissionRequiredError);
		const row = (await rows()).at(-1)!;
		await database.db
			.updateTable('corsair_permissions')
			.set({ status: 'approved' })
			.where('id', '=', row.id)
			.execute();
		return row.token;
	}

	const instance = (api: Api) => ({
		permissions: buildPermissionsNamespace(database),
		demo: { api: { ...api } },
	});

	const internals = () => ({
		[Symbol.for('corsair:internal')]: {
			database,
			plugins: [],
			kek: 'kek',
			multiTenancy: false,
		},
	});

	it('runs once when identical calls arrive together', async () => {
		const api = bind();
		await approved(api);
		const results = await Promise.allSettled(
			Array.from({ length: 5 }, () => api.purge({ id: 1 })),
		);
		expect(runs).toBe(1);
		expect(results.filter((r) => r.status === 'fulfilled')).toHaveLength(1);
		for (const r of results) {
			if (r.status === 'rejected')
				expect(r.reason).toMatchObject({
					name: 'PermissionRequiredError',
					reason: 'used',
				});
		}
		expect((await rows()).map((r) => r.status)).toEqual(['completed']);
	});

	it('runs once when executePermission is called twice together', async () => {
		const api = bind();
		const token = await approved(api);
		const results = await Promise.all([
			executePermission(instance(api), token),
			executePermission(instance(api), token),
		]);
		expect(runs).toBe(1);
		expect(results.filter((r) => r.result === 'purged')).toHaveLength(1);
		expect(results.filter((r) => r.error)).toHaveLength(1);
		expect((await rows()).map((r) => r.status)).toEqual(['completed']);
	});

	it('refuses an identical call while executePermission runs the approved one', async () => {
		const api = bind();
		const token = await approved(api);
		body = async () => {
			await tick(40);
			return 'purged';
		};
		const running = executePermission(instance(api), token);
		await tick(15);
		await expect(api.purge({ id: 1 })).rejects.toThrow(PermissionRequiredError);
		await expect(running).resolves.toMatchObject({ result: 'purged' });
		expect(runs).toBe(1);
	});

	it('runs once when identical calls wait for the same approval', async () => {
		const api = bind({ mode: 'synchronous' });
		const first = api.purge({ id: 1 });
		await tick();
		const second = api.purge({ id: 1 });
		await tick();
		await database.db
			.updateTable('corsair_permissions')
			.set({ status: 'approved' })
			.execute();
		const results = await Promise.allSettled([first, second]);
		expect(runs).toBe(1);
		expect(results.filter((r) => r.status === 'fulfilled')).toHaveLength(1);
	});

	it('keeps the approval used when an after hook throws', async () => {
		const api = bind({
			hooks: {
				purge: {
					after: async () => {
						throw new Error('hook failed');
					},
				},
			},
		});
		await approved(api);
		await expect(api.purge({ id: 1 })).rejects.toThrow('hook failed');
		await expect(api.purge({ id: 1 })).rejects.toThrow(PermissionRequiredError);
		expect(runs).toBe(1);
	});

	it('ignores a repeated decision once the approval is used', async () => {
		const api = bind();
		const token = await approved(api);
		await api.purge({ id: 1 });
		await applyPermissionDecision(internals(), token, 'approved');
		await expect(api.purge({ id: 1 })).rejects.toThrow(PermissionRequiredError);
		expect(runs).toBe(1);
	});

	it('does not reopen a used approval when two decisions race', async () => {
		const api = bind();
		await expect(api.purge({ id: 1 })).rejects.toThrow(PermissionRequiredError);
		const { token } = (await rows())[0]!;
		await Promise.all([
			applyPermissionDecision(internals(), token, 'denied'),
			applyPermissionDecision(internals(), token, 'approved'),
		]);
		expect((await rows())[0]!.status).toBe('denied');
	});

	it('gives the approval back when the call fails', async () => {
		const api = bind();
		await approved(api);
		body = async () => {
			throw new Error('provider said no');
		};
		await expect(api.purge({ id: 1 })).rejects.toThrow('provider said no');
		expect((await rows())[0]!.status).toBe('approved');
		body = async () => 'purged';
		await expect(api.purge({ id: 1 })).resolves.toBe('purged');
		await expect(api.purge({ id: 1 })).rejects.toThrow(PermissionRequiredError);
	});

	it('gives the approval back when nothing was called', async () => {
		let stop = true;
		const api = bind({
			hooks: {
				purge: {
					before: async (ctx, args) => ({
						ctx,
						args,
						continue: !stop,
					}),
				},
			},
		});
		await approved(api);
		await api.purge({ id: 1 });
		expect(runs).toBe(0);
		stop = false;
		await expect(api.purge({ id: 1 })).resolves.toBe('purged');
	});

	it('asks for a new approval when a call died holding the old one', async () => {
		const api = bind();
		await approved(api);
		await database.db
			.updateTable('corsair_permissions')
			.set({ status: 'executing', updated_at: new Date() })
			.execute();
		await expect(api.purge({ id: 1 })).rejects.toThrow(/already using/);
		expect(await rows()).toHaveLength(1);

		await database.db
			.updateTable('corsair_permissions')
			.set({ updated_at: new Date(Date.now() - CLAIM_ABANDONED_MS) })
			.execute();
		await expect(api.purge({ id: 1 })).rejects.toThrow(PermissionRequiredError);
		expect((await rows()).map((r) => r.status).sort()).toEqual([
			'executing',
			'pending',
		]);
		expect(runs).toBe(0);
	});

	it('does not run a request nobody approved', async () => {
		const api = bind();
		await expect(api.purge({ id: 1 })).rejects.toThrow(PermissionRequiredError);
		const permissions = buildPermissionsNamespace(database);
		await expect(
			permissions.set_executing((await rows())[0]!.id),
		).resolves.toBe(false);
		await expect(api.purge({ id: 1 })).rejects.toThrow(PermissionRequiredError);
		expect(runs).toBe(0);
	});

	it('approves one set of args, not another', async () => {
		const api = bind();
		await approved(api, { id: 1 });
		await expect(api.purge({ id: 2 })).rejects.toThrow(PermissionRequiredError);
		await expect(api.purge({ id: 1 })).resolves.toBe('purged');
		expect(runs).toBe(1);
	});
});
