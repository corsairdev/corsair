import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { emaillistverify } from './index';

const body = {
	id: '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed',
	createdAt: '2026-12-04T05:41:12Z',
	schedule: { id: 12, name: 'Private' },
	run: { id: 77, listId: 2324475 },
	downloadUrl: 'https://private.invalid',
	type: 'scheduled_verification.completed',
};
const raw = JSON.stringify(body, null, 2);
const header = 'elv-signature';
const query = { tenantId: 'harbor', account: '12' };
function sign(secret = 'mock-harbor', time = Math.floor(Date.now() / 1000)) {
	const digest = createHmac('sha256', secret)
		.update(time + '.' + raw)
		.digest('hex');
	return { [header]: 't=' + time + ',v1=' + digest };
}
it('authenticates scoped deliveries and forwards only the allowed fields', async () => {
	const db = createTestDatabase();
	try {
		const after = jest.fn();
		const client = createCorsair({
			plugins: [
				emaillistverify({
					webhookHooks: { schedules: { completed: { after } } },
				}),
			],
			database: db.db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			multiTenancy: true,
		});
		for (const tenant of ['harbor', 'ridge', 'empty']) {
			if (tenant === 'harbor')
				await createIntegrationAndAccount(db.db, 'emaillistverify', tenant);
			const keys = client.withTenant(tenant).emaillistverify.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_id(tenant === 'ridge' ? '13' : '12');
			if (tenant !== 'empty') await keys.set_webhook_secret('mock-' + tenant);
		}
		const failed = { response: { success: false } };
		for (const headers of [
			sign('wrong'),
			sign('mock-harbor', Math.floor(Date.now() / 1000) - 301),
			{ [header]: sign()[header] + ',t=1' },
			{ hubVerified: 'true' },
		]) {
			await expect(
				processWebhook(client, headers, raw, query, {
					plugin: 'emaillistverify',
				}),
			).resolves.toMatchObject(failed);
		}
		await expect(
			processWebhook(client, sign(), raw + ' ', query, {
				plugin: 'emaillistverify',
			}),
		).resolves.toMatchObject(failed);
		for (const tenantId of ['empty', 'ridge']) {
			await expect(
				processWebhook(client, sign(), raw, { ...query, tenantId }),
			).resolves.toMatchObject(failed);
		}
		const trusted = { plugin: 'emaillistverify', hubVerified: true };
		await expect(
			processWebhook(client, {}, raw, { ...query, tenantId: 'ridge' }, trusted),
		).resolves.toMatchObject(failed);
		expect(after).not.toHaveBeenCalled();
		await expect(
			processWebhook(client, sign(), raw, query),
		).resolves.toMatchObject({
			action: 'schedules.completed',
			response: { success: true },
		});
		expect(after.mock.calls[0][1].data).toEqual({
			id: body.id,
			type: body.type,
			createdAt: body.createdAt,
			schedule: { id: 12 },
			run: body.run,
		});
		for (const [action, type] of Object.entries({
			completed: 'scheduled_verification.completed',
			skipped: 'scheduled_verification.skipped',
			failed: 'scheduled_verification.failed',
			test: 'scheduled_verification.test',
		})) {
			const payload = {
				...body,
				type,
				run: action === 'test' ? null : body.run,
			};
			await expect(
				processWebhook(
					client,
					{},
					payload,
					{ ...query, tenantId: 'empty' },
					trusted,
				),
			).resolves.toMatchObject({
				action: 'schedules.' + action,
				response: { success: true },
			});
		}
		const handler =
			client.withTenant('harbor').emaillistverify.webhooks.schedules.completed
				.handler;
		for (const headers of [
			{ [header]: [sign()[header], sign()[header]] },
			{ ...sign(), [header.toUpperCase()]: sign()[header] },
		]) {
			await expect(
				handler({ headers, rawBody: raw, payload: body, query }),
			).resolves.toMatchObject({ success: false });
		}
		await expect(
			handler({ headers: {}, payload: {}, hubVerified: true, query }),
		).resolves.toMatchObject({ success: false });
	} finally {
		db.cleanup();
	}
});
it('does not borrow the option API key for a partially stored account', async () => {
	const build = emaillistverify({ key: 'configured' }).keyBuilder!;
	for (const field of ['get_webhook_secret', 'get_webhook_id']) {
		// Supply only the fields read by the handler so missing credentials can be tested in isolation.
		const ctx = {
			tenantId: 'default',
			hasExplicitAccount: false,
			keys: { [field]: async () => 'partial' },
		};
		await expect(
			build(ctx as unknown as Parameters<typeof build>[0], 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	}
});

it('binds the receiver to its configured account and refuses cross-tenant rows', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'emaillistverify', 'harbor');
		const first = await db
			.selectFrom('corsair_accounts')
			.selectAll()
			.executeTakeFirstOrThrow();
		const accountId = 'scheduled-account';
		await db
			.insertInto('corsair_accounts')
			.values({ ...first, id: accountId })
			.execute();
		const after = jest.fn();
		const client = createCorsair({
			plugins: [
				emaillistverify({
					webhookHooks: { schedules: { completed: { after } } },
				}),
			],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			multiTenancy: true,
			multiAccount: true,
		});
		for (const [id, secret] of [
			[first.id, 'wrong-secret'],
			[accountId, 'mock-harbor'],
		] as const) {
			const keys = client.withTenant('harbor', {
				accounts: { emaillistverify: id },
			}).emaillistverify.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_id('12');
			await keys.set_webhook_secret(secret);
		}
		const options = {
			plugin: 'emaillistverify',
			accountId,
			accountRequired: true,
		};
		for (const tenantId of ['ridge', 'harbor']) {
			const binding =
				tenantId === 'ridge' ? options : { ...options, accountId: first.id };
			await expect(
				processWebhook(client, sign(), raw, { tenantId }, binding),
			).resolves.toMatchObject({ response: { success: false } });
		}
		expect(after).not.toHaveBeenCalled();
		await expect(
			processWebhook(client, sign(), raw, { tenantId: 'harbor' }, options),
		).resolves.toMatchObject({
			action: 'schedules.completed',
			response: { success: true },
		});
		expect(after).toHaveBeenCalledTimes(1);
	} finally {
		cleanup();
	}
});
it.each(['get_webhook_id', 'get_webhook_secret'] as const)(
	'returns a sanitized retryable response if %s fails',
	async (field) => {
		const { webhooks } = await import('./webhooks');
		const keys = {
			get_webhook_id: async () => '12',
			get_webhook_secret: async () => 'mock-harbor',
			[field]: async () => {
				throw new Error('private storage error');
			},
		};
		// Inject only the key readers to reproduce an outage without breaking the test database.
		const handler = webhooks.schedules.completed.handler;
		const request = { headers: sign(), rawBody: raw, payload: body, query };
		await expect(
			handler({ keys } as unknown as Parameters<typeof handler>[0], request),
		).resolves.toEqual({
			success: false,
			statusCode: 503,
			error: 'Webhook credentials unavailable',
		});
	},
);
it.each([undefined, 'uninitialized'])(
	'keeps missing credentials non-retryable %#',
	async (state) => {
		const { webhooks } = await import('./webhooks');
		const keys = {
			get_webhook_id: async () => {
				if (state) throw new Error('No DEK found for account');
				return undefined;
			},
		};
		// Inject only the key readers to reproduce an outage without breaking the test database.
		const handler = webhooks.schedules.completed.handler;
		await expect(
			handler({ keys } as unknown as Parameters<typeof handler>[0], {
				headers: sign(),
				rawBody: raw,
				payload: body,
				query,
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	},
);
