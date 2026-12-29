import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { humaans } from './index';

function secret(text: string) {
	return `whsec_${Buffer.from(text).toString('base64')}`;
}
const event = {
	id: 'qCNHkhApepOJf0eFHuPzQbDg',
	seq: '01J4GSN4XYQ7401FXCYQPWH3V7',
	ts: '2024-08-05T08:14:24.190Z',
	action: 'emergencyContact.created',
	subject: { id: '8Rc7dFxm7OFoiwxVBIFrLRAi', type: 'person' },
	actor: { personId: '8Rc7dFxm7OFoiwxVBIFrLRAi', type: 'person' },
	entity: {
		id: 'OCPMqZtTcgFOuoc56TiKo9OT',
		fieldsChanged: ['email', 'isPrimary'],
		next: { email: 'contact@example.test', isPrimary: false },
		prev: null,
	},
};

function signed(body: string, key: string, ts = Math.floor(Date.now() / 1000)) {
	const deliveryId = 'msg_fixture_delivery';
	const signature = createHmac('sha256', key)
		.update(`${deliveryId}.${ts}.${body}`)
		.digest('base64');
	return {
		'webhook-id': deliveryId,
		'webhook-timestamp': String(ts),
		'webhook-signature': `v1,${signature}`,
	};
}

it('verifies the documented event envelope and refuses altered or stale deliveries', async () => {
	const corsair = createCorsair({
		plugins: [humaans({ webhookSecret: secret('test-signing-secret') })],
	});
	const body = JSON.stringify(event);
	const headers = signed(body, 'test-signing-secret');
	await expect(processWebhook(corsair, headers, body)).resolves.toMatchObject({
		action: 'emergencyContact.created',
		body: { id: event.id, entity: { next: { isPrimary: false } } },
		response: { success: true },
	});
	await expect(
		processWebhook(corsair, headers, body + ' '),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	await expect(
		processWebhook(corsair, signed(body, 'test-signing-secret', 1), body),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
});

it('uses two differently signed tenant callbacks and refuses a signature from the other account', async () => {
	const database = createTestDatabase();
	try {
		await createIntegrationAndAccount(database.db, 'humaans', 'tenant-a');
		const now = new Date();
		await database.db
			.insertInto('corsair_accounts')
			.values({
				id: 'humaans-account-b',
				integration_id: 'humaans-integration',
				tenant_id: 'tenant-b',
				config: {},
				created_at: now,
				updated_at: now,
			})
			.execute();
		const corsair = createCorsair({
			plugins: [humaans({ webhookSecret: secret('option-secret') })],
			database: database.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		for (const tenant of ['tenant-a', 'tenant-b']) {
			const { keys } = corsair.withTenant(tenant).humaans;
			await keys.issue_new_dek();
			await keys.set_webhook_client_id(tenant);
			await keys.set_webhook_secret(secret(tenant));
		}
		const body = JSON.stringify(event);
		for (const tenant of ['tenant-a', 'tenant-b']) {
			await expect(
				processWebhook(corsair, signed(body, tenant), body, {
					clientId: tenant,
				}),
			).resolves.toMatchObject({ response: { success: true } });
		}
		await expect(
			processWebhook(corsair, signed(body, 'tenant-a'), body, {
				clientId: 'tenant-b',
			}),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
	} finally {
		database.cleanup();
	}
});

it('accepts a Hub replay from the body when the signature header is omitted', async () => {
	const corsair = createCorsair({ plugins: [humaans()] });
	await expect(
		processWebhook(corsair, {}, event, undefined, {
			plugin: 'humaans',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'emergencyContact.created',
		response: { success: true },
	});
});

it('runs before hooks only for authenticated deliveries', async () => {
	const before = jest.fn((ctx, args) => ({ ctx, args, continue: true }));
	const corsair = createCorsair({
		plugins: [
			humaans({
				webhookSecret: secret('test-secret'),
				webhookHooks: { emergencyContact: { created: { before } } },
			}),
		],
	});
	const body = JSON.stringify(event);
	await expect(
		processWebhook(corsair, signed(body, 'wrong-key'), body),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	expect(before).not.toHaveBeenCalled();
	await expect(
		processWebhook(corsair, signed(body, 'test-secret'), body),
	).resolves.toMatchObject({ response: { success: true } });
	expect(before).toHaveBeenCalledTimes(1);
});
