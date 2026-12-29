import { sql } from 'kysely';
import { bindEndpointsRecursively } from '../core/endpoints/bind';
import {
	buildPermissionsNamespace,
	PermissionRequiredError,
} from '../core/permissions';
import {
	CLAIM_ABANDONED_MS,
	claimApproval,
	retireApproval,
} from '../core/permissions/claim';
import type { EndpointHooks, EndpointMetaEntry } from '../core/plugins';
import type { CorsairDatabase } from '../db/kysely/database';
import { executePermission } from '../permissions';
import { applyPermissionDecision } from '../tunnel';
import { createTestDatabase } from './setup-db';

const META: Record<string, EndpointMetaEntry> = {
	purge: { riskLevel: 'destructive' },
};

type BindOptions = Parameters<typeof bindEndpointsRecursively>[0];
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
		errorHandlers?: BindOptions['errorHandlers'];
		meta?: BindOptions['endpointMeta'];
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
			errorHandlers: options?.errorHandlers ?? {},
			currentPath: [],
			endpointMeta: options?.meta ?? META,
			permissionsConfig: {
				mode: 'cautious',
				overrides: { purge: 'require_approval' },
			},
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
		...internals(),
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

	it('keeps the first of two opposite decisions and refuses the other', async () => {
		const api = bind();
		await expect(api.purge({ id: 1 })).rejects.toThrow(PermissionRequiredError);
		const { token } = (await rows())[0]!;
		const decisions = await Promise.allSettled([
			applyPermissionDecision(internals(), token, 'denied'),
			applyPermissionDecision(internals(), token, 'approved'),
		]);
		expect((await rows())[0]!.status).toBe('denied');
		expect(decisions.map((d) => d.status)).toEqual(['fulfilled', 'rejected']);
	});

	it('does not say an approved action was denied', async () => {
		const api = bind();
		const token = await approved(api);
		await expect(
			applyPermissionDecision(internals(), token, 'denied'),
		).rejects.toThrow('already approved');
		await api.purge({ id: 1 });
		await expect(
			applyPermissionDecision(internals(), token, 'denied'),
		).rejects.toThrow('already approved');
	});

	const refusal = (status: number) =>
		Object.assign(new Error('provider said no'), { status });

	it('gives the approval back when the provider refuses the call', async () => {
		const api = bind();
		await approved(api);
		body = async () => {
			throw refusal(422);
		};
		await expect(api.purge({ id: 1 })).rejects.toThrow('provider said no');
		expect((await rows())[0]!.status).toBe('approved');
		body = async () => 'purged';
		await expect(api.purge({ id: 1 })).resolves.toBe('purged');
		await expect(api.purge({ id: 1 })).rejects.toThrow(PermissionRequiredError);
	});

	it.each<[string, () => Error]>([
		['times out', () => new Error('fetch failed')],
		['gets a 503', () => refusal(503)],
		['gets a 408', () => refusal(408)],
		['gets an answer nobody can read', () => refusal(200)],
		[
			'loses the connection under another error',
			() => new Error('purge failed', { cause: new Error('ECONNRESET') }),
		],
	])(
		'asks again when a call %s, since it may have run',
		async (_name, error) => {
			const api = bind();
			await approved(api);
			body = async () => {
				throw error();
			};
			await expect(api.purge({ id: 1 })).rejects.toThrow();
			expect(await rows()).toMatchObject([
				{ status: 'failed', error: expect.stringContaining('may have run') },
			]);
			body = async () => 'purged';
			await expect(api.purge({ id: 1 })).rejects.toThrow(
				PermissionRequiredError,
			);
			expect(runs).toBe(1);
			expect((await rows()).map((row) => row.status)).toEqual([
				'failed',
				'pending',
			]);
		},
	);

	it('asks again when one try was unclear and the retry was refused', async () => {
		const api = bind({
			errorHandlers: {
				DEFAULT: {
					match: () => true,
					handler: async () => ({ maxRetries: 1, headersRetryAfterMs: 1 }),
				},
			},
		});
		await approved(api);
		body = async () => {
			throw refusal(runs === 1 ? 502 : 409);
		};
		await expect(api.purge({ id: 1 })).rejects.toThrow('provider said no');
		expect(runs).toBe(2);
		expect((await rows())[0]!.status).toBe('failed');
	});

	it('keeps the approval of a read, which may run again', async () => {
		const api = bind({ meta: { purge: { riskLevel: 'read' } } });
		await approved(api);
		body = async () => {
			throw refusal(503);
		};
		await expect(api.purge({ id: 1 })).rejects.toThrow('provider said no');
		expect((await rows())[0]!.status).toBe('approved');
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
			'failed',
			'pending',
		]);
		expect(runs).toBe(0);
	});

	it('does not revive an approval that a new request replaced', async () => {
		const api = bind();
		await approved(api);
		let fail = (_: Error) => {};
		body = () => new Promise((_, reject) => (fail = reject));
		const slow = api.purge({ id: 1 });
		await tick();
		await database.db
			.updateTable('corsair_permissions')
			.set({ updated_at: new Date(Date.now() - CLAIM_ABANDONED_MS) })
			.execute();

		await expect(api.purge({ id: 1 })).rejects.toThrow(PermissionRequiredError);
		const replacement = (await rows()).find((r) => r.status === 'pending')!;
		await applyPermissionDecision(internals(), replacement.token, 'denied');

		fail(new Error('timed out'));
		await expect(slow).rejects.toThrow('timed out');
		await expect(api.purge({ id: 1 })).rejects.toThrow(PermissionRequiredError);
		expect((await rows()).map((r) => r.status)).not.toContain('approved');
		expect(runs).toBe(1);
	});

	it('does not start a call on an approval that has just expired', async () => {
		const api = bind();
		await approved(api);
		const [{ id }] = (await rows()) as [{ id: string }];
		await database.db
			.updateTable('corsair_permissions')
			.set({ expires_at: new Date(Date.now() - 1).toISOString() })
			.execute();
		await expect(claimApproval(database, id)).resolves.toBeUndefined();
		await expect(
			buildPermissionsNamespace(database).set_executing(id),
		).resolves.toBe(false);
		expect((await rows())[0]!.status).toBe('approved');
	});

	it('does not close an approval another call has just taken', async () => {
		const api = bind();
		await approved(api);
		const [{ id }] = (await rows()) as [{ id: string }];
		const first = await claimApproval(database, id);
		await database.db
			.updateTable('corsair_permissions')
			.set({ updated_at: new Date(Date.now() - CLAIM_ABANDONED_MS) })
			.execute();
		// Someone reads the old record here. Before they close it, the first call
		// fails and a retry takes the approval.
		await first?.settle();
		const retry = await claimApproval(database, id);
		await expect(retireApproval(database, id)).resolves.toBe(false);
		await retry?.complete();
		expect((await rows())[0]!.status).toBe('completed');
	});

	it('records that a call ran when it returns after being given up on', async () => {
		const api = bind();
		await approved(api);
		let finish = (_: string) => {};
		body = () => new Promise((resolve) => (finish = resolve));
		const slow = api.purge({ id: 1 });
		await tick();
		await database.db
			.updateTable('corsair_permissions')
			.set({ updated_at: new Date(Date.now() - CLAIM_ABANDONED_MS) })
			.execute();
		await expect(api.purge({ id: 1 })).rejects.toThrow(PermissionRequiredError);
		finish('purged');
		await expect(slow).resolves.toBe('purged');
		expect((await rows()).map((r) => [r.status, r.error]).sort()).toEqual([
			['completed', null],
			['pending', null],
		]);
	});

	it('still counts a running call after its approval would have expired', async () => {
		const api = bind();
		await approved(api);
		body = async () => {
			await tick(30);
			return 'purged';
		};
		const running = api.purge({ id: 1 });
		await tick();
		await database.db
			.updateTable('corsair_permissions')
			.set({ expires_at: new Date(Date.now() - 1_000).toISOString() })
			.execute();
		await expect(api.purge({ id: 1 })).rejects.toMatchObject({
			reason: 'used',
		});
		await expect(running).resolves.toBe('purged');
		expect(await rows()).toHaveLength(1);
	});

	describe('executePermission', () => {
		it('records a failed call with its error', async () => {
			const api = bind();
			const token = await approved(api);
			body = async () => {
				throw new Error('provider said no');
			};
			await expect(
				executePermission(instance(api), token),
			).resolves.toMatchObject({ error: 'provider said no' });
			expect((await rows())[0]).toMatchObject({
				status: 'failed',
				error: 'provider said no',
			});
		});

		it('records a call that ran as completed when an after hook throws', async () => {
			const api = bind({
				hooks: {
					purge: {
						after: async () => {
							throw new Error('hook failed');
						},
					},
				},
			});
			const token = await approved(api);
			await expect(
				executePermission(instance(api), token),
			).resolves.toMatchObject({ error: 'hook failed' });
			expect((await rows())[0]!.status).toBe('completed');
			expect(runs).toBe(1);
		});

		it('gives the approval back when a before hook stops the call', async () => {
			let stop = true;
			const api = bind({
				hooks: {
					purge: {
						before: async (ctx, args) => ({ ctx, args, continue: !stop }),
					},
				},
			});
			const token = await approved(api);
			await expect(
				executePermission(instance(api), token),
			).resolves.toMatchObject({
				result: null,
				error: expect.stringContaining('did not run'),
			});
			expect((await rows())[0]!.status).toBe('approved');
			stop = false;
			await expect(
				executePermission(instance(api), token),
			).resolves.toMatchObject({ result: 'purged' });
			expect(runs).toBe(1);
		});
	});

	it('gives the approval back when the key cannot be read', async () => {
		let missing = true;
		const api = bind({
			keyBuilder: async () => {
				if (missing) throw new Error('no key');
				return 'key';
			},
		});
		await approved(api);
		await expect(api.purge({ id: 1 })).rejects.toThrow('no key');
		missing = false;
		await expect(api.purge({ id: 1 })).resolves.toBe('purged');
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
