import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { factorial } from './index';
import { FACTORIAL_EVENT_TYPES } from './webhooks/event-types';

const body = {
	id: 2,
	company_id: 1,
	first_name: 'Ana',
	bank_number: 'ES0000001111222233334444',
};
const event = 'employees/employee/update';

describe('Factorial webhook challenge', () => {
	it.each(FACTORIAL_EVENT_TYPES)(
		'routes the configured %s subscription after Hub verification',
		async (event) => {
			const corsair = createCorsair({ plugins: [factorial()] });
			await expect(
				processWebhook(
					corsair,
					{},
					body,
					{ event },
					{ plugin: 'factorial', hubVerified: true },
				),
			).resolves.toMatchObject({
				action: 'notifications.received',
				response: { success: true },
			});
		},
	);

	it('uses the stored company and challenge for each named tenant', async () => {
		const db = createTestDatabase();
		try {
			await createIntegrationAndAccount(db.db, 'factorial', 'harbor');
			const now = new Date();
			await db.db
				.insertInto('corsair_accounts')
				.values({
					id: 'factorial-account-northside',
					created_at: now,
					updated_at: now,
					tenant_id: 'northside',
					integration_id: 'factorial-integration',
					config: {},
					dek: undefined,
				} as never)
				.execute();
			const seen: string[] = [];
			const verified = jest.fn();
			const corsair = createCorsair({
				plugins: [
					factorial({
						webhookHooks: {
							notifications: {
								received: {
									before: (ctx, args) => {
										verified();
										return { ctx, args, continue: true };
									},
									after: async (ctx, result) => {
										expect(JSON.stringify(result)).not.toContain('Ana');
										seen.push(ctx.tenantId ?? 'default');
									},
								},
							},
						},
					}),
				],
				database: db.db,
				kek: '0123456789abcdef0123456789abcdef',
				multiTenancy: true,
			});
			await corsair.keys.factorial.issue_new_dek();
			for (const [tenant, company, challenge] of [
				['harbor', 1, 'harbor challenge'],
				['northside', 2, 'northside challenge'],
			] as const) {
				const keys = corsair.withTenant(tenant).factorial.keys;
				await keys.issue_new_dek();
				await keys.set_company_id(String(company));
				await keys.set_webhook_signature(challenge);
				await expect(
					processWebhook(
						corsair,
						{ 'x-factorial-wh-challenge': challenge },
						{ ...body, company_id: company },
						{ event },
					),
				).resolves.toMatchObject({ response: { success: true } });
			}
			await expect(
				processWebhook(
					corsair,
					{ 'x-factorial-wh-challenge': 'northside challenge' },
					body,
					{ event },
				),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
			expect(seen).toEqual(['harbor', 'northside']);
			expect(verified).toHaveBeenCalledTimes(2);
		} finally {
			db.cleanup();
		}
	});
});
