import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { digits } from './index';

function event(entityId: string) {
	return {
		id: 'evt_2025',
		type: 'bill.created',
		api_version: '1.0',
		created: '2025-10-01T00:00:00Z',
		entityId,
		data: {
			billCreated: { billId: 'bill_8f2k1x9q', status: 'DRAFT', source: 'API' },
		},
	};
}
function sign(raw: string, secret: string) {
	const timestamp = String(Math.floor(Date.now() / 1000));
	return {
		'Webhook-Timestamp': timestamp,
		'Webhook-Signature':
			'v1=' +
			createHmac('sha256', secret).update(`${timestamp}.${raw}`).digest('hex'),
	};
}
it('verifies the documented timestamp.signature contract and handles Hub replay', async () => {
	const body = event('entity_a');
	const raw = JSON.stringify(body);
	const corsair = createCorsair({
		plugins: [
			digits({ webhookSecret: 'mock-secret', webhookEntityId: 'entity_a' }),
		],
	});
	await expect(
		processWebhook(corsair, sign(raw, 'mock-secret'), raw),
	).resolves.toMatchObject({
		action: 'bills.created',
		response: { success: true },
	});
	await expect(
		processWebhook(
			corsair,
			sign(raw, 'mock-secret'),
			JSON.stringify(event('entity_b')),
		),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	await expect(
		processWebhook(corsair, {}, body, undefined, {
			plugin: 'digits',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'bills.created',
		response: { success: true },
	});
});

it('routes two entities using stored, distinct webhook secrets', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'digits', 'entity_a');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'digits-account-b',
				integration_id: 'digits-integration',
				tenant_id: 'entity_b',
				config: {},
				created_at: now,
				updated_at: now,
			})
			.execute();
		const corsair = createCorsair({
			plugins: [digits()],
			database: db.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		for (const id of ['entity_a', 'entity_b']) {
			const { keys } = corsair.withTenant(id).digits;
			await keys.issue_new_dek();
			await keys.set_webhook_entity_id(id);
			await keys.set_webhook_secret(`secret-${id}`);
			const raw = JSON.stringify(event(id));
			await expect(
				processWebhook(corsair, sign(raw, `secret-${id}`), raw),
			).resolves.toMatchObject({
				action: 'bills.created',
				response: { success: true },
			});
		}
		const raw = JSON.stringify(event('entity_b'));
		await expect(
			processWebhook(corsair, sign(raw, 'secret-entity_a'), raw),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
	} finally {
		db.cleanup();
	}
});

it('authorizes a signed event for the configured entity before calling a hook', async () => {
	const before = jest.fn().mockImplementation((ctx, args) => ({ ctx, args }));
	const corsair = createCorsair({
		plugins: [
			digits({
				webhookSecret: 'mock-secret',
				webhookEntityId: 'entity_a',
				webhookHooks: { bills: { created: { before } } },
			}),
		],
	});
	const other = JSON.stringify(event('entity_b'));
	await expect(
		processWebhook(corsair, sign(other, 'mock-secret'), other),
	).resolves.toMatchObject({ response: { statusCode: 403 } });
	expect(before).not.toHaveBeenCalled();
	const allowed = JSON.stringify(event('entity_a'));
	await expect(
		processWebhook(corsair, sign(allowed, 'mock-secret'), allowed),
	).resolves.toMatchObject({ response: { success: true } });
	expect(before).toHaveBeenCalledTimes(1);
});
