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
		const app = createCorsair({
			plugins: [aftership()],
			database: db,
			kek: Buffer.alloc(32, 8).toString('base64'),
			multiTenancy: true,
		});
		await app.keys.aftership.issue_new_dek();
		for (const tenant of ['east', 'west']) {
			const keys = app.withTenant(tenant).aftership.keys;
			await keys.issue_new_dek();

			await keys.set_webhook_signing_secret('mock-' + tenant);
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
			await expect(
				processWebhook(app, sign(body, 'mock-' + tenant), body, {
					tenantId: tenant,
				}),
			).resolves.toMatchObject({ response: { success: true } });
			for (const headers of [
				sign(body, tenant === 'east' ? 'mock-west' : 'mock-east'),
				sign(body + ' ', 'mock-' + tenant),
				{ 'aftership-hmac-sha256': 'invalid' },
			]) {
				await expect(
					processWebhook(app, headers, body, { tenantId: tenant }),
				).resolves.toMatchObject({ response: { statusCode: 401 } });
			}
		}
	} finally {
		cleanup();
	}
});
