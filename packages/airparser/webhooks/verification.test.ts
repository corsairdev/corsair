import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { airparser } from '../index';

it('uses the tenant account secret to verify the original request bytes', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'airparser', 'alpha');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'airparser-beta',
				tenant_id: 'beta',
				integration_id: 'airparser-integration',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [airparser()],
			database: db.db,
			multiTenancy: true,
			kek: Buffer.alloc(32, 77).toString('base64'),
		});
		const body = JSON.stringify(
			{
				_id: 'doc-1',
				inbox_id: 'inbox-a',
				status: 'parsed',
				json: { total: 52 },
			},
			null,
			2,
		);
		const alpha = 'fixture-alpha-signing';
		const beta = 'fixture-beta-signing';
		for (const [tenant, secret] of [
			['alpha', alpha],
			['beta', beta],
		] as const) {
			const keys = corsair.withTenant(tenant).airparser.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_secret(secret);
			const headers = {
				'airparser-signature': createHmac('sha256', secret)
					.update(body)
					.digest('base64'),
			};
			await expect(
				processWebhook(corsair, headers, body, { tenantId: tenant }),
			).resolves.toMatchObject({
				action: 'events.documentParsed',
				response: { success: true },
			});
			await expect(
				processWebhook(corsair, headers, body + '\n', { tenantId: tenant }),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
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
