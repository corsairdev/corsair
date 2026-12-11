import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { clio } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

// Clio's deliveries name no account (only `meta.webhook_id`), so each tenant gets its own
// webhook URL and the app passes the tenant id to processWebhook. Each tenant keeps its own
// shared secrets through the keys API; a delivery is checked against that tenant's secrets only.

const KEK = '0123456789abcdef0123456789abcdef';
const SECRETS = {
	harbor: 'harbor-hook-secret-1',
	northside: 'northside-hook-secret-2',
} as const;
const BODY = JSON.stringify({
	data: { id: 152, etag: '"9a10"' },
	meta: { event: 'created', webhook_id: 1234 },
});

function signed(secret: string) {
	return {
		'content-type': 'application/json',
		'x-hook-signature': createHmac('sha256', secret).update(BODY).digest('hex'),
	};
}

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'clio', 'harbor');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'clio-account-northside',
			created_at: now,
			updated_at: now,
			tenant_id: 'northside',
			integration_id: 'clio-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [clio()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	await corsair.keys.clio.issue_new_dek();
	for (const [tenantId, secret] of Object.entries(SECRETS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.clio.keys.issue_new_dek();
		await scoped.clio.keys.set_webhook_signature(secret);
	}
	return { corsair, testDb };
}

it("checks each tenant's delivery against that tenant's secret", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		for (const [tenantId, secret] of Object.entries(SECRETS)) {
			const result = await processWebhook(corsair, signed(secret), BODY, {
				tenantId,
			});
			expect(result).toMatchObject({
				plugin: 'clio',
				action: 'events.received',
				response: { success: true },
			});
		}
	} finally {
		testDb.cleanup();
	}
});

it("refuses a delivery for one tenant signed with the other tenant's secret", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const result = await processWebhook(corsair, signed(SECRETS.harbor), BODY, {
			tenantId: 'northside',
		});
		expect(result).toMatchObject({
			plugin: 'clio',
			response: { success: false, statusCode: 401 },
		});
	} finally {
		testDb.cleanup();
	}
});
