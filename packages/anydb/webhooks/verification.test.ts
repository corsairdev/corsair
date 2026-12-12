import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { anydb } from '../index';

it('verifies the original request using the webhook secret for the named tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'anydb', 'alpha');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'anydb-beta',
				tenant_id: 'beta',
				integration_id: 'anydb-integration',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [anydb()],
			database: db.db,
			multiTenancy: true,
			kek: Buffer.alloc(32, 87).toString('base64'),
		});
		const body = JSON.stringify(
			{ event: 'RECORD_CREATE', recordId: 'record-1' },
			null,
			2,
		);
		for (const [tenant, secret] of [
			['alpha', 'fixture-alpha'],
			['beta', 'fixture-beta'],
		] as const) {
			const keys = corsair.withTenant(tenant).anydb.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_secret(secret);
			const headers = {
				'user-agent': 'AnyDB-Webhook/1.0',
				'x-webhook-signature': createHmac('sha256', secret)
					.update(body)
					.digest('hex'),
			};
			await expect(
				processWebhook(corsair, headers, body, { tenantId: tenant }),
			).resolves.toMatchObject({
				action: 'events.received',
				response: { success: true },
			});
			await expect(
				processWebhook(corsair, headers, body, {
					tenantId: tenant === 'alpha' ? 'beta' : 'alpha',
				}),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
		}
	} finally {
		db.cleanup();
	}
});
