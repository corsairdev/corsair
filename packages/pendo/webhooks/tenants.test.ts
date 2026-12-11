import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { pendo } from '../index';
import { verifyPendoSignature } from './index';

const kek = '0123456789abcdef0123456789abcdef';
const first = { id: 40001000010001, secret: 'mock-first-subscription-secret' };
const second = {
	id: 40001000010002,
	secret: 'mock-second-subscription-secret',
};
const base = {
	app: { id: -323232, platform: 'web' },
	timestamp: 1789905600,
	visitorId: 'mock-visitor',
	uniqueId: 'mock-event',
};
const event = {
	...base,
	event: 'visitorCreated',
	subscription: { id: second.id },
	properties: { browserName: 'Safari' },
};
const raw = JSON.stringify(event, null, 2);

function signed(body: string, secret: string, prefix = '') {
	return {
		'X-Pendo-Signature':
			prefix + createHmac('sha256', secret).update(body).digest('hex'),
	};
}

it('verifies the original serialized payload with both hex forms and rejects tampering', () => {
	expect(
		verifyPendoSignature(signed(raw, second.secret), raw, second.secret),
	).toBe(true);
	expect(
		verifyPendoSignature(
			signed(raw, second.secret, 'sha256='),
			raw,
			second.secret,
		),
	).toBe(true);
	expect(
		verifyPendoSignature(
			signed(raw, second.secret),
			JSON.stringify(event),
			second.secret,
		),
	).toBe(false);
	expect(
		verifyPendoSignature(signed(raw, first.secret), raw, second.secret),
	).toBe(false);
});

it('routes signed deliveries by subscription and reads email unsubscribes from eventType', async () => {
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'pendo', 'first');
		const now = new Date();
		await testDb.db
			.insertInto('corsair_accounts')
			.values({
				id: 'pendo-account-second',
				tenant_id: 'second',
				integration_id: 'pendo-integration',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [pendo()],
			database: testDb.db,
			kek,
			multiTenancy: true,
		});
		for (const [tenant, subscription] of [
			['first', first],
			['second', second],
		] as const) {
			const keys = corsair.withTenant(tenant).pendo.keys;
			await keys.issue_new_dek();
			await keys.set_subscription_id(String(subscription.id));
			await keys.set_webhook_signature(subscription.secret);
		}
		await expect(
			processWebhook(corsair, signed(raw, second.secret), raw),
		).resolves.toMatchObject({
			action: 'visitors.created',
			response: { success: true },
		});
		await expect(
			processWebhook(corsair, signed(raw, first.secret), raw),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		const unsubscribe = JSON.stringify({
			...base,
			eventType: 'unsubscribe',
			subscription: { id: first.id },
			timestamp: '2026-09-20T12:00:00Z',
		});
		await expect(
			processWebhook(corsair, signed(unsubscribe, first.secret), unsubscribe),
		).resolves.toMatchObject({
			action: 'visitors.unsubscribed',
			response: { success: true },
		});
	} finally {
		testDb.cleanup();
	}
});

it('accepts a trusted Hub retry that no longer has the vendor signature', async () => {
	const corsair = createCorsair({ plugins: [pendo()] });
	await expect(
		processWebhook(corsair, {}, raw, undefined, {
			plugin: 'pendo',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'visitors.created',
		response: { success: true },
	});
});
