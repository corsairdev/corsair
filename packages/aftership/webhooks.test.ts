import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { aftership } from './index';

function sign(body: string, key: string) {
	return {
		'aftership-hmac-sha256': createHmac('sha256', key)
			.update(body)
			.digest('base64'),
	};
}
it('routes verified raw events to the owning tenant only', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'aftership', 'west');
		const time = new Date();
		await db
			.insertInto('corsair_accounts')
			.values({
				id: 'aftership-account-east',
				created_at: time,
				updated_at: time,
				tenant_id: 'east',
				integration_id: 'aftership-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const after = jest.fn();
		const app = createCorsair({
			plugins: [
				aftership({ webhookHooks: { events: { receive: { after } } } }),
			],
			database: db,
			kek: Buffer.alloc(32, 8).toString('base64'),
			multiTenancy: true,
		});
		await app.keys.aftership.issue_new_dek();
		for (const tenant of ['east', 'west']) {
			const keys = app.withTenant(tenant).aftership.keys;
			await keys.issue_new_dek();

			const body = JSON.stringify(
				{
					event_id: '653b6be8-2ff7-4ab5-a7a6-6889a8b3bbf5',
					ts: 1713000000,
					event: 'tracking_update',
					msg: { id: 'shipment', tracking_number: '1Z999AA10123456784' },
				},
				null,
				2,
			);
			const scope = { tenantId: tenant };
			const accountId =
				tenant === 'east' ? 'aftership-account-east' : 'aftership-account';
			const trusted = {
				plugin: 'aftership',
				accountId,
				accountRequired: true,
				hubVerified: true,
			};
			const payload = JSON.parse(body);
			const enriched = {
				...payload,
				msg: { ...payload.msg, customer_email: 'private@example.invalid' },
			};
			after.mockClear();
			await expect(
				processWebhook(app, {}, enriched, scope, trusted),
			).resolves.toMatchObject({
				plugin: 'aftership',
				action: 'events.receive',
				response: { success: true },
			});
			expect(after).toHaveBeenCalledTimes(1);
			expect(after.mock.calls[0][0]).toMatchObject({
				tenantId: tenant,
				hasExplicitAccount: true,
			});
			expect(after.mock.calls[0][1].data).toEqual(payload);
			after.mockClear();
			await expect(
				processWebhook(app, {}, { ...payload, msg: null }, scope, trusted),
			).resolves.toMatchObject({ plugin: null });
			await expect(
				processWebhook(
					app,
					{},
					payload,
					{ tenantId: tenant === 'east' ? 'west' : 'east' },
					trusted,
				),
			).resolves.toMatchObject({ response: { statusCode: 503 } });
			await expect(
				processWebhook(app, sign(body, 'mock-' + tenant), body, scope),
			).resolves.toMatchObject({ response: { statusCode: 401 } });
			await expect(
				processWebhook(
					app,
					{ hubVerified: 'true' },
					{ ...payload, hubVerified: true },
					scope,
					{ plugin: 'aftership' },
				),
			).resolves.toMatchObject({ response: { statusCode: 401 } });
			await expect(
				processWebhook(app, {}, payload, scope),
			).resolves.toMatchObject({ plugin: null });

			expect(after).not.toHaveBeenCalled();
			await keys.set_webhook_signing_secret('mock-' + tenant);
			await expect(
				processWebhook(app, sign(body, 'mock-' + tenant), body, {
					tenantId: tenant,
				}),
			).resolves.toMatchObject({ response: { success: true } });
			expect(after).toHaveBeenCalledTimes(1);
			after.mockClear();
			for (const headers of [
				{
					'aftership-hmac-sha256':
						sign(body, 'mock-' + tenant)['aftership-hmac-sha256'] +
						',duplicate',
				},
				sign(body, tenant === 'east' ? 'mock-west' : 'mock-east'),
				sign(body + ' ', 'mock-' + tenant),
				{ 'aftership-hmac-sha256': 'invalid' },
			]) {
				await expect(
					processWebhook(app, headers, body, { tenantId: tenant }),
				).resolves.toMatchObject({ response: { statusCode: 401 } });
			}
			expect(after).not.toHaveBeenCalled();
		}
	} finally {
		cleanup();
	}
});

it('verifies direct deliveries against the selected account within a tenant', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'aftership', 'west');
		const row = await db
			.selectFrom('corsair_accounts')
			.selectAll()
			.executeTakeFirstOrThrow();
		await db
			.insertInto('corsair_accounts')
			.values({ ...row, id: 'second-account' })
			.execute();
		const app = createCorsair({
			plugins: [aftership()],
			database: db,
			kek: Buffer.alloc(32, 8).toString('base64'),
			multiTenancy: true,
			multiAccount: true,
		});
		for (const [accountId, value] of [
			[row.id, 'wrong'],
			['second-account', 'mock-west'],
		] as const) {
			const keys = app.withTenant('west', {
				accounts: { aftership: accountId },
			}).aftership.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_signing_secret(value);
		}
		const body = JSON.stringify({
			event_id: '653b6be8-2ff7-4ab5-a7a6-6889a8b3bbf5',
			ts: 1713000000,
			event: 'tracking_update',
			msg: { id: 'shipment', tracking_number: '1Z999AA10123456784' },
		});
		for (const accountId of [row.id, 'second-account', 'missing']) {
			const result = await processWebhook(
				app,
				sign(body, 'mock-west'),
				body,
				{ tenantId: 'west' },
				{ plugin: 'aftership', accountId, accountRequired: true },
			);
			expect(result.response?.success).toBe(accountId === 'second-account');
		}
	} finally {
		cleanup();
	}
});
