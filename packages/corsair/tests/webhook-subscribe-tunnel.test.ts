import { createHmac, randomUUID } from 'node:crypto';
import { createCorsair } from '../core';
import {
	encryptConfig,
	encryptDEK,
	generateDEK,
} from '../core/auth/encryption';
import type { CorsairPlugin } from '../core/plugins';
import { getCorsairInternal } from '../core/utils/corsair-instance';
import { WebhookSubscribeError } from '../core/webhooks';
import { openJson } from '../hub/sync-payload';
import { setupCorsair } from '../setup';
import { processCorsair } from '../tunnel/index';
import { harden } from '../workflows/execute';
import { createTestDatabase } from './setup-db';

const KEK = 'test-kek-with-at-least-32-characters!!';
const SECRET = 'signing-secret';

function signed(type: string, payload: unknown, secret = SECRET) {
	const body = JSON.stringify({ type, payload });
	return {
		body,
		headers: {
			'x-corsair-signature': `sha256=${createHmac('sha256', secret).update(body).digest('hex')}`,
			'x-corsair-timestamp': String(Math.floor(Date.now() / 1000)),
			'x-corsair-nonce': randomUUID(),
		},
	};
}

// `unknown`: the fake vendor records whatever the contract was called with, for the tests to compare.
const seen: { key: unknown; request?: unknown }[] = [];
let mode: 'ok' | 'scope' | 'boom' = 'ok';
// Runs once when a key is read: lets a test change the accounts between the account check and the key.
let beforeKey: (() => Promise<void>) | undefined;

const vendor = {
	id: 'vendor',
	options: { authType: 'api_key' as const },
	authConfig: { api_key: { account: [] as const } },
	keyBuilder: async (ctx: { $getAccountId: () => Promise<string> }) => {
		const hook = beforeKey;
		beforeKey = undefined;
		await hook?.();
		return `key-of-${await ctx.$getAccountId()}`;
	},
	webhookContract: {
		verify: () => true,
		eventName: () => null,
		subscribe: async (ctx: { key: unknown }, request: unknown) => {
			seen.push({ key: ctx.key, request });
			if (mode === 'scope')
				throw new WebhookSubscribeError('missing_scope', 'hooks:write');
			if (mode === 'boom') throw new Error('vendor down');
			return { vendorId: 'v1', secret: 'vendor-secret' };
		},
		unsubscribe: async (ctx: { key: unknown }) => {
			seen.push({ key: ctx.key });
		},
	},
} as unknown as CorsairPlugin;

const bare = {
	id: 'bare',
	options: { authType: 'api_key' as const },
	authConfig: { api_key: { account: [] as const } },
} as unknown as CorsairPlugin;

const subscribeOnly = {
	id: 'subonly',
	options: { authType: 'api_key' as const },
	authConfig: { api_key: { account: [] as const } },
	webhookContract: {
		verify: () => true,
		eventName: () => null,
		subscribe: async () => ({ vendorId: 'v1' }),
	},
} as unknown as CorsairPlugin;

const unsubscribeOnly = {
	id: 'unsubonly',
	options: { authType: 'api_key' as const },
	authConfig: { api_key: { account: [] as const } },
	webhookContract: {
		verify: () => true,
		eventName: () => null,
		unsubscribe: async () => {},
	},
} as unknown as CorsairPlugin;

const request = { target: 'https://h/wh/1', secret: 's', resource: '' };

describe('webhook.subscribe tunnel', () => {
	let env: ReturnType<typeof createTestDatabase>;
	let corsair: ReturnType<typeof makeMulti>;
	const base = () => ({
		plugins: [vendor, bare, subscribeOnly, unsubscribeOnly],
		database: env.db,
		kek: KEK,
	});
	const makeMulti = () =>
		createCorsair({ ...base(), multiTenancy: true, multiAccount: true });
	const makeSingle = () => createCorsair({ ...base() });

	async function addAccount(
		id: string,
		tenantId: string,
		at: string,
		integration = 'vendor',
		ref = id,
	) {
		const integ = await env.db
			.selectFrom('corsair_integrations')
			.select('id')
			.where('name', '=', integration)
			.executeTakeFirstOrThrow();
		const dek = generateDEK();
		await env.db
			.insertInto('corsair_accounts')
			.values({
				id,
				created_at: new Date(at),
				updated_at: new Date(at),
				tenant_id: tenantId,
				integration_id: integ.id,
				config: encryptConfig({ account_ref: ref }, dek),
				dek: await encryptDEK(dek, KEK),
			})
			.execute();
	}

	const run = (
		c: unknown,
		type: string,
		payload: unknown,
		options: { signingSecret?: string } = { signingSecret: SECRET },
	) => processCorsair(c, signed(type, payload), options);

	const sub = (account: string, tenantId = 't1') => ({
		plugin: 'vendor',
		tenantId,
		account: { id: account },
		request,
	});

	beforeEach(async () => {
		env = createTestDatabase();
		seen.length = 0;
		mode = 'ok';
		beforeKey = undefined;
		corsair = makeMulti();
		getCorsairInternal(corsair).database!.isPg = false;
		await setupCorsair(corsair, { tenantId: 't1' });
		await env.db.deleteFrom('corsair_accounts').execute();
		await addAccount('acct-a', 't1', '2026-01-01');
		await addAccount('acct-b', 't1', '2026-02-01');
	});
	afterEach(() => env.cleanup());

	it.each(['webhook.subscribe', 'webhook.unsubscribe'])(
		'refuses %s when a database-free client cannot verify the account',
		async (type) => {
			const client = createCorsair({
				plugins: [{ ...vendor, keyBuilder: async () => 'static-key' }],
			});
			const payload = {
				...sub('acct-b', 'default'),
				subscription: { vendorId: 'v1', resource: '' },
			};

			expect(await run(client, type, payload)).toMatchObject({
				status: 'failed',
				retryable: false,
			});
			expect(seen).toEqual([]);
		},
	);

	it('keeps subscribe off the names a script can reach on the client', () => {
		const api = (corsair.withTenant('t1') as unknown as Record<string, object>)
			.vendor!;
		expect(Object.keys(api)).not.toContain('webhookSubscription');
		expect(Object.getOwnPropertySymbols(api)).toEqual([]);
	});

	it('exposes no subscribe path through the script membrane', () => {
		const api = harden(corsair.withTenant('t1'), null) as Record<
			string | symbol,
			unknown
		>;
		const vendorApi = api.vendor as Record<string | symbol, unknown>;
		for (const key of Reflect.ownKeys(vendorApi)) {
			expect(String(key)).not.toMatch(/subscri/i);
			const value = vendorApi[key];
			if (value && typeof value === 'object') {
				expect(Reflect.ownKeys(value)).toEqual(
					expect.not.arrayContaining(['subscribe', 'unsubscribe']),
				);
			}
		}
		expect(vendorApi.subscribe).toBeUndefined();
		expect(vendorApi.unsubscribe).toBeUndefined();
		expect(Object.getOwnPropertySymbols(vendorApi)).toEqual([]);
	});

	it('refuses an unsigned envelope', async () => {
		const ack = await processCorsair(
			corsair,
			{
				headers: {},
				body: JSON.stringify({
					type: 'webhook.subscribe',
					payload: sub('acct-a'),
				}),
			},
			{ allowUnsignedTunnel: true },
		);
		expect(ack).toMatchObject({ status: 'failed', retryable: false });
		expect(seen).toEqual([]);
	});

	it('fails retryably for an unknown account ref', async () => {
		const ack = await run(corsair, 'webhook.subscribe', sub('nope'));
		expect(ack).toMatchObject({ status: 'failed', retryable: true });
		expect(seen).toEqual([]);
	});

	it('runs as the named account, never another', async () => {
		await run(corsair, 'webhook.subscribe', sub('acct-b'));
		expect(seen.map((s) => s.key)).toEqual(['key-of-acct-b']);
		await run(corsair, 'webhook.subscribe', sub('acct-a'));
		expect(seen.map((s) => s.key)).toEqual(['key-of-acct-b', 'key-of-acct-a']);
	});

	it('seals the subscription with the signing secret', async () => {
		const ack = await run(corsair, 'webhook.subscribe', sub('acct-a'));
		const body = ack.webhookResponse?.body as {
			subscription: { encrypted: string };
		};
		expect(openJson(body.subscription.encrypted, SECRET)).toEqual({
			vendorId: 'v1',
			secret: 'vendor-secret',
		});
		expect(JSON.stringify(ack)).not.toContain('vendor-secret');
	});

	it('unsubscribe runs as the named account', async () => {
		const ack = await run(corsair, 'webhook.unsubscribe', {
			plugin: 'vendor',
			tenantId: 't1',
			account: { id: 'acct-b' },
			subscription: { vendorId: 'v1', resource: '' },
		});
		expect(ack).toEqual({ status: 'ok' });
		expect(seen.map((s) => s.key)).toEqual(['key-of-acct-b']);
	});

	it.each(['webhook.subscribe', 'webhook.unsubscribe'])(
		'%s gets the renewal its key was built with, on the first call too',
		async (type) => {
			const used: string[] = [];
			const useKey = async (ctx: {
				key: string;
				_refreshAuth?: () => Promise<string>;
			}) => {
				used.push(ctx.key, (await ctx._refreshAuth?.()) ?? 'no renewal');
			};
			const client = createCorsair({
				...base(),
				plugins: [
					{
						...vendor,
						keyBuilder: async (ctx: {
							_refreshAuth?: () => Promise<string>;
						}) => {
							ctx._refreshAuth = async () => 'renewed';
							return 'refused';
						},
						webhookContract: {
							verify: () => true,
							eventName: () => null,
							subscribe: async (ctx) => {
								await useKey(ctx);
								return { vendorId: 'v1' };
							},
							unsubscribe: useKey,
						},
					},
				],
				multiTenancy: true,
				multiAccount: true,
			});
			getCorsairInternal(client).database!.isPg = false;
			const ack = await run(client, type, {
				...sub('acct-a'),
				subscription: { vendorId: 'v1', resource: '' },
			});
			expect(ack).toMatchObject({ status: 'ok' });
			expect(used).toEqual(['refused', 'renewed']);
		},
	);

	it('carries code and scope on a typed refusal', async () => {
		mode = 'scope';
		const ack = await run(corsair, 'webhook.subscribe', sub('acct-a'));
		expect(ack).toMatchObject({
			status: 'failed',
			retryable: false,
			code: 'missing_scope',
			scope: 'hooks:write',
		});
	});

	it('retries other errors', async () => {
		mode = 'boom';
		const ack = await run(corsair, 'webhook.subscribe', sub('acct-a'));
		expect(ack).toMatchObject({ status: 'failed', retryable: true });
	});

	it('reports a plugin without subscribe as not_supported', async () => {
		await addAccount('bare-a', 't1', '2026-01-01', 'bare');
		const ack = await run(corsair, 'webhook.subscribe', {
			...sub('bare-a'),
			plugin: 'bare',
		});
		expect(ack).toMatchObject({
			status: 'failed',
			retryable: false,
			code: 'not_supported',
		});
	});

	it('reports not_supported before looking up the account', async () => {
		const ack = await run(corsair, 'webhook.subscribe', {
			...sub('no-such-account'),
			plugin: 'bare',
		});
		expect(ack).toMatchObject({
			status: 'failed',
			retryable: false,
			code: 'not_supported',
		});
	});

	it('reports the missing half as not_supported before the account lookup', async () => {
		const unsub = {
			plugin: 'subonly',
			tenantId: 't1',
			account: { id: 'no-such-account' },
			subscription: { vendorId: 'v1', resource: '' },
		};
		expect(await run(corsair, 'webhook.unsubscribe', unsub)).toMatchObject({
			status: 'failed',
			retryable: false,
			code: 'not_supported',
		});
		const sub2 = {
			...sub('no-such-account'),
			plugin: 'unsubonly',
		};
		expect(await run(corsair, 'webhook.subscribe', sub2)).toMatchObject({
			status: 'failed',
			retryable: false,
			code: 'not_supported',
		});
		expect(
			await run(corsair, 'webhook.subscribe', {
				...sub2,
				plugin: 'subonly',
			}),
		).toMatchObject({ status: 'failed', retryable: true });
	});

	it('a single-tenant client refuses another account', async () => {
		const single = makeSingle();
		getCorsairInternal(single).database!.isPg = false;
		await env.db.deleteFrom('corsair_accounts').execute();
		await addAccount('acct-a', 'default', '2026-01-01');
		await addAccount('acct-b', 'default', '2026-02-01');
		const refused = await run(
			single,
			'webhook.subscribe',
			sub('acct-b', 'default'),
		);
		expect(refused).toMatchObject({ status: 'failed', retryable: false });
		expect(refused.error).toContain('multiTenancy');
		expect(seen).toEqual([]);
		const ok = await run(single, 'webhook.subscribe', sub('acct-a', 'default'));
		expect(ok.status).toBe('ok');
		expect(seen.map((s) => s.key)).toEqual(['key-of-acct-a']);
	});

	it('a single-tenant client keeps the checked account when another becomes the first', async () => {
		const single = makeSingle();
		getCorsairInternal(single).database!.isPg = false;
		await env.db.deleteFrom('corsair_accounts').execute();
		await addAccount('acct-a', 'default', '2026-01-01');
		await addAccount('acct-b', 'default', '2026-02-01');
		beforeKey = () =>
			env.db
				.updateTable('corsair_accounts')
				.set({ created_at: new Date('2025-01-01') })
				.where('id', '=', 'acct-b')
				.execute()
				.then(() => undefined);
		const ok = await run(single, 'webhook.subscribe', sub('acct-a', 'default'));
		expect(ok.status).toBe('ok');
		expect(seen.map((s) => s.key)).toEqual(['key-of-acct-a']);
	});

	it.each([
		['t1', 'webhook.subscribe'],
		['t1', 'webhook.unsubscribe'],
		['default', 'webhook.subscribe'],
		['default', 'webhook.unsubscribe'],
	])(
		'tenant %s: %s refuses once a reconnect gives the row to another identity',
		async (tenantId, type) => {
			const client = tenantId === 't1' ? corsair : makeSingle();
			getCorsairInternal(client).database!.isPg = false;
			await env.db.deleteFrom('corsair_accounts').execute();
			await addAccount('row-1', tenantId, '2026-01-01', 'vendor', 'org-a');
			// What a single-account reconnect does: the same row, another identity, its tokens started clean.
			beforeKey = async () => {
				const dek = generateDEK();
				await env.db
					.updateTable('corsair_accounts')
					.set({
						config: encryptConfig({ account_ref: 'org-b' }, dek),
						dek: await encryptDEK(dek, KEK),
					})
					.where('id', '=', 'row-1')
					.execute();
			};
			const payload =
				type === 'webhook.subscribe'
					? sub('org-a', tenantId)
					: {
							plugin: 'vendor',
							tenantId,
							account: { id: 'org-a' },
							subscription: { vendorId: 'v1', resource: '' },
						};
			const res = await run(client, type, payload);
			expect(res.status).not.toBe('ok');
			expect(seen).toEqual([]);
		},
	);
});
