import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { signeasy } from '../index';

const KEK = '0123456789abcdef0123456789abcdef';
const headers = { 'content-type': 'application/json' };
const event = {
	data: {
		id: 100002311,
		owner_user_id: 1234567,
		signed_file_id: '100002311',
		owner_first_name: 'John',
	},
	metadata: {
		event_type: 'rs.completed',
		token: 'first-test-webhook-token',
		event_user_id: '8765432',
		client_id: null,
	},
	request_info: { id: 'order-ref-123', source: 'partner@example.org' },
};

it('routes envelope completion and self-signing to the stored owner and rejects cross-tenant secrets', async () => {
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'signeasy', 'first');
		const now = new Date();
		await testDb.db
			.insertInto('corsair_accounts')
			.values({
				id: 'signeasy-account-second',
				tenant_id: 'second',
				integration_id: 'signeasy-integration',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const client = createCorsair({
			plugins: [signeasy()],
			database: testDb.db,
			multiTenancy: true,
			kek: KEK,
		});
		for (const [tenant, owner] of [
			['first', '1234567'],
			['second', '1234568'],
		] as const) {
			const keys = client.withTenant(tenant).signeasy.keys;
			await keys.issue_new_dek();
			await keys.set_owner_user_id(owner);
			await keys.set_webhook_signature(`${tenant}-test-webhook-token`);
		}
		await expect(
			processWebhook(client, headers, JSON.stringify(event)),
		).resolves.toMatchObject({
			action: 'envelopes.completed',
			response: { success: true },
		});
		const delivered = await client
			.withTenant('first')
			.signeasy.webhooks.envelopes.completed.handler({
				headers,
				payload: event,
			});
		expect(delivered.data).toMatchObject({
			data: { id: event.data.id },
			metadata: { event_type: 'rs.completed' },
		});
		expect(JSON.stringify(delivered.data)).not.toContain('owner_first_name');
		expect(delivered.data).not.toHaveProperty('request_info');
		const selfSigned = {
			data: { id: 110565575, user_id: 1234568 },
			metadata: {
				...event.metadata,
				event_type: 'document.signed',
				token: 'second-test-webhook-token',
			},
		};
		await expect(
			processWebhook(client, headers, JSON.stringify(selfSigned)),
		).resolves.toMatchObject({
			action: 'documents.signed',
			response: { success: true },
		});
		const wrong = {
			...event,
			metadata: { ...event.metadata, token: 'second-test-webhook-token' },
		};
		await expect(
			processWebhook(client, headers, JSON.stringify(wrong)),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	} finally {
		testDb.cleanup();
	}
});

it('matches a trusted Hub retry after callback credentials are stripped', async () => {
	const client = createCorsair({ plugins: [signeasy()] });
	const clean = { ...event, metadata: { ...event.metadata, token: null } };
	await expect(
		processWebhook(client, headers, JSON.stringify(clean), undefined, {
			plugin: 'signeasy',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'envelopes.completed',
		response: { success: true },
	});
});
