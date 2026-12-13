import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { orderdesk } from './index';

function signed(store: string, order: string, key: string) {
	return {
		'X-Order-Desk-Store-ID': store,
		'X-Order-Desk-Hash': createHmac('sha256', key).update(order).digest('hex'),
	};
}
it('authenticates the original form field and isolates stores on one tenant', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'orderdesk', 'west');
		const time = new Date();
		await db
			.insertInto('corsair_accounts')
			.values({
				id: 'second',
				created_at: time,
				updated_at: time,
				tenant_id: 'west',
				integration_id: 'orderdesk-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const after = jest.fn();
		const app = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 8).toString('base64'),
			multiTenancy: true,
			plugins: [
				orderdesk({
					key: 'fallback',
					storeId: '22',
					webhookHooks: { orders: { posted: { after } } },
				}),
			],
		});
		await app.keys.orderdesk.issue_new_dek();
		const order = JSON.stringify(
			{
				id: '26211',
				email: 'private@example.invalid',
				source_name: 'A+B & Co',
			},
			null,
			2,
		);
		const form = { order };
		const scope = { tenantId: 'west' };
		for (const [accountId, store] of [
			['orderdesk-account', '11'],
			['second', '22'],
		] as const) {
			const keys = app.withTenant('west', {
				accounts: { orderdesk: accountId },
			}).orderdesk.keys;
			await keys.issue_new_dek();
			await keys.set_store_id(store);
			const trusted = {
				plugin: 'orderdesk',
				accountId,
				accountRequired: true,
				hubVerified: true,
			};
			await expect(
				processWebhook(app, {}, form, scope, trusted),
			).resolves.toMatchObject({
				action: 'orders.posted',
				response: { success: true },
			});
			expect(after.mock.calls[0][1].data).toEqual({ id: '26211' });
			after.mockClear();
			await expect(
				processWebhook(app, signed(store, order, 'fallback'), form, scope, {
					plugin: 'orderdesk',
					accountId,
					accountRequired: true,
				}),
			).resolves.toMatchObject({ response: { statusCode: 401 } });
			await expect(
				processWebhook(
					app,
					{ 'X-Order-Desk-Store-ID': '99' },
					form,
					scope,
					trusted,
				),
			).resolves.toMatchObject({ response: { statusCode: 401 } });
			await expect(
				processWebhook(app, {}, form, { tenantId: 'other' }, trusted),
			).resolves.toMatchObject({ response: { statusCode: 503 } });
			for (const malformed of ['{', '{}', '{"id":"not-an-id"}']) {
				await expect(
					processWebhook(app, {}, { order: malformed }, scope, trusted),
				).resolves.toMatchObject({ response: { statusCode: 400 } });
			}
			await keys.set_api_key('mock-' + store);
			const valid = signed(store, order, 'mock-' + store);
			for (const headers of [
				signed(store, order + ' ', 'mock-' + store),
				signed(store, order, 'mock-wrong'),
				{ ...valid, 'X-Order-Desk-Hash': 'bad' },
				{ ...valid, 'X-Order-Desk-Store-ID': '99' },
				{ hubVerified: 'true' },
			]) {
				await expect(
					processWebhook(app, headers, { ...form, hubVerified: true }, scope, {
						plugin: 'orderdesk',
						accountId,
						accountRequired: true,
					}),
				).resolves.toMatchObject({ response: { statusCode: 401 } });
			}
			expect(after).not.toHaveBeenCalled();
			await expect(processWebhook(app, valid, form)).resolves.toMatchObject({
				action: 'orders.posted',
				response: { success: true },
			});
			expect(after).toHaveBeenCalledTimes(1);
			expect(after.mock.calls[0][0]).toMatchObject({
				tenantId: 'west',
				hasExplicitAccount: true,
			});
			expect(after.mock.calls[0][1].data).toEqual({ id: '26211' });
			after.mockClear();
		}
	} finally {
		cleanup();
	}
});
