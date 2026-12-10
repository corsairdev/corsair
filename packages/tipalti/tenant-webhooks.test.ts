import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { tipalti } from './index';

// Two tenants, each with its own Tipalti webhook secret stored through the keys API and read by
// the plugin's real key builder (Y23, Y53). Tipalti's event envelope (id, type, createdDate,
// isTest, version, traceId, eventData) names no payer or account, so a delivery can't be routed
// by its body: each account registers its own listener URL with `?tenantId=` in the Tipalti Hub.
// A delivery with no tenant runs as the default tenant, which holds neither secret here.

const KEK = '0123456789abcdef0123456789abcdef';
const SECRETS = {
	harbor: 'whsec-harbor-2f8c4e6a1b3d5f7091ce',
	northside: 'whsec-northside-7d1e3a5c9b2f4e6081ad',
} as const;

function paymentCompleted(refCode: string): string {
	return JSON.stringify({
		id: 'WH-9826213830902278428590000-e65e9222359d4a68859f6ff383dd8451',
		type: 'paymentCompleted',
		createdDate: '2026-12-10T08:20:58.546Z',
		isTest: false,
		version: '2.0',
		traceId: 'bf2bd97c958ad8e4012ef40617accc2c',
		eventData: {
			refCode,
			payeeId: '3468489550001234567890000',
			amountSubmitted: 1250.5,
		},
	});
}

function delivery(secret: string, refCode = 'PAY-20871') {
	const body = paymentCompleted(refCode);
	const t = Math.floor(Date.now() / 1000);
	return {
		headers: {
			'content-type': 'application/json',
			'tipalti-signature': `t=${t},v1=${createHmac('sha256', secret).update(`${t}-${body}`).digest('hex')}`,
		},
		body,
	};
}

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'tipalti', 'harbor');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'tipalti-account-northside',
			created_at: now,
			updated_at: now,
			tenant_id: 'northside',
			integration_id: 'tipalti-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [tipalti()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, secret] of Object.entries(SECRETS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.tipalti.keys.issue_new_dek();
		await scoped.tipalti.keys.set_webhook_signature(secret);
	}
	return { corsair, testDb };
}

it("checks each tenant's delivery with that tenant's stored secret", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		for (const [tenantId, secret] of Object.entries(SECRETS)) {
			const { headers, body } = delivery(secret);
			await expect(
				processWebhook(corsair, headers, body, { tenantId }),
			).resolves.toMatchObject({
				plugin: 'tipalti',
				action: 'payment.completed',
				response: { success: true },
			});
		}
	} finally {
		testDb.cleanup();
	}
});

it("refuses one tenant's delivery sent to the other tenant", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const { headers, body } = delivery(SECRETS.northside);
		await expect(
			processWebhook(corsair, headers, body, { tenantId: 'harbor' }),
		).resolves.toMatchObject({
			plugin: 'tipalti',
			response: { success: false },
		});
		const result = await processWebhook(corsair, headers, body, {
			tenantId: 'harbor',
		});
		expect(result.response).toMatchObject({ statusCode: 401 });
	} finally {
		testDb.cleanup();
	}
});

it('never accepts a delivery with no tenant in its URL for either tenant (Y53: Tipalti names no payer)', async () => {
	const { corsair, testDb } = await twoTenants();
	// Core logs the handler's AuthMissingError: the default tenant has no webhook secret.
	const logged = jest.spyOn(console, 'error').mockImplementation(() => {});
	try {
		for (const secret of Object.values(SECRETS)) {
			const { headers, body } = delivery(secret);
			const result = await processWebhook(corsair, headers, body);
			expect(result).toMatchObject({
				plugin: 'tipalti',
				response: { success: false },
			});
		}
		expect(String(logged.mock.calls[0]?.[1])).toContain(
			'auth-missing:tipalti:webhook_signature',
		);
	} finally {
		logged.mockRestore();
		testDb.cleanup();
	}
});
