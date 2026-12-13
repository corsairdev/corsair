import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { printify } from './index';

function sign(body: string, key: string) {
	return {
		'X-Pfy-Signature':
			'sha256=' + createHmac('sha256', key).update(body).digest('hex'),
	};
}
it('routes verified raw events to the owning shop only', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'printify', 'west');
		const time = new Date();
		await db
			.insertInto('corsair_accounts')
			.values({
				id: 'printify-account-east',
				created_at: time,
				updated_at: time,
				tenant_id: 'east',
				integration_id: 'printify-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const app = createCorsair({
			plugins: [printify()],
			database: db,
			kek: Buffer.alloc(32, 8).toString('base64'),
			multiTenancy: true,
		});
		await app.keys.printify.issue_new_dek();
		for (const tenant of ['east', 'west']) {
			const keys = app.withTenant(tenant).printify.keys;
			await keys.issue_new_dek();
			const shop = tenant === 'east' ? 832 : 831;
			await keys.set_webhook_shop_id(String(shop));
			await keys.set_webhook_signing_secret('mock-' + tenant);
			const body = JSON.stringify(
				{
					id: 'evt',
					type: 'order:created',
					created_at: '2017-04-18 13:24:28+00:00',
					resource: { id: 'order', type: 'order', data: { shop_id: shop } },
				},
				null,
				2,
			);
			await expect(
				processWebhook(app, sign(body, 'mock-' + tenant), body),
			).resolves.toMatchObject({ response: { success: true } });
			for (const headers of [
				sign(body, tenant === 'east' ? 'mock-west' : 'mock-east'),
				sign(body + ' ', 'mock-' + tenant),
				{ 'X-Pfy-Signature': 'invalid' },
			]) {
				await expect(processWebhook(app, headers, body)).resolves.toMatchObject(
					{ response: { statusCode: 401 } },
				);
			}
		}
	} finally {
		cleanup();
	}
});
