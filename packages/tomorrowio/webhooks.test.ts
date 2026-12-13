import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { tomorrowio } from './index';

const body = {
	data: {
		alert: { name: 'Private' },
		insight: { id: 'floods' },
		locations: [{ id: 'private' }],
		notification: { type: 'PUBLISH', title: 'Private' },
	},
};
const raw = JSON.stringify(body, null, 2);
const header = 'x-signature';
const query = { tenantId: 'harbor', account: '12' };
function sign(secret = 'mock-harbor', time = Math.floor(Date.now() / 1000)) {
	const digest = createHmac('sha256', secret)
		.update(String(time))
		.digest('hex');
	return { [header]: 't=' + time + ',sig=' + digest };
}
it('authenticates scoped deliveries and forwards only the allowed fields', async () => {
	const db = createTestDatabase();
	try {
		const after = jest.fn();
		const client = createCorsair({
			plugins: [
				tomorrowio({ webhookHooks: { alerts: { received: { after } } } }),
			],
			database: db.db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			multiTenancy: true,
		});
		for (const tenant of ['harbor', 'ridge', 'empty']) {
			if (tenant === 'harbor')
				await createIntegrationAndAccount(db.db, 'tomorrowio', tenant);
			const keys = client.withTenant(tenant).tomorrowio.keys;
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
				processWebhook(client, headers, raw, query, { plugin: 'tomorrowio' }),
			).resolves.toMatchObject(failed);
		}
		await expect(
			processWebhook(client, sign(), JSON.stringify({ data: {} }), query, {
				plugin: 'tomorrowio',
			}),
		).resolves.toMatchObject({ plugin: null });
		for (const tenantId of ['empty', 'ridge']) {
			await expect(
				processWebhook(client, sign(), raw, { ...query, tenantId }),
			).resolves.toMatchObject(failed);
		}
		const trusted = { plugin: 'tomorrowio', hubVerified: true };
		await expect(
			processWebhook(client, {}, raw, { ...query, tenantId: 'ridge' }, trusted),
		).resolves.toMatchObject(failed);
		expect(after).not.toHaveBeenCalled();
		await expect(
			processWebhook(client, sign(), raw, query),
		).resolves.toMatchObject({
			action: 'alerts.received',
			response: { success: true },
		});
		expect(after.mock.calls[0][1].data).toEqual({ type: 'alert.received' });
		// The timestamp MAC cannot protect even a well-formed modified body.
		const changed = raw.replace('Private', 'Altered');
		await expect(
			processWebhook(client, sign('mock-harbor', Date.now()), changed, query),
		).resolves.toMatchObject({ response: { success: true } });
		expect(after.mock.calls[1][1].data).toEqual({ type: 'alert.received' });
		await expect(
			processWebhook(
				client,
				{},
				body,
				{ ...query, tenantId: 'empty' },
				trusted,
			),
		).resolves.toMatchObject({
			action: 'alerts.received',
			response: { success: true },
		});
		await expect(
			processWebhook(client, {}, body, { tenantId: 'empty' }, trusted),
		).resolves.toMatchObject(failed);
		const handler =
			client.withTenant('harbor').tomorrowio.webhooks.alerts.received.handler;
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
	const build = tomorrowio({ key: 'configured' }).keyBuilder!;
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

it('selects a named account by row ID independently of the public webhook ID', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'tomorrowio', 'harbor');
		const first = await db
			.selectFrom('corsair_accounts')
			.selectAll()
			.executeTakeFirstOrThrow();
		const savedAccountId = 'second-account';
		await db
			.insertInto('corsair_accounts')
			.values({ ...first, id: savedAccountId })
			.execute();
		const after = jest.fn();
		const client = createCorsair({
			plugins: [
				tomorrowio({ webhookHooks: { alerts: { received: { after } } } }),
			],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			multiTenancy: true,
			multiAccount: true,
		});
		for (const [accountId, secret] of [
			[first.id, 'other-secret'],
			[savedAccountId, 'mock-harbor'],
		] as const) {
			const keys = client.withTenant('harbor', {
				accounts: { tomorrowio: accountId },
			}).tomorrowio.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_id('coastal');
			await keys.set_webhook_secret(secret);
		}
		const accounts = await client
			.withTenant('harbor')
			.tomorrowio.accounts.list();
		const row = accounts.find((account) => account.id === savedAccountId);
		if (!row) throw new Error('Unknown Tomorrow.io account');
		const receiver = { tenantId: 'harbor', account: 'coastal' };
		for (const accountId of [first.id, 'missing-account']) {
			await expect(
				processWebhook(client, sign(), raw, receiver, {
					accountId,
					accountRequired: true,
				}),
			).resolves.toMatchObject({ response: { success: false } });
		}
		expect(after).not.toHaveBeenCalled();
		await expect(
			processWebhook(client, sign(), raw, receiver, {
				accountId: row.id,
				accountRequired: true,
			}),
		).resolves.toMatchObject({
			action: 'alerts.received',
			response: { success: true },
		});
		expect(after).toHaveBeenCalledTimes(1);
	} finally {
		cleanup();
	}
});
