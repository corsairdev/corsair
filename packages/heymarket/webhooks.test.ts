import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { heymarket, heymarketWebhookSchemas } from './index';

const delivery = {
	type: 'message_recieved',
	id: '6f1d5b0c-2a4e-4c8f-9b3a-7d2e1f4a8c60',
	event_data: {
		id: 9980041,
		text: 'What are your hours?',
		channel: 'sms',
		team_id: 51204,
	},
};

it.each(['undelivered', 'dropped', 'bounce'])(
	'preserves the documented failure status %s',
	async (status) => {
		const after = jest.fn();
		const app = createCorsair({
			plugins: [
				heymarket({ webhookHooks: { events: { messageFailed: { after } } } }),
			],
		});
		const payload = {
			...delivery,
			type: 'message_failed',
			event_data: { ...delivery.event_data, status },
		};
		await processWebhook(app, {}, JSON.stringify(payload), undefined, {
			plugin: 'heymarket',
			hubVerified: true,
		});
		expect(after).toHaveBeenCalledWith(
			expect.anything(),
			expect.objectContaining({
				data: expect.objectContaining({
					event_data: expect.objectContaining({ status }),
				}),
			}),
			undefined,
		);
	},
);

it.each(Object.entries(heymarketWebhookSchemas))(
	'handles verified Hub replay for %s',
	async (_, { response }) => {
		const shape = response.shape.type;
		const payload = { ...delivery, type: shape.value };
		const app = createCorsair({ plugins: [heymarket()] });
		await expect(
			processWebhook(app, {}, JSON.stringify(payload), undefined, {
				plugin: 'heymarket',
				hubVerified: true,
			}),
		).resolves.toMatchObject({ response: { success: true } });
	},
);

it('routes by callback ID, verifies two stored tokens, and removes the token from the event', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'heymarket', 'west');
		const now = new Date();
		await db
			.insertInto('corsair_accounts')
			.values({
				id: 'heymarket-account-east',
				integration_id: 'heymarket-integration',
				tenant_id: 'east',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const after = jest.fn();
		const app = createCorsair({
			plugins: [
				heymarket({ webhookHooks: { events: { messageReceived: { after } } } }),
			],
			database: db,
			kek: Buffer.alloc(32, 8).toString('base64'),
			multiTenancy: true,
		});
		await app.keys.heymarket.issue_new_dek();
		for (const tenant of ['west', 'east']) {
			const keys = app.withTenant(tenant).heymarket.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_routing_id(`route-${tenant}`);
			await keys.set_webhook_token(`unit-${tenant}`);
		}
		for (const [tenant, other] of [
			['west', 'east'],
			['east', 'west'],
		]) {
			const query = { routing_id: `route-${tenant}` };
			await expect(
				processWebhook(
					app,
					{},
					JSON.stringify({ ...delivery, token: `unit-${tenant}` }),
					query,
				),
			).resolves.toMatchObject({ response: { success: true } });
			await expect(
				processWebhook(
					app,
					{},
					JSON.stringify({ ...delivery, token: `unit-${other}` }),
					query,
				),
			).resolves.toMatchObject({ response: { statusCode: 401 } });
			expect(after).toHaveBeenLastCalledWith(
				expect.objectContaining({ tenantId: tenant }),
				expect.objectContaining({
					data: {
						...delivery,
						event_data: { id: 9980041, channel: 'sms', team_id: 51204 },
					},
				}),
				undefined,
			);
		}
		expect(after).toHaveBeenCalledTimes(2);
	} finally {
		cleanup();
	}
});
