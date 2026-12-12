import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { paycor } from './index';
import { PAYCOR_EVENT_TYPES } from './webhooks/event-types';

const CALLBACK = 'https://example.com/paycor/events';
const DATE = 'Tue, 15 Nov 2022 08:12:31 GMT';
const body = {
	EventType: 'Employee.Modified',
	EventId: '89610735-e570-0000-0000-000066000000',
	TenantId: 2080,
	LegalEntityId: 501123,
	ItemId: '5441d21d-4ef7-4530-b77f-99ac0a281065',
	Url: '/v2/employees/5441d21d-4ef7-4530-b77f-99ac0a281065',
};

function signed(raw: string, secret: string) {
	return {
		Date: DATE,
		'Paycor-Signature': createHmac('sha256', secret)
			.update(CALLBACK + raw + DATE)
			.digest('base64'),
	};
}

describe('signed Paycor application events', () => {
	it.each(PAYCOR_EVENT_TYPES)(
		'matches %s on a Hub retry with the signature removed',
		async (EventType) => {
			const corsair = createCorsair({ plugins: [paycor()] });
			await expect(
				processWebhook(corsair, {}, { ...body, EventType }, undefined, {
					plugin: 'paycor',
					hubVerified: true,
				}),
			).resolves.toMatchObject({
				action: 'notifications.received',
				response: { success: true },
			});
		},
	);

	it('selects the stored Paycor tenant and binds the signature to raw body, date and callback URL', async () => {
		const testDb = createTestDatabase();
		try {
			await createIntegrationAndAccount(testDb.db, 'paycor', 'harbor');
			const now = new Date();
			await testDb.db
				.insertInto('corsair_accounts')
				.values({
					id: 'paycor-account-northside',
					created_at: now,
					updated_at: now,
					tenant_id: 'northside',
					integration_id: 'paycor-integration',
					config: {},
					dek: undefined,
				} as never)
				.execute();
			const seen: string[] = [];
			const corsair = createCorsair({
				plugins: [
					paycor({
						webhookHooks: {
							notifications: {
								received: {
									after: async (ctx) => {
										seen.push(ctx.tenantId ?? 'default');
									},
								},
							},
						},
					}),
				],
				database: testDb.db,
				kek: '0123456789abcdef0123456789abcdef',
				multiTenancy: true,
			});
			await corsair.keys.paycor.issue_new_dek();
			for (const [tenant, id, secret] of [
				['harbor', 2080, 'harbor secret'],
				['northside', 939466, 'northside secret'],
			] as const) {
				const keys = corsair.withTenant(tenant).paycor.keys;
				await keys.issue_new_dek();
				await keys.set_paycor_tenant_id(String(id));
				await keys.set_webhook_url(CALLBACK);
				await keys.set_webhook_signature(secret);
				const raw = JSON.stringify({ ...body, TenantId: id }, null, 2);
				await expect(
					processWebhook(corsair, signed(raw, secret), raw),
				).resolves.toMatchObject({ response: { success: true } });
			}
			const raw = JSON.stringify(body, null, 2);
			await expect(
				processWebhook(corsair, signed(raw, 'northside secret'), raw),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
			await expect(
				processWebhook(
					corsair,
					signed(raw, 'harbor secret'),
					JSON.stringify(body),
				),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
			expect(seen).toEqual(['harbor', 'northside']);
		} finally {
			testDb.cleanup();
		}
	});
});
