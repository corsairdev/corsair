import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { adobesign } from '../index';

const kek = '0123456789abcdef0123456789abcdef';
const subscriptions = [
	[
		'first',
		'mock-first-client',
		'mock-first-webhook',
		'mock-first-webhook-secret',
	],
	[
		'second',
		'mock-second-client',
		'mock-second-webhook',
		'mock-second-webhook-secret',
	],
] as const;

const notice = {
	event: 'AGREEMENT_ACTION_COMPLETED',
	webhookNotificationId: 'mock-notification',
	eventDate: '2026-09-20T12:00:00Z',
	agreement: { id: 'mock-agreement', signedDocument: 'U2Vuc2l0aXZlIGZpbGU=' },
};

it('acknowledges registered app intent and authenticates each delivery against its own account', async () => {
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'adobesign', 'first');
		const now = new Date();
		await testDb.db
			.insertInto('corsair_accounts')
			.values({
				id: 'adobesign-account-second',
				tenant_id: 'second',
				integration_id: 'adobesign-integration',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [adobesign()],
			database: testDb.db,
			kek,
			multiTenancy: true,
		});
		for (const [tenant, clientId, webhookId, token] of subscriptions) {
			const keys = corsair.withTenant(tenant).adobesign.keys;
			await keys.issue_new_dek();
			await keys.set_app_client_id(clientId);
			await keys.set_webhook_id(webhookId);
			await keys.set_webhook_signature(token);
		}
		const [, clientId, webhookId, token] = subscriptions[1];
		const headers = { 'X-AdobeSign-ClientId': clientId };
		await expect(processWebhook(corsair, headers, '')).resolves.toMatchObject({
			action: 'delivery.verifyIntent',
			response: { success: true },
			responseHeaders: headers,
		});
		await expect(processWebhook(corsair, headers, {})).resolves.toMatchObject({
			action: 'delivery.verifyIntent',
			response: { success: true },
			responseHeaders: headers,
		});
		const payload = JSON.stringify({ ...notice, webhookId });
		await expect(
			processWebhook(corsair, headers, payload),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		await expect(
			processWebhook(
				corsair,
				{ ...headers, 'X-Corsair-AdobeSign-Token': subscriptions[0][3] },
				payload,
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		const direct =
			corsair.withTenant('second').adobesign.webhooks.agreements.actionCompleted
				.handler;
		await expect(
			direct({
				headers: { ...headers, 'X-Corsair-AdobeSign-Token': [token, token] },
				payload: { ...notice, webhookId },
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		const valid = await processWebhook(
			corsair,
			{ ...headers, 'X-Corsair-AdobeSign-Token': token },
			payload,
		);
		expect(valid).toMatchObject({
			action: 'agreements.actionCompleted',
			response: { success: true, xAdobeSignClientId: clientId },
			returnToSender: { xAdobeSignClientId: clientId },
		});
		const handled = await corsair
			.withTenant('second')
			.adobesign.webhooks.agreements.actionCompleted.handler({
				headers: { ...headers, 'X-Corsair-AdobeSign-Token': token },
				payload: { ...notice, webhookId },
			});
		expect(handled.data).toMatchObject({ agreement: { id: 'mock-agreement' } });
		expect(JSON.stringify(handled.data)).not.toContain('signedDocument');
	} finally {
		testDb.cleanup();
	}
});

it('dispatches a trusted Hub retry without the original provider credentials', async () => {
	const corsair = createCorsair({ plugins: [adobesign()] });
	await expect(
		processWebhook(
			corsair,
			{},
			JSON.stringify({ ...notice, webhookId: 'mock-webhook' }),
			undefined,
			{ plugin: 'adobesign', hubVerified: true },
		),
	).resolves.toMatchObject({
		action: 'agreements.actionCompleted',
		response: { success: true },
	});
});
