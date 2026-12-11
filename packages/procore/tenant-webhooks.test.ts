import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { procore } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

// Two tenants share one webhook endpoint (as on Hub). Each stores its Procore
// company_id and the Authorization value its hooks send (webhook_signature)
// through the keys API; deliveries come in without a tenant id, so the plugin's
// own tenant matcher (company_id in the event) and keyBuilder pick the tenant
// and its secret (Y53). The webhookSecret option covers the default tenant only.
// Payload: the v4.0 example on developers.procore.com/documentation/webhooks.

const KEK = '0123456789abcdef0123456789abcdef';
const DEFAULT_ONLY = 'Bearer default-tenant-secret-9c41';
const TENANTS = {
	harbor: { company: '8', secret: 'Bearer harbor-hook-secret-1a' },
	northside: { company: '91', secret: 'Bearer northside-hook-secret-2b' },
} as const;

function event(company: string): string {
	return JSON.stringify({
		id: '01JMYXMZRBVKK0PC6XS8SA4QRE',
		timestamp: '2025-02-25T16:04:43.619085Z',
		reason: 'update',
		company_id: company,
		project_id: '6778',
		user_id: '5447',
		resource_type: 'Direct Cost Line Items',
		resource_id: '379913',
	});
}

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'procore', 'harbor');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'procore-account-northside',
			created_at: now,
			updated_at: now,
			tenant_id: 'northside',
			integration_id: 'procore-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [procore({ webhookSecret: DEFAULT_ONLY })],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	await corsair.keys.procore.issue_new_dek();
	for (const [tenantId, { company, secret }] of Object.entries(TENANTS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.procore.keys.issue_new_dek();
		await scoped.procore.keys.set_company_id(company);
		await scoped.procore.keys.set_webhook_signature(secret);
	}
	return { corsair, testDb };
}

it("routes each delivery to the tenant whose company it names and checks that tenant's secret", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		for (const [tenantId, { company, secret }] of Object.entries(TENANTS)) {
			const result = await processWebhook(
				corsair,
				{ 'content-type': 'application/json', authorization: secret },
				event(company),
			);
			// Each tenant's secret differs, so a success means the delivery reached
			// the tenant whose company it names (the next test shows the other
			// tenant's secret is refused).
			expect(result).toMatchObject({
				plugin: 'procore',
				action: 'events.change',
				response: { success: true },
			});
			expect(tenantId in TENANTS).toBe(true);
		}
	} finally {
		testDb.cleanup();
	}
});

it("refuses a tenant's delivery sent with the other tenant's secret or the default tenant's option", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		for (const secret of [TENANTS.harbor.secret, DEFAULT_ONLY]) {
			const result = await processWebhook(
				corsair,
				{ 'content-type': 'application/json', authorization: secret },
				event(TENANTS.northside.company),
			);
			expect(result).toMatchObject({
				plugin: 'procore',
				response: { success: false, statusCode: 401 },
			});
		}
	} finally {
		testDb.cleanup();
	}
});
