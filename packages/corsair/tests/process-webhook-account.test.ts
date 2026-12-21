import { createHmac, randomUUID } from 'node:crypto';
import { z } from 'zod';
import { createCorsair } from '../core';
import {
	encryptConfig,
	encryptDEK,
	generateDEK,
} from '../core/auth/encryption';
import type { CorsairTenantWrapper } from '../core/client';
import type { CorsairPlugin } from '../core/plugins';
import { getCorsairInternal } from '../core/utils/corsair-instance';
import { setupCorsair } from '../setup';
import { processCorsair } from '../tunnel/index';
import { processWebhook } from '../webhooks/index';
import * as tenantLinks from '../webhooks/tenant-links';
import { setWebhookTenantLink } from '../webhooks/tenant-links';
import type { EndpointCtx } from './multi-account-fixtures';
import { createTestDatabase } from './setup-db';

const KEK = 'test-kek-with-at-least-32-characters!!';

function signedHeaders(body: string, secret: string) {
	return {
		'x-corsair-signature': `sha256=${createHmac('sha256', secret).update(body).digest('hex')}`,
		'x-corsair-timestamp': String(Math.floor(Date.now() / 1000)),
		'x-corsair-nonce': randomUUID(),
	};
}

const teamOf = (request: { body: unknown }) =>
	(request.body as { team_id?: string }).team_id;

const slack = {
	id: 'slack',
	options: { authType: 'oauth_2' as const },
	authConfig: { oauth_2: { account: [] as const } },
	schema: {
		version: '1',
		entities: { notes: z.object({ title: z.string() }) },
	},
	pluginWebhookMatcher: () => true,
	pluginTenantWebhookMatcher: (request: { body: unknown }) => {
		const externalId = teamOf(request);
		return externalId ? { linkType: 'team_id', externalId } : null;
	},
	webhooks: {
		events: {
			message: {
				match: () => true,
				handler: async (ctx: EndpointCtx) => {
					await ctx.db.notes.upsertByEntityId('n1', { title: 'hi' });
					return { success: true };
				},
			},
		},
	},
} as unknown as CorsairPlugin;

describe('webhooks run as the account the delivery matched', () => {
	let env: ReturnType<typeof createTestDatabase>;
	let corsair: CorsairTenantWrapper<readonly [CorsairPlugin]>;
	beforeEach(async () => {
		env = createTestDatabase();
		corsair = createCorsair({
			plugins: [slack],
			database: env.db,
			kek: KEK,
			multiTenancy: true,
			multiAccount: true,
		});
		getCorsairInternal(corsair).database!.isPg = false;
		await setupCorsair(corsair, { tenantId: 't1' });
		await env.db.deleteFrom('corsair_accounts').execute();
	});
	afterEach(() => env.cleanup());

	const database = () => getCorsairInternal(corsair).database!;

	async function addAccount(
		id: string,
		tenantId: string,
		team?: string,
		createdAt = new Date(id === 'acct-a' ? '2026-01-01' : '2026-02-01'),
		ref = id,
	) {
		const integ = await env.db
			.selectFrom('corsair_integrations')
			.select('id')
			.where('name', '=', 'slack')
			.executeTakeFirstOrThrow();
		const dek = generateDEK();
		await env.db
			.insertInto('corsair_accounts')
			.values({
				id,
				created_at: createdAt,
				updated_at: createdAt,
				tenant_id: tenantId,
				integration_id: integ.id,
				config: encryptConfig({ account_ref: ref }, dek),
				dek: await encryptDEK(dek, KEK),
			})
			.execute();
		if (team) {
			await setWebhookTenantLink({
				database: database(),
				kek: KEK,
				pluginId: 'slack',
				tenantId,
				accountId: id,
				link: { linkType: 'team_id', externalId: team },
			});
		}
	}

	const entityAccounts = async () =>
		(
			await env.db.selectFrom('corsair_entities').select('account_id').execute()
		).map((r) => r.account_id);

	const headers = { 'content-type': 'application/json' };

	it('a delivery for team B stores its entity under account B', async () => {
		await addAccount('acct-a', 't1', 'TA');
		await addAccount('acct-b', 't1', 'TB');
		const result = await processWebhook(corsair, headers, { team_id: 'TB' });
		expect(result.response?.success).toBe(true);
		expect(await entityAccounts()).toEqual(['acct-b']);
	});

	it('a delivery for team A stores under account A', async () => {
		await addAccount('acct-a', 't1', 'TA');
		await addAccount('acct-b', 't1', 'TB');
		await processWebhook(corsair, headers, { team_id: 'TA' });
		expect(await entityAccounts()).toEqual(['acct-a']);
	});

	it('a delivery several accounts share stores under each of them', async () => {
		await addAccount('acct-a', 't1', 'TA');
		await addAccount('acct-b', 't1', 'TA');
		await addAccount('acct-c', 't2', 'TA');
		await addAccount('acct-d', 't2', 'TB');
		await processWebhook(corsair, headers, { team_id: 'TA' });
		expect((await entityAccounts()).sort()).toEqual([
			'acct-a',
			'acct-b',
			'acct-c',
		]);
	});

	describe('when one of the accounts sharing it is not connected', () => {
		const missing = (plugin: string) =>
			new Error(`[auth-missing:${plugin}] Direct the user to connect`);
		const deliver = async (extra: Record<string, unknown>) => {
			await addAccount('acct-a', 't1', 'TA');
			await addAccount('acct-b', 't2', 'TA');
			const client = createCorsair({
				plugins: [{ ...slack, ...extra } as unknown as CorsairPlugin],
				database: env.db,
				kek: KEK,
				multiTenancy: true,
				multiAccount: true,
			});
			getCorsairInternal(client).database!.isPg = false;
			return processWebhook(client, headers, { team_id: 'TA' });
		};
		type Ctx = { $getAccountId: () => Promise<string> };
		const keyExceptFor =
			(...accounts: string[]) =>
			async (ctx: Ctx) => {
				if (accounts.includes(await ctx.$getAccountId()))
					throw missing('slack');
				return 'key';
			};

		it.each([
			['acct-a', 'acct-b'],
			['acct-b', 'acct-a'],
		])(
			'accepts it when %s has no webhook key, which no retry can fix',
			async (without, other) => {
				const result = await deliver({ keyBuilder: keyExceptFor(without) });
				expect(result.response).toEqual({ success: true });
				expect(await entityAccounts()).toEqual([other]);
			},
		);

		it('fails when neither has a webhook key', async () => {
			const result = await deliver({
				keyBuilder: keyExceptFor('acct-a', 'acct-b'),
			});
			expect(result.response).toMatchObject({ statusCode: 500 });
		});

		it.each(['before', 'after'])(
			'asks for a retry when a %s hook calls an app that is not connected',
			async (when) => {
				const result = await deliver({
					keyBuilder: async () => 'key',
					webhookHooks: {
						events: {
							message: {
								[when]: async (ctx: Ctx, args: unknown) => {
									if ((await ctx.$getAccountId()) === 'acct-b')
										throw missing('linear');
									return { ctx, args };
								},
							},
						},
					},
				});
				expect(result.response).toMatchObject({
					success: false,
					statusCode: 500,
				});
			},
		);
	});

	it('a delivery whose link matches no account for an explicit tenant behaves as today', async () => {
		await addAccount('acct-a', 't1', 'TA');
		await addAccount('acct-b', 't1', 'TB');
		const result = await processWebhook(
			corsair,
			headers,
			{ team_id: 'ZZ' },
			{ tenantId: 't1' },
		);
		// Unbound with two accounts: ctx.db has no account to use.
		expect(result.response?.success).toBe(false);
		expect(result.response?.error).toContain('2 accounts');
		expect(await entityAccounts()).toEqual([]);
	});

	it('tunnel webhook with linkType/externalId binds the account', async () => {
		await addAccount('acct-a', 't1', 'TA');
		await addAccount('acct-b', 't1', 'TB');
		const secret = 'tunnel-signing-secret';
		const body = JSON.stringify({
			type: 'webhook',
			payload: {
				headers,
				body: JSON.stringify({ team_id: 'TB' }),
				plugin: 'slack',
				linkType: 'team_id',
				externalId: 'TB',
				tenantId: 't1',
			},
		});
		const ack = await processCorsair(
			corsair,
			{ headers: signedHeaders(body, secret), body },
			{ signingSecret: secret },
		);
		expect(ack.status).toBe('ok');
		expect(await entityAccounts()).toEqual(['acct-b']);
	});

	it('an account link whose tenant differs from the explicit tenant is ignored', async () => {
		await addAccount('acct-a', 't1', 'TA');
		await addAccount('acct-b', 't1', 'TB');
		await addAccount('acct-other', 't2', 'TO');
		const secret = 'tunnel-signing-secret';
		const body = JSON.stringify({
			type: 'webhook',
			payload: {
				headers,
				body: JSON.stringify({ team_id: 'TO' }),
				plugin: 'slack',
				linkType: 'team_id',
				externalId: 'TO',
				tenantId: 't1',
			},
		});
		const ack = await processCorsair(
			corsair,
			{ headers: signedHeaders(body, secret), body },
			{ signingSecret: secret },
		);
		// t1 stays unbound (two accounts), so the handler is refused rather than
		// run as t2's account.
		expect(ack.status).toBe('failed');
		expect(await entityAccounts()).toEqual([]);
	});

	it('an accountId from another tenant is ignored by processWebhook', async () => {
		await addAccount('acct-a', 't1', 'TA');
		await addAccount('acct-b', 't1', 'TB');
		await addAccount('acct-other', 't2', 'TO');
		const result = await processWebhook(
			corsair,
			headers,
			{ team_id: 'TO' },
			{ tenantId: 't1' },
			{ accountId: 'acct-other' },
		);
		expect(result.response?.success).toBe(false);
		expect(await entityAccounts()).toEqual([]);
	});

	it('a required account that is gone fails instead of running as another', async () => {
		await addAccount('acct-a', 't1', 'TA');
		const result = await processWebhook(
			corsair,
			headers,
			{ team_id: 'TA' },
			{ tenantId: 't1' },
			{ accountId: 'acct-gone', accountRequired: true },
		);
		expect(result.response?.success).toBe(false);
		expect(result.response?.statusCode).toBe(503);
		expect(await entityAccounts()).toEqual([]);
	});

	describe('a single-tenant client, which cannot be bound to an account', () => {
		const singleTenant = () => {
			const client = createCorsair({
				plugins: [slack],
				database: env.db,
				kek: KEK,
			});
			getCorsairInternal(client).database!.isPg = false;
			return client;
		};
		const required = (accountId: string) =>
			processWebhook(
				singleTenant(),
				headers,
				{ team_id: 'TB' },
				{ tenantId: 'default' },
				{ accountId, accountRequired: true },
			);

		it('never runs a delivery for B as the older A', async () => {
			await addAccount('acct-a', 'default');
			await addAccount('acct-b', 'default');
			const result = await required('acct-b');
			expect(result.response?.success).toBe(false);
			expect(await entityAccounts()).toEqual([]);
		});

		it('runs a delivery for its one account', async () => {
			await addAccount('acct-b', 'default');
			const result = await required('acct-b');
			expect(result.response?.success).toBe(true);
			expect(await entityAccounts()).toEqual(['acct-b']);
		});
	});

	it('a failing account lookup leaves an explicit-tenant tunnel delivery as before', async () => {
		await addAccount('acct-a', 't1');
		const secret = 'tunnel-signing-secret';
		const body = JSON.stringify({
			type: 'webhook',
			payload: {
				headers,
				body: JSON.stringify({ team_id: 'TA' }),
				plugin: 'slack',
				linkType: 'team_id',
				externalId: 'TA',
				tenantId: 't1',
			},
		});
		const spy = jest
			.spyOn(tenantLinks, 'resolveAccountFromWebhookLink')
			.mockRejectedValue(new Error('db down'));
		try {
			const ack = await processCorsair(
				corsair,
				{ headers: signedHeaders(body, secret), body },
				{ signingSecret: secret },
			);
			expect(ack.status).toBe('ok');
			expect(await entityAccounts()).toEqual(['acct-a']);
		} finally {
			spy.mockRestore();
		}
	});

	it('a direct webhook for an explicit tenant binds the linked account', async () => {
		await addAccount('acct-a', 't1', 'TA');
		await addAccount('acct-b', 't1', 'TB');
		const result = await processWebhook(
			corsair,
			headers,
			{ team_id: 'TB' },
			{ tenantId: 't1' },
		);
		expect(result.response?.success).toBe(true);
		expect(await entityAccounts()).toEqual(['acct-b']);
	});

	it('a failing link lookup still serves a single-account explicit tenant', async () => {
		await addAccount('acct-a', 't1');
		const spy = jest
			.spyOn(tenantLinks, 'resolveAccountFromWebhookLink')
			.mockRejectedValue(new Error('db down'));
		try {
			const result = await processWebhook(
				corsair,
				headers,
				{ team_id: 'TA' },
				{ tenantId: 't1' },
			);
			expect(result.response?.success).toBe(true);
			expect(await entityAccounts()).toEqual(['acct-a']);
		} finally {
			spy.mockRestore();
		}
	});

	it('single account, no link: unchanged', async () => {
		await addAccount('acct-a', 't1');
		const result = await processWebhook(
			corsair,
			headers,
			{ team_id: 'ZZ' },
			{ tenantId: 't1' },
		);
		expect(result.response?.success).toBe(true);
		expect(await entityAccounts()).toEqual(['acct-a']);
	});

	it('an empty tenant in the URL falls back to the tenant the delivery names', async () => {
		await addAccount('acct-b', 't2', 'TB');
		const result = await processWebhook(
			corsair,
			headers,
			{ team_id: 'TB' },
			{ tenantId: '' },
		);
		expect(result.response?.success).toBe(true);
		expect(await entityAccounts()).toEqual(['acct-b']);
	});

	describe('a delivery that names the hub account', () => {
		const secret = 'tunnel-signing-secret';
		const deliver = (
			account: string | undefined,
			tenantId: string | null = 't1',
			team?: string,
		) => {
			const body = JSON.stringify({
				type: 'webhook',
				payload: {
					headers,
					body: JSON.stringify({ team_id: team ?? 'ZZ' }),
					plugin: 'slack',
					tenantId: tenantId ?? undefined,
					...(team && { linkType: 'team_id', externalId: team }),
					...(account && { account: { id: account } }),
				},
			});
			return processCorsair(
				corsair,
				{ headers: signedHeaders(body, secret), body },
				{ signingSecret: secret },
			);
		};
		const twoAccounts = async () => {
			await addAccount('acct-a', 't1', undefined, undefined, 'hub_a');
			await addAccount('acct-b', 't1', undefined, undefined, 'hub_b');
		};

		it('runs as exactly that account', async () => {
			await twoAccounts();
			const ack = await deliver('hub_b');
			expect(ack.status).toBe('ok');
			expect(await entityAccounts()).toEqual(['acct-b']);
		});

		describe('when the plugin refuses links that match several accounts', () => {
			beforeEach(async () => {
				Object.assign(slack, { requireUniqueWebhookAccount: true });
				await addAccount('acct-a', 't1', 'TA', undefined, 'hub_a');
				await addAccount('acct-b', 't1', 'TA', undefined, 'hub_b');
			});
			afterEach(() => {
				slack.requireUniqueWebhookAccount = undefined;
			});

			it('runs as the account the signed delivery names', async () => {
				expect((await deliver('hub_b', 't1', 'TA')).status).toBe('ok');
				expect(await entityAccounts()).toEqual(['acct-b']);
			});

			it.each(['t1', null])(
				'runs nothing, and asks for no retry, when it names none (tenant %s)',
				async (tenantId) => {
					expect(await deliver(undefined, tenantId, 'TA')).toMatchObject({
						status: 'failed',
						retryable: false,
						error: expect.stringContaining('Several slack accounts'),
					});
					expect(await entityAccounts()).toEqual([]);
				},
			);
		});

		it('runs nothing, and asks for a retry, when the tenant has no such account', async () => {
			await twoAccounts();
			const ack = await deliver('hub_zz');
			expect(ack.status).toBe('failed');
			expect(ack.retryable).toBe(true);
			expect(await entityAccounts()).toEqual([]);
		});

		it('runs nothing when it names an account but no tenant', async () => {
			await twoAccounts();
			const ack = await deliver('hub_b', null);
			expect(ack.status).toBe('failed');
			expect(ack.retryable).toBe(false);
			expect(await entityAccounts()).toEqual([]);
		});

		it('never runs as a sole account that has no ref: it may hold another account', async () => {
			await addAccount('acct-a', 't1', undefined, undefined, '');
			const ack = await deliver('hub_b');
			expect(ack.status).toBe('failed');
			expect(ack.retryable).toBe(true);
			expect(await entityAccounts()).toEqual([]);
		});

		it('an unsigned delivery cannot pick the account', async () => {
			await twoAccounts();
			const body = JSON.stringify({
				type: 'webhook',
				payload: {
					headers,
					body: JSON.stringify({ team_id: 'ZZ' }),
					plugin: 'slack',
					tenantId: 't1',
					account: { id: 'hub_b' },
				},
			});
			await processCorsair(
				corsair,
				{ headers, body },
				{ allowUnsignedTunnel: true },
			);
			expect(await entityAccounts()).toEqual([]);
		});
	});
});
