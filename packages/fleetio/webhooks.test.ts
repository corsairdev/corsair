import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { FleetioContext } from './index';
import { fleetio } from './index';
import { fleetioWebhooks } from './webhooks';
import { FLEETIO_EVENTS } from './webhooks/event-types';

function sign(body: string, secret: string) {
	return {
		'X-Fleetio-Webhook-Signature': createHmac('sha256', secret)
			.update(body)
			.digest('hex'),
	};
}

const event = {
	id: 42,
	event: 'vehicle_updated',
	timestamp: '2017-11-03T10:15:38.741-05:00',
	triggered_by: 'operator@example.com',
	payload: { id: 123, current_meter_value: 110111, account_id: 11 },
};

it.each(FLEETIO_EVENTS)(
	'accepts the documented event %s on a verified retry',
	async (type) => {
		const corsair = createCorsair({ plugins: [fleetio()] });
		await expect(
			processWebhook(corsair, {}, { ...event, event: type }, undefined, {
				plugin: 'fleetio',
				hubVerified: true,
			}),
		).resolves.toMatchObject({
			action: 'events.received',
			response: { success: true },
		});
	},
);

it('resolves only the tenant whose account and raw HMAC are valid', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'fleetio', 'harbor');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'fleetio-account-northside',
				created_at: now,
				updated_at: now,
				tenant_id: 'northside',
				integration_id: 'fleetio-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [fleetio()],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		await corsair.keys.fleetio.issue_new_dek();
		for (const [tenant, id, secret] of [
			['harbor', '11', 'mock-harbor-signing-key'],
			['northside', '22', 'mock-northside-signing-key'],
		] as const) {
			const keys = corsair.withTenant(tenant).fleetio.keys;
			await keys.issue_new_dek();
			await keys.set_account_id(id);
			await keys.set_webhook_signature(secret);
		}
		const raw = JSON.stringify(event, null, 2);
		const headers = sign(raw, 'mock-harbor-signing-key');
		await expect(processWebhook(corsair, headers, raw)).resolves.toMatchObject({
			response: { success: true },
		});
		await expect(
			processWebhook(corsair, headers, raw, { tenantId: 'northside' }),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		await expect(
			processWebhook(corsair, headers, raw.replace('110111', '110112')),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		const noAccount = JSON.stringify({ ...event, payload: { id: 123 } });
		await expect(
			processWebhook(
				corsair,
				sign(noAccount, 'mock-harbor-signing-key'),
				noAccount,
				{ tenantId: 'harbor' },
			),
		).resolves.toMatchObject({ response: { success: true } });
	} finally {
		db.cleanup();
	}
});

it('excludes contact email and credentials from the verified event output', async () => {
	const body = {
		...event,
		payload: {
			...event.payload,
			email: 'operator@example.com',
			shared_key: 'mock-protected-key',
		},
	};
	const response = await fleetioWebhooks.events.received.handler(
		{} as FleetioContext,
		{ payload: body, headers: {}, hubVerified: true },
	);
	expect(response).toMatchObject({
		success: true,
		data: { event: 'vehicle_updated', payload: { id: 123 } },
	});
	expect(JSON.stringify(response.data)).not.toMatch(
		/operator@example\.com|mock-protected-key/,
	);
});

it('scrubs embedded addresses and point coordinates in webhook strings', async () => {
	const body = {
		...event,
		event: 'location_entry_created',
		payload: {
			vehicle_id: 42,
			location: 'POINT (-84.468697 33.739286)',
			address: '100 Example Lane',
			address_components: { locality: 'Mock City' },
			note: 'Contact operator@example.com or (415) 555-0132',
		},
	};
	const result = await fleetioWebhooks.events.received.handler(
		{} as FleetioContext,
		{ payload: body, headers: {}, hubVerified: true },
	);
	expect(result).toMatchObject({
		data: {
			payload: {
				vehicle_id: 42,
				location: '[REDACTED]',
				note: 'Contact [REDACTED] or [REDACTED]',
			},
		},
	});
	expect(JSON.stringify(result.data)).not.toMatch(/100 Example Lane|Mock City/);
});
