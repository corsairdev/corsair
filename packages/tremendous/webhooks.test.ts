import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { tremendous } from './index';

const campaign = JSON.stringify({
	event: 'CAMPAIGNS.CREATED',
	uuid: '5ccc7bb1-7659-4e23-a407-77d8cd9c62f5',
	created_utc: '2021-04-06T20:05:01.037-04:00',
	payload: { resource: { id: '2V3PCCL7QXDA', type: 'campaigns' }, meta: {} },
});
const secretA = 'mock-tremendous-signing-a';
const secretB = 'mock-tremendous-signing-b';
function sign(raw: string, secret: string) {
	return {
		'Tremendous-Webhook-Signature': `sha256=${createHmac('sha256', secret).update(raw).digest('hex')}`,
	};
}

it('binds each callback to its configured tenant and verifies the exact raw body', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'tremendous', 'rewards-a');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'tremendous-account-b',
				tenant_id: 'rewards-b',
				integration_id: 'tremendous-integration',
				config: {},
				created_at: now,
				updated_at: now,
			})
			.execute();
		const c = createCorsair({
			plugins: [tremendous()],
			database: db.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		for (const [tenantId, secret] of [
			['rewards-a', secretA],
			['rewards-b', secretB],
		] as const) {
			const { keys } = c.withTenant(tenantId).tremendous;
			await keys.issue_new_dek();
			await keys.set_webhook_signature(secret);
			await expect(
				processWebhook(c, sign(campaign, secret), campaign, { tenantId }),
			).resolves.toMatchObject({
				action: 'campaigns.created',
				response: { success: true },
			});
		}
		await expect(
			processWebhook(c, sign(campaign, secretA), campaign, {
				tenantId: 'rewards-b',
			}),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	} finally {
		db.cleanup();
	}
});

it('handles a Hub replay without the Tremendous signature', async () => {
	const c = createCorsair({ plugins: [tremendous()] });
	await expect(
		processWebhook(c, {}, campaign, undefined, {
			plugin: 'tremendous',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'campaigns.created',
		response: { success: true },
	});
});
